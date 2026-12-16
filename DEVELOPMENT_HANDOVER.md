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
