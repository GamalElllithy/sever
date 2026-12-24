# SÉVER — Issue 01, The First Cut

A concept fashion house you cut your way through. The page is a bolt of cloth: the
photograph you land on is printed in monochrome, the visitor holds the blade, and a
diagonal cut opens it to reveal what is underneath — colour, and the next page.

![Desktop: the cloth, uncut](qa/d-01-cover.png)
![Desktop: mid-cut](qa/d-02-cutting.png)
![Mobile: mid-cut](qa/m-02-cutting.png)

## The interaction model

Seven leaves: Cover, Manifesto, The Cut, Campaign, Cut List, In Motion, Atelier.
There is no scrolling stack. You move through the issue by cutting:

- **Mouse** — press and drag across the cloth; the slit follows the pointer and the
  next page shows through it. Past a threshold the two halves part and fall away.
- **Touch** — the same gesture with a thumb; a horizontal swipe cuts, and the stage
  never traps vertical page scroll because there is none.
- **Keyboard** — ← / → (or Space, Enter) cut and go back; the visible **Cut** button
  does the same thing for anyone who does not want a gesture.
- **Index** — every leaf is reachable by number (01–07) in the bottom bar; the six
  pieces and the ten lookbook plates have their own visible selectors, so nothing
  is hidden behind a gesture.
- **Reduced motion** — the cut becomes a short cross-fade; the Cut button and the
  index still work.

## Stack

React 19 · TypeScript · Vite 7 · Tailwind CSS 3. No backend, no payments, no
analytics, no runtime third-party requests. Self-hosted fonts.

## Structure

- `src/data.ts` — the seven leaves, the six pieces, the ten plates, the credits
- `src/components/Stage.tsx` — the cutting stage, the index, the piece and plate
  selectors, the fitting form
- `public/images/` — 38 licensed photographs, monochrome applied in CSS
- `public/fonts/` + `public/fonts.css` — Instrument Serif, Instrument Sans, DM Mono

## Run / build / deploy

```bash
npm install
npm run dev
npm run build
npm run preview
```

GitHub Pages: `.github/workflows/deploy.yml` builds and deploys on push to `main`
(Pages source: GitHub Actions).

## Honesty

SÉVER is fictional. Products, prices and appointments are part of the concept: the
fitting form validates and confirms but sends nothing, and no payment is possible.
Photography is licensed concept imagery (`assets/credits.md`), not the house's own
campaign.
