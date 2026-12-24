# SÉVER — Skill Audit

Brand brief audited against: **SÉVER**, emerald / magenta / chrome, diagonal slash
as signature device, photographic editorial. This is a redesign away from the
rejected ORIEL build.

## Inspection actually performed

- Read in full the `SKILL.md` of all 27 skills named in the task, under
  `~/workspace/custom-skills/` (most are ~23–28-line adapted method summaries
  pointing at fuller local sources; `master_creative_development` is 101 lines,
  `humanizer_writing` 139 lines — both read in full).
- Viewed `~/workspace/oriel-house/qa/desktop-hero.png` and
  `~/workspace/oriel-house/qa/desktop-salon.png` as images.
- Read `~/workspace/oriel-house/CREATIVE_DIRECTION.md` in full.
- Spot-checked the existing SÉVER scaffold so recommendations don't fight it:
  `package.json` (React 19, Vite 7, Tailwind 3.4, GSAP 3.13, lucide-react,
  Fontsource Anton + Archivo; no Framer Motion, no Three.js installed),
  `tailwind.config.js` (pine `#052E22`, emerald `#0A4A36`, magenta `#E4007C`,
  fuchsia `#FF2E9A`, chrome `#E8E8EC`, acid `#C8F04A`),
  `src/Logo.tsx` (hand-built angular SVG wordmark, magenta slash through É),
  `src/index.css` (`.clip-slash` clip-paths, marquee, reduced-motion rule).

Not inspected: the upstream full sources under `~/workspace/custom-skills-sources/`
that several adapted skills point to, ORIEL source code, and ORIEL mobile/tablet
screenshots. Claims below rest only on the inspection listed above.

## Verdict table — all 27 inspected skills

| Skill | Verdict | Reason |
|---|---|---|
| `master_creative_development` | **Selected — standing governance** | Gamal's own system; sits above method choice, not a competing design method. |
| `hallmark_design_floor` | **Selected — PRIMARY design method** | Built for new pages: one direction, shape/hero/signature planned before building, rendered page checked for generic tells. ORIEL's failure was exactly a generic-tell failure. |
| `unslop_ui_redline` | **Selected — audit phase only** | Its own overlap rule: unslop for existing screens, Hallmark for new pages, never stacked. Used here to redline ORIEL (below) and once pre-ship on SÉVER renders — not as build rules. |
| `interface_polish_review` | **Selected — final polish pass** | Domain-scoped findings with rendered evidence; the last pass, not a direction system. |
| `gsap_animation` | **Selected — sole motion engine** | Already installed (3.13); ScrollTrigger + timelines own all scroll/hero motion. |
| `emil_design_engineering` | **Selected — micro-interaction discipline** | Exact durations/curves/interruption rules for UI states; complements GSAP, doesn't compete with it. |
| `cinematic_scroll_product_story` | **Selected — narrow, one sequence** | Governs a single photographic peak moment and its truth mode; implemented in GSAP, no second engine. |
| `logo_designer` | **Selected** | SÉVER needs a constructed wordmark, not typed text (ORIEL's core tell). |
| `humanizer_writing` | **Selected — copy pass** | Fashion copy is where AI tells ("elevate", triads, staged contrasts) would re-enter. |
| `web_performance_diagnosis` | **Selected — measurement gate** | Photographic editorial lives or dies on hero-image LCP; this skill forbids intuition-as-diagnosis. |
| `web_design_visual_review` | **Selected — viewport QA** | Multi-viewport overflow/contrast/focus review with before/after evidence. |
| `icon_libraries` | **Selected — constraint** | One set only; lucide-react already installed. |
| `image_font_tooling` | **Selected** | Sharp/Fontsource pipeline for campaign photography and self-hosted Anton/Archivo. |
| `svg_tooling` | **Selected** | Slash device and wordmark are SVG; optimization must not break them. |
| `impeccable_design_director` | Not relevant | Its own overlap rule forbids running it as a second design system beside Hallmark/Unslop. Hallmark + Unslop already cover critique/polish. |
| `taste_driven_web_design` | Not relevant — **deliberately retired** | It was ORIEL's declared primary method and the render still came out generic (see audit). Re-running the same primary method on the redesign repeats the experiment. |
| `distinctive_frontend_design` | Not relevant | Direction-only greenfield method; its token-plan / anti-default self-review is covered by Hallmark + master system. A third direction method adds rules, not distinctiveness. |
| `ui_ux_design_intelligence` | Not relevant | Catalog-driven style/landing-pattern matching is precisely the gravity that produced ORIEL's split hero + card grid. Its accessibility/touch checklist is covered by `interface_polish_review` + `web_design_visual_review`. |
| `design_system_prototyping` | Not relevant | For prototyping bound to an *existing* host design system. SÉVER is greenfield; there is no system to detect or bind to. Tokens come from the Hallmark direction. |
| `named_design_system_ui` | Not relevant | Applies a third party's named system (Material-style brands). Importing someone else's identity is the opposite of this brief. |
| `motion_design_director` | Not relevant | Motion-personality/timing references would duplicate Emil's exact-value discipline and GSAP choreography. One motion voice: Emil sets values, GSAP executes. |
| `framer_motion_animation` | Not relevant | Second motion engine; not installed; its own overlap rule defers timelines to GSAP. Adding it splits easing/interruption behavior across two systems. |
| `threejs_current_api` | Not relevant | No 3D object earns its place: chrome here is a photographic material and a flat graphic slash, not a WebGL scene. A rotating chrome form would be decoration taxing LCP on a photo-led page. |
| `web3d_animation_playbook` | Not relevant | A router across 3D/animation libraries; with 3D rejected and GSAP chosen, there is nothing left to route. |
| `generative_algorithmic_art` | Not relevant | Seeded generative artifacts with parameter controls would compete with the photography for authorship of the visual world. The slash is a designed mark, not an emergent pattern. |
| `scroll_craft_landing_pages` | Not relevant | Its feeling-curve / page-grammar planning duplicates Hallmark's hero+signature planning and the one cinematic sequence. Two page grammars = no grammar. |
| `ui_craft_skill_router` | Not relevant | A meta-router for picking ≤3 narrow methods. This audit is that routing decision, made explicitly; running the router adds a layer, not a method. |

**Stack shape:** one primary design method (Hallmark), one motion engine (GSAP),
one micro-interaction discipline (Emil), sequential audit gates (Unslop →
Interface Polish → Visual Review → Performance), and production tooling skills.
No two selected skills issue competing direction, layout, or motion rules at the
same phase.

## Concrete decision each selected skill drives in SÉVER

### `master_creative_development` — governance
- Creative direction written and approved **before** component code; the slash,
  palette, and photographic world are locked in that document, not discovered
  mid-build (ORIEL's direction doc promised things its render never delivered —
  this time the doc is checked against screenshots, see Visual Review).
- Never reuse ORIEL's identity: no porcelain ground, no serif display, no
  "rooms" IA, no elevation drawings. SÉVER must be unrecognizable as ORIEL's sibling.
- Honest labeling: fictional prices / demo reservation stated plainly in UI,
  not buried in a caption.
- Desktop, tablet, mobile designed independently — mobile hero is a recomposed
  slash crop of the photograph, not the desktop split shrunk.

### `hallmark_design_floor` — PRIMARY method
- **Signature detail decided first:** one diagonal slash at **one fixed angle**,
  used as image mask edge, section divider, hover reveal edge, and the É accent.
  Concrete catch from the scaffold: the logo slash (`M66 78 L122 4`, ≈53° from
  horizontal) and `.clip-slash` (8% drop across full width, a shallow ~5° rake)
  currently disagree. Hallmark's "plan shape, hero, signature before building"
  forces one angle token (recommend the logo's steep angle, softened only where
  a full-bleed photo edge needs it, with the deviation documented) applied everywhere.
- **Hero shape:** full-bleed photograph cut by the slash, wordmark overlapping
  the cut — explicitly *not* text-left/photo-right split (ORIEL's tell).
- **Palette discipline as tokens:** emerald `#052E22` ground, magenta `#E4007C`
  as the slash/signal only, chrome `#E8E8EC` as text/metal. The scaffold's acid
  `#C8F04A` is a fourth hue with no brief behind it: restrict it to
  `:focus-visible` only or delete it — it must never appear as brand color.
  Fuchsia `#FF2E9A` likewise only as a magenta state (hover), never a second accent.
- **Generic-tell check on the render**, with ORIEL's tells as the explicit
  blocklist (below): beige ground, typed serif wordmark, equal card grid,
  filter-pill row, dotted motif repeated per card, concept explained in a caption.

### `unslop_ui_redline` — audit phase
- Produced the ORIEL redline in the next section (rendered screen first, every
  tell located, heavy/light/no-slop classification: **heavy slop in the Salon,
  light-to-heavy in the hero**).
- One pre-ship pass over SÉVER screenshots in its fixed order (spacing → color →
  icons → copy → type → layout → details → visuals → motion), compared against
  this audit before reporting. It does not set SÉVER's direction; Hallmark does.

### `interface_polish_review` — final polish
- Findings cited against rendered evidence in SÉVER's own tokens: e.g. magenta
  `#E4007C` text on emerald `#052E22` must be checked for contrast at label
  sizes and demoted to graphic-only use if it fails; chrome text on magenta
  fills checked the same way.
- Touch targets ≥44px on bag/wishlist/filter controls; focus ring visible on
  both emerald and photographic backgrounds (the acid outline needs a dark
  offset/shadow to survive on chrome-toned photo areas).
- Typography pass: Anton is all-caps display only — never body, never prices;
  Archivo carries UI, prices, and captions with tabular numerals for price columns.

### `gsap_animation` — sole motion engine
- The slash is the motion verb: hero photo revealed by a slash-edged clip-path
  wipe; section transitions are slash wipes, not fade-ups. Generic
  fade-and-rise-on-scroll is banned — it is the default AI reveal.
- ScrollTrigger scoped per component root, cleaned up/reverted on unmount,
  refreshed after image load changes layout; transforms/opacity/clip-path only.
- `prefers-reduced-motion`: slash wipes become instant cuts, marquee stops
  (already in `index.css`), no parallax. Verified, not assumed.
- Register only ScrollTrigger (and Flip only if the collection filter animation
  truly needs it) — no plugin sprawl.

### `emil_design_engineering` — micro-interactions
- Exact values, decided per interaction: hover states 160–200ms ease-out,
  bag/wishlist feedback interruptible (re-click mid-animation reverses cleanly),
  quick-view/drawer enter ~240ms, exit faster than enter.
- Decide *whether* before *how*: filter changes animate the grid reflow or cut
  instantly — no decorative stagger on every card (ORIEL-style uniformity).
- Press states on every tappable element; no hover-only affordances on touch.

### `cinematic_scroll_product_story` — one sequence only
- Truth mode: **identity-locked photographic** — real campaign stills, no faked
  photographic motion, no scrubbed video pretending to be a garment moving.
- The one engineered peak: a pinned full-bleed look split by the slash, which
  wipes to reveal the second look/colourway as the user scrolls — the slash
  literally "severs" one image into the next, which is the brand name made visible.
- Prove this single sequence in isolation (keyboard, touch, reduced-motion
  fallback = both looks stacked statically) before integrating; if it janks on
  a mid-range phone, it ships as a static diptych instead. Fail closed.

### `logo_designer` — constructed wordmark
- The existing hand-built SVG wordmark (`src/Logo.tsx`) is the right instinct —
  angular constructed letterforms, É accent extended into the magenta slash.
  This skill drives its verification: legibility of É under the slash at header
  size, S and R counter clarity, one-color (chrome-only, magenta-only, black)
  variants, clear-space/minimum-size rules, and a 16px favicon test where the
  full wordmark will fail — favicon becomes the É+slash glyph alone.
- Wordmark converted to outlines for the master file; editable source kept.
  No typed-text fallback anywhere (header, footer, OG image all use the mark).

### `humanizer_writing` — copy
- Ban the fashion-AI register ORIEL used ("Garments as architecture for light",
  triadic lists, "presented as…", concept captions). SÉVER copy states concrete
  things: fabric, cut, colourway, price, how reservation works.
- Buttons named by action ("Reserve this piece", "Book a fitting"), no
  "Enter the Salon"-style staged thresholds.
- If a line needs the concept explained to make sense, the visual has failed —
  fix the visual, cut the line. (ORIEL's Salon caption is the cautionary example.)

### `web_performance_diagnosis` — measurement gate
- Baseline before optimizing: hero photograph is the LCP element — measure it
  (build, viewport, throttled network stated), set a budget, change one variable
  at a time (format, size, preload), re-measure identically.
- No performance claims from intuition; if measurement isn't run, the report
  says so. GSAP + photography is the whole payload — no 3D, no second motion
  library keeps this winnable.

### `web_design_visual_review` — viewport QA
- Screenshot review at 360/390/768/1024/1440/1920 (ORIEL's QA widths) checking
  overflow (slash clip-paths and oversized Anton type are overflow risks),
  overlap of wordmark over photography, contrast, focus, touch targets.
- Before/after evidence for every fix; severity-classified. This is the gate
  that would have caught ORIEL's direction-doc-vs-render gap.

### `icon_libraries` — constraint
- Lucide only (already installed), per-icon imports, `currentColor`, stroke
  width matched to Archivo label weight, accessible labels on icon-only buttons.
- Fashion-specific restraint: bag/wishlist/search get **text labels** alongside
  or instead of icons where space allows — a heart icon on every product card
  was an ORIEL e-commerce tell; wishlist affordance moves into quick view /
  hover state rather than stamping every tile.

### `image_font_tooling` — production pipeline
- Sharp at build time: campaign photos to AVIF/WebP with responsive `srcset`
  sizes actually used, metadata stripped, quality set per image; originals
  archived outside the deploy bundle. Hero image preloaded, below-fold lazy.
- Fontsource self-hosted Anton + Archivo (already in `package.json`) with
  `font-display: swap`; **verify the É glyph** exists in the Anton subset
  shipped — if the latin-ext subset isn't included, É falls back to another
  face and the brand name visibly breaks. This is a real, checkable risk.
- Photo grading consistency: emerald/magenta/chrome world across all campaign
  images, so photography — not CSS gradients — carries the palette.

### `svg_tooling` — vector delivery
- SVGO on delivery copies of wordmark/slash assets with `viewBox` and any
  CSS/JS-referenced IDs protected; unoptimized masters kept; rendered output
  diff-checked at final sizes including 16px favicon.
- The slash as a reusable SVG/CSS device defined once (one angle, one geometry),
  not re-drawn per component with drifting angles.

## Critical audit: what made ORIEL generic

Evidence from `desktop-hero.png`, `desktop-salon.png`, and
`CREATIVE_DIRECTION.md`. Classification per `unslop_ui_redline`: hero
light-to-heavy slop, Salon heavy slop. The photography itself was the strongest
asset; everything framing it was default.

1. **Beige/porcelain palette despite claiming otherwise.** The direction doc
   says "Not… minimal-beige luxury" and "Generic luxury beige minimalism:
   rejected" — yet the hero ground renders as warm porcelain `#F2EFE9` with a
   soft peach gradient bloom centre-frame (the canvas "light-field"). On screen
   it *is* the default AI fashion palette: warm off-white, graphite text, one
   muted accent. The doc argued with the render and lost.
2. **Typed serif wordmark.** "ORIEL" is Cormorant Garamond letterspaced, in the
   header and at giant size in the hero, beside a small line-icon window mark.
   Letterspaced light serif = the universal luxury-template logo. Nothing is
   constructed; swap the letters and it's any fashion house.
3. **Conventional split hero.** Text left (~58%): eyebrow label, giant wordmark,
   accent rule, italic tagline, paragraph, two rectangular buttons ("ENTER THE
   SALON" filled, "BOOK A FITTING" outlined). Photo right (~42%) as an inset
   rectangle with margins on all sides. This is the standard template hero with
   better photography. The doc promised "giant ORIEL wordmark split by a
   window-frame image" — the render has the wordmark and image in separate
   columns, not interacting at all.
4. **SVG elevation product cards instead of photography.** The Salon shows four
   equal cards containing flat filled silhouettes (coat, gown, suit, blazer) on
   graph-paper grids. No fabric, drape, body, or light — the garments are
   unreadable as clothing: the suit's trousers float detached, the blazer and
   gown are abstract wedges. A fashion collection page with zero fashion
   photography in it. The hero proved good campaign photos existed; the shop
   didn't use any.
5. **Card grid + standard e-commerce chrome.** Four identical columns, numbered
   "01–04", heart wishlist icon top-right of every card, "ELEV. 01" labels,
   serif product name + price + category + "QUICK VIEW +" under each, filter
   rectangles ("ALL (8) / COATS (3)…") and a "SORT: FEATURED" dropdown above.
   The doc claimed to reject "conventional e-commerce grid" — the render is
   exactly that grid, with drawings swapped in for photos.
6. **Motif as decoration, repeated identically.** The "vermilion thread" became
   a dotted diagonal line stamped at the same angle across every card, plus a
   short rule under the hero wordmark and red numerals in the nav. A signature
   device repeated without variation reads as clip-art, not identity.
7. **Concept explained in captions because it doesn't read visually.** The Salon
   needs a paragraph — "Each garment is presented as its architectural
   elevation. Fictional pricing in euros; reserve for a private fitting, no
   payment online." — and the hero needs "tailoring that frames the body the
   way an oriel window frames a view". When the copy has to argue for the
   concept, the design hasn't embodied it.
8. **Default luxury type pairing and IA.** Cormorant light/italic + Space
   Grotesk tracked-out uppercase labels; numbered nav ("01 GALLERY 02 SALON
   03 LOOKBOOK 04 FITTING ROOM"); "ROOM 00 — THE THRESHOLD · COLLECTION 01"
   eyebrow. Each choice is individually tasteful and collectively the exact
   centre of AI-generated fashion-site distribution.
9. **Restraint curdled into emptiness.** Large areas of flat porcelain with
   hairline rules; the model in the hero photo is small within her frame and
   the frame is small within the page. Nothing is cropped boldly, overlapped,
   or risked. "Quietly theatrical" rendered as merely quiet.
10. **Self-challenge answered aspirationally, not from the render.** The doc
    asks "Is it recognizable from one screenshot?" and answers yes citing the
    wordmark, window photo, and thread — but the screenshot shows a beige
    split hero that could belong to dozens of generated fashion sites. The QA
    screenshots existed; nobody redlined them against the claims.

**What to keep from ORIEL:** campaign photography quality and hard-light art
direction, accent discipline (one signal colour, sparingly), honest demo
labeling, reduced-motion and responsive-verification habits, one motion system.
SÉVER keeps the discipline and replaces the entire visual world: saturated
emerald ground instead of porcelain, magenta slash as constructed signature
instead of dotted thread, Anton/Archivo instead of Cormorant/Space Grotesk,
photography in the collection instead of silhouettes, slash-cut full-bleed
composition instead of split hero and card grid.

## Rules this audit sets for the build

1. Hallmark is the only direction method; Unslop appears only as pre-ship redline.
2. GSAP is the only motion engine; Emil sets micro-interaction values; no
   Framer Motion, no Three.js/WebGL, no generative canvas.
3. One slash angle, defined once, everywhere (logo, masks, dividers, hovers).
4. Photography carries the collection; no SVG garment illustrations as products.
5. Acid `#C8F04A` is focus-ring only or deleted; magenta is the sole signal colour.
6. É glyph in shipped Anton subset verified before any hero screenshot is judged.
7. Every direction-doc claim checked against a rendered screenshot before ship.
