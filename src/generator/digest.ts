import { parse as parseYaml } from "yaml";
import { STALE_MONTHS } from "../constants.ts";
import { assessRepo } from "../status.ts";
import { findLatest, type LatestRepo, type LatestState, lastRunDate } from "../store/latest.ts";
import { lastStarReset, rawSeriesById, type StarSnapshot } from "../store/snapshots.ts";
import type { Category, Entry } from "../validation/projects-yaml.ts";

/**
 * The weekly release notes: what changed in the catalog since the previous
 * release. They used to be GitHub's generated notes, which list merged pull
 * requests, so a reader following the releases feed got dependency bumps.
 */

/** The catalog as committed at one release: projects.yaml and data/latest.json. */
export interface CatalogState {
  yamlContent: string;
  latest: LatestState;
}

interface Listed {
  entry: Entry;
  category: string;
  /** Undefined for an entry without a repository, or one never measured. */
  repo: LatestRepo | undefined;
}

const MOST_STARS = 10;
const FASTEST = 5;
/** Below this a high percentage is a handful of people, not growth. */
const FASTEST_MIN_GAIN = 50;

/**
 * Entries by identity. GitHub's repository id where there is one, so a rename
 * or transfer is not an entry removed and another added; the name otherwise,
 * because vendors move their pages. A cross-listed repo counts once.
 */
function listed(state: CatalogState): Map<string, Listed> {
  const doc = parseYaml(state.yamlContent) as { categories: Category[] };
  const out = new Map<string, Listed>();
  for (const category of doc.categories) {
    for (const entry of category.entries ?? []) {
      const repo = entry.repo ? findLatest(state.latest, entry.repo) : undefined;
      const key = repo ? `id:${repo.id}` : `name:${entry.name}`;
      if (!out.has(key)) out.set(key, { entry, category: category.name, repo });
    }
  }
  return out;
}

/** Plain text for a Markdown list. The zero-width space keeps "@name" from notifying whoever owns that login. */
const text = (s: string): string => s.replace(/[\\[\]<>*_`]/g, "\\$&").replace(/@/g, "@\u200b");

const link = ({ entry }: Listed): string =>
  `[${text(entry.name)}](${entry.url ?? `https://github.com/${entry.repo ?? ""}`})`;

const status = (repo: LatestRepo) => assessRepo(repo, Date.parse(`${repo.date}T00:00:00Z`));

const n = (value: number): string => value.toLocaleString("en-US");

/** Everything measured so far decides which repos had their stars reset; see `fastest` below. */
export function buildDigest(
  previous: CatalogState,
  current: CatalogState,
  previousTag: string,
  snapshots: StarSnapshot[],
): string {
  const series = rawSeriesById(snapshots);
  const before = listed(previous);
  const now = listed(current);

  const added = [...now].filter(([key]) => !before.has(key)).map(([, item]) => item);
  const removed = [...before].filter(([key]) => !now.has(key)).map(([, item]) => item);

  const retired: { item: Listed; archived: boolean }[] = [];
  const revived: Listed[] = [];
  const gains: { item: Listed; stars: number; gain: number; growth: number }[] = [];
  for (const [key, item] of now) {
    const was = before.get(key)?.repo;
    const is = item.repo;
    // Only a measurement newer than the last release says anything new.
    if (!was || !is || is.date <= was.date) continue;
    const to = status(is);
    const from = status(was);
    if (to.status === "dead" && from.status !== "dead") retired.push({ item, archived: is.archived });
    if (to.status !== "dead" && from.status === "dead") revived.push(item);
    if (was.stars > 0 && !lastStarReset([was, is])) {
      const gain = is.stars - was.stars;
      gains.push({ item, stars: is.stars, gain, growth: gain / was.stars });
    }
  }

  const top = gains
    .filter((g) => g.gain > 0)
    .sort((a, b) => b.gain - a.gain)
    .slice(0, MOST_STARS);
  // Growth over a count GitHub wiped is not growth: ONNX Runtime, back from
  // private with 6 stars, led this list with +42% in a week.
  const fastest = gains
    .filter((g) => g.gain >= FASTEST_MIN_GAIN && !lastStarReset(series.get(g.item.repo?.id ?? -1) ?? []))
    .sort((a, b) => b.growth - a.growth)
    .slice(0, FASTEST);

  const entries = (parseYaml(current.yamlContent) as { categories: Category[] }).categories.reduce(
    (sum, c) => sum + (c.entries?.length ?? 0),
    0,
  );
  const section = (title: string, lines: string[]): string[] =>
    lines.length === 0 ? [] : [`## ${title}`, "", ...lines.map((l) => `- ${l}`), ""];

  return [
    `${entries} entries, measured ${lastRunDate(current.latest) ?? "never"}. Changes since ${previousTag}:`,
    "",
    ...section(
      "Added",
      added.map((i) => `${link(i)} in ${text(i.category)}${i.entry.tagline ? `: ${text(i.entry.tagline)}` : ""}`),
    ),
    ...section(
      "Removed",
      removed.map((i) => `${text(i.entry.name)}, from ${text(i.category)}`),
    ),
    ...section(
      "No longer maintained",
      retired.map(
        ({ item, archived }) =>
          `${link(item)}: ${archived ? "archived upstream" : `no commit, release or tag for ${STALE_MONTHS} months`}`,
      ),
    ),
    ...section("Maintained again", revived.map(link)),
    ...section(
      "Most stars gained",
      top.map((g) => `${link(g.item)} +${n(g.gain)}, now ${n(g.stars)}`),
    ),
    ...section(
      "Fastest growing",
      fastest.map((g) => `${link(g.item)} +${(g.growth * 100).toFixed(1)}%, now ${n(g.stars)}`),
    ),
    "Browse the catalog: https://jbogocz.github.io/awesome-automated-ai/",
    "",
  ].join("\n");
}
