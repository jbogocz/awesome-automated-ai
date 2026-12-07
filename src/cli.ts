import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { defaultAuditOptions, renderAuditReport, runAuditCommand } from "./commands/audit.ts";
import { defaultCheckLinksOptions, runCheckLinksCommand } from "./commands/check-links.ts";
import { runDiscoverCommand } from "./commands/discover.ts";
import { runFollowTransfersCommand } from "./commands/follow-transfers.ts";
import { runGenerateCommand } from "./commands/generate.ts";
import { runReclassifyCommand } from "./commands/reclassify.ts";
import { runRefreshTagsCommand } from "./commands/refresh-tags.ts";
import { runValidateCommand } from "./commands/validate.ts";
import { defaultDataPaths } from "./store/paths.ts";
import { logger } from "./utils/logger.ts";
import { emitReport } from "./utils/report.ts";

const ROOT = resolve(import.meta.dirname, "..");
const PROJECTS_YAML = resolve(ROOT, "projects.yaml");
const HEADER_MD = resolve(ROOT, "templates/header.md");
const FOOTER_MD = resolve(ROOT, "templates/footer.md");
const README_MD = resolve(ROOT, "README.md");
const RECLASSIFY_REPORT = resolve(ROOT, "data/reclassify-report.md");

const USAGE =
  "Usage: node src/cli.ts <discover|follow-transfers|generate|refresh-tags|reclassify|validate|check-links|audit> [--dry-run] [--limit=N] [--report=FILE] [--outages=FILE] [--no-fetch] [--strict] [--verbose]";

function usage(): never {
  logger.error(USAGE);
  process.exit(1);
}

/** A positive integer or nothing: the value goes straight into a slice, where NaN means none and -1 all but one. */
function parseLimit(value: string): number {
  if (!/^[1-9]\d*$/.test(value)) {
    logger.error(`--limit must be a positive integer, got "${value}"`);
    process.exit(1);
  }
  return Number(value);
}

async function main() {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2),
    allowPositionals: true,
    options: {
      "dry-run": { type: "boolean" },
      "no-fetch": { type: "boolean" },
      verbose: { type: "boolean" },
      limit: { type: "string" },
      report: { type: "string" },
      outages: { type: "string" },
      strict: { type: "boolean" },
    },
  });

  const command = positionals[0];
  const dryRun = values["dry-run"] ?? false;
  const noFetch = values["no-fetch"] ?? false;
  const verbose = values.verbose ?? false;
  const limit = values.limit !== undefined ? parseLimit(values.limit) : undefined;
  // Env var as well as a flag: `pnpm run <script> -- --report=X` forwards a
  // literal "--" into argv, and parseArgs treats everything after it as
  // positional, so the flag silently never arrives. An env var cannot be
  // swallowed by a package manager's argument handling, so that is what the
  // unattended workflow uses; the flag stays for running it by hand.
  const reportPath = values.report ?? process.env.DRIFT_REPORT;
  const strict = values.strict ?? false;

  if (verbose) {
    process.env.LOG_LEVEL = "debug";
  }

  try {
    switch (command) {
      case "audit": {
        const findings = await runAuditCommand(defaultAuditOptions(ROOT));
        const report = renderAuditReport(findings);
        if (report === "") {
          logger.info("No catalog drift found.");
        } else {
          logger.warn(`${findings.length} drift finding(s):`);
        }
        emitReport(report, reportPath);
        break;
      }
      case "check-links": {
        // Advisory by default: link rot appears with no code change, so a
        // scheduled run reports it rather than failing the pipeline. --strict
        // is for a deliberate pre-release check.
        const broken = await runCheckLinksCommand({
          ...defaultCheckLinksOptions(ROOT),
          reportRedirects: true,
          reportPath,
          // The weekly workflow keeps data/link-outages.json, so a host that is
          // down for one run is not filed as link rot. Env var for the same
          // reason as DRIFT_REPORT above.
          outagesPath: values.outages ?? process.env.LINK_OUTAGES,
        });
        if (strict && broken > 0) process.exit(1);
        break;
      }
      case "discover": {
        await runDiscoverCommand({ projectsYamlPath: PROJECTS_YAML, dryRun });
        break;
      }
      case "follow-transfers": {
        await runFollowTransfersCommand({ projectsYamlPath: PROJECTS_YAML, latestPath: defaultDataPaths().latestPath });
        break;
      }
      case "generate": {
        await runGenerateCommand({
          projectsYamlPath: PROJECTS_YAML,
          headerPath: HEADER_MD,
          footerPath: FOOTER_MD,
          readmePath: README_MD,
          noFetch,
        });
        break;
      }
      case "refresh-tags": {
        const apiKey = process.env.ANTHROPIC_API_KEY;
        if (!apiKey) {
          logger.error("ANTHROPIC_API_KEY env var is required for refresh-tags");
          process.exit(1);
        }
        await runRefreshTagsCommand({
          projectsYamlPath: PROJECTS_YAML,
          apiKey,
          dryRun,
          limit,
        });
        break;
      }
      case "reclassify": {
        const apiKey = process.env.ANTHROPIC_API_KEY;
        if (!apiKey) {
          logger.error("ANTHROPIC_API_KEY env var is required for reclassify");
          process.exit(1);
        }
        await runReclassifyCommand({
          projectsYamlPath: PROJECTS_YAML,
          reportPath: RECLASSIFY_REPORT,
          apiKey,
          limit,
        });
        break;
      }
      case "validate": {
        runValidateCommand({ projectsYamlPath: PROJECTS_YAML });
        break;
      }
      default: {
        usage();
      }
    }
  } catch (err) {
    logger.error(err instanceof Error ? (err.stack ?? err.message) : String(err));
    process.exit(1);
  }
}

await main();
