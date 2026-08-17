# Design QA

## Component cleanup QA — 2.1.0 — 2026-08-17

### Evidence

- `output/playwright/avatar-v3-final.png`.
- `output/playwright/rating-v3-final.png`.
- `output/playwright/accordion-v3-final.png`.
- Viewport: 913 × 983 CSS pixels in the Codex in-app browser.

### Findings

- Avatar renders five valid photo examples without the broken-image demo or
  `break src` control. All five placeholder icons use Google Material
  `person_outline`; all five bank icons use `account_balance`.
- The fixed-value Rating section renders exactly five active items, zero
  inactive items and the same 16px gap as the usage cards below.
- Switch no longer contains Controlled or Keyboard focus sections. Tabs no
  longer contains the standalone Keyboard focus section.
- All nine visible Accordion help icons resolve to brand red
  `rgb(218, 33, 40)`.
- All 33 component routes were opened and their `h1` values exactly match the
  clean component names. `/dev/surface` returns the not-found page and Surface
  is absent from the sidebar.
- Spacing JSON/runtime ends at `spacing-64`; `spacing-96` is absent. Elevation
  JSON/runtime exposes `shadow-1` through `shadow-5` and no
  `shadow-elevation-*` token.
- Sidebar version is `v2.1.0`.
- Browser console warnings/errors: none.
- ESLint, TypeScript and production build: passed; 50 routes generated.

final result: passed

## Token v2 QA — 2026-08-17

### Evidence

- Production screenshot: `output/playwright/color-token-v2-final.png`.
- Viewport: 834 × 983 CSS pixels in the Codex in-app browser.
- Route: `/tokens/color`, tab `Cách dùng`.

### Findings

- Sidebar order is Patterns, Foundations, Components; every group has a Google
  Material chevron and the exclusive expand/collapse interaction works.
- Sidebar displays `v2.0.0`, sourced from the same `package.json` version used by
  the production build and recorded in `CHANGELOG.md`.
- Brand is split into Solid and Gradient. Neutral and Semantic are independent
  sections, and every swatch exposes its full `100..1000` token name.
- Code tabs for Color, Typography, Spacing, Radius and Elevation render the new
  JSON definitions.
- Runtime computed-style checks resolved `--color-neutral-1000`,
  `--color-semantic-red-600`, `--spacing-16`,
  `--shadow-elevation-500` and the horizontal brand gradient.
- `/dev/accordion` renders the migrated classes with the expected neutral and
  brand colors; no legacy token class was found in its rendered DOM.
- Browser console warnings/errors: none.
- ESLint, TypeScript and production build: passed.

final result: passed

## Evidence

- Source structural reference:
  `https://carbondesignsystem.com/patterns/common-actions/`
- Implementation screenshot:
  `output/playwright/patterns-common-actions-final.png`

## Normalization

- Carbon is used as an information-architecture reference, not a visual theme
  to clone.
- Implementation: 834 × 983 CSS viewport, device scale factor 2, captured from
  the production build in the Codex in-app browser.
- State: Common actions page at the top, Patterns expanded, other sidebar groups
  collapsed.
- Focused comparison was not needed because the relevant category hierarchy,
  introductory copy and content region are readable in the full viewport.

## Findings

- No actionable P0, P1 or P2 issue remains.
- Each pattern has an independent route and follows the Carbon-inspired order of
  category label, page title, introduction and long-form content region.
- Placeholder copy is intentionally brief because pattern rules have not yet
  been supplied.
- Foundations, Components and Patterns behave as one exclusive accordion.

## Required Fidelity Surfaces

- Fonts and typography: Be Vietnam Pro and existing DS tokens preserve the
  current product hierarchy.
- Spacing and layout rhythm: the pattern header and body align to the existing
  1080px documentation container and 1px spacing system.
- Colors and visual tokens: the sidebar active state and page accents use
  existing HDBank tokens.
- Image quality and asset fidelity: these placeholder pages contain no images or
  custom icon assets.
- Copy and content: all five requested page names are exact; detailed guidance is
  explicitly marked as pending.

## Interaction And Runtime Checks

- Components is initially expanded on `/dev/accordion`.
- Opening Patterns hides all Component links and shows exactly five Pattern
  links; opening Foundations hides Patterns.
- `/patterns` redirects to `/patterns/common-actions`.
- All five Pattern routes render; unknown pattern slugs return 404.
- `/icons` renders the Google Material source note.
- The Google Material link includes `target="_blank"` and
  `rel="noopener noreferrer"`.
- Browser console warnings/errors: none.
- Production build: passed.

## Comparison History

- Pass 1: no actionable P0/P1/P2 differences after implementing the requested
  Carbon-inspired structure. No visual-fix iteration was required.

## Follow-up Polish

- Pattern-specific table of contents and examples should be added only after the
  official content is supplied.

final result: passed
