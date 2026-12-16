# Financial Intelligence Studio — component layout & asset proposal

Status: **proposal only, nothing built yet**, per the explicit instruction to propose
before implementing. No image-generation credits spent. Written 2026-12-15.

## 0. Two things found during inspection, before any design work

**A. Two of the reference image's stat tiles are fabricated — already flagged and
agreed.** Using the four approved real figures instead: KSh 9.05M reconciled,
19,017 payments reconciled, 43 stall-rent ledger lines, KSh 8.2M annual
expenditure budget.

**B. Finance and Projects are not actually separate destinations today — this is
a real, pre-existing gap, not a style issue.** Both the top nav's "Finance" link
(`href="#finance"`) and "Projects" link (`href="#toolkits"`) point into the exact
same physical `<section id="toolkits">`, which contains an inner
`<span id="finance">` anchor. The page's scroll-spy only watches top-level
`section[id]` elements, so scrolling into this section always activates
**Projects**, never **Finance** — Finance's nav highlight is effectively dead
code today. Section 6 below proposes the fix.

## 1. Toolkit-name mapping — please confirm two of these

You named seven toolkits for the glass library. Mapped against the real
`content.js` case studies:

| Your name | Real match | Confidence |
|---|---|---|
| Mission Account | `02` Weekly Income & Expenditure + Monthly Consolidation (area: "Mission Account") | Clean match |
| Cathedral Budget 2026 | `05` Cathedral Budget: Projected vs. Actual | Clean match |
| Stipends and Bills | `08` Stipend & Bills | Clean match |
| Rental Ledger | `03` Stall Rent Ledger | Clean match (name only differs) |
| Weekday Collections | `furtherWork`: "Brown Envelope Collections" (KSh 499,809 · six counts) | Likely match — this is a `furtherWork` item, not a full case study, so it has less detail to show |
| Sunday Sadaka | `04` Tithe Envelopes (Sunday tithe) | **Uncertain** — no workbook is actually named "Sadaka"; `04` is the closest real content (Sunday collection, counted and banked) |
| PPC Account | — | **No standalone match.** PPC appears only as 68 of the 159 lines inside `05` Cathedral Budget — there's no separate PPC-only workbook in the data |

**Before building the library I need your call on the two uncertain rows:**
treat Sunday Sadaka as `04` Tithe Envelopes under a display name, and either
drop "PPC Account" as its own book or present it as a filtered view into `05`'s
PPC lines (not a seventh independent workbook)?

## 2. Proposed section architecture

Replaces the current shared `#toolkits` section's finance content with its own
independent section, structured as a tabbed dashboard:

```
<section id="finance-studio">  (new, independent from #toolkits)
  Header: "FINANCIAL INTELLIGENCE STUDIO" eyebrow + lede
  Stat strip: 4 real figures, emerald-glass tiles
  Dashboard nav (tabs): Overview · Collections · Mission Account ·
                        PPC Account · Budget v. Actual · Rental Ledger ·
                        Simulation · Reports
  [tab panel, one of:]
    Overview         → the 4 stat tiles + a short narrative + chart teasers
    Collections       → channel breakdown (Paybill vs cash vs brown envelope),
                         from case studies 01/04/06 + furtherWork data
    Mission Account    → case study 02 in full, its own chart (weekly trend)
    PPC Account        → case study 05's PPC lines specifically, flagged as
                         part of the Budget v. Actual workbook, not separate
    Budget v. Actual    → case study 05 in full: Mission + PPC, variance chart
    Rental Ledger       → case study 03 in full: arrears, aging chart
    Simulation          → the Monte Carlo tool (section 4 below)
    Reports             → the existing "Further toolkits" + "Controls built
                         in" panels, restyled per section 5
  Glass toolkit library (section 3) sits below or beside the tab panel
</section>

<section id="toolkits">  (keeps the generic case-study grid; becomes the real
                          "Projects" destination — see section 6)
```

## 3. Interactive Excel toolkit library — glass book accents

Each of the (pending section 1's answer) 6–7 books gets:
- A short dimensional "book" shape, accent-colored to match its account type
  (reusing the existing emerald/gold/violet/sapphire token system from the
  homepage spheres, not inventing a new palette)
- Hover: reveals the real `area` + one line from `does[0]`
- Click: opens that case study's existing expandable detail (the `.tk` ledger
  row pattern already in the DOM) — no new confidential data exposed, no
  workbook ever downloadable

**Asset need:** these can most likely be done as CSS/SVG constructions (flat
dimensional shapes, same approach as the icons already in the page) rather than
generated images — cheaper, crisper at any size, and matches your "distinctive
three-dimensional silhouette" standard without photoreal-generation risk of
fabricated text on a "book spine." I'd only reach for Kling generation here if
you want a literal illuminated-glass-tome look closer to the sphere renders —
your call, and no credits spent either way until you confirm.

## 4. Monte Carlo simulation — functional, no new dependency

Inputs: expected income, expected expenditure, income variability (σ),
expenditure variability (σ), forecasting period (months), financial target.

Mechanics: client-side, vanilla JS. For N trials (e.g. 5,000), sample income
and expenditure per month from a normal distribution (Box-Muller transform,
no library needed) using the given means/σ, sum across the period, and record
the resulting surplus/deficit. From the N outcomes compute:
- Median outcome
- 5th and 95th percentile (sorted-array lookup)
- Probability of reaching the target (fraction of trials ≥ target)

Rendering: a histogram drawn as inline SVG bars (bucket the N outcomes, scale
bar height to count) plus marker lines for median/5th/95th — no charting
library required for this feature specifically. Clearly labelled in the UI as
"Illustrative simulation — not a financial forecast," with the assumptions
(the five inputs) shown alongside the result every time.

**Asset need: none.** Pure HTML/CSS/SVG/JS.

## 5. Charts — library evaluation

For Collections / Mission Account / Budget v. Actual / Rental Ledger, actual
data exists to chart (real monthly or category figures from the case studies
above) — these will be real, not illustrative-demo, charts.

Two options:

**A — Hand-rolled inline SVG (recommended).** Matches the project's existing
"no build step, no dependency" character (confirmed in `CLAUDE.md` and in the
codebase itself — no `package.json`, no bundler anywhere). A bar/line/donut
chart over 5–10 data points is a small amount of SVG-generating JS, zero
external requests, nothing to version or go stale.

**B — Apache ECharts via CDN `<script>` tag.** No bundler needed either, but
adds a ~1 MB external script dependency fetched from a CDN on every page load,
for capabilities (pan/zoom, rich tooltips, legend toggling) this page's simple
datasets don't really need.

**Recommendation: A.** Flagging B only because you asked me to evaluate it
before choosing — happy to build B instead if you want the richer interaction
model.

## 6. Fixing the Finance/Projects nav collision

- Finance becomes its own top-level `<section id="finance-studio">` (section 2
  above), given its own nav entry pointing at `#finance-studio`.
- "Projects" keeps pointing at the existing `#toolkits` section, which keeps
  its current generic case-study grid — unchanged in content, just no longer
  also carrying all of the finance-specific tabs/dashboard.
- Scroll-spy continues to work correctly once Finance has its own real
  top-level section id to observe.

## 7. Architectural environment

Prototyping now with the existing `hero-environment-v2.webp` as background (no
new generation), per your note that this is acceptable for prototyping. Final,
visually distinct "different room, same building" background is a separate
asset you'll supply a reference for later — not started.

## 8. Accessibility / responsiveness

Tabs: native button-based tab pattern (`role="tablist"`/`role="tab"`/
`role="tabpanel"`, arrow-key navigation, one visible panel at a time) —
same keyboard/focus standard as the rest of the site. Charts: each one paired
with a visually-hidden data table or text summary for screen readers, not
SVG-only. Simulation inputs: native `<input type="range">`/`<input
type="number">` pairs, no custom slider widget that would need its own a11y
work. All of this respects `prefers-reduced-motion` exactly like the existing
`.hcard` tilt code — no new motion exempt from that media query.

## Open questions before I start building anything

1. Sunday Sadaka / PPC Account — treat as described in section 1, or something else?
2. Toolkit library: CSS/SVG books (section 3) or do you want Kling-generated glass books (credits, needs your approval + a reference)?
3. Charts: hand-rolled SVG (A) or ECharts via CDN (B)?
4. OK to proceed with the structural split (new `#finance-studio` section, Projects keeps `#toolkits`) as the first implementation step, once 1–3 are answered?
