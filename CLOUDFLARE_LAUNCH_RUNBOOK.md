# QIDMU Cloudflare launch runbook

Status: prepared, not launched

Canonical domain: `https://qidmu.com`

Architecture: GitHub repository + guarded GitHub Actions → Cloudflare Worker custom domains → `qidmu.com`

`qidmu.com` was purchased through Cloudflare on 31 July 2026. This repository
contains no account, billing, payment, contact, token, or zone identifiers.

## Current safety state

- `NEXT_PUBLIC_SITE_STAGE=local` remains the default.
- GitHub Pages is disabled and must remain disabled.
- No Cloudflare Worker, Pages project, Sites deployment, preview URL, custom
  domain, or DNS record was created by this change.
- `wrangler.jsonc` has no routes and supports packaging checks only.
- `wrangler.production.jsonc` is dormant because normal commands do not select
  it. The production wrapper requires the exact release target
  `QIDMU_RELEASE_TARGET=cloudflare-production`.
- The production workflow has only `workflow_dispatch`; it has no push, pull
  request, schedule, or reusable-workflow trigger.

## One-time founder setup

Complete these only after an explicit public-launch decision:

1. Confirm the Cloudflare account and zone that own `qidmu.com`.
2. In GitHub, create an environment named exactly `production`.
3. Protect that environment with required reviewer approval and prevent
   unreviewed deployment where the repository plan permits it.
4. Create a least-privilege Cloudflare API token scoped to the owning account,
   the QIDMU Worker, and the `qidmu.com` zone permissions required for Worker
   deployment and custom-domain routing.
5. Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as secrets of the
   `production` environment, not as repository variables and never in a file.
6. Confirm `main` is protected and that the intended release commit has passed
   CI. Do not enable GitHub Pages or add a Pages `CNAME`.

The workflow fails before deployment when the environment, approvals, secrets,
branch, commit, target, or confirmation is missing or incorrect.

## Release preparation

1. Freeze the intended release on `main` and record its complete 40-character
   commit SHA.
2. Confirm CI passed install, lint, build, Vinext check, and the Wrangler
   production dry-run for that commit.
3. Review `wrangler.production.jsonc`: it must still contain only the Worker
   name, current compatibility date, `nodejs_compat`, disabled `workers_dev` and
   preview URLs, observability, assets/images bindings, and the two exact custom
   domains. It must contain no IDs or secrets.
4. Confirm public metadata, robots, sitemap, legal content, language behavior,
   analytics decision, and launch communications are approved.
5. Confirm a known-good prior production commit is recorded for rollback.

## Manual release

1. Open GitHub Actions → **Production release**.
2. Select `main`. Any other workflow ref will fail.
3. Enter the exact 40-character SHA currently at `origin/main`.
4. Enter the exact confirmation phrase `DEPLOY QIDMU.COM`.
5. Approve the protected `production` environment when GitHub requests the
   founder/reviewer gate.
6. Observe every pre-deploy step. The workflow installs dependencies, lints,
   builds with public-stage metadata, runs `vinext check`, and performs a
   Wrangler dry-run before its only deployment step.
7. If any value or check is unexpected, reject or cancel the environment gate.

Do not run `wrangler deploy` directly. The guarded workflow is the production
release path.

## Post-release verification

Verify from an independent network and browser:

1. `https://qidmu.com/` returns the expected release over a valid TLS
   certificate.
2. `https://www.qidmu.com/<path>?<query>` returns HTTP 308 to the matching
   `https://qidmu.com/<path>?<query>` URL.
3. No `workers.dev`, `pages.dev`, GitHub Pages, or Sites URL is advertised.
4. Canonical metadata resolves to `https://qidmu.com`; public robots and the
   sitemap are present only in the public build.
5. `/message`, `/origin`, `/systems`, key navigation, language switching,
   Arabic RTL behavior, Ugaritic LTR isolation, keyboard focus, reduced motion,
   and responsive layouts work without console errors.
6. Open Graph/Twitter imagery, structured data, source links, 404s, and the
   apex/`www` behavior are correct.
7. Check Worker observability for exceptions, error rate, and unexpected route
   traffic during the first 15 minutes and again after one hour.

Record the release SHA, workflow run URL, verification timestamp, and any
exceptions without copying secrets or personal data into the record.

## Rollback

If the release is unhealthy:

1. Stop announcements and record the failing release SHA and symptoms.
2. If Cloudflare's version rollback is available and the previous Worker
   version is known-good, the founder may restore that version immediately in
   the Cloudflare dashboard while preserving the custom domains.
3. Otherwise, revert the offending change through a reviewed pull request so
   the rollback commit becomes the exact head of `main`, wait for CI, then run
   the guarded production workflow with that new full SHA.
4. Do not bypass the workflow guard by deploying an older detached SHA that is
   no longer at `origin/main`.
5. Re-run every post-release verification, then document the incident and the
   final active SHA.

If domain routing itself is the fault, remove or restore custom-domain routing
only through a founder-authorized Cloudflare change. Do not alter unrelated DNS
records, especially mail or verification records.
