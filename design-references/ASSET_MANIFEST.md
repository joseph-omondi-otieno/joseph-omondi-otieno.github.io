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
`03-approved-homepage-benchmark.webp`). Total spend this session: 100 credits
(20 Finance + 80 the remaining four), 560 of 660 remaining. Raw 2048×2048 PNGs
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

## Not in this batch (left as-is, working fine)
Skills tabs, the stats strip, Experience/Profile/Toolkits/Media/Photography/Films
sections and all CVs/credentials are untouched and functional — no new assets needed
for them in this pass.

## Once delivered
Send the files at the paths above (or tell me where they landed) and I'll wire each
into the existing CSS selectors, screenshot the result at desktop + mobile, and bring
it back for your visual approval before touching anything beyond the homepage.
