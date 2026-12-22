import { STALE_MONTHS } from "../constants.ts";
import { escapeHtml, formatDateMonth } from "./formatters.ts";
import type { SiteData } from "./site-data.ts";

/**
 * The static half of the site: one page per category, the sitemap and
 * llms.txt. The dashboard renders everything in the browser, so its HTML names
 * no tool at all, and a search for the project's own name returned a third
 * party's summary of it instead (2026-12-22). These pages say the same things
 * as plain HTML, at an address of their own.
 *
 * Built from docs/data.json, the document the dashboard reads, so the two
 * cannot disagree. Pure functions; src/commands/build-site.ts writes the files.
 */

export const SITE_URL = "https://jbogocz.github.io/awesome-automated-ai/";
const REPO_URL = "https://github.com/jbogocz/awesome-automated-ai";
const SITE_NAME = "Awesome Automated AI/ML";
/** Where docs/index.html takes the category links; see injectBrowse. */
export const BROWSE_MARKER = "<!-- build:browse -->";

type SiteCategory = SiteData["categories"][number];
type SiteEntry = SiteCategory["entries"][number];

/** Same slug docs/lib.js puts in the dashboard's #cat= links. */
export function slug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const pageUrl = (category: { name: string }): string => `${SITE_URL}${slug(category.name)}/`;

/** JSON inside a <script>: "<" escaped, so no value can close the element. */
const jsonLd = (value: unknown): string =>
  `<script type="application/ld+json">${JSON.stringify(value).replace(/</g, "\\u003c")}</script>`;

const byScore = (a: SiteEntry, b: SiteEntry): number => (b.score ?? 0) - (a.score ?? 0);

/** The README's three groups: ranked, retired, and entries without a repository. */
export function groupEntries(entries: SiteEntry[]): { ranked: SiteEntry[]; retired: SiteEntry[]; other: SiteEntry[] } {
  const repos = entries.filter((e) => !e.external);
  return {
    ranked: repos.filter((e) => e.bucket === "live" || e.bucket === null).sort(byScore),
    retired: repos.filter((e) => e.bucket === "deprecated" || e.bucket === "historical").sort(byScore),
    other: entries.filter((e) => e.external),
  };
}

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

/** The first names a reader would look for: the ranking's top, else whatever the category lists. */
function leaders(category: SiteCategory, limit = 3): string[] {
  const { ranked, other } = groupEntries(category.entries);
  return (ranked.length > 0 ? ranked : other).slice(0, limit).map((e) => e.name);
}

const STATUS_LABEL = { active: "Active", quiet: "Quiet", dead: "Retired" } as const;

function facts(e: SiteEntry): [string, string][] {
  if (e.external) {
    return (
      [
        ["Vendor", e.vendor],
        ["Pricing", e.pricing],
        ["Authors", e.authors],
        ["Venue", e.venue],
        ["Year", e.year === undefined ? undefined : String(e.year)],
      ] as [string, string | undefined][]
    ).filter((f): f is [string, string] => Boolean(f[1]));
  }
  if (e.status === null) return [["Stats", "pending the next weekly run"]];
  const out: [string, string][] = [
    ["Status", e.archived ? "Archived" : STATUS_LABEL[e.status]],
    ["Score", `${e.score ?? 0}/100`],
    ["Stars", (e.stars ?? 0).toLocaleString("en-US")],
  ];
  if (e.trend !== null && e.trend !== 0 && e.trendDays) {
    out.push([`Last ${e.trendDays} days`, `${e.trend > 0 ? "+" : ""}${e.trend.toLocaleString("en-US")}`]);
  }
  if (e.license) out.push(["License", e.license]);
  if (e.lastCommit) out.push(["Last commit", formatDateMonth(e.lastCommit)]);
  if (e.lastRelease) out.push(["Last release", formatDateMonth(e.lastRelease)]);
  if (e.stale) out.push(["Measured", e.stale]);
  return out;
}

function entryHtml(e: SiteEntry): string {
  const rows = facts(e)
    .map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`)
    .join("");
  return `<li class="tool" id="${slug(e.name)}">
<h3 class="tool__name"><a href="${escapeHtml(e.url)}">${escapeHtml(e.name)}</a></h3>
${e.tagline ? `<p class="tool__tagline">${escapeHtml(e.tagline)}</p>\n` : ""}<p class="tool__desc">${escapeHtml(e.description)}</p>
${e.note ? `<p class="tool__note">${escapeHtml(e.note)}</p>\n` : ""}${rows ? `<dl class="tool__facts">${rows}</dl>\n` : ""}</li>`;
}

function section(title: string, intro: string, entries: SiteEntry[], ordered: boolean): string {
  if (entries.length === 0) return "";
  const tag = ordered ? "ol" : "ul";
  return `<section>
<h2>${escapeHtml(title)}</h2>
<p class="page__intro">${escapeHtml(intro)}</p>
<${tag} class="tools">
${entries.map(entryHtml).join("\n")}
</${tag}>
</section>`;
}

/** Papers and lists read differently from vendor products, though none of them has a repository to measure. */
function otherTitle(entries: SiteEntry[]): string {
  if (entries.every((e) => e.vendor)) return "Commercial platforms";
  if (entries.every((e) => e.authors)) return "Papers";
  return "More resources";
}

/**
 * Stamps the theme before first paint, as docs/index.html does: styles.css
 * keys its light tokens on this attribute alone.
 */
const THEME_SCRIPT = `<script>(() => { let saved = null; try { saved = localStorage.getItem("theme"); } catch {} document.documentElement.dataset.theme = saved === "light" || saved === "dark" ? saved : matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"; })();</script>`;

export function categoryPage(category: SiteCategory, data: SiteData): string {
  const { ranked, retired, other } = groupEntries(category.entries);
  const active = ranked.filter((e) => e.status === "active").length;
  const url = pageUrl(category);
  const names = leaders(category);
  const title = `${category.name}: ${ranked.length > 0 ? "ranked list, updated weekly" : "curated list"} | ${SITE_NAME}`;
  const description = `${category.description} ${ranked.length > 0 ? "Top ranked" : "Includes"}: ${names.join(", ")}.`;
  const siblings = data.categories.filter((c) => c.section === category.section && c.name !== category.name);
  const summary = [
    count(category.entries.length, "entry", "entries"),
    ...(ranked.length > 0 ? [`${active} actively maintained`] : []),
    ...(data.dataAsOf ? [`measured ${data.dataAsOf}`] : []),
  ].join(" · ");

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: category.name,
        description: category.description,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
        ...(data.dataAsOf ? { dateModified: data.dataAsOf } : {}),
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: category.entries.length,
          itemListElement: [...ranked, ...retired, ...other].map((e, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: e.name,
            url: `${url}#${slug(e.name)}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: category.name, item: url },
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<meta name="color-scheme" content="dark light">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/svg+xml" href="../assets/favicon.svg">
<link rel="alternate" type="application/atom+xml" title="Weekly changes" href="${REPO_URL}/releases.atom">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:title" content="${escapeHtml(category.name)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE_URL}assets/social-preview-1280x640.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="../styles.css">
<link rel="stylesheet" href="../page.css">
${THEME_SCRIPT}
${jsonLd(ld)}
</head>
<body class="page">
<header class="page__top"><a href="../">${SITE_NAME}</a><a href="${REPO_URL}">GitHub</a></header>
<main>
<p class="page__section">${escapeHtml(category.section)}</p>
<h1>${escapeHtml(category.name)}</h1>
<p class="page__desc">${escapeHtml(category.description)}</p>
<p class="page__meta">${escapeHtml(summary)}</p>
<p class="page__cta"><a href="../#cat=${slug(category.name)}">Filter and sort these in the interactive catalog</a></p>
${[
  section(
    "Ranking",
    "Ordered by quality score: stars 50%, 30-day star trend 25%, maintenance 15%, license 10%. Rebuilt every week from GitHub data.",
    ranked,
    true,
  ),
  section(otherTitle(other), "Not ranked: there is no public repository to measure.", other, false),
  section(
    "No longer maintained",
    `Archived upstream, retired, or silent for ${STALE_MONTHS}+ months. Listed so you can recognise them, not as a recommendation.`,
    retired,
    false,
  ),
]
  .filter(Boolean)
  .join("\n")}
${
  siblings.length > 0
    ? `<nav class="page__more" aria-label="Related categories"><h2>More in ${escapeHtml(category.section)}</h2>
<ul>${siblings.map((c) => `<li><a href="../${slug(c.name)}/">${escapeHtml(c.name)}</a></li>`).join("")}</ul></nav>`
    : ""
}
</main>
<footer class="page__foot"><p>List content is in the public domain (CC0). Missing a tool or found a mistake? <a href="${REPO_URL}/blob/main/CONTRIBUTING.md">Suggest a change</a>.</p></footer>
</body>
</html>
`;
}

/** Links to every category page for the dashboard's HTML, grouped by section, plus the same list as JSON-LD. */
export function injectBrowse(indexHtml: string, data: SiteData): string {
  if (indexHtml.split(BROWSE_MARKER).length !== 2) {
    throw new Error(`docs/index.html must contain "${BROWSE_MARKER}" exactly once`);
  }
  const sections = [...new Set(data.categories.map((c) => c.section))];
  const groups = sections.map((name) => {
    const links = data.categories
      .filter((c) => c.section === name)
      .map((c) => `<li><a href="./${slug(c.name)}/">${escapeHtml(c.name)}</a></li>`);
    return `<div><h3>${escapeHtml(name)}</h3><ul>${links.join("")}</ul></div>`;
  });
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: SITE_NAME,
    url: SITE_URL,
    numberOfItems: data.categories.length,
    itemListElement: data.categories.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: pageUrl(c),
    })),
  };
  const html = `<nav class="browse" aria-label="Category pages">
<h2>Browse by category</h2>
<div class="browse__groups">${groups.join("")}</div>
</nav>
${jsonLd(ld)}`;
  // A function, because "$&" in a plain replacement string would be expanded.
  return indexHtml.replace(BROWSE_MARKER, () => html);
}

export function sitemap(data: SiteData): string {
  const lastmod = data.dataAsOf ? `<lastmod>${data.dataAsOf}</lastmod>` : "";
  const urls = [SITE_URL, ...data.categories.map(pageUrl)].map((u) => `<url><loc>${u}</loc>${lastmod}</url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
}

/** https://llmstxt.org: what the site holds and where, for a model reading it. */
export function llmsTxt(data: SiteData): string {
  const entries = data.categories.reduce((n, c) => n + c.entries.length, 0);
  const lines = data.categories.map(
    (c) =>
      `- [${c.name}](${pageUrl(c)}): ${c.description} ${count(c.entries.length, "entry", "entries")}, led by ${leaders(c).join(", ")}.`,
  );
  return `# ${SITE_NAME}

> A curated catalog of ${entries} tools, platforms and papers for automating AI and machine learning, in ${data.categories.length} categories. Rebuilt weekly from GitHub data${data.dataAsOf ? `; last measured ${data.dataAsOf}` : ""}.

Repositories are ranked within their category by a quality score from 0 to 100: stars 50%, 30-day star trend 25%, maintenance 15%, license 10%. A project that is archived or silent for ${STALE_MONTHS}+ months is marked as no longer maintained.

## Categories

${lines.join("\n")}

## Data

- [data.json](${SITE_URL}data.json): every entry with its stars, trend, score, license, last commit, last release and maintenance status.
- [README](${REPO_URL}#readme): the full list on one page.
- [Weekly changes](${REPO_URL}/releases): what was added, retired and gaining stars each week.
`;
}
