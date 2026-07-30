# QIDMU company platform

Unpublished website build for **QIDMU**, an AI-native systems company directed
by a dual-intelligence decision core.

This repository contains the company presence, identity system, sourced origin
story, operating reference, proof archive, and launch infrastructure. The
company website remains undeployed and unindexed. The source repository is
temporarily public by a founder-authorized exception and must therefore be
treated as public exposure of the code and identity.

## Current site

- `/` — founding overview and creation point
- `/company` — governance and accountability
- `/systems` — capabilities, architecture, and delivery gates
- `/origin` — sourced Ugaritic and ancient Syrian origin story
- `/work` — evidence standard and proof archive
- `/work/qidmu-founding-system` — Proof 0001, QIDMU's founding system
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

The bundled Noto Sans Ugaritic font is distributed under the SIL Open Font
License 1.1; the required license is preserved in `public/fonts/OFL.txt`.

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

- Source of truth: `3mmaruto/qidmu-web`, temporarily public until GitHub enables
  the target private visibility for the connected account.
- Default branch: `main`
- `.github/workflows/ci.yml` runs lint and production build on pushes and pull
  requests.
- GitHub Pages is intentionally not the primary hosting target.
- Sites stores private release candidates; Cloudflare/Sites is the current
  runtime fit. GCP remains available for operating services, data, and AI when
  the company’s products require it.

No workflow in this repository performs a website deployment.

## Project records

- `PROJECT_STATE.md` — current decisions and savepoint
- `ARCHITECTURE.md` — route, domain, SEO/AEO, and release architecture
- `LAUNCH_STRATEGY.md` — stealth-to-launch gates
- `DIGITAL_PRESENCE.md` — domain and handle map
- `GITHUB_HANDOFF.md` — remote bootstrap instructions

The linked Sites project ID is preserved in `.openai/hosting.json`. Do not
create a second Sites project for this local site.
