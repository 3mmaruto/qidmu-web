# QIDMU digital architecture

Status: unpublished website build; source repository temporarily public
Revision: 0.4
Reviewed: 2026-07-31

## Principle

QIDMU should feel like a large, coherent institution without pretending to have
content or products that do not yet exist. Depth is created through real,
dedicated pages and progressive disclosure—not through a crowded top navigation
or empty placeholders.

The canonical company domain remains one authority until a destination has a
genuinely independent product, runtime, audience, or publishing system.

## Route map

| Route | Purpose | Primary evidence |
| --- | --- | --- |
| `/` | Founding overview | Company thesis and genesis image |
| `/company` | Definition and governance | Decision core and accountability |
| `/systems` | Capability and delivery | Product, agents, cloud, business stack |
| `/origin` | Historical and linguistic origin | Visible sources and fact/interpretation split |
| `/message` | Human Continuum message | Multilingual contemporary interpretation and sourced Ugaritic literary moment |
| `/work` | Evidence archive | Proof standard and indexed records |
| `/work/qidmu-founding-system` | Proof 0001 | Founding decisions, verified artifacts, release controls, and claim boundaries |
| `/identity` | Visual and verbal system | Wordmark, origin seal, monogram, palette, images |
| `/docs` | Living reference | Definitions, operating model, gates, release state |

Future routes are created only with substantive content:

- `/insights` after a repeatable editorial cadence exists
- `/contact` after official email and intake operations exist
- `/legal/*` before public collection of data or commercial transactions

The docs hub may later expand to `/docs/operating-model`,
`/docs/delivery-method`, `/docs/terminology`, and `/docs/changelog`.

## Navigation

- Desktop: fixed side rail, grouped into company and reference layers.
- Mobile: side drawer; no crowded horizontal link bar.
- Every destination is a real link and exposes `aria-current="page"`.
- Long reference pages use an internal table of contents.
- Search and command palettes remain deferred until content volume justifies
  them.

## Language architecture

Build 02 uses a persistent English/Arabic client switch for creative review.
Before public indexing, localization should move to first-class URLs:

- `/en/...`
- `/ar/...`
- `/` as `x-default` or a deliberate language entry

Each language route then receives its own `lang`, `dir`, title, description,
canonical URL, and reciprocal `hreflang`. The current switch is not the final
SEO localization architecture.

## Domain and subdomain plan

Keep the company authority consolidated at `qidmu.com`.

`qidmu.com` was purchased through Cloudflare on 31 July 2026. Purchase does not
mean launch: no custom domain is attached to a Worker, no production DNS change
has been made for this application, and the website remains unpublished.

| Destination | Initial location | Extract only when |
| --- | --- | --- |
| Company presence | `qidmu.com` | Never; this remains canonical |
| Identity | `/identity` | Do not extract |
| Docs | `/docs` | `docs.qidmu.com` has independent versioning/search/API reference |
| Product | — | `app.qidmu.com` has a real signed-in application |
| Public API | — | `api.qidmu.com` exposes an owned interface |
| Research | `/insights` or `/research` | `research.qidmu.com` has an independent program |
| Labs | — | `labs.qidmu.com` hosts bounded experiments |
| Status | — | `status.qidmu.com` runs an independent status service |
| Static assets | internal | `assets.qidmu.com` is needed as a CDN |

`www` and defensive domains should redirect to one canonical host rather than
serve duplicate copies.

## SEO and answer-engine foundation

The current build establishes:

- descriptive routes and unique page metadata
- one visible H1 and direct page definitions
- semantic HTML and crawlable internal links
- visible sources for historical claims
- `Organization` and `WebSite` structured data at public stage
- `Article` data for `/origin`
- `WebPage`, `Article`, and `BreadcrumbList` data for `/message`
- `CollectionPage` data for `/work` and `Article` plus `BreadcrumbList` for
  Proof 0001 at public stage
- `TechArticle` data for `/docs`
- conditional robots and sitemap behavior
- descriptive image alternatives near relevant text

The source-backed `/origin` page deliberately separates:

1. documented history;
2. documented linguistic meaning;
3. QIDMU’s contemporary interpretation.

This separation is more useful for search and answer engines than thin pages
manufactured around question variants. Technical SEO does not guarantee ranking
or citation.

Launch additions:

- first-class `/en` and `/ar` routes with `hreflang`
- final canonical domain
- `BreadcrumbList` per internal route
- Search Console and Bing verification
- measured analytics and referral attribution
- explicit crawler policy, including a separate decision for search discovery
  and model training crawlers

References:

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google structured data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Schema.org Organization](https://schema.org/Organization)

## Stealth-to-public switch

Three states are recognized:

1. `local` — no website deployment; `noindex`; empty sitemap.
2. `preview` — access-protected review; still `noindex`; no announcement.
3. `public` — owned canonical domain; indexable metadata; sitemap; launch.

`NEXT_PUBLIC_SITE_STAGE=public` must not be set until the launch gates in
`LAUNCH_STRATEGY.md` are complete. An obscure URL is not an access-control
mechanism.

## Visual system

Primary imagery:

1. `qidmu-genesis.png` — home / creation point
2. `qidmu-origin.png` — origin / language becomes system

The third social composition remains an Open Graph asset rather than a primary
editorial image. `qidmu-east-horizon.png` is explicitly labeled as a visual
interpretation on the origin page.

Signature system:

- `QIDMU` — international wordmark
- `𐎖𐎄𐎎` — full origin seal
- `𐎖` — compact monogram and product stamp

Portable SVG outlines live in `public/brand/`; their usage rules live beside
them.

## Runtime and source control

- App runtime: Next-compatible Vinext build targeting a Cloudflare Worker.
- GitHub: source of truth, review, history, and CI.
- Current GitHub visibility: public temporary exception; this is public source
  exposure even while the website remains undeployed.
- Future production path: guarded GitHub Actions from protected `main` to a
  Cloudflare Worker on `qidmu.com` and `www.qidmu.com`.
- Production configuration: dormant `wrangler.production.jsonc`, selected only
  when `QIDMU_RELEASE_TARGET=cloudflare-production` is explicit.
- The default Wrangler configuration has no routes and exists only so CI and
  local checks can package the Worker without publishing it.
- Sites: existing private release candidates remain historical records; they
  are not the production path for this Vinext application.
- GCP: operating services, data, and AI workloads when business requirements
  justify them.
- GitHub Pages: disabled and not part of the architecture.

CI performs install, lint, build, Vinext validation, and a Wrangler dry-run.
Deployment exists only as a workflow-dispatch release guarded by the exact
`main` commit, an exact confirmation phrase, a protected production environment,
and environment-scoped credentials. See `CLOUDFLARE_LAUNCH_RUNBOOK.md`.
