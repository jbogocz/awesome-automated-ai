import { describe, expect, it } from "vitest";
import {
  heldBackUntil,
  metadataFindings,
  renderAuditReport,
  starHistoryFinding,
  starResetFinding,
  UNFETCHABLE_DAYS,
  unfetchableDetail,
} from "../../src/commands/audit.ts";
import type { RepoMetadata } from "../../src/github/repo-metadata-graphql.ts";

const NOW = new Date("2026-10-05T06:00:00Z");

function meta(over: Partial<RepoMetadata> = {}): RepoMetadata {
  return {
    nameWithOwner: "o/r",
    githubId: 1,
    stars: 100,
    pushed: "2026-10-01T00:00:00Z",
    archived: false,
    license: "MIT",
    topics: [],
    lastRelease: null,
    lastCommit: "2026-10-01T00:00:00Z",
    lastTag: null,
    lastStableTag: null,
    commits90d: 12,
    language: "Python",
    ...over,
  };
}

// No commit, release or tag within twelve months of NOW.
const STALE = { lastCommit: "2025-09-01T00:00:00Z", commits90d: 0 };

describe("unfetchableDetail", () => {
  it("reports an entry that has never been measured", () => {
    expect(unfetchableDetail("o/r", null, NOW)).toMatch(/never been fetched/);
  });

  it("reports an entry whose newest snapshot is older than the threshold", () => {
    expect(unfetchableDetail("o/r", "2026-09-14", NOW)).toMatch(/last refreshed 2026-09-14 \(21 days ago\)/);
  });

  // One missed week is already covered by the generate fallback's stale marker.
  it(`stays quiet under ${UNFETCHABLE_DAYS} days`, () => {
    expect(unfetchableDetail("o/r", "2026-10-05", NOW)).toBeNull();
    expect(unfetchableDetail("o/r", "2026-09-22", NOW)).toBeNull();
  });

  // Two missed weekly runs leave a snapshot exactly 14 days old.
  it("reports an entry that missed two weekly runs", () => {
    expect(unfetchableDetail("o/r", "2026-09-21", NOW)).toMatch(/last refreshed 2026-09-21 \(14 days ago\)/);
  });
});

// ONNX Runtime and Olive went private upstream in November 2026 and re-filed
// the drift issue every week for a cause nobody here could fix.
describe("heldBackUntil", () => {
  it("holds a declared outage back until its recheck day", () => {
    expect(heldBackUntil("2026-10-06", NOW)).toBe(true);
  });

  it("reports it again from the recheck day on", () => {
    expect(heldBackUntil("2026-10-05", NOW)).toBe(false);
    expect(heldBackUntil("2026-09-28", NOW)).toBe(false);
  });

  it("holds nothing back without a declaration", () => {
    expect(heldBackUntil(undefined, NOW)).toBe(false);
  });
});

describe("renderAuditReport", () => {
  it("gives unfetchable entries their own heading", () => {
    const report = renderAuditReport([
      { kind: "unfetchable", entry: "Cat / Tool", detail: "o/r has never been fetched" },
    ]);
    expect(report).toContain(`### Not refreshed in ${UNFETCHABLE_DAYS}+ days - fetch keeps failing (1)`);
    expect(report).toContain("- **Cat / Tool** — o/r has never been fetched");
  });

  // The workflow wraps every reporter's sections in one intro and one footer.
  it("renders only its own sections, leaving the issue's intro and footer to the workflow", () => {
    const report = renderAuditReport([{ kind: "archived", entry: "Cat / Tool", detail: "o/r is archived" }]);
    expect(report).toBe("### Archived upstream (1)\n\n- **Cat / Tool** — o/r is archived\n");
  });

  it("asks for a stale unavailability declaration to be removed", () => {
    const report = renderAuditReport([{ kind: "available-again", entry: "Cat / Tool", detail: "o/r answers again" }]);
    expect(report).toContain("### Declared unavailable, but the repo answers again (1)");
  });

  it("renders nothing when nothing drifted", () => {
    expect(renderAuditReport([])).toBe("");
  });
});

describe("metadataFindings", () => {
  const kinds = (entry: { note?: string; lifecycle?: string }, m: RepoMetadata) =>
    metadataFindings("Cat / Tool", "o/r", entry, m).map((f) => f.kind);

  it("stays quiet for a healthy repo", () => {
    expect(kinds({}, meta())).toEqual([]);
  });

  // Archai on 2026-12-21: archived with no note, so its card already said so
  // and the drift issue was reopened for nothing.
  it("asks nothing of an archived repo without a note, whose card is written from the data", () => {
    expect(kinds({}, meta({ archived: true, ...STALE }))).toEqual([]);
  });

  // Its card names the maintained alternatives from the data instead, so a
  // repo crossing the twelve-month line no longer reopens the drift issue.
  it("asks nothing of a repo that went quiet past the twelve-month line", () => {
    expect(kinds({}, meta(STALE))).toEqual([]);
  });

  it("asks nothing of an entry whose note or lifecycle already explains it", () => {
    expect(kinds({ note: "Archived; X for new work." }, meta({ archived: true }))).toEqual([]);
    expect(kinds({ lifecycle: "historical" }, meta(STALE))).toEqual([]);
  });

  // google/automl was archived upstream while its note said "research code,
  // not a supported library", and any note at all silenced the finding.
  it("reports an archived repo whose note does not say so", () => {
    expect(kinds({ note: "Research code, not a supported library." }, meta({ archived: true }))).toEqual(["archived"]);
  });

  // A historical entry is listed for what it was, so archiving changes nothing for the reader.
  it("asks nothing of an archived repo the curator marked historical", () => {
    expect(kinds({ lifecycle: "historical", note: "Reference benchmark." }, meta({ archived: true }))).toEqual([]);
  });

  // A note explains the project's state, not its slug, so it never silences a rename.
  it("reports a rename even when the entry carries a note", () => {
    expect(kinds({ note: "Archived." }, meta({ nameWithOwner: "o/new", archived: true }))).toEqual(["renamed"]);
  });
});

describe("starResetFinding", () => {
  const reset = [
    { date: "2026-11-16", stars: 22324 },
    { date: "2026-12-07", stars: 6 },
  ];

  // The card shows 6 stars for one of the most used inference runtimes;
  // without a note the reader takes that for its adoption.
  it("asks for a note when the stars restarted and the entry does not say so", () => {
    expect(starResetFinding("Cat / Tool", "o/r", undefined, reset)?.detail).toBe(
      "o/r fell from 22324 stars (2026-11-16) to 6 (2026-12-07): GitHub drops a repo's stars when it goes private; say so in the note",
    );
  });

  it("asks nothing once the note mentions the stars", () => {
    expect(starResetFinding("Cat / Tool", "o/r", "GitHub dropped its stars when it went private.", reset)).toBeNull();
  });

  it("asks nothing of a series without a reset", () => {
    expect(starResetFinding("Cat / Tool", "o/r", undefined, [{ date: "2026-12-07", stars: 6 }])).toBeNull();
  });
});

describe("starHistoryFinding", () => {
  const window = (net: number) => ({ from: "2026-09-28", to: "2026-10-28", net });

  // Removals only pull the net figure down, so net below given is normal:
  // across the catalog on 2026-10-28 it was a median 0.89 of it.
  it("accepts a net change at or below the stars GitHub records as given", () => {
    expect(starHistoryFinding("Cat / R", "o/r", window(125), 144)).toBeNull();
    expect(starHistoryFinding("Cat / R", "o/r", window(-40), 12)).toBeNull();
  });

  it("absorbs a few stars of day-boundary slack", () => {
    expect(starHistoryFinding("Cat / R", "o/r", window(13), 10)).toBeNull();
    expect(starHistoryFinding("Cat / R", "o/r", window(1020), 1000)).toBeNull();
  });

  it("flags a net change GitHub's history cannot account for", () => {
    const finding = starHistoryFinding("Cat / R", "o/r", window(500), 111);
    expect(finding?.kind).toBe("star-history");
    expect(finding?.detail).toMatch(/\+500 stars from 2026-09-28 to 2026-10-28.*only 111/);
  });

  it("renders under its own heading", () => {
    const finding = starHistoryFinding("Cat / R", "o/r", window(500), 111);
    expect(renderAuditReport(finding ? [finding] : [])).toContain(
      "### Our star counts disagree with GitHub's star history (1)",
    );
  });
});
