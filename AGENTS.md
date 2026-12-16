# Portfolio site — working rules (for Codex and other coding agents)

Personal portfolio website for Joseph Omondi Otieno: plain HTML/CSS/JS, no build step.
Hosted on GitHub Pages at https://joseph-omondi-otieno.github.io.

These are the same rules Claude follows from `CLAUDE.md` in this repo — keep both files
in sync if either changes.

## Where changes go
- All text, links and figures live in `content.js`. Make content changes there only.
- Design/structure changes are fine in `index.html`, `styles.css`, `script.js`, and the
  newer `career.css` / `career.js` / `exhibition.css` files, when the task is a design or
  feature change (not a plain content edit).

## Privacy — never add
- Names of parishioners, tenants, contractors, staff or donors of St. Theresa's Cathedral,
  Kibuye, other than Joseph himself.
- ID numbers, passport/seafarer document numbers, or bank account numbers.
- Certificate or credential scans (illustrative 3D "credential sculpture" renders are fine).

## Images
- Keep images under ~500 KB. Portraits live in `assets/photos/`, career gallery photos in
  `assets/career/`, generated illustrative art in `assets/art/`.

## Development-only assets
- `design-references/`, `.archify/`, and `.impeccable/` are local working folders
  (raw renders, `.blend` files, diagram/tool scratch output). They are gitignored except
  for `design-references/*.md`, which documents the asset trail and should stay committed.

## After every change
Commit with a clear message and push:

```
git commit -am "message"
git push
```

Never force-push, and never merge into `main` (the production branch, served directly as
GitHub Pages) without the user's explicit go-ahead.
