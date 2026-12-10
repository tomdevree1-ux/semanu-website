# semanu.eu design system (locked)

Source: SEMANU Huisstijlgids 2026, with Tom's own rules on top. Hallmark and every
other design tool treat this file as the locked system: it overrides their defaults.

## Colour (tokens in `src/app/globals.css`, never literals in components)
- Navy `--color-navy` #16233D: primary, dark bands, primary button.
- Mint `--color-mint` #93E6BE: accent, only on navy.
- Deep mint `--color-mint-deep` #0A7359: links and accent on light.
- Mint wash `--color-hero-wash` #E9F3EE, paper `--color-paper` #F4F6FA.
- Every new colour or shadow becomes a token first (`@theme` or `:root`).

## Type
- Instrument Sans for display and body.
- Archivo only for the existing display headings that already use it.
- **Labels, captions, table heads, tags, chips, buttons and nav links: never in
  capitals, never in small caps, never with extra letter spacing.** Body face,
  a step smaller (14px), sentence case. No eyebrow above a heading. Only the
  wordmark is exempt. (Tom, December 2026)
- A heading is one colour: no single word or symbol in the accent colour.

## Shape and motion
- Radius per the tokens (`--radius-*`); buttons use `.btn` and its variants.
- Transitions name their properties (never `transition: all`), only `transform`,
  `opacity`, colours and shadows. Every animation has a reduced motion fallback.
- No count-up animations on figures; figures are shown as they are.
- Images do not scale or move on hover; the container gives the feedback.

## Controls
- Radio buttons, dropdowns, checkboxes, switches and inputs always in the site's
  own style (`CustomSelect` for dropdowns), never the browser default, with
  keyboard operation, a visible `:focus-visible` ring and proper labels.

## Copy
- Only real figures, quotes and logos. No invented metrics.
- One primary action per screen; do not repeat the same call to action in
  every section.
