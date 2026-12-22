import { describe, expect, it } from "vitest";
import { buildDigest, type CatalogState } from "../../src/generator/digest.ts";
import type { LatestRepo } from "../../src/store/latest.ts";
import type { StarSnapshot } from "../../src/store/snapshots.ts";

const repo = (id: number, date: string, over: Partial<LatestRepo> = {}): LatestRepo => ({
  date,
  id,
  stars: 1000,
  score: 50,
  archived: false,
  pushed: date,
  license: "MIT",
  topics: [],
  lastRelease: null,
  lastCommit: `${date}T00:00:00Z`,
  lastTag: null,
  lastStableTag: null,
  commits90d: 20,
  ...over,
});

const catalog = (entries: string[], latest: Record<string, LatestRepo>): CatalogState => ({
  yamlContent: `categories:\n  - name: Cat\n    entries:\n${entries.map((e) => `      - ${e}\n`).join("")}`,
  latest,
});
const listing = (name: string, slug = `o/${name}`) => `{ name: ${name}, repo: ${slug}, description: d, tagline: t }`;

const THEN = "2026-12-21";
const NOW = "2026-12-28";
const digest = (before: CatalogState, after: CatalogState, snapshots: StarSnapshot[] = []) =>
  buildDigest(before, after, "v2026.12.21", snapshots);

describe("buildDigest", () => {
  it("lists what was added and removed", () => {
    const out = digest(
      catalog([listing("a"), listing("b")], { "o/a": repo(1, THEN), "o/b": repo(2, THEN) }),
      catalog([listing("a"), listing("c")], { "o/a": repo(1, NOW), "o/c": repo(3, NOW) }),
    );
    expect(out).toContain("## Added\n\n- [c](https://github.com/o/c) in Cat: t\n");
    expect(out).toContain("## Removed\n\n- b, from Cat\n");
  });

  // Hindsight moved from vectorize-io to hindsightai: same repository, new slug.
  it("does not report a renamed repo, or a vendor page that moved", () => {
    const vendor = (url: string) => `{ name: V, url: "${url}", description: d }`;
    const out = digest(
      catalog([listing("a"), vendor("https://x.example/1")], { "o/a": repo(1, THEN) }),
      catalog([listing("a", "new/a"), vendor("https://x.example/2")], { "new/a": repo(1, NOW) }),
    );
    expect(out).not.toContain("## Added");
    expect(out).not.toContain("## Removed");
  });

  it("reports a repo once, in the week it stops being maintained", () => {
    const alive = catalog([listing("a"), listing("b")], {
      "o/a": repo(1, THEN),
      "o/b": repo(2, THEN, { lastCommit: "2025-12-24T00:00:00Z", commits90d: 0 }),
    });
    const dead = (date: string) =>
      catalog([listing("a"), listing("b")], {
        "o/a": repo(1, date, { archived: true }),
        "o/b": repo(2, date, { lastCommit: "2025-12-24T00:00:00Z", commits90d: 0 }),
      });
    const out = digest(alive, dead(NOW));
    expect(out).toContain("- [a](https://github.com/o/a): archived upstream\n");
    expect(out).toContain("- [b](https://github.com/o/b): no commit, release or tag for 12 months\n");
    expect(digest(dead(NOW), dead("2027-01-04"))).not.toContain("## No longer maintained");
  });

  it("ranks star gains by count and by growth, leaving out a star reset and a failed fetch", () => {
    const names = ["big", "small", "reset", "failed"].map((x) => listing(x));
    const out = digest(
      catalog(names, {
        "o/big": repo(1, THEN, { stars: 50_000 }),
        "o/small": repo(2, THEN, { stars: 200 }),
        "o/reset": repo(3, THEN, { stars: 22_324 }),
        "o/failed": repo(4, THEN),
      }),
      catalog(names, {
        "o/big": repo(1, NOW, { stars: 51_000 }),
        "o/small": repo(2, NOW, { stars: 300 }),
        "o/reset": repo(3, NOW, { stars: 6 }),
        "o/failed": repo(4, THEN),
      }),
    );
    expect(out).toContain(
      "## Most stars gained\n\n- [big](https://github.com/o/big) +1,000, now 51,000\n- [small](https://github.com/o/small) +100, now 300\n",
    );
    expect(out).toContain("## Fastest growing\n\n- [small](https://github.com/o/small) +50.0%, now 300\n");
    expect(out).not.toMatch(/reset|failed/);
  });

  // ONNX Runtime, 22,324 -> 6 in November 2026, topped the first draft of this
  // list with +42%.
  it("does not call a repo whose stars were reset fast-growing", () => {
    const at = (date: string, stars: number) => catalog([listing("a")], { "o/a": repo(1, date, { stars }) });
    const snapshot = (date: string, stars: number): StarSnapshot => ({ date, id: 1, repo: "o/a", stars });
    const out = digest(at(THEN, 174), at(NOW, 248), [snapshot("2026-11-16", 22_324), snapshot("2026-12-07", 6)]);
    expect(out).toContain("## Most stars gained");
    expect(out).not.toContain("## Fastest growing");
  });

  // Published from the weekly job: a bare "@name" would notify that account.
  it("mentions nobody and renders curated text as text", () => {
    const out = digest(
      catalog([], {}),
      catalog(['{ name: "[x](y)", url: "https://x.example", description: d, tagline: "by @someone" }'], {}),
    );
    expect(out).not.toMatch(/@\w/);
    expect(out).toContain("\\[x\\](y)");
  });
});
