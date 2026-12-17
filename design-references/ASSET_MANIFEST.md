# Homepage asset manifest — pass 2

For whoever is generating these (ChatGPT or another tool). Goal: replace flat CSS
approximations with real dimensional artwork so the homepage reads as architectural
glass, not "brown-and-gold website." Nothing here needs code changes to spec —
I'll wire each file in once delivered, at the exact paths below.

**House rules for every asset:**
- Original composition only — no Marvel/Wakanda trademarked symbols, no copying the
  reference images verbatim (they're mood/benchmark, not templates to trace).
- Palette: obsidian `#0A0908`, espresso `#160E09`, walnut `#2B1B12`, champagne `#D8C39A`,
  gold `#C9A45C`, glow `#E9AE48`, ivory `#F4EDE1`, restrained violet `#4B3B63` (accent
  only, never dominant), emerald `#2E6B4F` (finance highlights only).
- Authentically Kenyan, not fictional-Wakanda: Lake Victoria, acacia, Kenyan textile
  patterns (Maasai shuka / kitenge), contemporary East African architecture — not
  gothic European cathedral motifs, not comic-book vibranium styling.
- Recruiter-first: nothing so busy it competes with reading the professional copy.
- This site already discloses "sunset, beadwork, woven-pattern and marble monument
  artwork is AI-generated" (index.html credits) — continue that same disclosed
  approach; don't present new art as photography of a real place.

---

## 1. Hero environment (desktop)
- **File:** `assets/bg/hero-environment-v2.webp`
- **Size:** 2800×1400px (2:1), WebP, no alpha (opaque, full-bleed).
- **Content:** Lake Victoria horizon at sunset, acacia silhouettes, a restrained hint
  of contemporary East African architecture in the middle distance (not a literal
  cathedral copy). In the **lower third**, build in a dark reflective glass/stone
  "dais" plane with warm gold + soft violet light pooling — this is what the 5
  showcase cards will visually sit on, so it needs believable reflection/perspective
  already baked in, not a flat horizon cut.
- **Placement:** `.hero__sky` background-image (replaces `hero-sunset.jpg`).
- **DELIVERED 2026-12-15:** generated via Kling AI (`kling-image-v4_0`, image-to-image
  from `03-approved-homepage-benchmark.webp`, 21:9, 2K). Real cost verified by direct
  balance check: **2 credits** (641 → 639). Raw output 3136×1326 PNG — technically
  RGBA but the alpha channel is fully opaque (confirmed by extracting and inspecting
  it), so there is still no real transparency; used as an opaque full-bleed background
  as planned. Resized to 2400px wide WebP (312 KB). Reused for both desktop and the
  `max-width: 959px` mobile breakpoint (position/size tuned per-breakpoint in CSS)
  rather than generating a separate mobile crop, since the single wide image covers
  both acceptably once positioned correctly.
  **Honest note on content:** reads as a generic ultra-luxury glass/gold resort more
  than specifically "contemporary Kenyan architecture" — the lake, hills and
  geometric lattice pattern are there, but the architecture itself doesn't have a
  distinct East African vocabulary. Flagged per jx-kenyan-heritage-design's standard
  (avoid generic clichés) rather than presented as a perfect match.
- **Mobile fix required:** the original `max-width: 959px` background-position (tuned
  for the old `hero-sunset.jpg`) placed a very bright sky region directly behind the
  portrait, reading as a washed-out double-exposure. Retuned to show the calmer
  architectural-glass region instead (`30% 38%`, `auto 85%`, strengthened the dark
  gradient) — confirmed by screenshot, text and portrait both read cleanly now.

## 2. Hero environment (mobile)
- **File:** `assets/bg/hero-environment-v2-mobile.webp`
- **Size:** 1200×1800px (2:3 portrait), WebP, no alpha.
- **Content:** same scene recomposed for a tall crop — keep the acacia + lake + gold
  dais band all visible without relying on a wide crop, since this is the asset
  that fixes deficiency #7 (mobile currently just squeezes the wide image).
- **Placement:** `.hero__sky` background-image inside the `max-width: 959px` media query.

## 3. Showcase floor / reflection strip
- **File:** `assets/bg/showcase-floor.webp`
- **Size:** 2400×600px, WebP, soft alpha fade on the **top edge only** (so it blends
  into asset #1 above it; bottom and sides stay opaque).
- **Content:** dark glass/stone floor, faint soft reflections of light (not of
  specific objects — the 5 card reflections will be a CSS trick on top), gold +
  violet ambient pooling, consistent with #1's lighting.
- **Placement:** `.homecards` background, behind `.hcards`.

## Shared visual generation spec (all five, for consistency)

Same model (Kling AI `gemini-3-pro-image`), same source reference
(`03-approved-homepage-benchmark.webp`), same shot grammar for every card so the set
reads as one family, not five unrelated renders:
- **Perspective:** ¾ angled product shot, object fully inside a thick beveled crystal
  glass block, same camera height/angle as the Finance card.
- **Lighting:** warm gold key light + one accent-colour rim light (see identities
  below), obsidian environment, soft contact shadow, no text/logos/watermarks.
- **Base:** dark glass/obsidian plinth with the same subtle geometric engraving motif.
- **Output:** square, 2k, obsidian-background fallback (no alpha supported by this
  model), downscaled to 1200×1200 WebP for the site.

**Individual identities:**
- **My Story** (gold accent): an illuminated journal with a fountain pen resting on
  it, Kenyan geometric engraving on the open page.
- **Finance** (emerald accent): metallic financial-analytics sculpture — **delivered**.
- **Media** (violet accent): a film reel and clapperboard.
- **Photography** (champagne-gold accent): a professional camera body with optical
  glass elements visible.
- **Projects** (restrained sapphire accent — a deliberate fourth accent colour, used
  only here, to keep it visually distinct from Finance's emerald): an architectural/
  technology model motif (isometric grid or miniature structural form).

**Estimated cost for the remaining four:** 20 credits each (same as the Finance run) =
**80 credits total**, leaving 580 of 660. Generated one at a time, same as Finance, so
any one can be stopped or redone without affecting the others.

## 4. Five showcase illustrations (the big one — fixes "flat brown rectangles")
Each is a dimensional object rendered inside/behind glass, lit like a product shot:
warm gold key light + a cool rim light in that card's accent colour. Angled ¾ view,
shallow depth of field, soft contact shadow baked in.

- **Size (all five):** 900×900px, **PNG-24 or WebP with a transparent background**
  (object + its glow only — no card shell, no background scene; my existing CSS
  glass card provides the frame, blur and edge border around it).
- **Files + accent + subject:**
  - `assets/art/card-mystory.webp` — gold accent. An open book with handwritten
    pages catching warm light; a tiny acacia-silhouette watermark on the visible page.
    **DELIVERED 2026-12-15:** illuminated journal + fountain pen, Kenyan geometric
    engraving. Note: the open page shows stylised illegible cursive script as
    texture, not real words — the brief asked to avoid text entirely, so this is a
    minor deviation, flagged rather than hidden. Everything else matches spec.
  - `assets/art/card-finance.webp` — emerald accent. An ascending stack of coins or
    bars rendered in brushed gold, emerald rim light, a faint upward graph line.
    **DELIVERED 2026-12-15** (test asset): generated via Kling AI (gemini-3-pro-image,
    image-to-image from reference `03-approved-homepage-benchmark.webp`, 20 credits).
    Raw output 2048×2048 PNG, no alpha channel (model used the specified obsidian
    fallback background instead of true transparency); resized to 1200×1200 and
    recompressed to WebP (54 KB) for the site. Wired into the Finance `.hcard` with
    a CSS mask-fade so the card's own text stays legible. Approved pending visual
    sign-off — see conversation for desktop/mobile screenshots.
  - `assets/art/card-media.webp` — violet accent. A film reel and clapperboard,
    violet rim light, warm practical light from one side.
    **DELIVERED 2026-12-15:** clean, no text, matches spec.
  - `assets/art/card-photography.webp` — gold accent. A camera body, shallow DOF,
    gold key light, lens catching a small warm highlight.
    **DELIVERED 2026-12-15:** clean, no text, matches spec.
  - `assets/art/card-projects.webp` — now **sapphire accent** (changed from the
    emerald originally specified here, per the later shared-spec update above, to
    keep it visually distinct from Finance). A layered isometric architectural/
    technology model. **DELIVERED 2026-12-15:** clean, no text, matches spec.

All five generated via Kling AI (`gemini-3-pro-image`, image-to-image from
`03-approved-homepage-benchmark.webp`). **Correction (this line was wrong for
some time): the figure below was based on the generation API's own
`creditsConsumed` field, which was confirmed unreliable — the real spend for
this batch of 5, verified by direct balance check, was 19 credits (660 → 641),
not 100.** These rectangular illustrations were later superseded by the
glass-sphere versions in section 6/7 below for four of the five cards (Media's
rectangular version is still live pending its own sphere fix). Raw 2048×2048 PNGs
kept in `design-references/card-*-raw.png`; site copies resized to 1200×1200 WebP
(95–130 KB each, all under the project's 500 KB image budget). None have a true
alpha channel — all use the obsidian fallback background, as the model doesn't
expose guaranteed transparency.
- **Placement:** inserted as an `<img>` inside each `.hcard` (I'll keep the current
  SVG icon as an accessible fallback/alt, not remove it from the markup).

## 5. Kenyan textile drape (replaces the current circular beadwork crop)
- **File:** `assets/bg/kenyan-textile-drape.webp`
- **Size:** 500×1400px (tall strip), WebP or PNG with **alpha transparency**, natural
  frayed/soft fabric edge baked into the art itself (not left to a CSS mask).
- **Content:** a genuinely draped piece of fabric in a Maasai-shuka-style red/black/
  white check or a Kenyan kitenge pattern, falling naturally along a vertical edge,
  soft shadow baked in. Should read as "fabric draped at the edge of frame," not a
  stamped circular medallion (that's the exact problem with the current asset).
- **Placement:** `.hero::before` background-image.

## 6. Architectural "portal" layer (the middle-ground depth layer)
- **File:** `assets/bg/architectural-portal.webp`
- **Size:** 1600×1800px, PNG or WebP with **alpha transparency** — mostly transparent,
  just the architectural silhouette + its glow.
- **Content:** a restrained, contemporary East African architectural silhouette
  (glass-and-stone arch, column, or screen motif — think modern Kisumu/Nairobi
  civic or ecclesiastical architecture, not Gothic European cathedral tracery) with
  a soft gold edge-highlight and a little ambient violet behind it. This sits
  behind/beside the portrait as a "the environment has real depth" layer.
- **Placement:** `.hero__sky-arch` background-image (currently a CSS gradient
  placeholder I built as a stand-in for this).

---

## 6. Interactive glass-sphere showcase (supersedes the 5 rectangular card illustrations)

**New primary reference:** `04-approved-sphere-exhibition-reference.webp` — supersedes
the earlier card benchmark for this element. Five objects in thick crystal glass
spheres on illuminated metallic pedestals, each object emerging beyond its glass
boundary, set on the reflective architectural floor.

**Honest asset-reuse assessment (requested before generating anything new):**
The 5 existing illustrations (`card-finance.webp` etc.) were generated as objects
inside a flat rectangular glass *block*, cropped to fill a card — different glass
geometry entirely from a free-standing *sphere/dome* sitting on a round pedestal
with the object breaking its silhouette. Cropping, masking or scaling the existing
files cannot produce that — the glass edges, refraction lines and pedestal context
aren't in the source images. **Conclusion: the existing 5 cannot be adapted; new
generations are needed.** The objects' identities (journal/pen, bar chart, camera,
DSLR, laptop) and this project's established palette carry over into the new prompts
below, so the "coordinated collection" feel is kept even though the renders are new.

**Proposed prompts (not yet generated — pending approval):**
Shared elements in every prompt: "thick transparent crystal glass sphere, physically
plausible optical reflections and refraction, beveled highlights, resting on a
circular brushed-metal illuminated pedestal, dark reflective obsidian floor beneath,
cinematic studio lighting, no text, no logos, no watermark, no people."

1. **My Story (champagne-gold):** "...a leather-bound journal and fountain pen
   partially emerging from the top of the sphere, gold Kenyan geometric engraving
   on the journal cover, champagne-gold pedestal illumination."
2. **Finance (emerald):** "...a sculpture of ascending gold financial bars and
   stacked coins emerging from the sphere, emerald and champagne-gold reflections,
   upward growth trajectory implied in the arrangement."
3. **Media (violet):** "...a professional video camera with its lens emerging
   beyond the sphere's boundary, realistic optical glass reflections, restrained
   violet pedestal illumination."
4. **Photography (champagne-gold):** "...a professional DSLR camera body partially
   emerging from the sphere, reflective optical glass lens facing outward,
   champagne-gold pedestal illumination."
5. **Projects (sapphire/violet):** "...a laptop displaying a faint abstract
   technological interface, emerging from the sphere at an angle, restrained
   sapphire and violet pedestal illumination."

**Model recommendation:** `gemini-3-pro-image` via Kling (same model used for the
hero environment and all 5 card illustrations) — only model in this account's
verified registry with proven glass/refraction rendering quality at this fidelity.
**Cost estimate:** based on this session's real spend (19 credits actual for 5
images, 2 credits actual for 1 image — the model's own `creditsConsumed` field is
not reliable, confirmed twice this session), a realistic estimate is **roughly
3–4 credits per image, ~15–20 credits for all 5** — genuinely an estimate, not a
quote; real cost will be checked directly after the first one and reported before
continuing to the remaining four, same as the card-illustration batch.
**Transparency:** no Kling model has shown real alpha transparency so far (every
output tested this session was opaque despite an RGBA container) — these will be
generated directly against the floor/pedestal context already in-frame, same
approach as the hero environment, not as isolated cutouts.

**Interaction engineering plan (code, no additional cost):** reuses this site's
existing proven cursor-tilt mechanism (already on `.hcard`, respects
`prefers-reduced-motion`) for the elevate + subtle rotate + cursor-reactive highlight
behavior; hover reveal of the description text already exists in markup. Native
`<a>` elements give keyboard focus and Enter-to-activate for free. This part needs
no new assets and no credits — it's regular frontend work, done once the 5 new
images exist.

**Finance test — DELIVERED and integrated 2026-12-15:**
`sphere-finance-raw.png` (2048×2048, RGB, no alpha) → `assets/art/sphere-finance.webp`
(1200×1200, 175 KB). Real cost verified directly: **20 credits** (639 → 619) — this
time the model's own reported figure matched the real deduction exactly, unlike the
card-illustration batch earlier this session.
- Bars visibly break the sphere's top-right boundary — confirmed by direct visual
  inspection, meets the "must extend beyond, not enclosed" requirement.
- No real alpha channel (as expected, consistent with every other test this
  session) — so integration uses a **radial-gradient CSS mask** (`.hcard__art--sphere`
  in `styles.css`) instead of the rectangular linear-fade mask the other 4 cards use.
  This fades the sphere's own baked-in background to transparent at the edges,
  which satisfies "no visible rectangular image boundaries / no opaque background
  panels / no artificial cutout edges" without needing true transparency.
- Interaction: confirmed working as-is via the existing `.hcard` pointermove tilt +
  elevation + accent-glow code — no new JS was needed.
- Verified by screenshot at desktop (1 of 5 cards) and mobile (2-column grid) —
  reads as a clearly distinct round glass object next to the still-rectangular
  cards, which is expected until the other 4 are regenerated to match.
- **Pedestal-grounding fix 2026-12-15:** mask changed from a circle to a taller
  ellipse centred lower (`50% 64%` vs `50% 56%`), plus a `:has()` background
  radial-gradient contact shadow on any `.hcard` containing `.hcard__art--sphere`
  (tightens and darkens on hover for a convincing lift). Verified by browser
  zoom: pedestal now reads grounded, no clipping of the protruding bars, hover
  elevation shows real separation from the shadow.

**Remaining four — DELIVERED 2026-12-15, 80-credit budget fully spent (4×20,
real cost verified before/after each):**
- **My Story** (`sphere-mystory-raw.png` → `assets/art/sphere-mystory.webp`,
  150 KB): fountain pen tip breaks the glass, gold Kenyan geometric engraving on
  the journal cover. Clean, matches master. Integrated.
- **Media** (`sphere-media-raw.png`, NOT integrated): fabricated brand-like text
  on the camera's hot-shoe accessory — a real violation of the no-text rule.
  Attempted a non-generative fix (ffmpeg `delogo` filter, localized to the badge
  region only) — **failed**: left a visible blurred smear, not a professional
  result, so it was discarded rather than shipped. Budget for this round is fully
  spent (80/80), so a regeneration needs new credit authorization. The homepage
  currently still shows the original rectangular Media card (`card-media.webp`)
  unchanged, pending this decision.
- **Photography** (`sphere-photography-raw.png` → `assets/art/sphere-photography.webp`,
  106 KB): camera body and lens confirmed completely unbranded on close
  inspection (grip texture, lens rings — no lettering or logos found). Lens
  breaks the glass correctly. **One real deviation from the master reference:**
  lost the Lake Victoria/architectural background visible through the glass in
  Finance/My Story/Projects — rendered against a generic blurred gradient
  instead. Flagged; likely low visual impact once the radial mask crops it down,
  but noted honestly rather than silently accepted. Integrated as-is pending
  your call on whether it needs a redo.
- **Projects** (`sphere-projects-raw.png` → `assets/art/sphere-projects.webp`,
  124 KB): laptop screen projects a readable-text-free abstract grid interface
  beyond the glass; environment context (arch, lake) correctly preserved this
  time; keyboard keys show ordinary QWERTY letters (judged acceptable — a
  keyboard's own alphabet is a functional feature of the object, not fabricated
  branding — no logo found on the chassis or trackpad). Clean. Integrated.

**Verification 2026-12-15:** true native-resolution screenshots captured via
Playwright (not the 800px browser-pane preview) at desktop 1920×1080, tablet
834×1194 and mobile 390×844 — saved to `design-references/verify-*.png`. One
tooling artifact found and resolved: Playwright's automated full-page mobile
capture initially showed all five cards blank; confirmed via DOM inspection
(images loaded, CSS masks computing correctly) plus a second render in the
browser pane that this was a scroll-reveal timing quirk in Playwright's capture
method, not a real site bug — a scroll-into-view + wait before capture fixed it.
No console errors at any size.

## 7. Media sphere, final version — DELIVERED and integrated 2026-12-15

First Media attempt (`sphere-media-raw.png`, see above) was rejected for
fabricated brand-like text; a non-generative `ffmpeg delogo` retouch also
failed (visible blur) and was discarded. Both are kept in `design-references/`
for the record but neither is wired into the site.

**Final version:** `sphere-media-v2-raw.png` → `assets/art/sphere-media.webp`
(1200×1200, 81 KB). Minimalist custom cinema-camera design, no hot-shoe
accessory, smooth obsidian housing, champagne-gold lens trim, violet pedestal
glow, Lake Victoria environment preserved through the glass. Real cost verified
directly: **20 credits** (539 → 519), within the 20-credit cap. Close-up
inspection of the body/top-plate found no lettering, logos, or badges anywhere
— confirmed clean on the specific defect that sank the first attempt.
Integrated using the shared `.hcard__art--sphere` radial mask, same as the
other four — **no rectangular showcase cards remain on the homepage.**

**Five-object exhibition — final verification, native resolution via
Playwright:**
- Desktop 1920×1080, laptop 1440×900, tablet 834×1194, mobile 390×844 — all
  five spheres read as one coherent collection (same pedestal style, glass
  thickness, lighting direction) at every size. Screenshots:
  `final-desktop-1920.png`, `final-laptop-1440.png`, `final-tablet-834.png`,
  `final-mobile-390-hero.png` / `final-mobile-390-cards.png`.
- Hover state captured (`final-media-hover-1440.png`): card lifts with a
  visible shadow gap, glow intensifies, no clipping of the art.
- Keyboard accessibility verified directly via DOM: the Media card is a native
  `<a>`, focusable, `tabIndex 0`.
- `prefers-reduced-motion` handling untouched from the existing site-wide rule
  (disables the hover transform) — not modified by any of this session's work.
- No console errors at any breakpoint.

**Honest note on "seamless environmental integration":** since none of the five
spheres has true alpha transparency, each is its own self-contained render with
its own baked-in floor/environment fragment, cropped down by the radial mask.
They read as a unified *set* (consistent material, lighting, pedestal) rather
than as one continuous architectural scene — a real distinction from the
reference image's single unified environment, worth naming rather than
glossing over.

---

## Not in this batch (left as-is, working fine)
Skills tabs, the stats strip, Experience/Profile/Toolkits/Media/Photography/Films
sections and all CVs/credentials are untouched and functional — no new assets needed
for them in this pass.

## Once delivered
Send the files at the paths above (or tell me where they landed) and I'll wire each
into the existing CSS selectors, screenshot the result at desktop + mobile, and bring
it back for your visual approval before touching anything beyond the homepage.

## Financial Intelligence Studio — Phase A/B verification, 2026-12-16

Structural separation, the 8-tab dashboard, and the Monte Carlo simulator (see
`FINANCIAL_INTELLIGENCE_STUDIO_PROPOSAL.md` for the approved plan) are built
and verified:

- **Nav split confirmed independent:** Finance → `#finance-studio`, Projects →
  `#administration`. Scroll-spy tested directly — only the Finance nav link
  activates on the Finance section, Projects does not (the pre-existing
  collision this was meant to fix is gone).
- **Backward-compat anchors tested, all pass:** `#finance`, `#toolkits`,
  `#case-05`, `#mpesa` all still resolve; the hash-driven tab-reveal logic was
  verified to correctly un-hide the right tab and scroll to the target even
  when landing from a different tab than the one that's open.
- **All 8 tabs verified with real content**, screenshotted: Overview,
  Collections, Mission Account, PPC Account (shows the honest 68/159, 43%
  note — not a fabricated standalone workbook), Budget v. Actual, Rental
  Ledger, Simulation, Reports. Cross-tab inline link (PPC → Budget v. Actual)
  tested and works.
- **Monte Carlo simulator tested end-to-end:** ran with seed "42", got
  median KSh 1,216,709 / 5th pct KSh 229,900 / 95th pct KSh 2,199,506 / 88.3%
  probability of target — re-ran with the same seed, got identical numbers,
  confirming the reproducible-seed option genuinely works. Histogram renders
  correctly with the target bucket highlighted. Disclaimer text ("Illustrative
  analytical demonstration — not a forecast of actual cathedral finances")
  confirmed visible before and after running.
- **Keyboard accessibility tested directly:** Arrow Right moves focus and
  selection together and toggles the right panel; End jumps to the last tab.
  Matches the ARIA APG manual-activation tab pattern.
- **No console errors** at any point across this testing.
- **Responsive, native-resolution screenshots** via Playwright at desktop
  1920×1080, tablet 834×1194, and mobile 390×844 (including the tab row,
  which wraps cleanly to two columns on mobile with no horizontal overflow).
- **Reduced-motion tested:** tab switching still works correctly with
  `prefers-reduced-motion: reduce` emulated (no animation was added that
  needed gating in the first place).

**Known, expected, not a defect:** the section still sits on the existing
dark bead-pattern background shared with Administration, not a distinct
architectural environment — that's Phase C, explicitly deferred pending your
own reference image, per your instruction not to generate or purchase new
image assets yet. The toolkit "books" are also still plain text/data, not
the dimensional glass-book treatment — same reason, same deferral.

No image-generation credits spent this phase.

## Financial Intelligence Studio — Cinematic visual redesign, 2026-12-16

Approved visual reference: `05-approved-finance-studio-reference.png`/`.webp`
(the fully-rendered obsidian/emerald/gold mockup supplied this phase).

### Image assets generated (Kling AI, model kling-image-v4_0)
- `assets/bg/finance-studio-env.webp` (2400px wide, 16:9 source 2720x1536,
  2k) — desktop background, pure architectural environment (obsidian floor,
  carved Kenyan-heritage pillars, Lake Victoria twilight through panoramic
  glass, emerald/gold lighting), no UI elements. Cost: 2 credits (verified:
  balance 519 → 517).
- `assets/bg/finance-studio-env-mobile.webp` (1000px wide, 9:16 source
  1536x2720, 2k) — mobile/portrait variant of the same environment, same
  materials and lighting, reframed so a pillar fills the left foreground.
  Cost: 2 credits (verified: balance 517 → 515).
- Total this phase: **4 credits** (519 → 515, independently confirmed via
  `query_membership_and_credits` before and after each generation).
- Both originals kept at full generated resolution in `design-references/`
  (`finstudio-env-raw.png`, `finstudio-env-mobile-raw.png`); only the
  optimized WebP derivatives above are referenced by the site.

### Finance glass sculpture — resolved in favour of reuse
The two specs received this phase disagreed: the visual-redesign spec said
to reuse the approved homepage Finance sphere as a lit sculpture; the
asset-generation spec asked for a new "Finance glass sculpture" render.
**No new sphere was generated.** The existing `assets/art/sphere-finance.webp`
(already approved for the homepage) is reused, placed beside the section
header at `.fin-sculpture`, with a drop-shadow and emerald glow so it reads
as a lit piece rather than a plain icon. This was the cheaper, already-
approved option and is flagged here for confirmation rather than silently
decided.

### Scope of the redesign
- New color tokens added, scoped to `#finance-studio` only: obsidian
  `#080D10`, deep emerald `#064E3B`, glowing emerald `#00C98A`, champagne
  gold `#E5C78B`, luminous gold `#FFD477`, platinum ivory `#F4F1E8`. The
  rest of the site keeps its existing brown/champagne palette untouched.
- The repetitive bead-pattern wallpaper was removed from Finance only
  (`interior.css`'s `#finance-studio, #administration` rule split so
  Administration keeps its bead background and Finance does not).
- All KPI tiles, cards, controls, the simulation form and its histogram,
  and the case-study ledger were restyled as smoked glass (soft
  translucency, backdrop blur, fine gold edge, emerald glow on hover/open),
  reusing the Phase A/B markup and JS unchanged — only CSS was touched for
  the visual pass.
- Every real figure, the Monte Carlo simulator (still 10,000 trials,
  still seed-reproducible), and all accessibility behaviour (ARIA tabs,
  keyboard nav, hash-deep-linking, reduced-motion) were re-verified intact
  after the restyle — re-ran the simulation with seed "42" and got the
  same KSh 1,216,709 median / 88.3% probability as the Phase A/B run.

### Verification this phase
- Console clean at every breakpoint (Playwright + Claude Browser pane).
- All 8 tabs inspected; Overview, Collections, PPC, Budget v. Actual,
  Simulation and Reports screenshotted directly.
- Breakpoints captured: 1920×1080, 1440×900 (previously missing — captured
  this round), 834×1194, 390×844 (plus a wrapped-tabs mobile shot).
  Screenshots: `fin-redesign-desktop-1920.png`, `fin-redesign-laptop-1440.png`,
  `fin-redesign-tablet-834.png`, `fin-redesign-mobile-390.png`,
  `fin-redesign-mobile-390-tabs.png`.
- One real bug found and fixed during this pass: the background rule was
  being silently overridden by a same-specificity rule in `interior.css`
  that still targeted `#finance-studio` for the old bead pattern — fixed by
  removing `#finance-studio` from that rule. Caught by screenshot
  comparison, not assumed from the code.
- Not yet done, left for a future phase per your instruction to wait for
  separate approved references: the dimensional glass toolkit "books" and
  their opening animations.

Credits this phase: 4 (environment ×2). Running total across the session's
image generation: see earlier entries in this file.

## Financial Intelligence Studio — visual review fixes, 2026-12-16 (round 2)

Your "NOT APPROVED" review was correct on every point. Root causes and fixes:

1. **Background almost invisible.** Root cause confirmed by inspecting the raw Kling image directly
   (`finstudio-env-raw.png`) against the live CSS: the artwork itself is fine (Lake Victoria horizon,
   panoramic windows and carved pillars are all clearly visible in the source file). The problem was
   purely integration — `background-size: cover` was applied to the *entire* `#finance-studio`
   section, which is ~2992px tall (built from header + stats + tabs + one tab panel's content). Cover
   sizing against a box that tall forced a ~1.95x vertical zoom, cropping almost everything
   recognizable out of frame, compounded by a gradient overlay that reached fully opaque by just
   over half the section's height. Fix: moved the background onto a new `.fin-hero` wrapper that only
   holds the header/stats/tabs (its height is driven by that content, so `cover` now fits a realistic
   photographic aspect ratio), and the rest of the section continues on a flat obsidian colour with no
   image. Lightened the gradient (now 32–70% opacity instead of 72–100%) and added a radial dark patch
   only behind the heading text for legibility, so the environment reads clearly everywhere else.

2. **Finance sculpture looked pasted on.** The homepage sphere image has its own background (a
   different violet-sunset archway) that doesn't match this environment — confirmed by looking at the
   asset directly. Applied a radial-gradient CSS mask to fade the square frame to transparent around
   the sphere+pedestal, plus a soft emerald ground-glow beneath it to anchor it to the floor. This is
   a real improvement but **not a complete fix** — a faint mismatched-colour halo can still show at
   some sizes, because masking can't change the image's own lighting/background. If this isn't
   convincing enough once you see it live, the honest next step is a new isolated sculpture render
   (transparent/matching background) via Kling AI — not generated yet, pending your approval.

3. **KPI cards read as flat rectangles.** Rebuilt the glass recipe: a radial highlight in the
   upper-left (simulating reflected light), a diagonal sheen layer, a brighter inset top edge, a
   gold-to-emerald edge line on the left, and a stronger backdrop blur/saturation. Verified by cropping
   and inspecting a tile directly rather than assuming the code was enough.

4. **Layout spacing / heading.** Removed the automatic section-number ("03") that was prefixing the
   heading (the site numbers all top-level sections via a shared script.js loop; rather than touching
   that shared script, the Finance eyebrow no longer has the `<span>` the loop targets). Heading is now
   literally "Financial Intelligence Studio" (h2), with "Toolkits that run a cathedral's finances" as
   a styled sub-line directly beneath it. Tightened the margins between header, stats and tabs.

5. **Responsive KPI grids.** Explicit `repeat(4,1fr)` above 900px, `repeat(2,1fr)` at and below —
   giving the requested 4-across desktop / 2×2 tablet / 2-column mobile layout, verified at all three
   breakpoints. All 8 tabs remain visible and wrap to comfortably-sized pill buttons at every width.

No image credits spent this round (CSS/HTML only). Functionality re-verified after the HTML
restructure: tab switching, the hash-deep-link reveal (`#mpesa` correctly reveals the Reports tab),
and console cleanliness all still pass.

Screenshots: `finstudio-env-raw.png` (the independent raw Kling source, for comparison),
`fin-v2-desktop-1920.png`, `fin-v2-laptop-1440.png`, `fin-v2-tablet-834.png`, `fin-v2-mobile-390.png`,
`fin-v2-mobile-390-tabs.png`. The round-1 screenshots (`fin-redesign-*.png`) are kept as the "before"
for comparison.

## Financial Intelligence Studio — Blender sculpture, Archify diagram, currency, 2026-12-16 (round 3)

### Blender MCP: new finance sculpture (replaces the reused homepage sphere)
- Built locally in Blender 5.3.1 via MCP for Blender (no paid API/credits — RenderBoy cloud render was left off).
- Composition: faceted emerald glass gem (Cycles transmission, IOR 1.52) with four ascending polished-gold
  bars rising through it (a growth-chart motif), on an obsidian octagonal pedestal with a thin gold trim ring.
- Rendered 1400x1700, Cycles 400 samples, `film_transparent = True` — confirmed true RGBA alpha
  (`magick identify` reports `TrueColorAlpha`), so no square-frame/color-mismatch problem like the old sphere.
- Files: raw render `design-references/finance-sculpture-raw.png`; editable source
  `design-references/finance-sculpture.blend`; optimized web asset `assets/art/sphere-finance-v2.webp` (900x1093,
  ~32KB, well under the 500KB limit).
- `index.html` `.fin-sculpture` now points at `sphere-finance-v2.webp`; `styles.css` dropped the old
  radial-gradient mask (no longer needed — background is genuinely transparent) and kept only the
  ground-glow + drop-shadow for grounding. The original `sphere-finance.webp` is untouched and still used by
  the unrelated homepage glass-sphere showcase card.

### Impeccable audit (polish pass)
- Manual audit against the craft floor (no Chrome available for the skill's own `shot` CLI, so verified
  directly via the in-app browser at 1920/834/390). Typography, 4-up/2x2/2-col responsive grids, and the
  glass-card recipe from the last round all read as solid — no further changes needed there.
- One real fix applied: `.flow__step` (the "Count & enter → Bank → Reconcile → Check → Report" strip) could
  stretch a lone wrapped item to the full row width at ~768–900px; added `max-width: 220px` so it wraps
  compactly instead.

### Archify: toolkit architecture / data-flow diagram
- Native `dataflow` diagram tracing real repository evidence: `content.js` (`caseStudies[]` line 230,
  `furtherWork[]` line 343) → `script.js` render functions (`#toolkit-list` render line 123, `#further`
  render line 283, `selectFinTab()` line 178, `revealFinPanelForHash()` line 204, the Monte Carlo engine
  lines 212–274) → the live DOM in `index.html`.
- Delivered at `.archify/dataflow-finance-studio-20261216-103957/finance-studio.dataflow.html`; all
  automated gates (validate/deliver/check/browser-check) passed, and it was read in the browser, not just
  automation-checked.
- `file:line` citations are informal tags on each node, not Archify's formal git-pinned `sources`/
  `meta.repository` evidence (that step was skipped for time).

### Currency conversion
- Added an approximate USD line under the two KSh headline KPI tiles only ("Reconciled digital payments"
  KSh 9.05M → ≈ $69.6K; "Annual expenditure budget" KSh 8.2M → ≈ $63.2K), computed from the real figures
  (KSh 9,047,607 and KSh 8,217,625 respectively) at the Central Bank of Kenya's indicative rate of
  KSh 130.02 per USD, dated 25 November 2026 (the most recent dated CBK figure found; CBK's own live daily
  page could not be reached directly, so this is a WebSearch-sourced, dated figure, not a direct page read).
  A dated/sourced footnote was added next to the section's existing "Figures as at 13 October 2026" line.
  The original KSh figures are unchanged everywhere else in the section.

### Text-to-CAD and Lemo-Opuscar — deliberately not used this round
- Text-to-CAD: nothing in this round needed precision engineering modelling (STEP/STL, DFM, PCB, robot
  sim) — the new asset is organic/artistic (glass + metal sculpture), not a mechanical part, so it was
  correctly left out rather than forced in.
- Lemo-Opuscar: not invoked. A WebSearch of its own community security audit (Agent Trust Hub, dated
  2026-11-10) rates it MEDIUM risk / "Warn": its setup clones and runs code from an external GitHub repo,
  downloads ~191MB of remote assets, and — most relevant here — has the agent follow instructions found in
  two markdown files it downloads at runtime with no stated sanitization, a real indirect-prompt-injection
  risk. Combined with the explicit instruction to defer cinematic video until this redesign is approved,
  it was not used or installed this round.

## Portfolio exhibition · 16 December 2026

- AscentNight.blend and AscentNight.png hold the final local Cycles model and RGBA original. assets/art/ascent-night.webp is the transparent 930 px production file. EmeraldRise.blend and EmeraldRise.png retain the earlier lighting pass.
- Financial toolkit library.png supplies individual case-art-1 through case-art-8 WebPs and hall materials. Kibuye Parish Finance Control Room.png supplies process-1 through process-4 and room materials. These are artwork details only. All functional labels, navigation, metrics and attribution are live HTML.
- Five luminous credential sculptures.png supplies five alpha-masked credential-0 through credential-4 WebPs, ordered by CONTENT.credentialCategories. Only the selected asset is shown. No document scans were added.
- The 10 October 2023 office doorway photograph is the authentic full-length portrait. Separate role photographs and all eight historical images remain available.
- The conversion rate and its illustrative date are in CONTENT.displayRate. Production assets use relative paths under assets/art. No external generation or deployment was used.

## Education & credentials — floor reflection fix, 2026-12-16

Bug: the five credential-sculpture tabs (Overview/Maritime/Education/ICT/Compliance)
each swapped the sculpture artwork correctly, but the floor beneath it always showed
the same baked-in emerald-green reflection, because the whole "academy" environment
(pillars, lake-at-sunset windows, and floor strip) came from one static composite image,
`Emerald glass education and credentials.webp`, originally rendered for the emerald
Overview scroll and reused unchanged for every tab.

Fix:
- Pixel-sampled the source image, confirmed a genuine green colour bias (G channel
  exceeding R/B by 10–30+) concentrated in the floor area beneath the pedestal, and
  wrote a NumPy/Pillow script (desaturating only green-biased pixels toward a neutral
  warm tone, leaving the wood pillars, sunset windows and gold highlights untouched) to
  produce `assets/art/academy-environment.webp`, now wired in as the `--school`
  background in `career.css` in place of the original file. No new Blender render was
  needed for this part — a targeted colour correction of the existing architecture was
  the more faithful fix, since the pillars/windows/lake backdrop were already correct
  and didn't need rebuilding.
- Replaced the old `-webkit-box-reflect` hack (Chromium/Safari-only, no Firefox
  fallback, no independent timing control) with explicit `.diploma-reflect` (a
  vertically-flipped, masked, blurred copy of the active credential's own alpha-masked
  artwork — so the reflection is shape-accurate to that object's real silhouette, not a
  generic box mirror) and `.diploma-glow` (a radial light-spill colour-matched per
  category: `#36e39a` emerald for Overview/Education, `#4fb8ff` ocean-blue for Maritime,
  `#5c8dff` sapphire for ICT, `#f4d79a` champagne-gold for Compliance) layers in
  `career.css`/`script.js`. Both crossfade with the sculpture swap over 600ms (within
  the requested 500–700ms window), driven by the same `decode().then()` callback that
  already gated the sculpture's own fade, so all three stay in sync. The existing
  `filter:drop-shadow` contact shadow was kept as-is (a neutral dark shadow is
  physically correct regardless of the lit object's colour, so it didn't need to change
  per tab).
- Did not remodel the five sculptures themselves in Blender: they're flat alpha-masked
  renders (from "Five luminous credential sculptures.png", see above), not separate
  `.blend` scenes, and re-modelling five distinct glass/gold objects from scratch to get
  true ray-traced per-object floor reflections would have been many hours of new
  Blender work for a small UI element. The CSS-composited reflection reuses each
  sculpture's own already-correct silhouette and colour instead, which is both faster
  and (per the user's own stated preference) the "optimized pre-rendered reflection
  passes and lightweight CSS" approach for this kind of element.
- Verified all 5 tabs at desktop, 834px tablet and 390px mobile: correct colour per
  tab, no console errors, no overflow, no leftover green cast in the floor strip or the
  pillar-slice crops used on the section's edges.

## Journal and parish gallery · local development, 16 December 2026

- The [MakeHuman base mesh](https://github.com/makehumancommunity/makehuman/blob/master/makehuman/data/3dobjs/base.obj) explicitly identifies its CC0 release in the OBJ header. SHA-256 8e761e6624b8f54536409135d1636da63b32486a90d4897f84e121d144f6fb4c.
- The [default skeletal weights](https://github.com/makehumancommunity/makehuman/blob/master/makehuman/data/rigs/default_weights.mhw) list CC0 in the file metadata. SHA-256 0f3641d651ae3d00ad6b4ccee43142edb109d3bd909d27d9e4139ef1beed8625. See [MakeHuman licensing](https://static.makehumancommunity.org/about/license.html). Only the right hand and wrist subset is used. No MakeHuman application code or paid stock assets are shipped.
- JournalDusk.blend is the local editable Blender source. JournalDusk-source/ contains the two data files, base.py, model.py and RGBA masters. The generator builds a custom pressure, release and pinch shape-key rig from the finger weights, a lathed pen, cuff and jacket, warm area lights and a keyed paper mesh. Blender 5.3 Cycles CPU, 1024 px, 22 samples. Files author-down, author-lift, author-pinch and author-rest are transparent WebPs totalling 164,038 bytes.
- Joseph supplied Emerald journal page-turning study.png and Afrofuturist Parish Office at Dusk.png as approved ChatGPT artwork for this project. Use is scoped to this portfolio. No public stock license is claimed. Journal-vista, journal-wood and journal-leaf come from the unlettered portions of the study. The office uses parish-room, parish-window, parish-timber, parish-marble, parish-exhibit and nine individual office-0 through office-8 icon WebPs. The office still life is part of the supplied scene. It has no separate mesh.
- Older photographic grip assets are unused. Do not include raw handwriting footage or signature images in publication. All production filenames above are lowercase under assets/art/. Editable masters and original references stay local in the ignored design-references directory.

## Genuine 3D Emerald Armillary globe · 17 December 2026

`globe.js` replaces the flat baked sphere in `.contact__sky` with a real,
interactive WebGL globe (Three.js `0.169.0`, loaded from the `unpkg` CDN at
runtime — no build step, no bundled copy, same pattern this site already
uses for Google Fonts). The approved pedestal, gold-ring base, and Lake
Victoria sunset environment remain the original `k-lake.webp` photograph,
unchanged; only the sphere and its gold ring are now true 3D geometry drawn
over it, aligned to the photo's own globe position.

**Geography, with real sources (Natural Earth, public domain):**
- `assets/data/land-110m.json` (55 KB) — world-atlas's packaged 110m-scale
  Natural Earth land/coastline TopoJSON (`unpkg.com/world-atlas@2`),
  downloaded once and vendored here so continents load from this site, not
  a third-party API, at runtime.
- Kenya's own border and Lake Victoria's outline are shipped inline in
  `globe.js` (37 and 19 points) — extracted once from `world-atlas`'s
  `countries-110m.json` and from Natural Earth's `ne_110m_lakes` layer
  respectively; both are tiny enough not to need their own fetch.
- Kisumu is placed at the coordinates in the brief (−0.1022, 34.7617); the
  four gold routes reach toward Western Europe, the Gulf, maritime
  South-East Asia and North America — career-interest destinations, not a
  record of past employment or travel, per the brief.

**Honest limitations, not hidden:** the floor reflection beneath the live
globe is a cheap live mirror-and-blur of the canvas (matches the globe's
motion, but isn't a physically accurate reflection); the fine Kenyan
geometric engraving visible on the pedestal band in the photo was not
reproduced as a texture on the sphere itself; and the globe's screen
position was aligned to the photograph empirically (by eye, iterating on
screenshots), not from a pixel-measured mask, so it is worth one more look
at extreme window sizes. The still photograph remains the fallback for
`prefers-reduced-motion`, browsers without WebGL, or any load/runtime
failure — the whole script only ever adds to the page; it never removes
the original artwork until it has a working frame to show in its place.

No image-generation credits spent; no new paid assets.

## Kisumu closing scenes
Joseph supplied Kisumu-Codex-Kit.zip for this portfolio. Permission covers this project only. Originals remain in local Downloads. ImageMagick WebP exports in assets/art, measured in bytes:
- Emerald Armillary, scenic crop 1017x760 at 735,0, k-lake 231072. Decorative still, unverified geography.
- Blue hour footer, panorama 715x370 at 1059,0 k-sail 98558, monogram 151x120 at 157,418 k-jo 6318, ornament 120x52 at 0,816 k-band 4614.
- Control triptych, 444px squares at 75,200 and 655,200 resized to 192px, k-core 18328 and k-lit 23496. CSS masks and live SVG progress.

## House of Omondi · 17 December 2026

Source is Joseph’s supplied 1536 × 1024 storyboard, Before and after_ Kenya’s Afrofuturist portfolio.png in local Downloads, for this portfolio only. No third-party reuse rights asserted. ImageMagick WebP quality 94. Paths under assets/art/house-. Geometry gives source crop size and offset. CSS layers use gold, violet, emerald and obsidian in house.css. No generated performer or reference handwriting is used as portfolio evidence.

| Asset | Geometry | Bytes | Purpose |
|---|---|---:|---|
| beam | 640x42+65+4 | 15208 | Slab and diamond |
| column | 73x330+3+13 | 12540 | Side conduit |
| desk | 477x300+224+44 | 63220 | Journal room |
| sketch | 220x145+921+155 | 17134 | Illustrative cathedral |
| cinema | 466x294+236+692 | 68528 | Camera room |
| vault | 464x290+236+372 | 64526 | Crystal and room |
| wing | 104x226+861+386 | 12554 | Open vault sides |

Existing journal-pen, four author sprites, case-art 1–8, four local film previews and posters, credential sculptures, card-projects, sphere-photography, grotto-before and grotto-after retain their existing provenance. No new GLB or Blender files. CSS transitions are reversible. House-demo.mp4 is a review-only 960 × 500 H.264 sequence of 69 Chromium captures at 8 fps, outside the public repository.

## House II physical transition inventory

tools/house_blender.py generates design-references/House-II.blend (151750 bytes, local editable master) and assets/art/house-II.glb (778048 bytes). Run with Blender 5.3 in a separate factory-startup background process. Preserve master edits under another name before regeneration. Meshes and Principled materials were authored locally for this portfolio. No purchased textures. The existing journal vista provides reflections. The first real film poster supplies the screen texture.

Scene frames 1–49 at 30 fps. Codex has hinged cover, upper and lower page blocks, spine, seven curved leaves and a pen. Vault has two moving faceted carriages, bars and a fixed dais. Cinema has an expanding bezel and display. GLB exports applied modifiers and 13 animation clips. mechanics.js seeks these tracks over 1.55 s forward or 0.85 s reverse. CSS and HTML take over when settled. The demonstration is 96 captured browser frames encoded at 8 fps and does not measure runtime FPS.
