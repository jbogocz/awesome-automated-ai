import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { runBuildSiteCommand } from "../../src/commands/build-site.ts";

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "build-site-test-"));
});
afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

const category = (name: string) => ({ name, section: "S", description: "D.", entries: [] });

function docs(categories: unknown[]): string {
  const docsDir = join(dir, "docs");
  mkdirSync(join(docsDir, "assets"), { recursive: true });
  writeFileSync(join(docsDir, "index.html"), "<main><!-- build:browse --></main>");
  writeFileSync(join(docsDir, "data.json"), JSON.stringify({ generated: "", dataAsOf: "2026-12-21", categories }));
  return docsDir;
}

describe("runBuildSiteCommand", () => {
  it("keeps the dashboard's files and drops what an earlier build left behind", () => {
    const outDir = join(dir, "dist");
    mkdirSync(join(outDir, "renamed-category"), { recursive: true });
    runBuildSiteCommand({ docsDir: docs([category("One")]), outDir });
    expect(existsSync(join(outDir, "data.json"))).toBe(true);
    expect(existsSync(join(outDir, "one/index.html"))).toBe(true);
    expect(existsSync(join(outDir, "sitemap.xml"))).toBe(true);
    expect(existsSync(join(outDir, "llms.txt"))).toBe(true);
    expect(existsSync(join(outDir, "renamed-category"))).toBe(false);
  });

  it("refuses a category whose address is taken", () => {
    expect(() => runBuildSiteCommand({ docsDir: docs([category("Assets")]), outDir: join(dir, "dist") })).toThrow(
      /EEXIST/,
    );
  });

  // The marker lives in a hand-edited file; the unit tests use their own copy.
  it("finds the marker in the real dashboard page", () => {
    const html = readFileSync(resolve(import.meta.dirname, "../../docs/index.html"), "utf-8");
    expect(html.split("<!-- build:browse -->")).toHaveLength(2);
  });
});
