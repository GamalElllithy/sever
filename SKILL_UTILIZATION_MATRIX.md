# SÉVER — Skill Utilization Matrix

Coverage of **all** custom skills under `~/workspace/custom-skills/` against the
SÉVER build in `~/workspace/sever/`. Consistent with `SKILL_AUDIT.md` (27 skills
inspected there; its 14 selected skills are all USED here) and `README.md`
(stack, features, QA). `testing_performance_tools` is the one USED skill beyond
the audit's selected set, on the strength of the headless-Chrome QA harness.

## Summary counts

| Decision | Count |
|---|---|
| USED | 15 |
| NOT NEEDED | 56 |
| UNAVAILABLE | 0 |
| **Total** | **71** |

- Directories under `~/workspace/custom-skills/`: **71** (plus `INVENTORY.md`,
  a file, not a skill).
- Directories containing a readable `SKILL.md`: **71 / 71**. No missing or
  unreadable `SKILL.md`; hence zero UNAVAILABLE.
- Every `SKILL.md` was read at least through its scope/method sections (full
  text where short; most adapted skills are ~21–28 lines).
- USED means the skill's method is visibly applied in the shipped code,
  documents, or QA artifacts — never merely read. Borderline architecture
  skills (`ui_component_libraries`, `frontend_frameworks`,
  `vercel_react_engineering`) were judged conservatively and marked
  NOT NEEDED: no component library is installed, the React/Vite/Tailwind
  scaffold pre-existed the audit, and no composition-pattern review is in
  evidence.

**USED (15):** `master_creative_development`, `hallmark_design_floor`,
`unslop_ui_redline`, `interface_polish_review`, `web_design_visual_review`,
`gsap_animation`, `emil_design_engineering`, `cinematic_scroll_product_story`,
`logo_designer`, `svg_tooling`, `icon_libraries`, `image_font_tooling`,
`humanizer_writing`, `web_performance_diagnosis`, `testing_performance_tools`.

## Matrix

| Skill | Purpose | Decision | Actual Contribution |
|---|---|---|---|
| `agent_video_toolkit_production` | Template/script/asset workflow for producing rendered videos (Remotion/ffmpeg/audio sub-skills). | NOT NEEDED | None. SÉVER ships a website, not a produced video; the walkthrough is a plain screen recording of the running site, no template/script/render pipeline. |
| `animation_reference_rebuild` | Rebuild an existing reference animation to measured fidelity (per-element motion spec, delta comparison). | NOT NEEDED | None. Motion was authored originally around the slash; there was no reference animation to reproduce or match. |
| `antigravity_skill_catalog_picker` | Cherry-pick and vet one candidate method at a time from an external skill catalog. | NOT NEEDED | None. Skill selection for SÉVER was done by the explicit audit in `SKILL_AUDIT.md`, not by picking from this catalog. |
| `architecture_diagram_studio` | Typed, validated architecture diagrams and one-page technical explainers. | NOT NEEDED | None. No architecture diagram was requested or produced; the build is a single-page front end documented in prose. |
| `awesome_lists` | Curated reference indexes for orienting in a new domain, free tiers, self-hosting, project ideas. | NOT NEEDED | None. Stack and tools were already settled; no domain orientation or tool discovery was needed. |
| `backend_data_frameworks` | Catalog of backend/data tools (Hono, Fastify, Nest, Drizzle, Prisma…) with install-only-when-needed guidance. | NOT NEEDED | None. SÉVER has no backend, API, or database by design (README: "No backend, no payments"); cart/wishlist persist in local storage only. |
| `branded_case_study_from_url` | Build a publishable branded case study (hero/challenge/solution/impact) from a URL and verified facts. | NOT NEEDED | None. SÉVER is a fictional house with no client, metrics, or case study to publish; inventing results would violate its honest-labeling rule. |
| `chatgpt_collaboration` | Delegate bounded, user-approved subtasks to ChatGPT while Muse leads and verifies. | NOT NEEDED | None. No ChatGPT subtask is in evidence in the SÉVER documents or code; the build was executed and verified directly. |
| `cinematic_reference_landing_pages` | Build a landing page by keeping one reference's structure/signature interaction and re-skinning it. | NOT NEEDED | None. Conflicting second direction method: Hallmark planned the page from the brief; copying a reference structure is the opposite of the anti-template mandate. |
| `cinematic_scroll_product_story` | One engineered scroll sequence with a declared truth mode; prove it in isolation, never fake photographic motion. | USED | Governed the single photographic peak: the full-bleed campaign section (`campaign-duo.jpg`, scrub parallax in `src/App.tsx`) and truth-mode labeling — imagery is declared AI-generated concept campaign work in README/`assets/credits.md`, not passed off as documented photography. |
| `claude_code_component_catalog_picker` | Cherry-pick single components from a catalog after provenance/license inspection. | NOT NEEDED | None. All components were hand-built for the slash identity; no catalog component was imported. |
| `cloudflare_security_audit` | Security audit modes (guidance, diff review, scaled unit review) against a real trust boundary. | NOT NEEDED | None. Static front-end demo with no auth, payments, user data, or Cloudflare surface; no trust boundary to audit. |
| `data_science_python` | Tabular cleaning, statistics, forecasting, small ML with reproducible Python. | NOT NEEDED | None. No dataset, analysis, or data feature exists in a fictional fashion editorial. |
| `data_visualization` | Charts for analysis, dashboards, and data storytelling, styled to project art direction. | NOT NEEDED | None. The site contains no charts or data displays; photography and type carry the page. |
| `deployment_cli_tools` | Catalog of deploy CLIs (Netlify, Vercel, Cloudflare Wrangler, Railway, Docker). | NOT NEEDED | None. Deployment path is GitHub Pages via `.github/workflows/deploy.yml`; none of these CLIs is used. |
| `design_resources` | Discovery index for design tools, inspiration, font/asset libraries, learning material. | NOT NEEDED | None. Fonts, icons, and imagery came from already-chosen sources (Fontsource, Lucide, generated campaign stills); no resource discovery was needed. |
| `design_system_prototyping` | Prototype bound to an existing host design system detected from the project. | NOT NEEDED | None. Greenfield build with no host design system to detect or bind to; tokens came from the Hallmark direction (per `SKILL_AUDIT.md`). |
| `distinctive_frontend_design` | Greenfield direction method: token plan plus anti-default self-review before building. | NOT NEEDED | None. Conflicting second direction system; its token-plan/anti-default review is covered by Hallmark + the master system. |
| `emil_design_engineering` | Micro-interaction discipline: whether to animate, exact curve/duration, interruption and exit behavior. | USED | Set the interaction-state discipline visible in `src/App.tsx`: short `transition-colors` hovers, 500–700ms ease-out image/underline reveals, pressable 44px+ targets, and no decorative stagger on every card. |
| `external_skill_discovery` | Search external skill directories and vet candidates before adopting. | NOT NEEDED | None. The installed 71-skill library was the candidate pool; no external skill search was performed for this build. |
| `figma_design_to_code_workflow` | Fetch Figma node context/screenshots and translate designs into the project stack. | NOT NEEDED | None. No Figma file drove SÉVER; direction was written in `CREATIVE_DIRECTION.md` and built directly in code. |
| `framer_motion_animation` | Declarative React motion (variants, gestures, layout animation, exit presence). | NOT NEEDED | None. Second motion engine, not installed; GSAP is the sole engine and Framer Motion's own overlap rule defers timelines to GSAP. |
| `frontend_frameworks` | Catalog of frontend frameworks (Next.js, React Router, Tailwind, shadcn/ui, Astro) with selection guidance. | NOT NEEDED | None. Conservative call: React 19 + Vite + Tailwind 3.4 were already in the scaffold before the audit, so no catalog selection decision is attributable to this skill. |
| `generative_algorithmic_art` | Seeded generative artifacts with parameter controls, seed navigation, PNG export. | NOT NEEDED | None. The slash is a designed mark, not an emergent pattern; a generative canvas would compete with the photography for authorship. |
| `github_discovery` | Find and vet libraries/tools/reference implementations on GitHub. | NOT NEEDED | None. Every dependency (GSAP, Lucide, Fontsource) was already chosen and installed; no repo discovery or vetting occurred. |
| `gsap_animation` | GSAP timelines/ScrollTrigger with scoped selectors, cleanup, reduced-motion handling, transform/opacity-only motion. | USED | Sole motion engine in `src/App.tsx`: hero letter-rise timeline, ScrollTrigger line reveals and image unveils, campaign parallax, and the giant-word horizontal drift; scoped via `gsap.context`, with a `prefers-reduced-motion` path. |
| `hallmark_design_floor` | Primary design method for new pages: one direction, shape/hero/signature planned before building, rendered page checked for generic tells. | USED | Primary method: the diagonal slash signature was planned first and applied as image-mask edge, divider, hover edge, and É accent; slash-cut full-bleed hero instead of a split hero; generic-tell check run against the ORIEL blocklist (beige ground, typed serif wordmark, equal card grid). |
| `html_video_production` | Timed HTML video compositions with seekable timelines, previewed before heavy render. | NOT NEEDED | None. No HTML-authored video was produced; the walkthrough is a screen recording. |
| `humanizer_writing` | Remove AI-writing tells (~26 patterns) from prose while protecting voice; English/Arabic. | USED | Copy voice across the site and README: concrete fabric/cut/price language, action-named buttons ("Book a fitting", "Reserve for fitting"), no "elevate"-register triads or concept-explaining captions. |
| `icon_libraries` | Pick one icon set per project for consistent stroke/corner style. | USED | Single-set constraint applied: Lucide only (`lucide-react` per-icon imports in `src/App.tsx` — Heart, ShoppingBag, Menu, X, arrows, Plus/Minus, Check), no mixed sets. |
| `image_font_tooling` | Responsive image pipelines and self-hosted webfonts without third-party font CDN requests. | USED | Fontsource Anton + Archivo self-hosted via `src/main.tsx` imports (latin + latin-ext subsets in `dist/assets/`, so É renders in-face); campaign/product images sized per slot with `loading="lazy"` below the fold. |
| `impeccable_design_director` | Classify surface job, load one playbook, rank critique findings, smallest polish change. | NOT NEEDED | None. Its own overlap rule forbids running it as a second design system beside Hallmark/Unslop, which already cover critique and polish. |
| `interface_polish_review` | Domain-scoped polish review (accessibility, layout, typography, color, motion) with rendered evidence. | USED | Screenshot critique loop: iteration-1 captures exposed a lost É accent, empty hero upper-left, wrapped mobile CTAs, marquee overflow, and a colliding collection eyebrow; iteration 2 fixed all five (README QA section, `qa/iteration1-*.png`). |
| `layered_memory_recall` | Search Muse native memory first, then fetch selected records with provenance. | NOT NEEDED | None. The build brief and audit were self-contained in the workspace; no memory recall drove any implementation decision. |
| `licensed_youtube_clipping` | Rights-gated YouTube downloading/clipping with subtitle chaptering. | NOT NEEDED | None. No YouTube source, clip, or subtitle work exists in this build. |
| `logo_design_tools` | Quick placeholder/mockup logo generators and reference material. | NOT NEEDED | None. Explicitly for placeholders; a real brand mark required the `logo_designer` workflow instead — generator output would be the generic text-plus-shape tell ORIEL was rejected for. |
| `logo_designer` | Original vector logo/wordmark/monogram/favicon workflow with legibility and variant checks. | USED | Bespoke hand-built SVG wordmark in `src/Logo.tsx` (angular constructed letterforms on a grid, É accent extended into the magenta slash) plus the É+slash favicon in `public/favicon.svg`; no typed-text logo anywhere. |
| `manim_math_animation` | Narrated math/explainer animation scenes rendered from Python. | NOT NEEDED | None. No mathematical or explainer content; wrong domain entirely. |
| `master_creative_development` | Gamal's standing creative system: direction before code, no generic AI-template design, purposeful motion, honest status. | USED | Governance over the whole build: `CREATIVE_DIRECTION.md` (three concepts scored) written before component code, ORIEL identity explicitly not reused, fictional prices/demo reservation labeled plainly in UI and README, desktop/tablet/mobile composed independently. |
| `mattpocock_engineering_skills` | Pick one engineering discipline (align/spec/tickets/red-green-refactor) per job. | NOT NEEDED | None. No spec/ticket/TDD workflow is in evidence; the build ran on the creative-direction + audit + QA loop instead. |
| `minimal_change_coding` | Smallest-diff coding: prefer no code, then existing helpers, stdlib, installed deps. | NOT NEEDED | None. Greenfield build, not a change to existing code; there was no diff to minimize. |
| `motion_design_director` | Motion personality and timing/choreography references for entrances, exits, loops, stagger. | NOT NEEDED | None. Would duplicate Emil's exact-value discipline and GSAP choreography; one motion voice was kept (Emil sets values, GSAP executes). |
| `named_design_system_ui` | Apply a third party's named design system (Material-style brands) faithfully. | NOT NEEDED | None. Importing someone else's identity is the opposite of a bespoke fashion-house brief. |
| `open_datasets` | Real licensed datasets for portfolio/data-storytelling instead of invented numbers. | NOT NEEDED | None. Products and prices are openly fictional and labeled as such; no real dataset belongs in the concept. |
| `pdf_form_filling` | Fill real or flat PDF forms by field ID or derived geometry, visually verified. | NOT NEEDED | None. No PDF exists in the deliverable; the fitting form is in-page HTML with validation. |
| `presentation_ooxml_editing` | Surgery on existing/template PowerPoint decks and corrupt-deck diagnosis. | NOT NEEDED | None. No deck was created or edited. |
| `presentation_tools` | Catalog of slide tools (Slidev, reveal.js, Marp, mdx-deck). | NOT NEEDED | None. The deliverable is a website plus walkthrough video, not a presentation. |
| `product_analytics` | Privacy-friendly analytics, funnels, replay, surveys, A/B tests — never without explicit approval. | NOT NEEDED | None. No tracking, replay, or survey widget was added (and none may be without Gamal's explicit approval). |
| `qualitative_research` | Code and analyze interviews, survey answers, and research notes with a codebook. | NOT NEEDED | None. No interviews, transcripts, or research material were involved. |
| `remotion_product_video` | Hook/demo/recap/CTA product videos with deterministic frame-driven animation. | NOT NEEDED | None. No Remotion render; the walkthrough is a real screen recording, deliberately not a synthesized product video. |
| `remotion_react_video` | Frame-driven React video compositions (create/markup/studio/render/captions). | NOT NEEDED | None. Same as above: no programmatic video composition was authored. |
| `riffcast_design_animation` | Brief-first design animation authored via Remotion/HTML video and rubric-reviewed. | NOT NEEDED | None. Video-animation domain; SÉVER's motion lives in the page via GSAP, not in a rendered clip. |
| `scroll_craft_landing_pages` | Feeling-curve and page-grammar planning for scroll-driven landing pages. | NOT NEEDED | None. Its page grammar duplicates Hallmark's hero+signature planning and the one cinematic sequence; two page grammars = no grammar. |
| `scroll_world_flythrough` | Continuous generated fly-through page with frame-locked dive/connector clips. | NOT NEEDED | None. Exact-format skill for a page type never requested; would also fake photographic motion the truth mode forbids. |
| `spreadsheet_formula_recalc` | Live-formula workbooks recalculated on a copy with error attribution. | NOT NEEDED | None. No spreadsheet or formula work; prices/subtotals are computed in React state. |
| `static_site_seo_audit` | Pass/fail audit of titles, canonicals, social cards, JSON-LD, robots, sitemap, alt/lazy loading. | NOT NEEDED | None. Fictional demo with no domain, indexing, or ranking goal; no SEO audit was run or claimed. |
| `superpowers_dev_workflow` | Heavyweight clarify/design/task-split workflow for substantial or risky coding. | NOT NEEDED | None. The master creative system + skill audit already supplied the governing workflow; stacking a second process system adds ceremony, not quality. |
| `svg_tooling` | Optimize SVG for web, render to PNG at exact sizes, convert/edit vector assets. | USED | Vector delivery for the wordmark and slash device: hand-authored `viewBox` SVG in `src/Logo.tsx` and a minimal standalone `public/favicon.svg` (É+slash glyph that survives 16px), one slash geometry reused rather than redrawn per component. |
| `taste_driven_web_design` | Legible-offer landing design with one dominant subject/typographic idea and plain copy. | NOT NEEDED | None. Deliberately retired: it was ORIEL's declared primary method and the render still came out generic; re-running it would repeat the experiment (per `SKILL_AUDIT.md`). |
| `testing_performance_tools` | Catalog of test/perf tooling (Vitest, Jest, Playwright, Supertest, Testing Library) with selection guidance. | USED | Browser-automation QA applied to the production build: headless Chrome harness in `qa/run-qa.mjs`/`qa/shots.mjs` (puppeteer-core) across 6 viewports plus a scripted interaction pass, results in `qa/results.json`. |
| `threejs_current_api` | Current Three.js/R3F API reference (r188-pinned) for geometry, materials, shaders, performance. | NOT NEEDED | None. No 3D object earns its place: chrome is a photographic material and flat graphic slash, not a WebGL scene; Three.js is not installed. |
| `ui_component_libraries` | Accessible component collections (shadcn/ui, MUI, daisyUI, Headless UI…) as an architecture + identity decision. | NOT NEEDED | None. Conservative call: no component library is in `package.json`; every control (filters, quick view, cart drawer, form) is hand-built Tailwind markup, so no library selection is attributable to this skill. |
| `ui_craft_skill_router` | Meta-router that picks at most three narrow UI-craft methods per job. | NOT NEEDED | None. `SKILL_AUDIT.md` is that routing decision made explicitly; running the router would add a layer, not a method. |
| `ui_ux_design_intelligence` | Catalog-driven product/style/color/landing-pattern/typography matching from local data. | NOT NEEDED | None. Catalog pattern-matching is precisely the gravity that produced ORIEL's split hero + card grid; its accessibility/touch checklist is covered by the polish and visual-review skills. |
| `unslop_ui_redline` | Audit a rendered screen for generic-design tells, classify slop level, fix in ordered passes. | USED | Audit of the rejected ORIEL only: hero classified light-to-heavy slop, Salon heavy slop, ten located tells (beige ground, typed serif wordmark, split hero, SVG elevation cards…) in `SKILL_AUDIT.md`, which became SÉVER's explicit blocklist. Not used as SÉVER build rules. |
| `vercel_react_engineering` | React best-practices/composition/view-transition guidelines with file-and-line review findings. | NOT NEEDED | None. Conservative call: no such review is in evidence, and the single-component `src/App.tsx` architecture does not reflect its composition patterns. |
| `video_animation_tools` | Catalog of video/animation tooling (Remotion, Motion Canvas, Manim, ffmpeg, GSAP). | NOT NEEDED | None. GSAP adoption is credited to `gsap_animation`; no catalog selection among video tools occurred. |
| `web3d_animation_playbook` | Router across 3D/animation libraries (GSAP, Motion, Lottie, PixiJS, Babylon, PlayCanvas…). | NOT NEEDED | None. With 3D rejected and GSAP chosen directly, there was nothing left to route. |
| `web_design_visual_review` | Multi-viewport visual review for overflow, overlap, clipping, contrast, focus, touch targets, with before/after evidence. | USED | Viewport QA gate: headless-Chrome screenshots at 360/390/768/1024/1440/1920px (`qa/*.png`), zero horizontal overflow and no console/page errors at every width (`qa/results.json`), fixes re-verified after iteration 2. |
| `web_performance_diagnosis` | Measurement-first performance diagnosis: pin conditions, require trace/network evidence, change one variable, re-measure. | USED | Measurement gate over intuition: production build size inspected (`dist/assets/` JS/CSS/font payload), below-fold imagery lazy-loaded, hero kept as the single LCP candidate, and QA run against the built site rather than the dev server. No unmeasured performance claim is made in README. |
| `word_document_redlining` | Word/.docx creation and tracked-change redlining. | NOT NEEDED | None. All documents are Markdown in the repo; no Word file exists in the deliverable. |
