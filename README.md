# SÉVER — Issue 01, The First Cut

A concept fashion house presented as a printed issue: an editorial storefront built
around one diagonal. Ink and bone ground, magenta as the only accent, Instrument
Serif display with DM Mono meta type, and 38 licensed photographs treated in
monochrome with colour returning on touch.

![Desktop cover](qa/d-01-cover.png)
![Desktop collection](qa/d-05-collection.png)
![Mobile cover](qa/m-01-cover.png)

## Stack

React 19 · TypeScript · Vite 7 · Tailwind CSS 3 · GSAP + ScrollTrigger. No backend,
no payments, no analytics. Self-hosted fonts, no third-party requests at runtime.

## Sections

Cover · Manifesto · The Cut (atelier) · Campaign plates · The Cut List (collection)
· In Motion (horizontal lookbook) · Material · Atelier (fitting form) · Footer with
credits.

## Features

- Cover: clip-path reveal, masked wordmark rise, magenta hairline draw, house marquee
- Photography: monochrome by default, colour returns on hover/focus; diagonal cut
  masks used as the house device rather than decoration
- Collection: category filters with counts, sort, editorial 3-up grid, quick view
  with a required size, wishlist and a reservation bag, both persisted locally
- Lookbook: horizontal rail with scroll snap, arrows and keyboard control
- Fitting form with real validation and an honest success state
- Mobile: its own layouts — stacked cover, full-screen menu, peeking lookbook rail
- Accessibility: skip link, focus-visible, aria labels and pressed states, 44px+
  targets, alt text, reduced-motion path

## Run / build / deploy

```bash
npm install
npm run dev
npm run build
npm run preview
```

GitHub Pages: `.github/workflows/deploy.yml` builds and deploys on push to `main`
(Pages source: GitHub Actions).

## Documents

- `assets/credits.md` — every photograph, its Pexels id, page and licence
- `CREATIVE_DIRECTION.md` — the direction, the type system and the layout grammar

## Honesty

SÉVER is fictional. Products, prices and appointments are part of the concept; the
fitting form validates and confirms but sends nothing, and no payment is possible.
Photography is licensed concept imagery, not the house's own campaign.
