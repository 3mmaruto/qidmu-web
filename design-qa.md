# Human Continuum design QA

## Source truth

- Selected reference: `outputs/design/qidmu-human-continuum-selected.png`
- Reference dimensions: 1536 × 1024
- Reference state: English, desktop, top of page
- This reference was treated as the sole visual target. The separate First Sign concept was not used or composited into this page.

## Implementation evidence

- Route: `/message`
- Final desktop capture: `outputs/design/message-desktop-1536x1024.png`
- Combined reference comparison: `outputs/design/message-reference-comparison.png`
- Focused section captures:
  - `outputs/design/message-continuum-section.png`
  - `outputs/design/message-literary-section.png`
  - `outputs/design/message-boundary-section.png`
  - `outputs/design/message-sources-section.png`
- Responsive captures:
  - `outputs/design/message-tablet-viewport.png`
  - `outputs/design/message-mobile-final.png`

## Comparison conditions

- Reference viewport: 1536 × 1024
- Implementation browser viewport: 1536 × 1024 CSS pixels
- Device pixel ratio: 1
- Language/direction: `lang="en"`, `dir="ltr"`
- Navigation state: Message / M1 selected
- Motion state: initial animated state allowed to resolve before capture
- Full-view judgement used the 3072 × 1024 side-by-side comparison, with the selected reference on the left and the implementation on the right.

## Findings and corrections

### Pass 1

- P1: the generated chamber image was hidden behind a development-only image-optimization error overlay.
- Correction: the project-bound hero asset now renders directly and reliably through the existing image component without the unsupported development optimization path.

### Pass 2

- P1: the chartreuse seam and English statement sat too far to the right compared with the source.
- Correction: adjusted the physical image crop, chamber offset, seal scale, and statement axis to restore the source's left-heavy architecture and asymmetric negative space.

### Pass 3

- P2: the first mobile fold showed the chamber but delayed the central statement too far below the viewport.
- Correction: retained the chamber as the dominant first impression while allowing the statement and language sequence to begin in the initial mobile viewport.

### Final review

- Typography: large display rhythm, compact metadata, multilingual supporting copy, and Ugaritic presentation are visually distinct and legible.
- Spacing: rail, chamber, statement axis, section transitions, source rows, and next actions maintain the existing QIDMU grid.
- Color: black, warm off-white, clay red, and chartreuse remain within the established QIDMU palette.
- Image quality: the chamber is a clean, text-free project asset; all meaningful copy remains accessible DOM text.
- Copy: the exact English statement, modern-interpretation label, eight language versions, sourced literary context, and historical boundary are present.
- Interaction: side rail, mobile menu, language controls, focus/hover treatments, and internal/external links remain functional.
- Directionality: Arabic switches the document to RTL; every Ugaritic run remains explicitly LTR.
- Responsive behavior: 1536 × 1024 desktop, tablet, and 390 × 844 mobile were checked with no horizontal overflow.
- Motion: reveal and light-scan effects use opacity/transform/lighting only; the global reduced-motion rule collapses animations and transitions to a complete static state.
- Console: no browser errors in the final desktop state.

## Accepted source-aware variance

- P3: the required final English statement has a different line count from the ideation reference's earlier copy, so its exact typographic silhouette necessarily differs while preserving the reference's hierarchy and axis.
- P3: the generated text-free stone surface is not a pixel-identical crop of the concept image, but matches its architecture, material weight, lighting seam, and negative-space composition.

## Final severity gate

- P0: 0
- P1: 0
- P2: 0
- P3: 2 accepted source-aware variances

final result: passed
