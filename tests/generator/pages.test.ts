import { describe, expect, it } from "vitest";
import {
  BROWSE_MARKER,
  categoryPage,
  groupEntries,
  injectBrowse,
  llmsTxt,
  SITE_URL,
  sitemap,
  slug,
} from "../../src/generator/pages.ts";
import type { SiteData } from "../../src/generator/site-data.ts";

type Entry = SiteData["categories"][number]["entries"][number];

const entry = (over: Partial<Entry>): Entry => ({
  name: "Tool",
  repo: "o/tool",
  url: "https://github.com/o/tool",
  description: "Does a thing.",
  tagline: "A thing",
  note: "",
  stars: 1234,
  trend: 31,
  trendDays: 28,
  score: 50,
  license: "MIT",
  lastCommit: "2026-12-01T00:00:00Z",
  lastRelease: null,
  archived: false,
  status: "active",
  bucket: "live",
  tags: [],
  external: false,
  ...over,
});

const paper = entry({
  name: "Paper",
  repo: "",
  url: "https://arxiv.org/abs/1",
  external: true,
  status: null,
  bucket: null,
  stars: null,
  score: null,
  authors: "A. Author",
  year: 2026,
});

const data: SiteData = {
  generated: "2026-12-22T00:00:00.000Z",
  dataAsOf: "2026-12-21",
  categories: [
    {
      name: "Safety & Evals",
      section: "Build",
      description: "Tools for <safe> AI.",
      entries: [
        entry({ name: "Low", score: 10 }),
        entry({ name: "Gone", score: 0, archived: true, status: "dead", bucket: "deprecated", note: "Archived." }),
        entry({ name: "High", score: 90 }),
        paper,
      ],
    },
    { name: "Other", section: "Build", description: "Others.", entries: [entry({ name: "Solo" })] },
  ],
};
const [safety] = data.categories as [SiteData["categories"][number]];
const page = categoryPage(safety, data);

/** Every JSON-LD block of a document, parsed. */
const jsonLd = (html: string): unknown[] =>
  [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1] ?? ""));

describe("groupEntries", () => {
  it("ranks live repositories by score and keeps retired and unmeasured entries apart", () => {
    const { ranked, retired, other } = groupEntries(safety.entries);
    expect(ranked.map((e) => e.name)).toEqual(["High", "Low"]);
    expect(retired.map((e) => e.name)).toEqual(["Gone"]);
    expect(other.map((e) => e.name)).toEqual(["Paper"]);
  });
});

describe("categoryPage", () => {
  // The point of the page: the dashboard's HTML named no tool at all.
  it("names every entry of the category in plain HTML", () => {
    for (const e of safety.entries) expect(page).toContain(`>${e.name}</a></h3>`);
  });

  it("carries its own address as canonical, and says when the data was measured", () => {
    expect(page).toContain(`<link rel="canonical" href="${SITE_URL}safety-evals/">`);
    expect(page).toContain("measured 2026-12-21");
  });

  it("shows each measured figure with the window it covers", () => {
    expect(page).toContain("<dt>Stars</dt><dd>1,234</dd>");
    expect(page).toContain("<dt>Last 28 days</dt><dd>+31</dd>");
  });

  it("links the other categories of its section, not itself", () => {
    expect(page).toContain('<a href="../other/">Other</a>');
    expect(page).not.toContain('href="../safety-evals/"');
  });

  it("escapes curated text", () => {
    expect(page).toContain("Tools for &lt;safe&gt; AI.");
    expect(page).not.toContain("<safe>");
  });

  it("does not let a value close the JSON-LD script", () => {
    const hostile = { ...safety, description: "</script><script>alert(1)</script>" };
    const html = categoryPage(hostile, data);
    expect(html).not.toContain("<script>alert(1)");
    expect(jsonLd(html)).toHaveLength(1);
  });

  it("claims no ranking for a category that has nothing to measure", () => {
    const html = categoryPage({ ...safety, entries: [paper] }, data);
    expect(html).toContain("curated list | ");
    expect(html).not.toContain("<h2>Ranking</h2>");
    expect(html).toContain("<h2>Papers</h2>");
  });
});

describe("injectBrowse", () => {
  it("links every category page from the dashboard's HTML", () => {
    const html = injectBrowse(`<main>${BROWSE_MARKER}</main>`, data);
    expect(html).toContain('<a href="./safety-evals/">Safety &amp; Evals</a>');
    expect(html).toContain('<a href="./other/">Other</a>');
    expect(jsonLd(html)).toHaveLength(1);
  });

  it("fails when the marker is gone, instead of publishing a page without links", () => {
    expect(() => injectBrowse("<main></main>", data)).toThrow(BROWSE_MARKER);
  });
});

describe("sitemap and llms.txt", () => {
  it("list the dashboard and every category page", () => {
    const xml = sitemap(data);
    for (const url of [SITE_URL, `${SITE_URL}safety-evals/`, `${SITE_URL}other/`]) {
      expect(xml).toContain(`<loc>${url}</loc><lastmod>2026-12-21</lastmod>`);
    }
    expect(llmsTxt(data)).toContain(`- [Safety & Evals](${SITE_URL}safety-evals/): `);
  });
});

describe("slug", () => {
  it("matches the dashboard's category ids", () => {
    expect(slug("MLOps and Experiment Tracking")).toBe("mlops-and-experiment-tracking");
  });
});
