# SÉVER — The First Cut

A fictional fashion house cut on the diagonal. Emerald wool, magenta silk, chrome.
Collection 01 presented as a photographic editorial experience: monumental condensed
type, a bespoke angular wordmark whose É accent becomes the brand slash, split
emerald/magenta studio campaign imagery, and GSAP choreography built around one
diagonal idea. This is a ground-up redesign replacing the rejected ORIEL direction
(beige luxury template, typed serif logo, SVG elevation product cards).

![SÉVER desktop hero](qa/desktop-hero.png)
![SÉVER mobile hero](qa/mobile-hero.png)
![SÉVER collection](qa/desktop-collection.png)

## Stack
React 19 · TypeScript · Vite · Tailwind CSS · GSAP + ScrollTrigger · Lucide ·
Fontsource (Anton + Archivo, OFL). No backend, no payments, no 3D — none of them
serve the concept.

## Features
- Hero: diagonal-masked campaign photograph, letter-rise monumental wordmark,
  slash draw-in, vertical meta type
- Manifesto with line reveals and split-light portrait
- Full-bleed campaign with scrub parallax
- Collection: category filters with counts, sorting, asymmetric staggered grid,
  photographic product imagery, wishlist, quick view with required size selection
- Cart drawer with quantities/subtotal and honest demo reservation state
- Horizontal lookbook with buttons + keyboard scrolling
- Private-fitting form with real validation, inline errors, success state
- Mobile menu as full-screen magenta takeover; cart/wishlist persisted locally
- Accessibility: skip link, focus-visible, aria labels/pressed states, 44px+ targets,
  alt text, reduced-motion path

## Run / build / deploy
```bash
npm install
npm run dev
npm run build     # tsc + vite, relative base for GitHub Pages project sites
npm run preview
```
GitHub Pages: `.github/workflows/deploy.yml` builds and deploys on push to `main`
(set Pages source to GitHub Actions).

## Documents
- `CREATIVE_DIRECTION.md` — three concepts explored and scored, winner rationale,
  ORIEL self-audit, identity system, critique loop
- `SKILL_AUDIT.md` — 27 installed skills inspected; selected vs rejected with the
  concrete implementation decision each selected skill drove
- `assets/credits.md` — per-image origin: all imagery is original AI-generated
  concept campaign imagery for this fictional house, labeled honestly; no stock,
  no copyrighted campaign photography

## QA performed
Headless Chrome against the production build at 360 / 390 / 768 / 1024 / 1440 /
1920 px: zero horizontal overflow at every viewport, no console or page errors,
scripted interaction pass (filter, sort, quick view, size-required error, add to
bag, reservation, form errors, form success) all green — see `qa/results.json`.
Screenshots in `qa/` (hero + collection per viewport, cart, iteration-1 captures).

Critique loop: iteration 1 screenshots showed a lost É accent, empty hero upper-left,
wrapped mobile CTAs, marquee-induced overflow, and a colliding collection eyebrow.
Iteration 2 fixed all five (acid slash accent, vertical meta + outlined 01, stacked
mobile CTAs, contained marquee, heading spacing) and re-ran full QA green.

Walkthrough video: `media/sever-walkthrough.mp4` — real screen recording of the
running site, desktop then mobile.

## Limitations
Front-end demonstration only: fictional house, products, and prices; no backend,
accounts, inventory, payments, or real appointments. Imagery is AI-generated concept
campaign work, not documented photography. Publication requires a GitHub repository;
see delivery report for status.
