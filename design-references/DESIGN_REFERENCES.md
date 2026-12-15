# Design reference library

Approved visual references for the Kenyan Afrofuturist / architectural glass redesign.
Images are preserved unmodified as supplied. Do not implement a section whose reference
is marked **missing** below — report it and wait rather than guess.

---

## 1. Kenyan Afrofuturist homepage (primary benchmark)

- **File:** `01-kenyan-afrofuturist-homepage.webp`
- **Status:** received 2026-12-15.
- **Intended section:** Homepage / hero.
- **Approved characteristics:** near-black structural nav bar with gold line-icon nav (8 items:
  Home, Experience, Skills, Projects, Finance, Media, Credentials, Contact); cinematic warm-sunset
  environmental scene (cathedral, acacia trees) behind/beside the portrait, not a flat gradient;
  editorial serif headline ("Hi, I'm Joseph") with a soft gold underline swash; dual CTAs ("Watch
  My Story" with play icon, "Explore My Work" with arrow); a floating vertical wayfinding rail
  (Home → My Story → Experience → Finance → Projects → Media → Contact) down the left edge;
  draped, frayed-edge Kenyan textile motif in the top-left corner (not a cropped circular emblem);
  five freestanding dimensional "architectural glass" tiles below the fold (My Story, Finance,
  Media, Photography, Projects — icon + label + two-line descriptor) standing on a dark reflective
  floor with soft gold under-glow; a "Scroll to explore" cue with chevrons at bottom-center.
- **Required interactions:** nav active-state underline; glass tiles presumably link to their
  sections; scroll affects the vertical progress rail.
- **Responsive behaviour:** not shown directly in this reference — desktop only so far.
- **Implementation status:** not yet started. Audit against current homepage completed
  2026-12-15 (see `MCP`-unrelated audit note in session; gap analysis covers crop bug on
  `hero-sunset.jpg`, missing nav items, missing wayfinding rail, flat showcase strip, pasted-on
  corner emblem).
- **Outstanding visual differences:** everything above, until homepage work begins.

---

## 2. Wakanda-inspired homepage

- **File:** `02-glass-nav-wakanda-concept.webp`
- **Status:** received 2026-12-15.
- **Intended section:** Homepage — futuristic-technology / glass-nav direction.
- **Approved characteristics:** near-black glass top nav bar with gold outline icons in a single
  row, divided by thin verticals; a second glass nav strip at the bottom with 5 more icons;
  translucent angular "readout" panel floating mid-scene (gold accent lines, beveled corners);
  violet/purple ambient lighting mixed with warm gold, used as under-glow on the 5 glass cards and
  the floor, not as the dominant hue; cathedral-arch architecture rendered as a side portal frame
  around the portrait rather than a background photo; draped red/black/white Kenyan textile at the
  left edge, overlapping the frame; Lake Victoria horizon with sailboats, city lights, acacia tree
  silhouette on the right; 5 glass cards each containing a distinct object illustrating its section
  (open book → My Story, gold bar chart → Finance, film reel/clapboard → Media, camera → Photography,
  laptop → Projects) rather than a generic icon; cards sit on a lit circular dais with a second row
  of 5 small icon-only nav pills beneath.
- **Required interactions:** implies hover/active states on both nav rows and the 5 cards.
- **Responsive behaviour:** not shown — desktop only.
- **Implementation status:** informing current homepage build (see below); the architectural
  cathedral-arch *portal frame* and violet-under-gold lighting mix are being adapted into CSS/
  existing assets, not reproduced as a literal background photo (per your restriction: "do not use
  the complete reference image as a static webpage background").
- **Outstanding visual differences:** to be assessed after first implementation pass.

## 3b. Approved homepage benchmark (supersedes the composition gaps in #1/#2)

- **File:** `03-approved-homepage-benchmark.webp`
- **Status:** received 2026-12-15. User: "I have reviewed the rendered homepage screenshots... the current design still
  resembles a conventional brown-and-gold luxury website rather than a premium Kenyan
  Afrofuturist architectural glass experience."
- **Adds beyond #1/#2:** Mount Kenya on the horizon, a lit city skyline with a tower
  silhouette, a Kenyan flag on a pole, draped shuka-pattern fabric on **both** left and
  right edges (not just left), a full architectural glass arch frame around the
  portrait (not a subtle CSS glow), genuinely dimensional "object-in-glass" card
  illustrations (open book, gold bar chart, film reel, camera, laptop/blueprint) each
  with its own accent light colour, a reflective floor with real light pooling, and a
  5-item glass stats pill strip at the very bottom.
- **Status note:** this is a single flattened composite mockup (benchmark), not the
  individual alpha-transparent production files `ASSET_MANIFEST.md` specifies. See
  that file for the plan to produce real derivative assets via Kling AI.

## 3. Original Kenyan Luxury homepage

- **File:** *(missing — not yet supplied)*
- **Status:** **MISSING.** User has explicitly authorized proceeding without it ("Proceed with
  implementation now"). Still welcome if supplied later — homepage will be re-compared against it
  then.
- **Intended section:** Homepage, cultural-identity and cinematic-composition reference.
- **Implementation status:** proceeding on references #1 and #2 only, per explicit instruction.

## 4. Financial Intelligence Studio

- **File:** *(missing — not yet supplied)*
- **Status:** **MISSING.** Please attach.
- **Intended section:** Finance section (Phase 5) — dashboard/toolkit visual benchmark.
- **Implementation status:** blocked on reference. I will not start Phase 5 until this is supplied.

## 5. Section-specific references (Living Journal, Photography Gallery, Screening Room, etc.)

- **Files:** *(none supplied yet)*
- **Status:** **MISSING.** Please attach as each phase is reached, or all at once.
- **Implementation status:** blocked on reference for each affected phase.

---

## Process note for future Claude/Codex sessions

Per the user's Mandatory Design Reference Protocol: before implementing any section, open its
approved reference here, inspect the current rendered site, compare the two explicitly, implement,
screenshot the real rendered result (not just "the code compiles"), compare again, correct
discrepancies, then get the user's visual approval before moving to the next section. Do not
guess at a missing reference — update this file's status and ask instead.
