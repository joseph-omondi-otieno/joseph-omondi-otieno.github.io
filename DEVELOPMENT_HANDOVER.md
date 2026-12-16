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

## Independent verification · Claude, 16 December 2026

Reviewed Codex's `journal-handwriting-local` checkpoint (`346d319`) independently before any backup push. Did not reset, overwrite or discard anything.

- **Git state recovered:** `main`/`origin/main` unchanged (still 1 commit behind on the floor-reflection fix, not yet pushed — separate open item). `journal-handwriting-local` (346d319) and recovery branch `journal-before-gallery-86736a5` existed only locally, on no remote.
- **Automated tests re-run independently:** `node --check script.js` clean; `node --test tests/` — all 19 tests pass (matches Codex's reported count).
- **Tool connectors verified directly (not assumed):** Figma MCP connected (Professional plan, Collab seat — confirmed via `whoami`). GitHub MCP connected. Kling AI connected, 515 credits remaining — unchanged since the last recorded balance, confirming no generation credits were spent on this checkpoint. Blender MCP **not currently connected** (`localhost:9876` unreachable; on-disk addon also reports outdated vs. the installed server) — consistent with the handover note that local Blender ran headless/disconnected from MCP. Higgsfield Blender Bridge is not yet authorized in this session.
- **Visual comparison against approved references:** Codex's own `Writing-comparison.png`, `Turn-comparison.png` and `Office-comparison.png` (in the recorded Codex output folder) were inspected directly, side-by-side against the live implementation. The administration "office behind the altar" panel is a close match to its reference. The journal writing/page-turn view matches the reference's composition and mood; the known gaps Codex already disclosed (skin realism, exact hand-to-pen/page contact) are real and visible on close zoom, consistent with their own notes — not newly found, not hidden.
- **Live re-verification (own browser pass, not reused screenshots):** `#profile` and `#administration` checked at 1920×1080, 834×1194 and 390×844, plus default pane width. Tested: auto-advance, pause/resume, Next (page turn + chapter carryover), mobile single/two-page toggle, administration detail expand/collapse, `prefers-reduced-motion` (correctly falls back to static pages, hand/canvas hidden). Zero console errors at every check.
- **Security/privacy finding — fixed:** three unreferenced raw photographic assets (`assets/art/writing-grip.webp`, `page-grip.webp`, `page-fingers.webp`) were committed to the public `assets/art/` path but never wired into any CSS/JS/HTML. `writing-grip.webp` showed a visible real pen brand name and more raw skin detail than the production-used cutouts. Since GitHub Pages serves every file in the repo regardless of whether code references it, these were directly fetchable once pushed, which conflicts with this project's own stated rule ("only stripped hand cutouts... no full source photo... in the repository or any public folder"). **Removed** (`git rm`) before this backup push; the three Blender-rendered poses actually used by the site (`author-down/-lift/-pinch/-rest`) are untouched and still wired exactly as before.
- **Not changed, flagged for a future pass:** the journal hand's skin realism and exact pen/page contact remain approximate, as Codex already disclosed — no 3D rework was attempted this pass (Blender MCP isn't currently connected, and no render/credit spend was authorized for this verification step). Physical iOS/Android and screen-reader checks remain open, as previously noted.
- **Outcome:** `journal-handwriting-local` pushed to the `development` remote for backup only, at the commit that includes the asset cleanup above. **Not merged into `main`, not deployed.** Joseph's visual approval is still required before any further step.

## Production release · floor-reflection fix, 16 December 2026

- Verified `main` was exactly 1 commit ahead of `origin/main` (`dbcbdde` only, the per-sculpture floor-reflection fix) and fast-forward-safe (`git merge-base --is-ancestor origin/main main`). Recovery tag `pre-v2-release-20261216` confirmed present both locally and on `origin`.
- Pushed `main` to `origin` with a plain `git push` (no force). **Local and remote now match exactly:** `dbcbdde0d88af2f4a7e41a1acc0c2bd96e0390c3`.
- Live-verified at `https://joseph-omondi-otieno.github.io/#education`: all 5 credential tabs (Overview, Maritime, Education, ICT, Compliance) checked directly — each shows its own correctly color-matched floor reflection/glow (emerald, ocean-blue, emerald, sapphire, champagne-gold respectively), zero console errors.
- `development` remote re-confirmed unchanged by this step: `journal-handwriting-local` still at `d4131b5...` (matches local), journal/administration redesign still **not** merged into `main` and **not** deployed.

### ✅ Resolved — history rewrite · 16 December 2026, user-authorized

The raw hand-photo exposure logged above has been remediated by rewriting pushed history on the two affected branches, with explicit authorization.

1. **Backup first.** Full mirror clone + verified bundle of `portfolio-development` saved to `E:\07-BACKUPS\2026-12-16-development-repo-pre-filter-repo\` before any rewrite (`git bundle verify` confirmed all 3 branches, complete history, sha1).
2. **Installed `git-filter-repo` 2.47.0** (`python -m pip install git-filter-repo`; logged in the machine's `INSTALLATION_LOG.md`/`TOOL_REGISTRY.md`).
3. **Rewrote in an isolated clone** (cloned from the local backup, not from GitHub directly — its own `origin` was the backup file, so there was no way to touch the real remote by accident) with `--invert-paths --path assets/art/writing-grip.webp --path assets/art/page-grip.webp --path assets/art/page-fingers.webp`.
4. **Verified surgical precision before pushing anything:**
   - `portfolio-v2-kenyan-luxury`'s hash was **unchanged** (`91db197...`) — it never contained these files, confirming nothing unrelated was touched.
   - Searched the rewritten history for the 3 old blob SHAs and the 3 filenames — **zero matches** on both.
   - Diffed old vs. new tip trees: `journal-handwriting-local`'s tip tree was **byte-identical** before/after (the files were already gone from its tip); `journal-before-gallery-86736a5`'s tip (which *was* `86736a5`) now differs by **exactly those 3 files and nothing else**.
   - No tags exist on `development` at all — nothing else to check there.
   - Re-ran all 19 tests against the rewritten content (both in a bare clone, where one pre-existing, unrelated check needs a locally-generated/gitignored preview file to pass, and with that file present, where all 19 pass) and re-verified the journal page-turn animation and the administration gallery live in a browser — both render and animate identically, zero console errors.
5. **Pushed with lease protection, scoped to exactly the 2 affected branches:**
   ```
   git push --force-with-lease=refs/heads/journal-handwriting-local:4b69e6ed398849381a9d55fdd28bd8004eed173b \
            --force-with-lease=refs/heads/journal-before-gallery-86736a5:86736a55638f0eea9a5a1a47978b69ca6d1aa3f6 \
            https://github.com/joseph-omondi-otieno/portfolio-development.git \
            journal-handwriting-local:journal-handwriting-local \
            journal-before-gallery-86736a5:journal-before-gallery-86736a5
   ```
   `origin` (production) and its recovery tag were never referenced by this command and are confirmed unchanged.
6. **Replacement hashes:**
   - `journal-handwriting-local`: `4b69e6ed398849381a9d55fdd28bd8004eed173b` → **`7a38a1ae4d9229177ff9e8e9699f557f188e25fe`**
   - `journal-before-gallery-86736a5`: `86736a55638f0eea9a5a1a47978b69ca6d1aa3f6` → **`5032fd5451121529656f437897f7fee638318ce0`**
   - `portfolio-v2-kenyan-luxury` (unaffected): `91db1975fd4cda0f184734c175a02c256246be41` (unchanged)
7. **Confirmed on the remote:** `git ls-remote development` shows only the new hashes; the old blob SHAs are unreachable from any ref, local or remote.

**Remaining limitation, disclosed rather than hidden:** GitHub can retain a force-pushed commit's objects in its own backend for some time after a rewrite — reachable by direct SHA, not by browsing — until its internal garbage collection runs. Checked directly: `portfolio-development` has **0 forks** and its only collaborator is the owner (`joseph-omondi-otieno`), so there was no fork network or other account that could have retained a copy. If a stronger guarantee is wanted, GitHub Support can be asked to purge cached views of the old commits; not done here since it wasn't asked for.
