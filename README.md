# QIDMU company platform

Private founding build for **QIDMU**, an AI-native systems company directed by
a dual-intelligence decision core.

This repository contains the company presence, identity system, sourced origin
story, operating reference, and launch infrastructure. It is currently in
stealth: no public deployment and no search indexing.

## Current site

- `/` — founding overview and creation point
- `/company` — governance and accountability
- `/systems` — capabilities, architecture, and delivery gates
- `/origin` — sourced Ugaritic and ancient Syrian origin story
- `/identity` — wordmark, origin seal, monogram, palette, imagery, and voice
- `/docs` — living operating reference

The interface uses a persistent enterprise-style side rail on desktop and a
side drawer on mobile. English and Arabic share one temporary language switch;
dedicated `/en` and `/ar` routes are a pre-launch localization gate.

## Brand signature

- International wordmark: `QIDMU`
- Ugaritic origin seal: `𐎖𐎄𐎎`
- Compact monogram: `𐎖`

Outlined, portable SVG assets are stored in `public/brand/`. Regenerate them
from the bundled Ugaritic font with:

```bash
npm run brand:vectors
```

The name `QIDMU` is the company’s contemporary vocalized form of the Ugaritic
consonants Q-D-M. It is not presented as the only certain ancient
pronunciation.

## Local development

Requires Node.js `>=22.13.0`.

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npm run build
```

## Release stages

`NEXT_PUBLIC_SITE_STAGE` is the single indexing switch:

- unset or `local` — private build; `noindex`; sitemap empty
- `preview` — still `noindex`; any external preview must also be access-protected
- `public` — indexable metadata, public robots policy, and sitemap

Set `NEXT_PUBLIC_SITE_URL` to the owned canonical domain only at public launch.
See `.env.example`.

## Source control and delivery

- Target source-of-truth repository: private `3mmaruto/qidmu-web`
- Default branch: `main`
- `.github/workflows/ci.yml` runs lint and production build on pushes and pull
  requests.
- GitHub Pages is intentionally not the primary hosting target.
- Sites stores private release candidates; Cloudflare/Sites is the current
  runtime fit. GCP remains available for operating services, data, and AI when
  the company’s products require it.

No workflow in this repository performs a public deployment.

## Project records

- `PROJECT_STATE.md` — current decisions and savepoint
- `ARCHITECTURE.md` — route, domain, SEO/AEO, and release architecture
- `LAUNCH_STRATEGY.md` — stealth-to-launch gates
- `DIGITAL_PRESENCE.md` — domain and handle map
- `GITHUB_HANDOFF.md` — remote bootstrap instructions

The linked Sites project ID is preserved in `.openai/hosting.json`. Do not
create a second Sites project for this local site.
