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

## Local My Story journal checkpoint · 16 December 2026

Branch `journal-handwriting-local` starts at `dbcbdde`. This work is local only. Joseph requires preview approval before publication. Keep the existing production branch and credentials work intact.

- The journal markup lives in index.html, the hand layers and sleeve in journal.css, and the stroke and page-turn controller in script.js. The existing about and storyTitles data in content.js remain authoritative. The opening left page is blank. Later spreads show the preceding chapter, while phones display one page.
- The visible journal advances automatically through ink, dock, turn, pickup and rest. Leaving the viewport, hiding the tab, opening the full story or pausing stops the frame loop. A forward swipe or Next completes the passage and turns the leaf. Previous restores a completed chapter immediately. Replay restarts it. Skip and reduced motion use static pages.
- The existing single-stroke alphabet drives both the pen tip and selectable text. The local handwriting clip informed the pauses, stroke speed variation and line returns. No original handwriting coordinates, signatures, private footage or full source photo belong in the repository or any public folder. Only stripped hand cutouts in assets/art are used. The grip for turning is assembled from the same photo. The sleeve and pen are drawn in CSS.
- A 2D canvas projects narrow textured strips of the completed page for two seconds. The static pages remain HTML and SVG. Always unhide the leaf before measuring it. The desktop dock is at the lower edge of the book to fit alongside the existing portrait. No WebGL or remote renderer is required.
- Verified on local Chromium at 1920×1080, 1440×900, 834×1194 and 390×844. Tested automatic completion, page carryover, pause/resume, replay, keyboard, mouse drag, simulated touch, skip, reduced motion and the full-story dialog. Recheck on physical iOS and Android before publication. Run node --test tests/content.test.js tests/versions.test.js and node --check script.js. Serve on loopback and open /#profile.
- This is an approximation of hand movement. For a more exact pinch, obtain a separate page-turn performance with no private writing visible. Do not upload private material for generation.

## Latest local checkpoint · journal and administration · 16 December 2026

Supersedes the previous cutout implementation. Work remains on journal-handwriting-local. Recovery branch journal-before-gallery-86736a5 preserves the starting point. No push, merge, cloud render, generation credit or publication. Obtain Joseph's approval before deployment.

- Preview /#profile and /#administration on the loopback server at port 8738. The portrait stays beside the journal. Use Two pages on mobile to see both leaves. Read my full story bypasses animation.
- See IMPLEMENTATION.md and design-references/ASSET_MANIFEST.md. Keep JournalDusk.blend and JournalDusk-source/ separately backed up because they are ignored. Local Blender ran in background mode while the two live connectors were disconnected.
- Checked automatic progression through all four chapters, final resting pen, pause/resume, replay, skip, full biography, reduced motion, keyboard, mouse drag, touch swipe, phone spread toggle, all nine office disclosures by keyboard and a simulated touch disclosure. All 19 content/version tests passed. Screen-reader and physical phone checks remain open.
- Differences from the studies include the preserved portrait and headline, a smaller animated book, discrete pre-rendered finger poses, approximated page contact and a baked office still life. The additional responsibilities wrap to retain all six descriptions. Do not confuse browser-clock footage with physical hardware performance.
