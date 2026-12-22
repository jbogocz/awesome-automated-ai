import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { defaultAuditOptions, renderAuditReport, runAuditCommand } from "./commands/audit.ts";
import { runBuildSiteCommand } from "./commands/build-site.ts";
import { defaultCheckLinksOptions, runCheckLinksCommand } from "./commands/check-links.ts";
import { runDigestCommand } from "./commands/digest.ts";
import { runFollowTransfersCommand } from "./commands/follow-transfers.ts";
import { runGenerateCommand } from "./commands/generate.ts";
import { runValidateCommand } from "./commands/validate.ts";
import { defaultDataPaths } from "./store/paths.ts";
import { logger } from "./utils/logger.ts";
import { emitReport } from "./utils/report.ts";

const ROOT = resolve(import.meta.dirname, "..");
const PROJECTS_YAML = resolve(ROOT, "projects.yaml");
const HEADER_MD = resolve(ROOT, "templates/header.md");
const FOOTER_MD = resolve(ROOT, "templates/footer.md");
const README_MD = resolve(ROOT, "README.md");

const USAGE =
  "Usage: node src/cli.ts <follow-transfers|generate|build-site|digest|validate|check-links|audit> [--out=FILE] [--report=FILE] [--outages=FILE] [--no-fetch] [--strict] [--verbose]";

function usage(): never {
  logger.error(USAGE);
  process.exit(1);
}

async function main() {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2),
    allowPositionals: true,
    options: {
      "no-fetch": { type: "boolean" },
      verbose: { type: "boolean" },
      out: { type: "string" },
      report: { type: "string" },
      outages: { type: "string" },
      strict: { type: "boolean" },
    },
  });

  const command = positionals[0];
  const noFetch = values["no-fetch"] ?? false;
  const verbose = values.verbose ?? false;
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
      case "build-site": {
        runBuildSiteCommand({ docsDir: resolve(ROOT, "docs"), outDir: resolve(ROOT, "dist") });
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
      case "digest": {
        runDigestCommand({ root: ROOT, outPath: values.out });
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
