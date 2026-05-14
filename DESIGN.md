---
version: 1
name: Lumen Beauty
description: Editorial magazine aesthetic for a premium women's beauty salon — cream, nude, soft blush and black accents. Didone-style serif headlines paired with a clean sans serif. Generous white space, fine hairlines, large editorial photography. No clichéd pink-gold-glitter.
colors:
  primary: "#1a1613"
  secondary: "#c9a39a"
  tertiary: "#e8d5cc"
  neutral: "#8a807a"
  surface: "#faf7f3"
  surface-muted: "#f0e9e2"
  on-surface: "#1a1613"
  on-surface-muted: "#6b625c"
  outline: "#d9cfc6"
  error: "#a8443a"
typography:
  display-lg:
    family: "Playfair Display"
    weight: 500
    size: "5rem"
    line-height: "1.05"
    letter-spacing: "-0.02em"
  headline-lg:
    family: "Playfair Display"
    weight: 500
    size: "3rem"
    line-height: "1.1"
    letter-spacing: "-0.01em"
  headline-md:
    family: "Playfair Display"
    weight: 400
    size: "2rem"
    line-height: "1.2"
  body-lg:
    family: "Inter"
    weight: 400
    size: "1.0625rem"
    line-height: "1.65"
  body-md:
    family: "Inter"
    weight: 400
    size: "0.9375rem"
    line-height: "1.6"
  label-md:
    family: "Inter"
    weight: 500
    size: "0.75rem"
    line-height: "1.4"
    letter-spacing: "0.18em"
rounded:
  sm: "2px"
  md: "4px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "3rem"
  xl: "6rem"
---

## Overview

Lumen Beauty is a premium women's salon in Etiler, İstanbul. The site must feel like a quiet luxury magazine: confident, slow, generous. The dominant impression is paper-white space, oversized serif headlines, and full-bleed editorial photography — not glitter, gold gradients, or cosmetic-product clichés.

## Colors

A warm neutral palette — cream paper as the base, nude/blush as the supporting tone, deep almost-black for type and accents.

- **primary** `#1a1613` — near-black ink, used for body type and primary actions.
- **secondary** `#c9a39a` — muted blush, used sparingly for accents, dividers, hover states.
- **tertiary** `#e8d5cc` — pale nude for soft backgrounds and image overlays.
- **surface** `#faf7f3` — cream paper, the page default.
- **surface-muted** `#f0e9e2` — slightly warmer cream for alternating sections.
- **outline** `#d9cfc6` — hairline borders.

No saturated pinks. No metallic golds. Black is reserved for type and CTA — never wide black blocks.

## Typography

Two families only.

- **Playfair Display** (Didone-adjacent serif) — all display and headline tiers. High contrast strokes, restrained weight (400–500), tight tracking.
- **Inter** — body, labels, navigation. Use uppercase + wide tracking for eyebrow labels.

Hierarchy is built by **size and white space**, not weight. Avoid bold sans headlines.

## Layout

Editorial grid. 12-column on desktop, generous gutters. Sections breathe — vertical rhythm uses the `xl` (6rem) and `lg` (3rem) spacing tokens. Hero is an asymmetric split: oversized serif headline on the left, full-height portrait image on the right.

Service cards are flat — no shadow, no fill — separated by hairline `outline` borders. Galleries use an irregular grid (some tall, some square) to feel curated, not catalog.

## Elevation & Depth

**No shadows.** Depth is built through:
- hairline borders (`outline` color, 1px)
- generous white space
- subtle scale on image hover (1.02, 600ms ease)
- fade-up animations on scroll (16px, 800ms, ease-out)

## Shapes

Mostly sharp. Radii are barely-there: 2–8px on cards, full-round only on the WhatsApp floating button and avatars. Buttons are sharp-cornered rectangles (2px) with a 1px outline variant and a solid black variant.

## Do's and Don'ts

**Do**
- Pair big serif headlines with small wide-tracked uppercase eyebrows.
- Let images breathe — generous margins, never bleed-to-bleed with text overlap unless intentional.
- Use blush as an accent line, dot, or 1px divider — never as a fill block.

**Don't**
- ❌ Pink gradients, gold gradients, glitter, sparkle icons.
- ❌ Drop shadows on cards.
- ❌ Centered hero with two buttons stacked.
- ❌ Bold sans-serif headlines.
- ❌ Equal-width feature card rows that read as a catalog.
