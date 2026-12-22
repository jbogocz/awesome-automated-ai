import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse as parseYaml } from "yaml";
import { MIN_FRESH_RATIO } from "../constants.ts";
import { GitHubError, request } from "../github/client.ts";
import { fetchRepoMetadataBatch, type RepoMetadata } from "../github/repo-metadata-graphql.ts";
import { fetchStarHistory, starsGivenBetween } from "../github/star-history.ts";
import { findLatest, loadLatest } from "../store/latest.ts";
import { type DataPaths, defaultDataPaths } from "../store/paths.ts";
import {
  lastStarReset,
  loadSnapshots,
  rawSeriesById,
  type StarPoint,
  seriesById,
  starsNDaysAgo,
} from "../store/snapshots.ts";
import { logger } from "../utils/logger.ts";
import { yearsCitedIn } from "../validation/projects-yaml.ts";

/**
 * Reports catalog drift the weekly regeneration cannot fix by itself.
 *
 * The weekly run refreshes metadata and follows renames (follow-transfers),
 * but never adds or retires an entry. Before this audit, eighteen consecutive
 * green runs sailed past nine upstream renames, three
 * wound-down projects, twenty-three dead entries with no successor note and a
 * 404 in the footer — none of which any job was looking for. This looks for
 * what still needs a person, and writes a report the workflow turns into one
 * tracking issue. It changes nothing and fails nothing. A dead entry with no
 * note no longer needs one: its card names the closest maintained options
 * from the data (src/generator/notes.ts).
 */

export interface AuditFinding {
  kind:
    | "renamed"
    | "archived"
    | "stale-note"
    | "unreachable"
    | "unfetchable"
    | "available-again"
    | "star-history"
    | "star-reset";
  entry: string;
  detail: string;
}

export interface AuditOptions {
  projectsYamlPath: string;
  paths: DataPaths;
}

interface YamlEntry {
  name: string;
  repo?: string;
  note?: string;
  lifecycle?: string;
  unavailableRecheck?: string;
}

/**
 * Two missed weekly runs. One miss is a blip the generate fallback already
 * covers; a second means the entry has stopped refreshing and needs a look.
 */
export const UNFETCHABLE_DAYS = 14;

/**
 * Why a repo-backed entry has stopped refreshing, judged from data/latest.json:
 * never measured, or not in the last UNFETCHABLE_DAYS. Null when it is current.
 */
export function unfetchableDetail(repo: string, latestSnapshot: string | null, now: Date = new Date()): string | null {
  if (!latestSnapshot) return `${repo} has never been fetched successfully; it renders as "stats pending"`;
  const ageDays = Math.floor((now.getTime() - Date.parse(`${latestSnapshot}T00:00:00Z`)) / 86_400_000);
  if (ageDays < UNFETCHABLE_DAYS) return null;
  return `${repo} last refreshed ${latestSnapshot} (${ageDays} days ago); every run since served that snapshot`;
}

/**
 * Whether a declared `unavailableRecheck` still holds back the "not
 * refreshed" finding. Held back strictly before that day; reported from it.
 */
export function heldBackUntil(recheck: string | undefined, now: Date = new Date()): boolean {
  return recheck !== undefined && now.toISOString().slice(0, 10) < recheck;
}

/**
 * Why a stale entry's repo does not answer, when GitHub says so outright. The
 * bare "fetch keeps failing" sent each reader to the run log to find out that
 * the repo was simply gone: ONNX Runtime and Olive went 404 in November 2026
 * when Microsoft made them private.
 */
async function whyUnfetchable(repo: string): Promise<string> {
  try {
    await request(`/repos/${repo}`);
    return "";
  } catch (err) {
    if (err instanceof GitHubError && err.status === 404) {
      return "; GitHub answers 404 for it now - made private, deleted or blocked upstream";
    }
    return "";
  }
}

/**
 * Slack for GitHub's day boundaries, which it does not promise to align with
 * UTC: a few stars, or 2% of a busy window.
 */
function starHistoryTolerance(given: number): number {
  return Math.max(3, Math.ceil(given * 0.02));
}

/**
 * Our measured net change over a window cannot exceed the stars GitHub
 * records as given in it: removals only ever pull the net figure down. A
 * repo above that bound means our own measurements are wrong somewhere —
 * the failure that went unnoticed for a month in July 2026, when fabricated
 * history was published as measured.
 */
export function starHistoryFinding(
  where: string,
  repo: string,
  window: { from: string; to: string; net: number },
  given: number,
): AuditFinding | null {
  if (window.net <= given + starHistoryTolerance(given)) return null;
  return {
    kind: "star-history",
    entry: where,
    detail:
      `${repo} measured +${window.net} stars from ${window.from} to ${window.to}, but GitHub records only ` +
      `${given} given in that window; our snapshots for it cannot be right`,
  };
}

/**
 * A repo whose stars GitHub removed (src/store/snapshots.ts, lastStarReset)
 * shows a count that says nothing about its adoption: ONNX Runtime came back
 * from private with 6. Until the note tells the reader, the drift issue asks.
 */
export function starResetFinding(
  where: string,
  repo: string,
  note: string | undefined,
  series: StarPoint[],
): AuditFinding | null {
  const reset = lastStarReset(series);
  if (!reset || /\bstars?\b/i.test(note ?? "")) return null;
  return {
    kind: "star-reset",
    entry: where,
    detail:
      `${repo} fell from ${reset.before.stars} stars (${reset.before.date}) to ${reset.after.stars} (${reset.after.date}): ` +
      "GitHub drops a repo's stars when it goes private; say so in the note",
  };
}

/** Notes asserting a year, which the unattended regeneration cannot keep true. */
export function noteCitesYear(note: string | undefined): string | null {
  return yearsCitedIn(note)[0] ?? null;
}

/** What a repo-backed entry's live metadata says needs a curation decision. */
export function metadataFindings(
  where: string,
  repo: string,
  entry: Pick<YamlEntry, "note" | "lifecycle">,
  meta: RepoMetadata,
): AuditFinding[] {
  const findings: AuditFinding[] = [];

  if (meta.nameWithOwner && meta.nameWithOwner !== repo) {
    findings.push({
      kind: "renamed",
      entry: where,
      detail: `${repo} -> ${meta.nameWithOwner} (the old slug only resolves through a redirect)`,
    });
  }

  // Without a note there is nothing to decide, for an archived repo as for one
  // that merely went quiet: its card says so and names the maintained
  // alternatives from the data (src/generator/notes.ts). A hand-written note
  // replaces that text, so it has to tell the reader itself: google/automl was
  // archived while its note said only "research code, not a supported library".
  const told = entry.lifecycle !== undefined || !entry.note || /archived/i.test(entry.note);
  if (meta.archived && !told) {
    findings.push({
      kind: "archived",
      entry: where,
      detail: `${repo} is archived upstream and the entry's note does not say so`,
    });
  }

  return findings;
}

export async function runAuditCommand(opts: AuditOptions): Promise<AuditFinding[]> {
  const doc = parseYaml(readFileSync(opts.projectsYamlPath, "utf-8")) as {
    categories: { name: string; entries?: YamlEntry[] }[];
  };
  const entries: { category: string; entry: YamlEntry }[] = [];
  for (const cat of doc.categories) {
    for (const entry of cat.entries ?? []) entries.push({ category: cat.name, entry });
  }
  const repoEntries = entries.filter((e) => e.entry.repo);
  logger.info(`Auditing ${entries.length} entries (${repoEntries.length} repo-backed) for drift...`);

  const findings: AuditFinding[] = [];

  // Hand-written notes that cite a year. Checked without any network access.
  for (const { category, entry } of entries) {
    const year = noteCitesYear(entry.note);
    if (year) {
      findings.push({
        kind: "stale-note",
        entry: `${category} / ${entry.name}`,
        detail: `note cites ${year}; the weekly regeneration cannot keep a hard-coded date true`,
      });
    }
  }

  const metadata = await fetchRepoMetadataBatch(repoEntries.map((e) => e.entry.repo as string));

  // fetchRepoMetadataBatch logs chunk failures and returns whatever it got, so
  // a run in which every GitHub call failed produces an empty map, zero
  // findings and an empty report — which the weekly job reads as "nothing
  // drifted". That is the same mistake that let star-history reconstruction
  // publish an empty API response as fact, so it gets the same treatment:
  // below MIN_FRESH_RATIO coverage the audit reports that it does not know.
  const coverage = repoEntries.length > 0 ? metadata.size / repoEntries.length : 1;
  if (coverage < MIN_FRESH_RATIO) {
    findings.push({
      kind: "unreachable",
      entry: "(audit)",
      detail:
        `reached only ${metadata.size}/${repoEntries.length} repos ` +
        `(${Math.round(coverage * 100)}%); drift status is UNKNOWN for this run, not clean`,
    });
    logger.error(`Audit coverage ${metadata.size}/${repoEntries.length} is below the ${MIN_FRESH_RATIO} gate`);
  }

  const latest = loadLatest(opts.paths.latestPath);
  const rawSeries = rawSeriesById(loadSnapshots(opts.paths.snapshotsDir));
  for (const { category, entry } of repoEntries) {
    const repo = entry.repo;
    if (!repo) continue;
    const where = `${category} / ${entry.name}`;

    // Checked from the last measurement, before the live-metadata guard
    // below: an entry whose fetch fails every week has no metadata here
    // either, and used to be skipped without a word while the site served
    // its old figures.
    const unfetchable = unfetchableDetail(repo, findLatest(latest, repo)?.date ?? null);
    if (unfetchable && !heldBackUntil(entry.unavailableRecheck)) {
      const recheckPassed = entry.unavailableRecheck ? ` (held back until ${entry.unavailableRecheck})` : "";
      findings.push({
        kind: "unfetchable",
        entry: where,
        detail: `${unfetchable}${await whyUnfetchable(repo)}${recheckPassed}`,
      });
    }

    const meta = metadata.get(repo);
    if (meta) findings.push(...metadataFindings(where, repo, entry, meta));

    const id = findLatest(latest, repo)?.id;
    const reset = id === undefined ? null : starResetFinding(where, repo, entry.note, rawSeries.get(id) ?? []);
    if (reset) findings.push(reset);

    // The declaration must not outlive the outage: left in place it would
    // silence the next real one, and its note would go on telling readers
    // the repo is gone.
    if (meta && entry.unavailableRecheck) {
      findings.push({
        kind: "available-again",
        entry: where,
        detail: `${repo} answers again; drop \`unavailableRecheck\` and the note that says it is unavailable`,
      });
    }
  }

  findings.push(...(await crossCheckStarHistory(repoEntries, latest, opts.paths)));
  return findings;
}

const STAR_HISTORY_CONCURRENCY = 8;

/**
 * Every repo with a measured 30-day window, checked against GitHub's own star
 * history. One REST call per repo; the token in Actions allows 1,000 an hour,
 * which covers about three times today's list.
 */
async function crossCheckStarHistory(
  repoEntries: { category: string; entry: YamlEntry }[],
  latest: ReturnType<typeof loadLatest>,
  paths: DataPaths,
): Promise<AuditFinding[]> {
  const seriesByRepoId = seriesById(loadSnapshots(paths.snapshotsDir));
  const checks: { where: string; repo: string; window: { from: string; to: string; net: number } }[] = [];
  const seen = new Set<string>();
  for (const { category, entry } of repoEntries) {
    const repo = entry.repo as string;
    const last = findLatest(latest, repo);
    if (!last || seen.has(repo)) continue;
    seen.add(repo);
    const start = starsNDaysAgo(seriesByRepoId.get(last.id) ?? [], 30, last.date);
    if (!start) continue;
    checks.push({
      where: `${category} / ${entry.name}`,
      repo,
      window: { from: start.date, to: last.date, net: last.stars - start.stars },
    });
  }

  const findings: AuditFinding[] = [];
  let failures = 0;
  let next = 0;
  const worker = async () => {
    while (next < checks.length) {
      const check = checks[next++];
      if (!check) break;
      try {
        const given = starsGivenBetween(await fetchStarHistory(check.repo), check.window.from, check.window.to);
        const finding = starHistoryFinding(check.where, check.repo, check.window, given);
        if (finding) findings.push(finding);
      } catch (err) {
        failures++;
        logger.warn(`Star history for ${check.repo} failed: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  };
  await Promise.all(Array.from({ length: STAR_HISTORY_CONCURRENCY }, worker));

  // GitHub may withdraw or change the endpoint. Our trends do not depend on
  // it, but the check silently not running must not read as a clean pass.
  if (checks.length > 0 && failures / checks.length > 1 - MIN_FRESH_RATIO) {
    findings.push({
      kind: "star-history",
      entry: "(audit)",
      detail:
        `GitHub's star-history endpoint failed for ${failures}/${checks.length} repos; ` +
        "the cross-check of our measurements is UNKNOWN for this run, not clean",
    });
  }
  logger.info(`Star history cross-checked ${checks.length - failures}/${checks.length} repos`);
  return findings.sort((a, b) => a.entry.localeCompare(b.entry));
}

/**
 * The audit's sections of the drift report; empty string when nothing
 * drifted. The issue's intro and footer are added by the workflow, once
 * around every reporter's sections: rendered here, the footer landed above
 * the link-rot section and credited `pnpm run audit` with it.
 */
export function renderAuditReport(findings: AuditFinding[]): string {
  if (findings.length === 0) return "";

  const titles: Record<AuditFinding["kind"], string> = {
    // First, so a run that could not see the catalog says so before anything
    // it did manage to check is read as the whole picture.
    unreachable: "Audit could not reach GitHub - results incomplete",
    unfetchable: `Not refreshed in ${UNFETCHABLE_DAYS}+ days - fetch keeps failing`,
    "available-again": "Declared unavailable, but the repo answers again",
    renamed: "Renamed or transferred upstream",
    archived: "Archived upstream",
    "stale-note": "Note asserts a hard-coded year",
    "star-history": "Our star counts disagree with GitHub's star history",
    "star-reset": "Stars restarted from zero upstream",
  };

  const lines: string[] = [];
  for (const kind of Object.keys(titles) as AuditFinding["kind"][]) {
    const group = findings.filter((f) => f.kind === kind);
    if (group.length === 0) continue;
    lines.push(`### ${titles[kind]} (${group.length})`, "");
    for (const f of group) lines.push(`- **${f.entry}** — ${f.detail}`);
    lines.push("");
  }
  return lines.join("\n");
}

export function defaultAuditOptions(root: string): AuditOptions {
  return { projectsYamlPath: resolve(root, "projects.yaml"), paths: defaultDataPaths() };
}
