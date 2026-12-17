# Implementation notes

Static site, no build step, no `package.json`, no test runner beyond the ad-hoc
`node --test tests/` mentioned in `README.md`.

## File map

| File | Role |
|---|---|
| `index.html` | All markup. Section ids map to the nav (`#home`, `#profile`, `#experience`, `#finance-studio`, `#media`, `#projects`, `#contact`, …). |
| `content.js` | Every piece of text, figure, link and asset path, in one `CONTENT` object. Content-only changes go here. |
| `script.js` | Renders `content.js` into the DOM, wires up all interaction: the tailored-version switcher, the Financial Intelligence Studio tabs and "control room" case-study modal, the career-gallery/journal UI, nav scroll-spy, lightboxes, the Monte Carlo simulator. |
| `styles.css` | Base styles (layout, typography, most sections). |
| `career.css` / `career.js` | The "My Story" journal section and the "exhibit gallery" (suspended career photographs with prev/next). |
| `exhibition.css` | The Financial Intelligence Studio's case-study display cases and "control room" modal. |
| `player.js` | The native film/media player ("screening room"), predates this release. |
| `tools/cv/` | `data.json` + `build.py`; regenerates the nine tailored CVs in `assets/docs/`. |

## Financial Intelligence Studio

- `#finance-studio` shows 8 toolkit case studies (`content.js: caseStudies[]`) as display
  cards (`#toolkit-list`); clicking one opens a "control room" `<dialog>` built by
  `openControlRoom()` in `script.js`, with per-section navigation (Problem / Responsibilities
  / Solution / Implementation / Validation / Result / Evidence).
- KES figures are the real, recorded ones. A secondary USD line is computed at render time
  from `content.js: displayRate` (`{kes, date, source}`) via `secondaryCurrency()`/`usd()` in
  `script.js` — never hand-typed, so it always matches the KES figure and the cited rate.
  A `.fx-toggle` button lets a visitor hide the USD line (`body.kes-only`).
- The Monte Carlo simulator (`script.js`, seeded `mulberry32`/`gaussianFactory`) is explicitly
  commented and labelled as illustrative; it never reuses real cathedral figures.
- The finance hero sculpture image is `assets/art/ascent-night.webp` (not the
  `sphere-finance-v2.webp` Blender render built earlier in this release — that file and its
  companion `finance-sculpture.blend` are still in `assets/art/`/`design-references/` but are
  no longer referenced anywhere; see "Known limitations" below).

## Career / "My Story" section (new this release)

- `#profile` is a "story-stage" / journal UI (`career.css`) built from `content.js`'s
  `storyRole`, `storyPlace`, `storyDisciplines`, `storyTitles`, and the existing `about[]` /
  `skillGroups[].story` text, with a `<dialog id="story-full">` for the expanded story.
- `#experience` is now an "exhibit gallery" of suspended career photographs
  (`content.js: careerFrames[]`, `.walk` prev/next controls), followed by the existing
  6-role accordion (`renderRoles()`) and a redesigned 5-category credentials browser
  (`content.js: credentials[]`, `credentialCategories[]`) with its own illustrative
  "credential sculpture" renders (`assets/art/credential-0..4.webp`).
- The old `<nav class="rail" aria-label="Section progress">` scroll-spy sidebar was removed;
  the main top nav now does scroll-spy itself (`updateNavigation()` in `script.js`), including
  `data-also` grouping for sub-sections.

## Known limitations (as of this release)

- `assets/art/sphere-finance-v2.webp` and `design-references/finance-sculpture.blend` /
  `finance-sculpture-raw.png` (this release's Blender-built finance sculpture) are orphaned —
  nothing in `index.html`/`script.js`/`content.js` references them anymore. Safe to delete in
  a future pass if the current `ascent-night.webp` hero image is the one to keep.
- No automated test suite runs in CI; `node --test tests/` (per `README.md`) is manual.
- No GitHub Actions workflow exists for Pages — `main` is served directly as classic GitHub
  Pages (Settings → Pages → Deploy from branch). A push to `main` is itself the deploy.

## Journal and office update · 16 December 2026

The journal at #profile uses the existing content.js biography and SVG alphabet. script.js drives the hand from the same partial path length as the ink, including the skew and projected nib offset. It blends two Cycles poses during lifts, moves the pen to its rest and uses a separate pinch pose. The page turns over 1,870 ms. A 24 × 9 canvas mesh uses the Blender sheet's projection equations, including vertical variation at the free corner. The completed leaf is rasterised for the turn only. Resting pages use selectable text. No live 3D engine or external inference is needed.

Journal controls include arrow keys within the controls, mouse drag, touch, full text, pause/resume, replay, skip and static reduced-motion mode. At 740 px and below the view defaults to a single page and offers a spread toggle. The hand may extend beyond the stage and is clipped without document-level scrolling.

The #administration header, three live HTML panels and additional responsibilities use office.css, C.officeGallery, C.admin and C.adminAlso. Nine native details controls retain full descriptions. The existing renovation study follows the gallery.

Playwright Chromium tested 1920×1080, 1440×900, 834×1194 and 390×844. One cache-disabled localhost run at each size reached DOMContentLoaded in 638, 606, 1015 and 1384 ms respectively. No document overflow, console errors or HTTP errors observed in these checks. Measurements reflect this host and run only. The demo video uses 24 browser-clock samples per second and is not a live GPU frame-rate measurement.

### In production as of 16 December 2026

This journal and administration work shipped to `main`/production in the
`release: complete portfolio journal, administration gallery and visual
refinements` merge, after an independent review against the approved
references and a fresh pass of desktop/tablet/mobile checks and all 19
automated tests. See `DEVELOPMENT_HANDOVER.md` for the release's commit
hashes and the recovery tag taken before deploying it.

## Kisumu contact scene, blue-hour footer and scroll control (17 December 2026)

- `#contact` ("Emerald Armillary"): a decorative emerald-glass globe with a
  gold armillary ring (`assets/art/k-lake.webp`), an SVG overlay
  (`.contact__sky svg`) whose paths animate a gold "route" line and spark on
  first scroll into view (`IntersectionObserver` adding `.lit`, gated by
  `@media (prefers-reduced-motion: no-preference)`), email/phone/social
  links, and a clipboard-copy button with a manual-select fallback when the
  Clipboard API is unavailable.
- `#kisumu` (footer): a cinematic "blue hour" panorama
  (`assets/art/k-sail.webp`) behind a statement line, then a four-column
  directory (brand/clock, Explore, My work, Connect). The Kisumu local-time
  clock (`Africa/Nairobi`) ticks exactly on the minute boundary and
  resyncs on tab visibility change, rather than polling.
- Scroll-to-top control: a CSS custom property `--angle` (0–360deg, driven
  by scroll fraction) paints the return-to-top ring's progress; an
  `.ending` class marks the last ~100px of the page.
- All of the above lives in the new `kisumu.css` stylesheet and the
  corresponding `index.html`/`script.js`/`content.js` diff on commit
  `01c4182`, merged into `main` as `e925b80`. See
  `DEVELOPMENT_HANDOVER.md` for test results, the recovery tag, and the
  investigation of two stale (pre-existing, unrelated) manual-test
  assertions in `tests/browser-check.js`.
