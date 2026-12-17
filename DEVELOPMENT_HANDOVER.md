# Development handover — 2026-12-16 release

## What shipped

`main` (production, served as GitHub Pages at
https://joseph-omondi-otieno.github.io) was fast-forwarded from the whole
`portfolio-v2-kenyan-luxury` branch: the entire Kenyan Afrofuturist v2 redesign
(hero environment, glass-sphere showcase, screening room, nine tailored CVs,
Financial Intelligence Studio) plus this release's additions — the "My Story"
journal UI, the suspended-photo career exhibit gallery, the Finance Studio
"control room" case-study modal, and computed KES→USD currency display.

- Release commit: `665695a` (`feat(portfolio): My Story journal, career
  gallery, Finance Studio control room`)
- Previous production commit: `9bc4850`
- Recovery tag (points at the previous production commit, pushed to `origin`):
  **`pre-v2-release-20261216`**
- Development branch `portfolio-v2-kenyan-luxury` pushed to the `development`
  remote (`portfolio-development` repo) at the same commit, `665695a`.
- `main` on `origin` (`joseph-omondi-otieno.github.io` repo) confirmed at
  `665695a` after push — verified by comparing `git ls-remote` against the
  local commit hash.

## How to roll back

GitHub Pages here is "classic" (Settings → Pages → Deploy from branch `main`,
no Actions workflow) — a push to `main` *is* the deploy, and reverting `main`
is the rollback:

```
git checkout main
git reset --hard pre-v2-release-20261216
git push origin main --force-with-lease
```

Only do this if a serious regression reaches production; `--force-with-lease`
(not a bare `--force`) refuses to run if someone else has since moved `main`.

## Test results (this release)

- **QA** (Playwright, 1920×1080 / 1440×900 / 834×1194 / 390×844): all 17
  requested feature areas pass; zero console errors; zero horizontal overflow
  at any viewport; all images/CVs resolve. See `IMPLEMENTATION.md` for the two
  non-blocking notes (an orphaned asset, a dynamically-built video element).
- **Security/privacy audit**: no API keys/tokens, no third-party names, no
  ID/bank numbers, no certificate scans anywhere in the repo.
- No automated test suite runs in CI (none exists); `tests/content.test.js`
  and `tests/browser-check.js` exist for manual use (`node --test tests/`),
  not run as part of this release's verification.

## Known limitations

See `IMPLEMENTATION.md`. In short: `assets/art/sphere-finance-v2.webp` and its
`.blend` source are shipped but unused (safe to remove later); no CI; GitHub
Pages classic deploy has no build step to fail loudly if something's wrong —
always re-check the live URL after a push.

## Production release · floor-reflection fix, 16 December 2026

Independently verified and deployed `dbcbdde` (`fix(portfolio): per-sculpture
floor reflections in Education & credentials`) — the only commit `main` had
over `origin/main` at the time, confirmed fast-forward-safe before pushing.

- `main` pushed to `origin` with a plain `git push` (no force). **Local and
  remote now match exactly:** `dbcbdde0d88af2f4a7e41a1acc0c2bd96e0390c3`.
- Recovery tag `pre-v2-release-20261216` confirmed still present on `origin`,
  untouched by this release.
- Live-verified at `https://joseph-omondi-otieno.github.io/#education`: all 5
  credential tabs (Overview, Maritime, Education, ICT, Compliance) checked
  directly — each shows its own correctly colour-matched floor
  reflection/glow (emerald, ocean-blue, emerald, sapphire, champagne-gold
  respectively), zero console errors.

## Production release · journal and administration redesign, 16 December 2026

Joseph approved the "My Story" journal hand/pen animation and the
administration ("the office behind the altar") gallery for production, after
independent review against the approved references and a full local test
pass. Merged `journal-handwriting-local` into `main` (merge commit
`release: complete portfolio journal, administration gallery and visual
refinements`), preserving the floor-reflection fix above.

- What shipped: the animated journal on `#profile` (auto-advancing
  ink/turn/rest cycle, pause/resume, replay, keyboard/touch/mouse control,
  `prefers-reduced-motion` fallback to static pages) and the administration
  gallery on `#administration` (parish correspondence/records/admin figures,
  expandable detail rows). Both are built from stripped, non-identifying hand
  cutouts and synthetic renders only — no original handwriting, signatures,
  private footage or full source photos are in this repository.
- A development-only review found three unused raw photographic assets
  committed earlier in the branch's history that were never wired into the
  site. They were removed from the working tree, and the commit history of
  the two affected branches on the private `development` remote was
  separately rewritten (with a verified backup taken first) to remove them
  from history as well, before this merge. That cleanup is documented in full
  on the `development` remote's copy of this file; it never touched `main` or
  this production repo.
- Known, previously disclosed limitation: the journal hand's skin realism and
  exact pen/page contact are an approximation, not a photoreal render —
  consistent with the project's privacy rule against using real handwriting
  or photo footage.

## Production release · Kisumu contact scene, blue-hour footer and scroll control, 17 December 2026

Joseph approved Codex's Kisumu redesign for production: the Emerald Armillary
contact section (`#contact`), the Kisumu Blue Hour cinematic footer
(`#kisumu`), and the live Afrofuturist Emerald Core scroll-progress control
(the return-to-top ring). Merged `feature/kisumu-contact-footer` (commit
`01c4182`) into `main` (merge commit `e925b80`), preserving everything
shipped before it (floor-reflection fix, journal/administration redesign).

- **Recovery tag** `pre-kisumu-release-20261217` → `5c1e76b` (the exact
  pre-release production state) pushed to `origin` before deploying.
  Previous recovery tags (`pre-v2-release-20261216`, `pre-journal-release-20261216`) confirmed still present and untouched on `origin`.
- **Private backup**: `feature/kisumu-contact-footer` and
  `recovery/kisumu-5c1e76b` pushed to the `development` remote, hashes
  confirmed identical to local (`01c4182`, `5c1e76b`). A verified local
  bundle backup also exists at
  `E:\07-BACKUPS\Kisumu-20261217\kisumu-01c4182-100501.bundle`. The final
  merged production state (`e925b80`) was also pushed to `development` as a
  `main` branch for an additional off-site copy.
- **Assets**: six new WebP images in `assets/art/` (`k-band`, `k-core`,
  `k-jo`, `k-lake`, `k-lit`, `k-sail`), largest 231,072 bytes (≈ 225.6 KB),
  all within the project's ~500 KB limit. Provenance documented in
  `design-references/ASSET_MANIFEST.md`: sourced from Joseph's own supplied
  "Kisumu-Codex-Kit.zip", permission scoped to this project, originals kept
  locally outside the repo.
- **Tests**: `node --test tests/` — 19/19 pass, independently re-run.
  All 9 CV PDFs independently confirmed to exist on disk and return
  HTTP 200. Desktop/tablet/mobile (1920×1080 / 834×1194 / 390×844)
  checked, zero console errors, zero horizontal overflow at any size.
  `prefers-reduced-motion` confirmed to disable the armillary route/spark
  animation (`animationName: none` under `reduce`, same CSS block also
  gates the footer's firefly-dot animation).
- **Independent investigation of the two outstanding manual-test
  assertions** (`tests/browser-check.js`, not part of the automated 19):
  both are confirmed **stale test expectations, not regressions**, and the
  code paths they exercise are untouched by this branch's diff (verified
  directly against the `feature/kisumu-contact-footer` vs `main` diff):
  - `checkVersionPage()`'s hardcoded `ALL` section list still says
    `"toolkits"`; the actual top-level section's id was renamed to
    `finance-studio` at some earlier point, with `toolkits` kept only as an
    internal `<span class="anchor">` for old deep links. The real section
    renders correctly; the test file's list was never updated to match.
  - `checkRoles()`'s media check expects each role's first `<img>` to be
    that role's own photo, or (when a role has no photo) a `.role__facts`
    element. By current, intentional design (`roleBody()` in `script.js`,
    unchanged by this release), every role panel's main photo is always the
    consistent "office portrait" (role 0's photo), with each role's own
    distinct photo offered separately via a "View role photograph ↗"
    button when one exists. No `.role__facts` class exists anywhere in the
    current markup at all — it is leftover from an earlier design. Role 0
    passes this check only by coincidence (role 0's photo *is* the office
    portrait).
  - Neither was weakened or forced to pass; both are left failing in
    `tests/browser-check.js` as an accurate record. Recommend updating that
    file in a future, separate pass to describe the current design, rather
    than as part of this release.
- **Security/privacy audit**: no names beyond Joseph himself, no ID/bank
  numbers, no certificate scans, no secrets or tokens, no raw/unlicensed
  stock imagery — all new assets traced to Joseph's own supplied source
  material, scoped to this project only.
- **Live-verified on production** (fresh browser session, after a hard
  reload past GitHub's CDN cache): `#contact`, `#kisumu`, and `#education`
  all render correctly at desktop and mobile widths, zero console errors;
  the Kisumu local-time clock matched real `Africa/Nairobi` time to the
  minute at the moment of checking.
- **Known limitation, unchanged from the brief**: the contact-section globe
  uses still artwork with animated highlights, not true geographic rotation
  or precise map geometry — a decorative, intentionally non-literal piece,
  as documented in `design-references/ASSET_MANIFEST.md`.

### Rollback, if ever needed

```
git checkout main
git reset --hard pre-kisumu-release-20261217
git push origin main --force-with-lease
```

## House of Omondi · local review · 17 December 2026

Branch feature/house-of-omondi starts at verified private tip 8f1b572. Recovery branch recovery/house-8f1b572. Public main was ba38a6f at fetch. Do not deploy this branch without fresh approval.

- 1e7b213 adds the three interactive scenes, quick links and renovation comparison. 823effe adds secondary navigation, revised hero artwork sizing, globe framing and browser regression coverage.
- house.js runs after the existing content and variant scripts. The journal preview reads the first biography passage. The full story button opens the original dialog. The continuation link leads to the original hand and chapter experience. The toolkit buttons delegate to the original cases. Native video controls play local previews and link to the full library. All original sections remain accessible without opening the previews.
- The hand sprites have distinct pixel values for all six pairs. The rig was not rerendered. Preserve the existing keyed frame_set approach if rendering again. No new Blender sources or external generation. The renovation images are distinct stages and camera positions, not aligned final-condition evidence. Only the second has a recorded date.
- node --test tests/*.test.js passed 19/19. Evaluate tests/house.browser.js in Playwright with checkHouse(page) after loading the full local site. Passed twice, including keyboard reversal, story and case dialogs, four advancing video clocks, slider, CV responses and width checks at 320/360/390/768/1024/1440/1920. Original tests/browser-check.js still flags the section vs #toolkits anchor and five career media expectations, as on production. Photo and statue checks pass. No assertions removed.
- Local Chromium warm sample at 1440x900 before final hero and globe sizing gave LCP 360 ms, CLS 0 and one 112 ms interaction. No field INP or WCAG certification. Recheck on hardware with throttling. The globe reached globe-live and reduced motion retained k-lake. No console errors during the measured pass.
- Review priorities are the reflected live sphere, mobile contact, tailored CV links, the six compact disclosure shortcuts and the perspective of the open journal. The additional depth is CSS and cropped art. A physically articulated book and new 3D rooms remain future work. Keep quick access visible so guest services, finance, AV and ICT recruiters can reach evidence without traversing the exhibits. No timed recruiter study was conducted.

## Phase II · local preview only

Start at feature/house-of-omondi. Recovery branch recovery/house-f6d0ed0 retains the previous approved foundation. Do not publish.

- 7d6df49 maps the historical toolkits alias to its parent finance section during tailoring. Restored the download ID for role-specific PDFs. The role test now checks the intentionally shared office portrait, enlargement source and each employment period. Player setup skips pages without films.
- ac4d91c adds the Blender timeline, shared on-demand canvas and live desk mounting. b2b594a fixes initial layout shifts and transition sizing. The controller moves the original journal nodes without duplicating IDs. Keep the DOMContentLoaded order and render-blocking gallery initialization. Visit #floor-desk, #floor-vault and #floor-cinema.
- Run node --test tests/*.test.js. In Playwright evaluate tests/house.browser.js and call checkHouse(page). Run tests/browser-check.js functions checkVersionPage, checkStatue, checkRoles and checkPhotos on full, finance, admin, guest, it and stage pages. The 19 Node tests, 24 legacy checks, eight toolkit titles, four preview clocks, CV responses, keyboard reversal and seven widths passed locally. The 390px native fullscreen and playback check passed. FFprobe found no audio streams in the previews. Full hosted film audio remains unverified.
- At 1440 x 900, three local Chromium samples gave LCP 504/304/352 ms, CLS 0/0/0 and quick view event durations 128/168/176 ms. Phase I sample was 360 ms, 0 and 112 ms. The event durations are slower and do not establish field INP. No errors in those three runs. No full assistive technology or hardware audit.
- Recruiters can use Quick portfolio view and the CV link directly. Hero identity, discipline and availability remain visible. Small screens and reduced motion retain immediate HTML. Additional exhibit rooms are disclosures with individual motion, not complete 3D destinations.
- Remaining visual issues include switching between authored stills and simplified 3D geometry, light and perspective differences, and lack of simulated paper physics. The 3D scene uses the same external Three.js version as the globe. Slow or failed module loading leaves the CSS path usable. One canvas serves the three transformations. No new hand rig or paid assets.
