import { describe, expect, it } from "vitest";
import { applyTransfer, canonicalSlugs } from "../../src/commands/follow-transfers.ts";
import type { LatestRepo } from "../../src/store/latest.ts";

const YAML = `categories:
- name: Agent Frameworks
  entries:
  - name: Hindsight
    repo: vectorize-io/hindsight
    description: Agent memory engine.
  - name: Other
    repo: o/r
`;

const record = { date: "2026-12-07", id: 1086419061, stars: 65345 } as LatestRepo;

describe("canonicalSlugs", () => {
  // Hindsight moved from vectorize-io to hindsightai on 2026-12-07; GitHub
  // served the old slug through a redirect, so only nameWithOwner told.
  it("returns the repos GitHub answers for under another slug", () => {
    const resp = { data: { r0: { nameWithOwner: "hindsightai/hindsight" }, r1: { nameWithOwner: "o/r" } } };
    expect(canonicalSlugs(["vectorize-io/hindsight", "o/r"], resp)).toEqual(
      new Map([["vectorize-io/hindsight", "hindsightai/hindsight"]]),
    );
  });

  it("skips repos GitHub did not answer for", () => {
    const resp = { data: { r0: null }, errors: [{ path: ["r0"], message: "Could not resolve" }] };
    expect(canonicalSlugs(["gone/repo"], resp)).toEqual(new Map());
  });
});

describe("applyTransfer", () => {
  it("rewrites the entry's slug and moves its last measurement", () => {
    const latest = { "vectorize-io/hindsight": record };
    const yaml = applyTransfer(YAML, latest, "vectorize-io/hindsight", "hindsightai/hindsight");
    expect(yaml).toBe(YAML.replace("repo: vectorize-io/hindsight", "repo: hindsightai/hindsight"));
    expect(latest).toEqual({ "hindsightai/hindsight": record });
  });

  // Two entries for one repo would publish it twice; a person decides.
  it("leaves both files alone when the new slug is already listed", () => {
    const latest = { "vectorize-io/hindsight": record };
    expect(applyTransfer(YAML, latest, "vectorize-io/hindsight", "o/r")).toBeNull();
    expect(latest).toEqual({ "vectorize-io/hindsight": record });
  });

  it("follows a change of case alone", () => {
    expect(applyTransfer(YAML, {}, "o/r", "o/R")).toBe(YAML.replace("repo: o/r", "repo: o/R"));
  });

  it("leaves both files alone when the old slug is not exactly one entry", () => {
    expect(applyTransfer(YAML, {}, "missing/repo", "new/repo")).toBeNull();
  });

  // A canonical slug comes from GitHub, but it is written into YAML: anything
  // outside GitHub's slug alphabet is refused rather than escaped.
  it("refuses a slug outside GitHub's alphabet", () => {
    expect(applyTransfer(YAML, {}, "vectorize-io/hindsight", "evil/x\n    note: hi")).toBeNull();
  });
});
