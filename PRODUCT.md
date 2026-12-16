# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** employers outside Kenya hiring for land-based roles in hospitality, audiovisual, finance or administration. They are screening a candidate they have never met, from an unfamiliar workplace and country, and need to judge quickly whether the experience is real and fits the role.

**Secondary:**
- Cruise and shipboard recruiters. Sea roles are one option among several, not the lead.
- Kenyan employers.
- Employers sent a tailored link with an application: `?for=finance`, `admin`, `guest`, `it` or `stage`. These readers arrive with one job in mind.

## Product Purpose

The personal portfolio of Joseph Omondi Otieno. It shows evidence behind a CV: what was done, with which tools, and what resulted. It succeeds when an employer trusts the evidence enough to download the CV or make contact.

## Positioning

A rare combination: one person runs a cathedral's money, its office, and its live sound and video, with evidence for each. Finance, service and AV support this claim together; no single one replaces it on the full site. Tailored versions may narrow to one field.

## Operating Context

- Recruiters may open the site on a phone, from a CV, LinkedIn or an application email.
- Tailored versions filter the same content by role (`versions` and `for:` lists in `content.js`). Each has its own CV.
- The nine CV PDFs are generated from `tools/cv/data.json` by `tools/cv/build.py`. A fact changed on the site may also need changing there.
- Original workbooks can be shown at interview, with personal details hidden.

## Capabilities and Constraints

- Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages. No server.
- All text, links and figures belong in `content.js`. `index.html`, `styles.css` and `script.js` change only for an explicitly requested design change.
- Images stay under about 500 KB; photos live in `assets/photos/`.
- Existing deep links must keep working, including `#finance`, `#toolkits`, `#case-01` to `#case-08`, `#mpesa` and `#budget`.
- Films play from Google Drive and must be shared as "Anyone with the link".
- Never publish names of parishioners, tenants, contractors, staff or donors; ID or bank account numbers; or certificate scans.
- Joseph has no sea service yet. STCW training is complete, but experience so far is on land.
- Cisco CCNA is completed coursework, not the certification exam.

**Open decisions**
- `content.js` still leads with "Open to International & Shipboard Opportunities" and a cruise CV link. Whether to reword this for the land-first priority is undecided.
- Whether the cathedral must stay prominent for secular employers is undecided. It is the real workplace behind most of the evidence, but was not confirmed as a binding commitment.

## Brand Commitments

- Name: Joseph Omondi Otieno.
- Kenyan identity and cultural heritage stay part of how the site presents him.
- AI use is stated openly: Claude AI writes formulas and VBA to his specification and he tests the results; AI-generated artwork is labelled as such.
- Existing signature line: "People. Numbers. Technology."
- Approved visual references are recorded in `design-references/DESIGN_REFERENCES.md`, which also sets an approval process for each section.

## Evidence on Hand

Figures in `content.js` are stated as at 13 October 2026, from the live workbooks.

- Finance: 19,017 M-Pesa payments worth KSh 9,047,607 reconciled over 12 months; roof appeal closed at KSh 1,161,928 against a KSh 1,000,000 target; eight case studies (`caseStudies`).
- Administration: 27 contractor quotations worth KSh 6,902,897 tracked to payment; a 43-stall rent ledger; counts of letters, minutes and sacrament files (`admin`).
- AV: five Sunday Masses, about 2,000 people each Sunday, nine months of outdoor worship under tents in 2025; photos in `assets/av/`; four films (`films`).
- Technology: the live cathedral website, https://sttheresascathedralkibuye.org/.
- Redacted workbook screenshots: `assets/exhibits/`.
- Career photos: `assets/career/`. Photography: `assets/photos/`, `assets/renovation/`.
- Credentials: KASNEB CAMS graduate, STCW Basic Safety Training, Security Awareness Training (`credentials`).

**Absent, do not invent:** testimonials, press, client logos, a showreel, published field notes, and any work for international employers.

## Product Principles

1. **Evidence before claims.** Every claim leads to a figure, photo, case study or document.
2. **Real figures only.** Every number traces to a workbook. Simulations are labelled illustrative.
3. **Show the combination.** The full site should make money, office and live production read as one person's work, not three CVs.
4. **Explain the unfamiliar.** Readers abroad may not know M-Pesa, KASNEB, a Paybill or a parish council. Give enough context to value the work.
5. **Protect the people behind the records.** Privacy outranks a more persuasive exhibit.

## Accessibility & Inclusion

No formal standard has been set. The site already has a skip link, keyboard-operable tabs and reduced-motion handling; keep them working. Its language is English.
