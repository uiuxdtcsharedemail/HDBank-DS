# Đi HDBank DS

Current system version: **2.1.0**. The same value is sourced from
`package.json`, shown at the bottom of the sidebar and recorded in
`CHANGELOG.md`.

Deliver UI/UX prototypes to stakeholders as a **web link** instead of a Figma file. Built on the real design system, so a prototype looks like the product rather than like a mockup.

```bash
npm install
npm run dev          # http://localhost:3000
```

## What's where

| Route | What it is | Who opens it |
|---|---|---|
| `/` | Redirect to the Color token page | Everyone |
| `/tokens` | Redirect to `/tokens/color` | Everyone |
| `/tokens/<category>` | Color, Typography, Spacing, Radius or Elevation | Everyone |
| `/icons` | Icon source and Google Material library link | Everyone |
| `/patterns/<pattern>` | Pattern guidance pages | Everyone |
| `/dev/<component>` | One component, all variants × states | You |

`/tokens/*`, `/icons`, `/patterns/*` and `/dev/*` share one sidebar. Foundations,
Components and Patterns are exclusive collapsible groups, so opening one closes
the previous group. The root route redirects to `/tokens/color`. Every token
category has `Cách dùng` and `Code` tabs; the Code tab renders the matching JSON
definition from `src/tokens/`.

## The design system

Components are ported from the Figma library **🌈Mobile - DS Đi-HDBank** (team DTC). It is a **mobile** design system — build mobile-first.

Tokens in `src/styles/tokens.css` are generated from that file's Paint/Text/Effect **Styles** (this DS has no Figma Variables). Do not hand-edit them; run `/sync-tokens`.
The JSON definitions in `src/tokens/` are the documentation representation and
must be updated in the same change whenever runtime token values change.

Color token v2 names encode intent explicitly: `brand-solid-*`,
`neutral-100..1000` and `semantic-<hue>-100..1000`. Brand gradients use
`brand-gradient-horizontal` and `brand-gradient-vertical`.

Icons are standardized on
[Google Material Symbols & Icons](https://fonts.google.com/icons).

**Two deliberate deviations from stock Tailwind** — read `AGENTS.md` before writing any UI:

1. `--spacing: 1px`, so `p-16` is **16px**, not 64px. The number in the class is the pixel value in Figma.
2. Tailwind's default palette, type scale and radius scale are removed. `bg-blue-500` and `rounded-lg` do not exist — only DS tokens do. Note this **does not fail loudly**: an unknown utility emits no CSS and the property silently falls back.

## Adding things

These are Claude Code skills — run them in Claude Code, not in a terminal:

| | |
|---|---|
| `/add-component` | Port a component from Figma, verified against the real nodes |
| `/new-prototype` | Scaffold a shareable screen at `/p/<slug>` |
| `/sync-tokens` | Regenerate tokens when Figma changes |

The component registry is hand-edited; a component is invisible from the
sidebar until it is listed:

- `src/components/registry.ts` — the component sidebar

## Verifying a port

Screenshots lie. Every component bug found so far — a loading button rendering as disabled, a chip label stuck black, a switch border inheriting the wrong colour — looked fine and was caught by reading **computed styles** back from the browser and diffing against the Figma values. Do that.

## Known Figma issues

Tracked in `AGENTS.md`. In short: a foreign `Colors` variable collection and a `Shadow/Small` effect style have leaked into the file via copy-paste, and the Switchers component is a half-reskinned iOS system switch. When `getStyleByIdAsync` reports `remote: true`, that value is contamination, not a token.
