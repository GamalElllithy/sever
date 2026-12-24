# SÉVER — Creative Direction

## Why ORIEL was rejected (critical self-audit)
Evidence: `~/workspace/oriel-house/qa/desktop-hero.png`, `desktop-salon.png`.
- Palette: porcelain/beige ground, graphite text, one vermilion accent — the default
  "quiet luxury" template. Recognizable as a category, not as a brand.
- Logo: brand name typed in a spaced serif with a small line icon. No bespoke
  construction, no memory.
- Hero: conventional split — text left, image right, two buttons. Competent, forgettable.
- Products: SVG elevation illustrations in a uniform 4-column card grid. The garments
  were diagrams, not photography; the most commercial section had the least desire.
- Sections repeated one grammar (eyebrow, serif headline, grid). Motion was reveals
  added on top, not a visual idea.
Verdict: engineering was sound; art direction was generic. Everything visual replaced.

## Three concepts explored
### A. SÉVER — The Cut (winner)
Fashion × tailoring violence × graphic design. One diagonal slash cuts logo, type,
photography, layout, and transitions. Palette: deep pine emerald, saturated magenta,
chrome, acid punctuation. Monumental condensed type, split-seamless studio photography,
hard flash. Signature: emerald/magenta split + slash + giant SÉVER.
### B. NOCTURNE OF GLASS — surreal architecture
Garments photographed inside impossible glass pavilions at dusk, cobalt/amber,
reflections as layout device. Beautiful but risks purple/blue AI aesthetics, imagery
consistency harder, product legibility weaker, mobile crops fragile.
### C. ARCHIVE OF SKIN — material/ritual
Extreme fabric macro as environment, oxblood/bone, garments emerging from textile
landscapes, slow ritual motion. Distinctive, but product presentation and commerce
clarity suffer; palette drifts toward brown/cream luxury default.

Scoring (1–5): originality A5 B4 C4 · visual impact A5 B4 C3 · identity A5 B3 C4 ·
photography potential A5 B3 C3 · interaction potential A5 B4 C3 · feasibility A5 B3 C4 ·
mobile A5 B3 C4. **A wins**: strongest screenshot identity, photography is the layout,
the slash gives motion/transitions a reason, and commerce stays legible.

## Identity
- Name: SÉVER — to cut, to sever; severe. The É accent extends into the brand slash.
- Logo: bespoke angular letterforms hand-built as SVG paths on a grid
  (`src/Logo.tsx`), magenta slash through the É. Works one-color, favicon is the
  angular S with slash. Not a typed font.
- Palette: pine `#052E22`, emerald `#0A4A36`, magenta `#E4007C`, fuchsia `#FF2E9A`,
  chrome `#E8E8EC`, acid `#C8F04A` (punctuation only). No beige, no cream, no gradient.
- Type: Anton (monumental condensed display) + Archivo (text/UI). Extreme scale
  contrast: 19vw hero wordmark vs 11px tracked labels.
- Photography: one consistent AI-generated concept campaign world — same model type,
  emerald/magenta/black sculptural tailoring, split seamless, hard flash. Labeled
  honestly as conceptual imagery in `assets/credits.md`; never presented as a real
  documented campaign.
- Composition: diagonal image masks, overlapping giant type, asymmetric 12-col
  collection with staggered offsets, rotated marquee, outlined ghost words, sections
  each with distinct grammar (split hero / manifesto / full-bleed campaign / cut-list /
  horizontal lookbook / magenta fitting room).
- Motion: GSAP hero timeline (mask unveil, letter rise, slash draw), scroll line
  reveals, clip-path image unveils, scrub parallax, giant word drift. No 3D: it would
  decorate, not serve the cut. Reduced-motion path disables choreography.

## Critique loop
Iteration 1 screenshots reviewed against: designer stops? identity unconfusable?
photography extraordinary? logo memorable? composition unexpected? interactions
creative? coherence? Changes between iterations are recorded in QA notes in README.
