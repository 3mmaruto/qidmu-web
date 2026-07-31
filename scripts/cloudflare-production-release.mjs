import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const PRODUCTION_TARGET = "cloudflare-production";
const CONFIRMATION_PHRASE = "DEPLOY QIDMU.COM";
const mode = process.argv[2];

function fail(message) {
  console.error(`Release guard: ${message}`);
  process.exit(1);
}

if (process.argv.length !== 3 || !["--dry-run", "--deploy"].includes(mode)) {
  fail("choose exactly one mode: --dry-run or --deploy");
}

if (process.env.QIDMU_RELEASE_TARGET !== PRODUCTION_TARGET) {
  fail(`QIDMU_RELEASE_TARGET must equal ${PRODUCTION_TARGET}`);
}

let builtWorkerConfig;

try {
  builtWorkerConfig = JSON.parse(
    readFileSync("dist/server/wrangler.json", "utf8"),
  );
} catch {
  fail("build output is missing; run the production-target build first");
}

const builtConfigPath = String(builtWorkerConfig.userConfigPath ?? "").replace(
  /\\/g,
  "/",
);
const productionRoutes = builtWorkerConfig.routes ?? [];
const hasExactProductionRoutes =
  productionRoutes.length === 2 &&
  productionRoutes.some(
    (route) => route.pattern === "qidmu.com" && route.custom_domain === true,
  ) &&
  productionRoutes.some(
    (route) =>
      route.pattern === "www.qidmu.com" && route.custom_domain === true,
  );

if (
  builtWorkerConfig.topLevelName !== "qidmu-web" ||
  !builtConfigPath.endsWith("/wrangler.production.jsonc") ||
  builtWorkerConfig.compatibility_date !== "2026-07-31" ||
  !builtWorkerConfig.compatibility_flags?.includes("nodejs_compat") ||
  builtWorkerConfig.workers_dev !== false ||
  builtWorkerConfig.preview_urls !== false ||
  builtWorkerConfig.observability?.enabled !== true ||
  !hasExactProductionRoutes
) {
  fail("build output was not created from the guarded production configuration");
}

if (mode === "--deploy") {
  if (process.env.GITHUB_ACTIONS !== "true") {
    fail("a production deployment may run only inside GitHub Actions");
  }

  if (process.env.GITHUB_REF !== "refs/heads/main") {
    fail("a production deployment requires refs/heads/main");
  }

  if (process.env.NEXT_PUBLIC_SITE_STAGE !== "public") {
    fail("NEXT_PUBLIC_SITE_STAGE must equal public");
  }

  if (process.env.QIDMU_RELEASE_CONFIRMATION !== CONFIRMATION_PHRASE) {
    fail(`confirmation must exactly equal ${CONFIRMATION_PHRASE}`);
  }

  const releaseCommit = process.env.QIDMU_RELEASE_COMMIT ?? "";
  const workflowCommit = process.env.GITHUB_SHA ?? "";

  if (!/^[0-9a-f]{40}$/i.test(releaseCommit)) {
    fail("QIDMU_RELEASE_COMMIT must be a complete 40-character commit SHA");
  }

  if (releaseCommit.toLowerCase() !== workflowCommit.toLowerCase()) {
    fail("the requested release commit must equal the checked-out workflow commit");
  }

  for (const secretName of ["CLOUDFLARE_API_TOKEN", "CLOUDFLARE_ACCOUNT_ID"]) {
    if (!process.env[secretName]) {
      fail(`${secretName} is missing`);
    }
  }
}

const wranglerArguments = [
  "node_modules/wrangler/bin/wrangler.js",
  "deploy",
];

if (mode === "--dry-run") {
  wranglerArguments.push(
    "--dry-run",
    "--outdir",
    ".wrangler/production-dry-run",
  );
}

const result = spawnSync(process.execPath, wranglerArguments, {
  env: process.env,
  stdio: "inherit",
  shell: false,
});

if (result.error) {
  fail(result.error.message);
}

process.exit(result.status ?? 1);
