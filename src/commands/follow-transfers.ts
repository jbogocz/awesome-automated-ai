import { readFileSync, writeFileSync } from "node:fs";
import { parse as parseYaml } from "yaml";
import { graphql } from "../github/client.ts";
import { type LatestState, loadLatest, saveLatest } from "../store/latest.ts";
import { logger } from "../utils/logger.ts";

/**
 * Re-slugs entries whose repository GitHub now serves under another name.
 *
 * A rename or transfer keeps the repository id and leaves the old slug as a
 * redirect, so nothing breaks and the catalog quietly credits the old owner.
 * The audit used to file each one as drift for a person to copy the new slug
 * in by hand: AIBuildAI, Ax and Hindsight reopened the drift issue that way in
 * the autumn of 2026, each a mechanical edit. The weekly run now makes it
 * itself, before `generate`, so the README, the dashboard and the measurement
 * all carry the canonical slug. Star history is keyed by id and carries over.
 *
 * Only the `repo:` line changes. The publish job accepts projects.yaml from
 * this run under that condition alone, and asks GitHub again about each pair.
 */

export interface FollowTransfersOptions {
  projectsYamlPath: string;
  latestPath: string;
}

const CHUNK_SIZE = 100;

/** GitHub's slug alphabet; anything else is refused before it reaches YAML. */
const SLUG = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

interface SlugResponse {
  data?: Record<string, { nameWithOwner?: string | null } | null> | null;
  errors?: { path?: (string | number)[]; message: string }[];
}

function slugQuery(repos: string[]): string {
  const blocks = repos.map((repo, i) => {
    const [owner = "", name = ""] = repo.split("/");
    return `  r${i}: repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(name)}) { nameWithOwner }`;
  });
  return `query {\n${blocks.join("\n")}\n}`;
}

/** Old slug -> canonical slug, for every repo GitHub answers for under another name. */
export function canonicalSlugs(repos: string[], resp: SlugResponse): Map<string, string> {
  const out = new Map<string, string>();
  repos.forEach((repo, i) => {
    const canonical = resp.data?.[`r${i}`]?.nameWithOwner;
    if (canonical && canonical !== repo) out.set(repo, canonical);
  });
  return out;
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * projects.yaml with the entry's `repo:` line pointed at `to`, and `latest`
 * re-keyed in place; null, changing nothing, unless the old slug is exactly
 * one entry and the new one is none.
 */
export function applyTransfer(yaml: string, latest: LatestState, from: string, to: string): string | null {
  if (!SLUG.test(from) || !SLUG.test(to)) return null;
  const line = (slug: string) => new RegExp(`^(\\s+repo: )${escapeRegExp(slug)}$`, "gm");
  if ((yaml.match(line(from)) ?? []).length !== 1) return null;
  // Case-insensitive, as GitHub slugs are; a change of case alone is followed.
  const listed = (yaml.match(new RegExp(`^\\s+repo: ${escapeRegExp(to)}$`, "gim")) ?? []).length;
  if (listed > (from.toLowerCase() === to.toLowerCase() ? 1 : 0)) return null;

  const record = latest[from];
  if (record) {
    delete latest[from];
    latest[to] = record;
  }
  return yaml.replace(line(from), `$1${to}`);
}

export async function runFollowTransfersCommand(opts: FollowTransfersOptions): Promise<number> {
  let yaml = readFileSync(opts.projectsYamlPath, "utf-8");
  const doc = parseYaml(yaml) as { categories: { entries?: { repo?: string }[] }[] };
  const repos = [...new Set(doc.categories.flatMap((c) => (c.entries ?? []).flatMap((e) => (e.repo ? [e.repo] : []))))];

  const moved = new Map<string, string>();
  for (let i = 0; i < repos.length; i += CHUNK_SIZE) {
    const chunk = repos.slice(i, i + CHUNK_SIZE);
    try {
      for (const [from, to] of canonicalSlugs(chunk, await graphql<SlugResponse>(slugQuery(chunk)))) {
        moved.set(from, to);
      }
    } catch (err) {
      // The audit still files whatever this missed, so a failed batch only
      // costs a week.
      logger.warn(`Slug batch ${i}-${i + chunk.length} failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  const latest = loadLatest(opts.latestPath);
  let applied = 0;
  for (const [from, to] of moved) {
    const next = applyTransfer(yaml, latest, from, to);
    if (next === null) {
      logger.warn(
        `not following ${from} -> ${to}: the slug is not exactly one entry, or the new one is already listed`,
      );
      continue;
    }
    yaml = next;
    applied++;
    logger.info(`followed ${from} -> ${to}`);
  }

  if (applied > 0) {
    writeFileSync(opts.projectsYamlPath, yaml);
    saveLatest(opts.latestPath, latest);
  }
  logger.info(`Followed ${applied} rename(s) or transfer(s) across ${repos.length} repos`);
  return applied;
}
