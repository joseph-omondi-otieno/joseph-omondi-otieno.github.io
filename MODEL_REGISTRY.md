# Model / tool registry — this project

Which AI tools and models touched this portfolio, and for what. The machine-wide registry
(all projects) lives at `D:\07-DEVELOPMENT-REGISTRY\TOOL_REGISTRY.md` and
`MCP_REGISTRY.md` — this file only covers use on this repo.

| Tool | Used for | Output in this repo |
|---|---|---|
| Codex / ChatGPT | The "My Story" journal UI, the career exhibit gallery, the Financial Intelligence Studio "control room" case-study modal, the dynamic KES→USD conversion, the credentials browser redesign | `career.css`, `career.js`, `exhibition.css`, most of the `script.js`/`index.html`/`content.js`/`styles.css` diff on this branch |
| Claude (this session) | Impeccable UI/UX audit of the Finance Studio, the Blender-built emerald/gold finance sculpture (now superseded, see `IMPLEMENTATION.md`), an Archify architecture diagram of the Finance Studio's data flow, an Anatomy interactive money-flow figure, researched KES/USD rate and attribution, final QA/security verification and this release's documentation | `design-references/finance-sculpture.blend` (orphaned), `.archify/` output (gitignored, local only), `assets/interactive/` figure (not yet embedded) |
| Blender MCP (`mcp-for-blender`) | Rendered the finance sculpture above (Cycles, transparent PNG → WebP) | superseded, not referenced live |
| Archify skill | Generated a dataflow diagram tracing the Finance Studio's real render functions | `.archify/dataflow-finance-studio-*/` (gitignored, local only — not published) |
| Anatomy skill | Built an isometric "reconciliation gauge" explainer figure | `assets/interactive/money-flow.html` (built, verified, not yet linked from `index.html`) |
| Impeccable skill | Design QA pass against the approved Finance Studio reference image | one real fix (`.flow__step` wrap at tablet width); flagged a few cosmetic nits in the new Story section (not fixed — out of scope for this pass) |

No paid/external credits were spent on this release beyond what earlier sessions already
recorded; no live financial transactions were made or simulated.

## Journal / administration production release · 16 December 2026

| Tool | Used for | Output in this repo |
|---|---|---|
| Codex / ChatGPT | The "My Story" journal hand/pen animation (`journal.css`, journal controller in `script.js`) and the administration ("office behind the altar") gallery (`office.css`) | `journal.css`, `office.css`, the journal/administration diff in `index.html`/`script.js`/`content.js` |
| Claude (this session) | Independent review of the above against approved references; found and removed three unused raw photo assets committed earlier in the branch's history; installed and ran `git-filter-repo` (with a verified backup first) to remove them from the private development repo's history too; merged the approved work into `main`, re-ran all 19 tests and desktop/tablet/mobile checks, security/privacy audit, recovery tag, and deploy to production | this merge (`release: complete portfolio journal, administration gallery and visual refinements`), `DEVELOPMENT_HANDOVER.md` |

No generation credits were spent verifying or merging this release; no live financial
transactions were made or simulated.

## Kisumu contact/footer production release · 17 December 2026

| Tool | Used for | Output in this repo |
|---|---|---|
| Codex / ChatGPT | The Emerald Armillary contact section, the Kisumu Blue Hour footer, and the live scroll-progress control (`kisumu.css`, the matching `index.html`/`script.js`/`content.js` diff) | `kisumu.css`, `assets/art/k-*.webp` (6 files), commit `01c4182` |
| Claude (this session) | Independently verified the branch/commit/backup bundle existed before touching anything, re-ran all 19 tests and the manual QA checklist, investigated two failing manual-test assertions and confirmed they're stale (not regressions), pushed the private backup, merged to `main`, recovery tag, deploy, live production verification, documentation | this merge (`e925b80`), `DEVELOPMENT_HANDOVER.md` |

No generation credits were spent on this release; no live financial transactions were
made or simulated. All six new image assets trace to Joseph's own supplied source
material (`Kisumu-Codex-Kit.zip`), scoped to this project only.
