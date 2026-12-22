import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { categoryPage, injectBrowse, llmsTxt, sitemap, slug } from "../generator/pages.ts";
import type { SiteData } from "../generator/site-data.ts";
import { logger } from "../utils/logger.ts";

export interface BuildSiteOptions {
  /** The dashboard's sources, with data.json already generated. */
  docsDir: string;
  /** Replaced on every build. */
  outDir: string;
}

/**
 * Assembles what GitHub Pages serves: docs/ as it is, plus the pages generated
 * from docs/data.json. Built at deploy time rather than committed, because
 * every one of these files changes every week and none is worth reviewing.
 */
export function runBuildSiteCommand({ docsDir, outDir }: BuildSiteOptions): void {
  const data = JSON.parse(readFileSync(resolve(docsDir, "data.json"), "utf-8")) as SiteData;

  rmSync(outDir, { recursive: true, force: true });
  cpSync(docsDir, outDir, { recursive: true });

  for (const category of data.categories) {
    const dir = resolve(outDir, slug(category.name));
    // Not recursive: a category that slugs to an existing folder ("assets")
    // or to another category must fail here, not overwrite it.
    mkdirSync(dir);
    writeFileSync(resolve(dir, "index.html"), categoryPage(category, data));
  }
  writeFileSync(
    resolve(outDir, "index.html"),
    injectBrowse(readFileSync(resolve(docsDir, "index.html"), "utf-8"), data),
  );
  writeFileSync(resolve(outDir, "sitemap.xml"), sitemap(data));
  writeFileSync(resolve(outDir, "llms.txt"), llmsTxt(data));
  logger.info(`Built ${data.categories.length} category pages, sitemap.xml and llms.txt into ${outDir}`);
}
