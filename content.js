/* =====================================================================
   EDIT THIS FILE: it holds ALL the words, links and pictures on your site.
   You never need to touch index.html, styles.css or script.js.

   Rules: keep the "quotes" around text and the commas at line ends.
   Anything left as "" (empty) is hidden on the site.
   Figures are as at 13 October 2026 (from the live workbooks).
   ===================================================================== */

const CONTENT = {
  house: {
    name: "The House of Omondi", quick: "Quick portfolio view", close: "Close exhibit",
    floors: [
      ["desk","My","Story","Read the journal","profile","Continue to the living journal"],
      ["vault","Finance","Studio","Explore toolkits","finance-studio","Open financial dashboards"],
      ["cinema","Media","Studio","View my work","films","Full film library"]
    ],
    wings: [
      ["experience","Career timeline","timeline","credential-1","professional","Professional experience"],
      ["skills","Skills","core","credential-3","skill-panel","Skills and evidence"],
      ["technology","Technology","laptop","card-projects","administration","Administration"],
      ["photography","Photography","iris","sphere-photography","gallery","Photo gallery"],
      ["credentials","Credentials","cabinet","credential-0","downloads","CV library"],
      ["renovation","Cathedral renovation","cabinet","credential-4","administration","Parish administration"]
    ],
    shortcuts: [["experience","Experience"],["skills","Skills"],["administration","Projects"],["credentials","Credentials"],["downloads","CV library"],["contact","Contact"]],
    library: "Financial toolkit library", preview: "Film preview", full: "Read my full story",
    compare: "Compare stages of construction", before: "Before", after: "Later · 8 May 2025"
  },
  /* ---------- 1. ABOUT YOU ---------- */
  name: "Joseph Omondi Otieno",
  initials: "JO",
  heroFirst: "JOSEPH",          // big outlined word at the top
  heroLast: "OTIENO",           // big solid word at the top
  heroDisplay: "Joseph Otieno",  // the big italic name at the bottom of the hero
  heroRole: "Finance & Administration",
  heroLine: "Counting, banking, reconciling and reporting a cathedral's money, with Excel toolkits I designed to keep every figure right.",
  role: "Bookkeeper / Treasurer · Administrative Secretary",
  headline: "I keep a cathedral's money counted, banked, reconciled and reported, to the shilling.",
  intro:
    "Bookkeeper and Administrative Secretary at St. Theresa's Cathedral, Kibuye (Archdiocese of Kisumu), " +
    "one of the largest Catholic cathedrals in Western Kenya, serving about 2,000 people each Sunday. " +
    "I count the parish's cash, prepare all of its financial reports and design the Excel toolkits that keep the figures right. " +
    "CAMS graduate (KASNEB) with QuickBooks experience.",
  location: "Kisumu, Kenya",
  portrait: "assets/photos/portrait-studio.webp",   // transparent background version
  cv: "assets/docs/Joseph_Omondi_Otieno_General_CV.pdf",   // made by tools/cv/build.py, see README
  heroTitle: "Operations, Guest Services & Audiovisual Professional",
  heroIntro: "A Kenyan operations professional with practical experience in administration, financial management, guest relations, ICT and live audiovisual production. Bringing established professional skills to international and shipboard opportunities.",
  signature: "People. Numbers. Technology.",
  cruiseCv: "assets/docs/Joseph_Omondi_Otieno_Cruise_CV.pdf",
  heroCreds: "CAMS graduate (KASNEB) · Excel & QuickBooks · 7 years at St. Theresa's Cathedral, Kibuye",
  aboutPhoto: "assets/photos/headshot-cutout.png",
  storyRole: "Administrative Secretary, Bookkeeper & AV Technician",
  storyPlace: "St. Theresa’s Cathedral, Kibuye",
  storyDisciplines: "Administration · Finance · ICT · Audiovisual Production",
  storySpread: ["Two pages","Single page"],
  storyTitles: ["Where It Began", "Behind the Control Room", "Beyond the Numbers", "Building for Tomorrow"],
  invite: "Let’s work", together: "together.", fields: "Finance, administration, ICT and media",
  sendMail: "Email me", copied: "Copied ✓", manual: "Select and copy manually",
  experienceLine: "Experience", borders: "without borders.",
  disciplines: "Operations   •   Administration   •   Finance   •   ICT   •   Audiovisual",
  explore: "Explore", workLabel: "My work", connectLabel: "Connect",
  availability: "Open to International & Shipboard Opportunities",

  /* Headline numbers (hero) */
  /* viz = the small picture under each number:
       meter   → bar filled to pct (over 100 shows the extra)
       checks  → row of boxes, pass out of total
       compare → "before" bar vs "after" bar (same unit)
       count   → just the big number counting up */
  stats: [
    { icon: "coins", value: "KSh 9.05M", label: "Reconciled digital payments", href: "#mpesa", for: ["finance", "admin"] },
    { icon: "layers", value: "19,017", label: "Payments reconciled", href: "#mpesa", for: ["finance", "admin"] },
    { icon: "users", value: "≈2,000", label: "People attending each Sunday", href: "#entertainment", for: ["stage", "guest", "admin"] },
    { icon: "calendar", value: "43", label: "Stall units on the rent ledger", href: "#case-03", for: ["finance", "admin"] },
    { icon: "trend", value: "116%", label: "Fundraising target achieved", href: "#case-06", for: ["finance"] },
    { icon: "video", value: "5", label: "Sunday Masses supported (AV)", href: "#entertainment", for: ["stage", "it"] },
    { icon: "doc", value: "KSh 8.2M", label: "Annual expenditure budget prepared", href: "#budget", for: ["finance", "admin"] },
    { icon: "clock", value: "10 min", label: "Weekly report, down from 30–35", href: "#case-02", for: ["finance", "admin"] },
  ],
  ticker: [
    "ROOF APPEAL KSh 1,161,928", "TARGET REACHED 116%", "VARIANCE KSh 0",
    "INTEGRITY CHECKS 10/10 PASS", "PAYBILL ROWS SORTED 2,478", "QUOTATIONS TRACKED KSh 6,902,897",
    "ARREARS MADE VISIBLE KSh 1,230,500", "DOUBLE COUNT PREVENTED KSh 224,880", "TOOLKITS IN USE 15",
  ],

  /* The marble statue in About (full site only). Each word opens a version;
     x, y, w, h = where the word sits on the picture, in % (only change these if you change the picture). */
  statue: {
    src: "assets/art/marble-statue.jpg",
    title: "Five disciplines. One commitment.",
    caption: "AI-generated artwork of my five fields: service, administration, finance, media and faith.",
    symbols: [
      { label: "Ledger: finance", href: "#finance", x: 13.6, y: 61, w: 22, h: 10 },
      { label: "Cathedral: administration and community service", href: "#administration", x: 16.5, y: 47, w: 14, h: 14 },
      { label: "Camera: photography and broadcast", href: "#photography", x: 64, y: 48, w: 11, h: 14 },
      { label: "Mixing console: audiovisual operations", href: "#entertainment", x: 59.5, y: 63, w: 19, h: 8 },
      { label: "Handshake: guest relations", href: "#skills", x: 43, y: 76, w: 12, h: 8 },
      { label: "Scroll: professional journey", href: "#experience", x: 38.6, y: 21, w: 12, h: 13 },
    ],
    words: [
      { label: "Service", href: "?for=guest", x: 27, y: 87.6, w: 10.9, h: 3 },
      { label: "Administration", href: "?for=admin", x: 38.2, y: 87.6, w: 20.4, h: 3 },
      { label: "Finance", href: "?for=finance", x: 59.2, y: 87.6, w: 11.4, h: 3 },
      { label: "Media & Communications", href: "?for=stage", x: 28.8, y: 90.4, w: 30.4, h: 2.8 },
      { label: "Faith", href: "#photography", x: 60.6, y: 90.4, w: 8.3, h: 2.8 },
    ],
  },

  about: [
    "I sit where money, records and people meet. I count every collection myself, bank it, reconcile it against M-Pesa and the bank statement, and report weekly to the Cathedral Administrator, who approves every payment from my figures.",
    "Hand-built documents were slow and easy to get wrong, so I designed a family of Excel toolkits to replace them. I decide what each one must record, check and print; Claude AI writes the formulas and VBA to my specification; I test every result against real cash counts and bank records, and I run them with live data every week.",
    "Alongside finance, I run the cathedral office, which receives visiting bishops, the Apostolic Nuncio and senior government officials, and I have led audio-visual production and ICT for the parish since 2019.",
    "I am now looking to bring this work to international and shipboard roles. I have completed STCW Basic Safety Training and Security Awareness Training; this will be my first service at sea.",
  ],

  /* ---------- 2. CONTACT ---------- */
  contact: {
    email: "omondijose58@gmail.com",
    phone: "+254 740 339 124",
    linkedin: "https://www.linkedin.com/in/joseph-omondi-otieno",
    youtube: "https://www.youtube.com/@TheSpectorPodcast",
    github: "",
    whatsapp: "",
  },

  /* ---------- 2b. TAILORED VERSIONS ----------
     Each version is the same site showing only what fits one kind of job.
     Its link is  https://joseph-omondi-otieno.github.io/?for=ID   (for example ?for=stage)

     HOW TO MAKE A NEW VERSION
       1. Copy one whole block below, from { to }, and paste it after the last one.
       2. Give it a new id (small letters, numbers or - only), a label and its own words.
       3. "sections" = which parts to show, in order. Choose from:
          profile, toolkits, administration, media, photography, films, experience
          (the top of the page, the headline numbers and Contact always show).
       4. Further down, add your new id to the  for: [...]  list of every role, skill card,
          number and photo it should show. Anything with no  for:  list shows everywhere.
       5. Leave cv out until Claude has made that version's CV; the full CV is offered meanwhile.
       6. Optional check for typos (VS Code terminal):  node --test tests/
       7. Save, then publish:  git commit -am "new version"   then   git push
  */
  versions: [
    {
      id: "finance",
      label: "finance & accounts",
      availability: "Open to finance & accounts roles",
      heroTitle: "Bookkeeper / Treasurer",
      heroCreds: "CAMS graduate (KASNEB) · Excel, VBA & QuickBooks · M-Pesa and bank reconciliation",
      intro:
        "Bookkeeper / Treasurer at St. Theresa's Cathedral, Kibuye (Archdiocese of Kisumu). " +
        "I count the parish's cash, reconcile it against M-Pesa and the bank, prepare all of its financial reports " +
        "and design the Excel toolkits that keep the figures right. CAMS graduate (KASNEB) with QuickBooks experience.",
      about: [
        "I count every collection myself, bank it, reconcile it against M-Pesa and the bank statement, and report weekly to the Cathedral Administrator, who approves every payment from my figures.",
        "Hand-built documents were slow and easy to get wrong, so I designed a family of Excel toolkits to replace them. I decide what each one must record, check and print; Claude AI writes the formulas and VBA to my specification; I test every result against real cash counts and bank records, and I run them with live data every week.",
      ],
      sections: ["profile", "toolkits", "experience"],
      cv: "assets/docs/Joseph_Omondi_Otieno_Finance_CV.pdf",
    },
    {
      id: "admin",
      label: "administration",
      availability: "Open to administration roles",
      heroTitle: "Administrative Secretary",
      heroCreds: "Running a busy cathedral office since 2022 · letters, registers, minutes & procurement · CAMS (KASNEB)",
      intro:
        "Administrative Secretary at St. Theresa's Cathedral, Kibuye (Archdiocese of Kisumu), " +
        "one of the largest Catholic cathedrals in Western Kenya, serving about 2,000 people each Sunday. " +
        "I run the office for the resident priest: correspondence, registers, minutes, procurement records and visitors.",
      about: [
        "I run the cathedral office for the resident priest. I write the announcements, letters and minutes, keep the marriage and sacrament files, register contractor quotations and keep the stall rent register.",
        "When paper records were slow and easy to lose, I moved them into Excel: a 43-stall rent ledger with automatic checks and a numbered register of every renovation quotation, each tracked to payment.",
      ],
      sections: ["profile", "administration", "toolkits", "experience"],
      cv: "assets/docs/Joseph_Omondi_Otieno_Administration_CV.pdf",
    },
    {
      id: "guest",
      label: "guest services & front desk",
      availability: "Open to guest services & front desk roles",
      heroTitle: "Reception & guest relations",
      heroCreds: "Front desk of a busy cathedral office since 2022 · English, Kiswahili, Dholuo",
      intro:
        "I sit at the reception and secretary's desk of St. Theresa's Cathedral, Kibuye, in Kisumu: the first person visitors meet. " +
        "The office receives parishioners every day, and guests such as the Apostolic Nuncio, visiting bishops from Uganda, Rwanda and Nigeria, and senior government officials.",
      about: [
        "Every day I welcome visitors, answer their questions and make sure each one reaches the right person.",
        "I have served customers since my first job at a cyber café in Kisumu, where I helped people with computers and research and kept their billing accurate. I speak English, Kiswahili and Dholuo.",
      ],
      sections: ["profile", "administration", "experience"],
      cv: "assets/docs/Joseph_Omondi_Otieno_Guest_Services_CV.pdf",
    },
    {
      id: "it",
      label: "IT support",
      availability: "Open to IT support roles",
      heroTitle: "ICT support · Head of AV / ICT",
      heroCreds: "Sole ICT support for a parish office since 2019 · Linux & networking (CCNA coursework) · built the cathedral website",
      intro:
        "Head of AV / ICT at St. Theresa's Cathedral, Kibuye, in Kisumu, and the only ICT support for the parish office since 2019. " +
        "I keep the office's computers and network running, look after the sound and video systems, and built the cathedral's website.",
      about: [
        "When something stops working in the parish office, I am the one who fixes it: the computers, the network and the audio-visual equipment.",
        "I studied Linux server administration and took Cisco CCNA coursework, and I started out helping customers with computers at a cyber café. I also design Excel tools that automate the office's work; Claude AI writes the VBA to my specification and I test every result.",
      ],
      sections: ["profile", "experience", "technology", "photography", "toolkits"],
      cv: "assets/docs/Joseph_Omondi_Otieno_ICT_CV.pdf",
    },
    {
      id: "stage",
      label: "stage, AV & events",
      availability: "Open to stage, AV & events roles, at sea or on land",
      heroTitle: "Live sound, video & stage",
      heroCreds: "Head of AV at a cathedral since 2019 · Midas M32 digital console · assistant camera operator (2022)",
      intro:
        "I run the sound and video desk at St. Theresa's Cathedral, Kibuye, in Kisumu: five Sunday Masses every week, plus big celebrations led by bishops. " +
        "I started behind the camera as an assistant camera operator, capturing live events for the edit.",
      about: [
        "Every Sunday I run live sound and video for five Masses on a Midas M32 digital console, with TASSO amplifiers, wireless microphones and an LED screen.",
        "During the 2025 cathedral construction we held worship outdoors under tents for nine months, so I set up and ran the sound and video outside, week after week. I have also worked on event and feature films for sport, schools and a hospital.",
      ],
      sections: ["media", "films", "experience", "profile"],
      cv: "assets/docs/Joseph_Omondi_Otieno_Stage_Crew_CV.pdf",
    },
  ],

  /* ---------- 3. CORE COMPETENCIES ---------- */
  expertise: [
    {
      id: "finance", title: "Finance", for: ["finance"],
      summary: "Cash control, reconciliation and reporting.",
      skills: ["Cash counting & banking", "M-Pesa Paybill vs. bank reconciliation", "Weekly & monthly income and expenditure", "Budget monitoring, projected vs. actual", "Payroll schedule: NSSF, NITA, Housing Levy", "Receivables aging & arrears control"],
      tools: ["Excel + VBA", "QuickBooks", "M-Pesa Paybill"],
    },
    {
      id: "admin", title: "Administration", for: ["admin", "guest"],
      summary: "Running a busy cathedral office.",
      skills: ["Office management for the resident priest", "Hosting bishops, the Nuncio & officials", "Contractor quotations & procurement records", "Stall rent register (43 stalls)", "Reports to the Parish Pastoral Council"],
      tools: ["Word", "Excel", "PDF"],
    },
    {
      id: "visual", title: "Audio-visual & ICT", for: ["stage", "it"],
      summary: "Production for five Sunday Masses.",
      skills: ["AV lead for five Sunday Masses", "Live video switching and PTZ camera operation", "Motion graphics for the LED screen (Christmas & New Year countdowns)", "Outdoor worship under tents during 2025 construction", "Event video & photography", "Sole ICT support for the parish office", "Website design (cathedral site)"],
      tools: ["Canon EOS R100", "Canon EOS 60D", "Adobe After Effects", "Linux", "Networking"],
    },
    {
      id: "ai", title: "AI-assisted building", for: ["finance", "admin", "it"],
      summary: "Specify, test, operate.",
      skills: ["Writing precise specifications for AI tools", "Testing outputs against real cash & bank records", "Turning manual documents into searchable systems"],
      tools: ["Claude AI", "ChatGPT", "Google Gemini"],
    },
  ],

  /* ---------- 4. CASE STUDIES (the centrepiece) ----------
     exhibit: optional screenshot in assets/exhibits (names already removed). */
  caseStudies: [
    {
      code: "01", name: "Kibuye Parish Finance Toolkit", area: "Excel + VBA · Mission & PPC accounts",
      result: "KSh 224,880 double count prevented",
      problem: "Each kind of money lived in its own workbook: weekly statements, tithe, brown envelopes, stipend, stall rent and the budget. The same figure was typed in several places and the budget was updated by hand.",
      does: ["Seven entry forms, each entry saved once and reloadable", "Eight reports for the parish priest, print or PDF in one click", "M-Pesa statement import, sorted to income lines by keyword, duplicates left out", "Every entry posts live to the budget and dashboard", "Search, pre-print checks and an automatic daily backup"],
      outcome: "Holds 295 expense lines, 369 stipend lines and 2,478 Paybill rows, and tracks Mission income at 87.8% of projection. Its checks caught 16 register lines worth KSh 224,880 already in the stipend, so nothing was counted twice.",
      role: "I designed how money flows from entry to report to budget. Claude AI wrote the formulas and about 1,100 lines of VBA to my specification. I enter every record and check every report.",
      exhibit: "assets/exhibits/finance-toolkit-checks.png", exhibitCaption: "Checks run before every report",
    },
    {
      code: "02", name: "Weekly Income & Expenditure + Monthly Consolidation", area: "Excel · Mission Account",
      result: "Report time cut to 10 min",
      problem: "Monthly totals meant adding weekly files by hand, where one wrong formula could carry through unseen.",
      does: ["One tab per week, about 37 income sources", "Cash at hand calculated; my count must agree with it", "Monthly summary linked live to every week", "A completeness check that must read zero"],
      outcome: "Weekly report preparation fell from 30–35 minutes to 10, printing included. Building the August summary exposed a formula counting the Paybill subtotal twice: cash at hand showed −KSh 260,990 when the correct figure was KSh 50,753.",
      role: "I count the collections, key every week and present the statement. The Administrator decides payments from it.",
    },
    {
      code: "03", name: "Stall Rent Ledger", area: "Excel · 43 market stalls",
      result: "KSh 1,230,500 arrears made visible",
      problem: "Rent for 43 stalls was kept in Word documents. Nobody could see who owed what, or for how long.",
      does: ["Chart of accounts, general ledger, trial balance", "Receivables aging and an arrears watchlist", "Executive brief for the Parish Pastoral Council", "10 tie-out checks: every figure built two ways"],
      outcome: "All 10 checks pass. 64.9% of 2026 rent collected to date, and the full KSh 1,230,500 still owed was shown to the council, stall by stall, for the first time.",
      role: "I specified the ledger, built the tenant register, entered all the data and report to the council.",
      exhibit: "assets/exhibits/stall-ledger-integrity-checks.png", exhibitCaption: "Integrity & audit checks: 10 of 10 pass",
    },
    {
      code: "04", name: "Tithe Envelopes", area: "Excel · monthly tithe Sunday",
      result: "5 months banked with nil variance",
      problem: "Tithe arrives in named and nameless envelopes and through Paybill. The priest needs one figure, and the bank deposit must match the count.",
      does: ["12 pre-dated count sheets", "Priest's report rewrites itself for any month", "Bank slip: notes banked, coins recorded", "Each month marked RECONCILED, VARIANCE or NOT BANKED"],
      outcome: "KSh 4,560,101 tithe recorded January–October 2026, 78% through Paybill. From June to October every note counted was banked, with nil variance.",
      role: "I count the envelopes, bank the notes, enter every figure and present the report.",
    },
    {
      code: "05", name: "Cathedral Budget: Projected vs. Actual", area: "Excel · 159 lines, two accounts",
      result: "Tracked line by line all year",
      problem: "The annual budget sat apart from actual figures, so nobody could tell mid-year how income and spending were tracking.",
      does: ["Mission (91 lines) and PPC (68 lines), January–December", "Actuals posted monthly from statements, stipend and stall ledger", "Plain-language summary: green for good news, red for bad"],
      outcome: "Combined 2026 projection of KSh 80.7M income against KSh 80.3M expenditure, tracked line by line. 87% of Mission income received by October.",
      role: "I extended both accounts through December, fixed the formula errors and post every actual.",
    },
    {
      code: "06", name: "Fundraising Appeal Trackers", area: "Excel · roof & tiles appeals",
      result: "116% of target · KSh 0 variance",
      problem: "Money for the rectory roof came through five Sunday Masses, weekday Sadaka and Paybill, and the congregation wanted progress every week.",
      does: ["Mass-by-mass entry, Paybill vs. cash", "Denomination counts feed the registers, nothing typed twice", "Dashboard driven by two inputs: price per sheet and target", "Variance line that must read nil before any report"],
      outcome: "KSh 1,161,928 raised against the KSh 1,000,000 target I set: 116%, or 1,161 Decra sheets. The design was reused for the Tiles Appeal, which raised KSh 336,235 in its first eight days.",
      role: "I set the target, counted and banked all the cash, checked every Paybill transaction and gave the weekly updates.",
      exhibit: "assets/exhibits/roof-appeal-dashboard.png", exhibitCaption: "Roof renovation appeal: campaign dashboard",
    },
    {
      code: "07", name: "Contractor Quotations System", area: "Excel + VBA · procurement",
      result: "27 quotes · KSh 6.9M tracked to payment",
      problem: "Contractors sent quotations as separate files in their own layouts. Finding one or checking what was unpaid meant opening file after file.",
      does: ["One-click save with automatic numbering (QT-2026-0001)", "Print on the contractor's letterhead with a PDF in the same step", "Search by contractor, job, status or date", "Arithmetic check flags quantity × rate mismatches"],
      outcome: "27 quotations and 395 item lines worth KSh 6,902,897, all recorded as paid with a nil balance.",
      role: "I specified the workflow, moved every original file into the system and keep each status current.",
      exhibit: "assets/exhibits/quotations-dashboard.png", exhibitCaption: "Quotations dashboard (contractor names replaced A–E)",
    },
    {
      code: "08", name: "Stipend & Bills", area: "Excel · monthly payroll & utilities",
      result: "Every line traceable to its cheque",
      problem: "Salaries, statutory deductions, utilities and allowances were listed by hand each month, with no running view of billed against paid.",
      does: ["Utilities, salaries, allowances, clergy allowances, additional payments", "NSSF employer contribution, NITA levy, Housing Levy", "Billed, paid by cheque and outstanding, every month"],
      outcome: "KSh 6,414,128 billed and KSh 4,855,906 paid by cheque, January–September 2026, every line traceable to its cheque.",
      role: "I prepare the schedule each month and record each cheque; cheques are signed by the authorised signatories.",
    },
  ],

  /* Dashboard figures for each case study, keyed by its code.
     kpis = headline tiles · meter = one % bar · bars = one small bar chart */
  dashboards: {
    "01": { kpis: [["7", "entry forms"], ["8", "reports for the priest"], ["2,478", "Paybill rows sorted"], ["KSh 224,880", "double count prevented"]],
            meter: { label: "Mission income vs. 2026 projection", pct: 87.8, note: "KSh 16.45M of 18.74M" } },
    "02": { kpis: [["10 min", "per weekly report (was 30–35)"], ["≈37", "income sources a week"], ["KSh 260,990", "source error exposed"]],
            bars: { title: "Monthly income, Mission account", unit: "KSh", data: [["Aug (5 wks)", 2213923], ["Sep", 1600148]] } },
    "03": { kpis: [["43", "stalls on the ledger"], ["10 / 10", "integrity checks pass"], ["KSh 1,230,500", "arrears made visible"]],
            meter: { label: "2026 rent collected to date", pct: 64.9, note: "KSh 2.28M of 3.51M due" } },
    "04": { kpis: [["KSh 4.56M", "tithe, Jan–Oct 2026"], ["5 months", "banked with nil variance"], ["12", "pre-dated count sheets"]],
            meter: { label: "Tithe received through Paybill", pct: 78, note: "the rest in envelopes" } },
    "05": { kpis: [["159", "budget lines"], ["2", "accounts: Mission & PPC"], ["KSh 80.7M", "income projected for 2026"]],
            meter: { label: "Mission income received by October", pct: 87, note: "tracked line by line" } },
    "06": { kpis: [["KSh 1,161,928", "raised for the roof"], ["1,161", "Decra sheets funded"], ["KSh 0", "variance"], ["KSh 336,235", "tiles appeal, first 8 days"]],
            meter: { label: "Roof appeal vs. KSh 1,000,000 target", pct: 116.2, note: "target passed" },
            bars: { title: "Where the roof money came from", unit: "KSh", data: [["Sunday Masses", 1052838], ["Weekday Sadaka", 109090]] } },
    "07": { kpis: [["27", "quotations registered"], ["395", "item lines"], ["KSh 6.9M", "works tracked to payment"], ["KSh 0", "balance unpaid"]],
            bars: { title: "Quotations registered per month, 2026", unit: "", data: [["Mar", 13], ["Apr", 5], ["May", 1], ["Jun", 1], ["Jul", 3], ["Aug", 1], ["Sep", 1], ["Oct", 2]] } },
    "08": { kpis: [["KSh 6.41M", "billed, Jan–Sep 2026"], ["KSh 4.86M", "paid by cheque"], ["3", "statutory deductions"]],
            meter: { label: "Bills paid by cheque vs. billed", pct: 75.7, note: "every line traceable to its cheque" } },
  },

  /* ---------- FILMS (Google Drive videos; each must be shared as "Anyone with the link") ---------- */
  filmsPitch: "Event and feature films I've worked on, in sport, education and health, made for the people who couldn't be in the room.",
  /* For one-press playback a film needs `src`: the web address of its MP4 copy.
     `file` is the copy made by tools/video, used only in the preview on this computer. */
  films: [
    { id: "1Et_isAUNUVD9XtQwAe4Kb1ncZnZJMY8Y", src: "", file: "upriser.mp4", poster: "assets/films/upriser.jpg", preview: "assets/films/upriser-preview.mp4", duration: "6:59", title: "The Upriser", note: "Taekwondo tournament coverage", tag: "Sport" },
    { id: "1N41iroiaGLKeuxLlFVFPzeQcSH9mu18J", src: "", file: "st-charles.mp4", poster: "assets/films/st-charles.jpg", preview: "assets/films/st-charles-preview.mp4", duration: "22:15", title: "St. Charles Lwanga Secondary School", note: "School feature", tag: "Education" },
    { id: "1egX0rsHbaJr1X_xFKYcUoyRNUpqpLumt", src: "", file: "jaramogi.mp4", poster: "assets/films/jaramogi.jpg", preview: "assets/films/jaramogi-preview.mp4", duration: "16:20", title: "Jaramogi Oginga Odinga Teaching & Referral Hospital", note: "Hospital feature", tag: "Health" },
    { id: "1zbABeFptYYnKGIXN2BUfbIi3VPS_qVpW", src: "", file: "countdown.mp4", poster: "assets/films/countdown.jpg", preview: "assets/films/countdown-preview.mp4", duration: "1:10", title: "New Year Countdown", note: "Motion graphics rendered for the cathedral's LED screen, customized from an After Effects template", tag: "Motion graphics", role: "Motion graphics customisation" },
    // "A Day at the Control Room" (1O-bhisCOPm2gfn5RqNdrbpOCBdfloIe1) waits here until it's shared
    // as "Anyone with the link" in Google Drive — add its line back once that's done.
  ],

  filmCrafts: [
    { icon: "camera", title: "Camera operation", text: "Event and live coverage" },
    { icon: "layers", title: "Live production", text: "Switching between camera feeds" },
    { icon: "monitor", title: "Screen graphics", text: "Countdowns for the LED screen" },
    { icon: "video", title: "Livestreaming", text: "Masses and major events, with OBS" },
  ],

  furtherWork: [
    { title: "M-Pesa Paybill Reconciliation", text: "Reads the SMS backup, removes duplicates, sorts 898 spellings of account names into income lines and compares each month with the bank.", figure: "19,017 payments · KSh 9.05M" },
    { title: "Brown Envelope Collections", text: "Count log by denomination and a bank slip that writes the amount in words.", figure: "KSh 499,809 · six counts" },
    { title: "Church Dues & SAWO Registers", text: "Three linked workbooks for 52 Small Christian Communities, part payments flagged in amber.", figure: "1,497 members" },
    { title: "Parish Annual Expenditure Budget", text: "Six departments and 43 lines, each costed from unit price, quantity and period.", figure: "KSh 8.2M" },
  ],

  /* Built into the toolkits */
  controls: [
    { title: "Guided entry", text: "Forms with pick lists and validation, so figures go in once, correctly." },
    { title: "Checks before printing", text: "Mismatches, unbanked cash and missing lines are flagged before a report goes out." },
    { title: "Tie-outs", text: "Key totals are built two ways and must agree to the shilling." },
    { title: "Daily backup", text: "A dated backup copy is saved automatically." },
    { title: "Audit trail", text: "A change log records who changed what, and when." },
    { title: "One-click reports", text: "Print or PDF, amounts in words, ready to sign." },
  ],
  workbooksNote: "Original workbooks can be shown at interview, with personal details hidden. Names of members, tenants, contractors, staff and donors are withheld here.",

  /* Administration highlights (counts only, no personal data) */
  officeGallery: {
    year:"2026",
    description:"Correspondence, registers, procurement and visitors: the quiet, careful work that keeps a busy parish in order. Counts are from 2026.",
    groups:["Correspondence & records","Parish administration","Operations & coordination"],
    short:["Sunday & feast-day announcements","Recommendation letters","Sets of meeting minutes","Marriage files","Sacrament ceremonies prepared","ADOK parish & deanery elections","Contractor quotations","Market stalls on the rent register","Bishops hosted from Uganda, Rwanda and Nigeria, plus the Apostolic Nuncio"],
    unit:"countries",more:"Also"
  },
  admin: [
    { value: "40", label: "Sunday & feast-day announcements written in 2026" },
    { value: "16", label: "Recommendation letters: schools, universities, banks, SACCOs and sponsors" },
    { value: "11", label: "Sets of meeting minutes: councils, associations, choir and Small Christian Communities" },
    { value: "19", label: "Marriage files in 2026: banns, registers & letters to the Attorney" },
    { value: "3", label: "Sacrament ceremonies prepared in November 2026: adult baptism, First Holy Communion and confirmation (candidate lists, budgets and reports)" },
    { value: "2026", label: "ADOK parish & deanery elections: election forms, guidelines and returns" },
    { value: "27", label: "Contractor quotations registered for the 2026 renovation works" },
    { value: "43", label: "Market stalls on the rent register I built" },
    { value: "3", label: "Countries' bishops hosted (Uganda, Rwanda, Nigeria), plus the Apostolic Nuncio" },
  ],
  adminAlso: ["Death announcements to neighbouring parishes", "Harambee invitation letters & guest register", "Bank signatory change letters", "Holy Week & Corpus Christi programmes", "Department handover reports", "Catechist programmes & allowances"],

  /* ---------- 5. MEDIA & VISUAL ---------- */
  media: {
    blurb: "I started behind the camera as an assistant camera operator, capturing live events for the edit. Today I run the cathedral's sound and video desk for Sunday Masses and big celebrations, and I cover live liturgies on camera.",
  },


  /* ---------- CATHEDRAL RENOVATION: the administration case study ---------- */
  renovation: {
    title: "2025–2026 Cathedral Renovation",
    location: "St. Theresa's Cathedral, Kibuye, Kisumu",
    summary: "The cathedral was rebuilt around daily parish life. My part was the paperwork and the money trail: every contractor quotation registered as it came in and followed to payment.",
    image: "assets/renovation/nave-renovated.jpg",
    figures: [["27", "contractor quotations registered"], ["395", "item lines recorded"], ["KSh 6,902,897", "quotation total"], ["Nil", "balance outstanding"]],
    work: [
      ["Register", "Numbered and recorded each quotation as it arrived."],
      ["Track", "Followed every quotation through to payment."],
      ["Reconcile", "All 27 are recorded as paid, with a nil balance."],
    ],
    evidence: "The quotations workbook can be shown at interview, with names hidden.",
    evidenceLink: ["See the quotations system", "#case-07"],
    photos: [
      { src: "assets/renovation/grotto-before.jpg", caption: "Construction under way: temporary timber props" },
      { src: "assets/renovation/hall-walkway.jpg", caption: "The walkway at the parish hall and arena during paving works" },
      { src: "assets/renovation/grotto-after.jpg", caption: "The Shrine of the Blessed Virgin Mary during the works", camera: "Canon EOS R100", lens: "RF-S18-45mm F4.5-6.3 IS STM", settings: "f/9 · 1/160 s · ISO 100", taken: "8 May 2025" },
      { src: "assets/renovation/nave-renovated.jpg", caption: "The renovated nave" },
    ],
  },
  /* Web & photography. Each photo may also have (all optional, only true details):
       story: "one line in your words", camera: "Canon EOS R100", lens: "...", settings: "f/5.6 · 1/125 s · ISO 200", taken: "14 September 2025" */
  photographyIntro: "Church photographer for St. Theresa's Cathedral · shooting on a Canon EOS R100 with an RF-S18-45mm lens since August 2025.",
  /* "set" is the collection a photo belongs to in the gallery */
  photos: [
    { src: "assets/photos/photo-02.jpg", caption: "St. Theresa's Cathedral, Kibuye", set: "Sacred Architecture" },
    { src: "assets/photos/photo-06.jpg", caption: "The sanctuary", set: "Sacred Architecture" },
    { src: "assets/renovation/nave-aisle.jpg", caption: "The sanctuary, from the aisle", set: "Sacred Architecture" },
    { src: "assets/renovation/sanctuary-altar.jpg", caption: "The altar and sanctuary", set: "Sacred Architecture" },
    { src: "assets/photos/photo-01.jpg", caption: "The Marian grotto", set: "Sacred Architecture" },
    { src: "assets/photos/photo-05.jpg", caption: "The church chandelier", set: "Light & Texture" },
    { src: "assets/photos/photo-04.jpg", caption: "Statue of the Baptism of Jesus", set: "Light & Texture" },
    { src: "assets/photos/on-set-02.jpg", caption: "Assistant camera operator at a live liturgical event, April 2022", set: "Behind the Lens" },
    { src: "assets/photos/on-set-03.jpg", caption: "Behind the camera, April 2022", set: "Behind the Lens" },
  ],
  audio: [],

  /* ---------- 6. EXPERIENCE (newest first) ---------- */
  experience: [
    {
      highlights: [["19,017","payments reconciled"],[9047607,"digital payments"],[8217625,"annual expenditure budget"]],
      role: "Bookkeeper / Treasurer",
      skills: ["Cash handling", "Payment reconciliation", "Financial reporting", "Budget preparation", "Excel + VBA"],
      evidence: [["Finance case studies", "#finance"], ["Roof appeal result", "#case-06"]],
      photo: "assets/career/2023-10-office-door.jpg",   // shown in the Career record panel (optional)
      for: ["finance", "admin"],
      org: "St. Theresa's Cathedral, Kibuye Catholic Church · Kisumu",
      period: "Aug 2023 — Present",
      points: [
        "Sole preparer of the cathedral's financial reports; the Cathedral Administrator approves every payment from my figures.",
        "Count every collection and report weekly to the parish priest and Administrator; monthly income and expenditure across six departments.",
        "Reconcile M-Pesa Paybill against the bank statement: 19,017 payments worth KSh 9,047,607 in 12 months.",
        "Set the KSh 1,000,000 roof appeal target and tracked every shilling; the appeal closed at KSh 1,161,928 (116%).",
        "Merged separate finance workbooks into one Excel/VBA system: 7 entry forms, 8 reports, M-Pesa import, live budget posting.",
        "Prepare the monthly payroll and bills schedule with NSSF, NITA and Housing Levy: KSh 6,414,128 billed Jan–Sep 2026.",
        "Built the parish annual expenditure budget: KSh 8,217,625 across six departments and 43 costed lines.",
      ],
    },
    {
      highlights: [["43","stalls"],["27","quotations"],[6902897,"renovation quotations"]],
      role: "Administrative Secretary",
      skills: ["Visitor reception", "Complaint handling", "Correspondence", "Records & registers", "Procurement administration"],
      evidence: [["Office work in numbers", "#administration"], ["Stall rent ledger", "#case-03"]],
      photo: "assets/career/2023-08-reception-a.jpg",   // shown in the Career record panel (optional)
      for: ["admin", "guest", "finance"],
      org: "St. Theresa's Cathedral, Kibuye Catholic Church · Kisumu",
      period: "Oct 2022 — Present",
      points: [
        "Run the cathedral office for the resident priest; the office receives the Apostolic Nuncio, visiting bishops from Uganda, Rwanda and Nigeria, and senior government officials.",
        "Run the reception desk, handle enquiries and complaints through to closure, and issue official records and letters.",
        "Moved stall rent from Word into an Excel ledger for 43 stalls with 10 automatic checks, showing the Parish Pastoral Council KSh 1,230,500 of unpaid rent for the first time.",
        "Registered 27 contractor quotations worth KSh 6,902,897 for the 2026 renovation works, each numbered and tracked to payment.",
      ],
    },
    {
      highlights: [["5","Sunday Masses"],["9 months","outdoor production"]],
      role: "Head of AV / ICT",
      skills: ["Midas M32", "Live video switching", "OBS", "EasyWorship", "Troubleshooting"],
      evidence: [["Control room and equipment", "#entertainment"], ["Cathedral website", "#technology"]],
      photo: "assets/av/control-room-old.jpg",   // shown in the Career record panel (optional)
      for: ["stage", "it"],
      org: "St. Theresa's Cathedral, Kibuye Catholic Church · Kisumu",
      period: "Oct 2019 — Present",
      points: [
        "Sole ICT support for the parish office.",
        "Run sound on a Midas M32 and live video switching, with EasyWorship and OBS for presentation and streaming.",
        "Trained a colleague to operate the system; maintain cameras, venue cabling and the digital archive.",
        "Lead audio-visual production for five Sunday Masses, including nine months of outdoor worship under tents during the 2025 cathedral construction.",
      ],
    },
    {
      role: "Accounts & ICT duties",
      skills: ["QuickBooks", "Excel", "Client records"],
      for: ["finance", "it", "admin"],
      org: "Exuviance Professionals · Nairobi",
      period: "Sep 2021 — Feb 2022",
      points: [
        "Generated receipts, keyed client purchases and produced monthly financial reports in QuickBooks.",
        "Built the marketing team's client record system and stock-expiry tracking in Excel.",
      ],
    },
    {
      role: "Assistant camera operator (freelance)",
      skills: ["Camera assistance", "Live event capture"],
      evidence: [["Films", "#films"]],
      photo: "assets/photos/on-set-01.jpg",   // shown in the Career record panel (optional)
      for: ["stage"],
      org: "NewDawn Media Creations · Kisumu",
      period: "2022",
      points: [
        "Captured live liturgical events on a tripod-mounted DSLR for editing.",
      ],
    },
    {
      role: "Cyber café attendant",
      skills: ["Customer service", "ICT help", "Billing records"],
      photo: "assets/career/2018-cyber-cafe.jpg",   // shown in the Career record panel (optional)
      for: ["it", "guest"],
      org: "Harmony Entertainment · Kisumu",
      period: "Jan 2018 — Dec 2019",
      points: [
        "Helped customers with ICT tasks and research; recorded customer usage and billing accurately.",
      ],
    },
  ],

  /* Career in frames: photos shown as a strip in the Career record, oldest first */
  exhibition: {
    results:{"05":"159 budget lines · two accounts","08":"3 statutory deductions · every payment traceable"},
    sections:["Operational problem","My responsibilities","System and solution","Implementation","Validation and testing","Measurable result","Supporting evidence"],
    workflow:["Enter","Reconcile","Validate","Report"],
    kibuye:[["KSh 224,880","Double counting prevented"],["16","Duplicate register lines caught"],["87.8%","Mission income vs. projection"]],
    records:"295 expense lines · 369 stipend lines · 2,478 Paybill rows",
    capabilities:"7 entry forms · 8 reports · Daily automatic backup · M-Pesa statement import · Live budget posting · Pre-print checks"
  },
  displayRate: {kes:130.20, date:"4 December 2026",source:"https://centralbank.go.ke/exchange-rates/"},
  careerFrames: [
    { src: "assets/career/2018-cyber-cafe.jpg", date: "19 June 2018", caption: "At work in the Harmony Entertainment cyber café", for: ["it", "guest"] },
    { src: "assets/career/2021-canon.jpg", date: "21 January 2021", caption: "With a Canon camera, on a lunch stop after a shoot that didn't happen", for: ["stage"] },
    { src: "assets/career/2023-08-reception-a.jpg", date: "31 August 2023", caption: "At the reception and secretary's desk", for: ["admin", "guest", "finance"] },
    { src: "assets/career/2023-08-reception-b.jpg", date: "31 August 2023", caption: "Receiving visitors at the secretary's desk", for: ["admin", "guest", "finance"] },
    { src: "assets/career/2023-09-office-a.jpg", date: "15 September 2023", caption: "In the administrative office", for: ["admin", "guest", "finance"] },
    { src: "assets/career/2023-09-office-b.jpg", date: "15 September 2023", caption: "In the administrative office", for: ["admin", "guest", "finance"] },
    { src: "assets/career/2023-10-office.jpg", date: "5 October 2023", caption: "In the administrative office", for: ["admin", "guest", "finance"] },
    { src: "assets/career/2023-10-office-door.jpg", date: "10 October 2023", caption: "In front of the administrative office", for: ["admin", "guest", "finance"] },
  ],
  credentialCategories:["Overview","Maritime credentials","Education and accounting","ICT and technical training","Professional compliance"],
  education: [
    { title: "Certificate in Accounting and Management Skills (CAMS): Graduate", org: "KASNEB · Level I May 2021, Level II April 2022", period: "2022" },
    { title: "Operating Systems using Linux Server Environment", org: "East Africa Institute of Certified Studies", period: "2021" },
    { title: "Cisco CCNA Routing & Switching: coursework, three modules", org: "KCA University", period: "2018–19" },
    { title: "Kenya Certificate of Secondary Education (KCSE)", org: "St. Charles Lwanga Secondary School", period: "2016" },
    { title: "Police Clearance Certificate", org: "Directorate of Criminal Investigations · available on request", period: "Oct 2026" },
  ],
  /* ---------- SKILLS SHOWCASE ---------- */
  skillGroups: [
    { id: "guest", icon: "users", title: "Guest Relations & Front Office",
      items: ["Visitor reception", "Customer service", "Complaint handling", "Professional communication", "Service recovery"],
      story: "I run the reception and secretary's desk of a cathedral office, receiving everyone from parishioners to visiting bishops and the Apostolic Nuncio, and following requests through until they are closed.",
      links: [["Experience", "#experience"], ["Office work", "#administration"]] },
    { id: "ops", icon: "briefcase", title: "Operations & Administration",
      items: ["Office operations", "Document management", "Stakeholder coordination", "Procurement administration", "Operational reporting"],
      story: "Announcements, minutes, registers, sacrament files and contractor quotations: 27 quotations worth KSh 6.9M registered and tracked to payment.",
      links: [["Administration", "#administration"], ["Quotations system", "#case-07"]] },
    { id: "finance", icon: "chart", title: "Finance & Reporting",
      items: ["Cash handling", "Payment reconciliation", "Financial reporting", "Budget preparation", "Excel-based financial systems", "QuickBooks"],
      story: "I count and bank the parish's cash, reconcile it against M-Pesa and the bank, and prepare all of its financial reports.",
      links: [["Case studies", "#finance"], ["M-Pesa reconciliation", "#mpesa"]] },
    { id: "ict", icon: "monitor", title: "ICT & Digital Solutions",
      items: ["Networking", "Hardware and software troubleshooting", "Website development", "Digital workflow improvement", "AI-assisted systems implementation"],
      story: "Sole ICT support for the parish office since 2019. I built the cathedral website and turned manual documents into Excel systems, using AI tools to my specification and testing every result.",
      links: [["Cathedral website", "#technology"], ["Toolkits", "#toolkits"]] },
    { id: "av", icon: "video", title: "Live AV & Broadcast",
      items: ["Midas M32", "PTZ camera operation", "Live video switching", "OBS", "EasyWorship", "LED displays", "Technical installation and maintenance"],
      story: "Sound and video for five Sunday Masses and major celebrations, including nine months outdoors under tents during the 2025 construction.",
      links: [["Control room", "#entertainment"], ["Films", "#films"]] },
    { id: "media", icon: "camera", title: "Photography & Media",
      items: ["Photography", "Videography", "Canon cameras", "Adobe Lightroom", "Adobe After Effects", "Visual storytelling"],
      story: "Church photographer for St. Theresa's Cathedral, and assistant camera operator on live liturgical events in 2022.",
      links: [["Photography", "#photography"], ["Films", "#films"]] },
    { id: "sea", icon: "anchor", title: "Maritime Readiness",
      items: ["STCW Basic Safety Training", "Security Awareness Training", "Continuous Discharge Certificate", "Seafarer's Medical Certificate"],
      story: "Trained and documented for a first contract at sea. My experience so far is on land.",
      links: [["Cruise CV (PDF)", "assets/docs/Joseph_Omondi_Otieno_Cruise_CV.pdf"], ["Credentials", "#credentials"]] },
  ],

  /* ---------- CASE STUDY METHOD (keyed like dashboards) ---------- */
  caseMethod: {
    "01": { how: "One Excel workbook with VBA entry forms. Claude AI wrote the formulas and code to my specification.", checked: "Checks run before every report; they caught 16 lines already recorded in the stipend. I test results against cash counts and bank records." },
    "02": { how: "Linked weekly tabs feeding a monthly summary.", checked: "Cash at hand must agree with my own count, and a completeness check must read zero." },
    "03": { how: "A double-entry style ledger in Excel built from the old Word records.", checked: "10 tie-out checks build every figure two ways." },
    "04": { how: "Pre-dated count sheets feeding one self-rewriting report.", checked: "Each month's count is matched to the bank deposit and marked reconciled or not." },
    "05": { how: "Both accounts laid out line by line through December, with actuals posted monthly.", checked: "Actuals come from the statements, stipend schedule and stall ledger; formula errors were fixed as found." },
    "06": { how: "Mass-by-mass entry feeding the registers and a dashboard driven by two inputs.", checked: "A variance line must read nil before any report." },
    "07": { how: "A VBA register with numbering, search and print to PDF.", checked: "An arithmetic check flags any quantity × rate mismatch." },
    "08": { how: "A monthly Excel schedule of bills, pay and statutory lines.", checked: "Every paid line is traced to its cheque." },
  },

  /* ---------- AV & BROADCAST ---------- */
  avSkills: ["Control room operations", "Live sound mixing", "Midas M32", "PTZ camera systems", "Live video switching", "OBS livestreaming", "EasyWorship", "LED display management", "Motion graphics", "Equipment installation", "Signal cabling", "Technical troubleshooting", "Outdoor AV production", "Training colleagues"],
  avRoles: ["Broadcast AV Technician", "Video Technician", "Stage Crew", "Entertainment Technician", "Audio Technician", "Photography & Media"],
  showreel: "",   // a YouTube video id; the showreel block stays hidden on the live site until this is filled

  /* ---------- CATHEDRAL WEBSITE ---------- */
  website: {
    title: "St. Theresa's Cathedral, Kibuye Catholic Church",
    status: "Live and maintained",
    summary: "The cathedral's public website, so parishioners and visitors can find Mass schedules, the parish office, contacts and directions on any phone.",
    url: "https://sttheresascathedralkibuye.org/",
    desktop: "assets/projects/cathedral-website.jpg",
    mobile: "assets/projects/cathedral-website-mobile.jpg",
    offers: ["Public Mass schedules", "Parish office information", "Contact details", "Directions", "Responsive on phone and desktop", "Ongoing improvements"],
    work: [["Requirements", "Agreed what parishioners need to find"], ["Design", "Planned the pages and look"], ["Build", "AI-assisted development"], ["Test", "Checked on phones and desktop"], ["Deploy", "Published to its own domain"], ["Maintain", "Ongoing updates"]],
  },

  /* ---------- CREDENTIALS (never add certificate or ID numbers) ---------- */
  credentials: [
    { group: "Maritime readiness", icon: "anchor", items: [
      { title: "STCW Basic Safety Training for Seafarers", org: "Kenya Maritime Authority · trained at Kenya Railways Marine School, Kisumu", when: "Issued 17 November 2026" },
      { title: "Security Awareness Training for Seafarers", org: "STCW Regulation VI/6", when: "Issued 17 November 2026" },
      { title: "Seafarer's Medical Certificate", org: "Held", when: "Issued 26 October 2026 · valid to 25 October 2028" },
      { title: "Continuous Discharge Certificate (CDC)", org: "Seaman's Book", when: "In hand" },
      { title: "Passport", org: "Kenyan", when: "Valid to 2030" },
      { title: "Police Clearance Certificate", org: "Directorate of Criminal Investigations", when: "October 2026", detail: "Available to employers on request." },
    ] },
    { group: "Professional qualifications", icon: "award", items: [
      { title: "Certificate in Accounting and Management Skills (CAMS), Graduate", org: "KASNEB", when: "Level I May 2021 · Level II April 2022",
        detail: "Level I, May 2021 sitting: entrepreneurship and management, law and ethics, ICT skills and business mathematics. Level II, April 2022: foundations of accounting, elements of taxation, and marketing and communication. All papers passed." },
      { title: "Cisco Networking Academy: CCNA Routing & Switching, three courses", org: "KCA University, Kisumu", when: "September 2018 – July 2019",
        detail: "Introduction to Networks (September 2018), Routing and Switching Essentials (January 2019) and Connecting Networks (July 2019). Course completions, not the CCNA certification exam." },
      { title: "Operating Systems using Linux Server Environment", org: "East Africa Institute of Certified Studies", when: "6 August – 6 September 2021",
        detail: "Course attended, covering filesystems, RAID and LVM, user accounts, packages, backup and recovery, firewalls and troubleshooting." },
    ] },
    { group: "Education", icon: "doc", items: [
      { title: "Kenya Certificate of Secondary Education", org: "St. Charles Lwanga Secondary School", when: "2016" },
    ] },
  ],

  /* ---------- FIELD NOTES ----------
     Publish an entry by adding { date: "1 January 2027", title: "...", text: "..." } to notes.
     The section stays hidden until there is one. Drafts show only in the local preview. */
  notes: [],
  noteDrafts: [
    { title: "Financial workflow improvements", text: "Draft outline: the old way, what changed, what it saves." },
    { title: "Lessons from nine months of worship under tents", text: "Draft outline: the problem, the setup, what I would do again." },
    { title: "Preparing for a first contract at sea", text: "Draft outline: training, documents, what I learned." },
  ],

  /* ---------- CV FOLDERS: ids match tools/cv/data.json ---------- */
  cvFolders: [
    { id: "sea", icon: "anchor", title: "Maritime & Guest Services", about: "For cruise lines, hotels and front-of-house roles.", ids: ["cruise", "guest"] },
    { id: "office", icon: "coins", title: "Finance & Administration", about: "Bookkeeping, treasury and office management.", ids: ["finance", "admin"] },
    { id: "tech", icon: "monitor", title: "Technology & Entertainment", about: "ICT support, live audiovisual and stage work.", ids: ["it", "av", "stage"] },
    { id: "profile", icon: "camera", title: "Photography & Professional Profile", about: "Media work, and the all-round record.", ids: ["photography", "general"] },
  ],

  /* ---------- AUDIOVISUAL SHOWCASE: what each photograph shows I do ---------- */
  avShowcase: [
    { title: "Midas M32 sound", part: "I mix the cathedral's sound on the digital console for Sunday Masses and large celebrations.", photos: [["assets/av/sound-desk.jpg", "At the desk: Midas M32 console and the TASSO equipment rack"], ["assets/av/midas-console.jpg", "Midas M32 digital mixing console"]] },
    { title: "PTZ cameras", part: "I pan, tilt and zoom the ceiling cameras from the joystick controller during services.", photos: [["assets/av/ptz-controller.jpg", "Dahua PTZ joystick controller"], ["assets/av/ptz-camera.jpg", "One of the ceiling-mounted PTZ cameras I operate"]] },
    { title: "Live video switching", part: "I cut between camera feeds live, using preview and auto or cut transitions.", photos: [["assets/av/video-switcher.jpg", "HDMI video switcher for live streaming and screens"]] },
    { title: "OBS & EasyWorship", part: "I run presentation and streaming: hymn lyrics and readings on screen, and the live stream.", photos: [["assets/av/live-coverage.jpg", "Covering a live liturgy celebrated by the Archdiocese of Kisumu's priests and two bishops"]] },
    { title: "LED display systems", part: "I manage what the LED screen shows, fed through the screen processor in the rack.", photos: [["assets/av/equipment-rack.jpg", "Wireless-mic receivers, MagnImage LED screen processor, power control and DSP controller"]] },
    { title: "Technical cabling", part: "I maintain the venue's signal cabling: microphone inputs and speaker outputs.", photos: [["assets/av/midas-rear.jpg", "Rear of the Midas M32"]] },
    { title: "Troubleshooting", part: "When sound or signal fails, I trace it through microphones, desk, amplifiers and speakers.", photos: [["assets/av/amplifiers.jpg", "Three TASSO PA3250 four-channel amplifiers"], ["assets/av/line-array-speaker.jpg", "TASSO line-array column speaker in the nave"], ["assets/av/wireless-mics.jpg", "TASSO P-920 handheld wireless microphones"]] },
    { title: "Camera installations", part: "I look after the installed cameras and worked alongside the engineers in the control room.", photos: [["assets/av/team.jpg", "With the TASSO engineers, a colleague and the contractor in the control room"]] },
    { title: "Outdoor live production", part: "I filmed outdoor celebrations as an assistant camera operator, and led sound and video for nine months of worship under tents in 2025.", photos: [["assets/photos/on-set-01.jpg", "Assistant camera operator at an outdoor liturgical event, April 2022"]] },
  ],

  /* ---------- THE EVOLUTION OF MY CRAFT: only dates that are on record ---------- */
  timeline: [
    { date: "June 2018", title: "Helping people with technology", text: "Cyber café attendant at Harmony Entertainment: ICT help, research and billing records.", photos: [["assets/career/2018-cyber-cafe.jpg", "At work in the Harmony Entertainment cyber café, 19 June 2018"]] },
    { date: "From October 2019", title: "First control room", text: "Head of AV and ICT. A Yamaha MG166Cx mixer and an XP5000 amplifier were the first equipment I ran. (The equipment photographs are undated.)", photos: [["assets/av/first-mixer.jpg", "The first mixing desk: a Yamaha MG166Cx"], ["assets/av/first-amplifier.jpg", "The first power amplifier: an XP5000"]] },
    { date: "21 March 2021", title: "Lyrics live on screen", text: "In the old control room with a colleague, running the mixer and projecting hymn lyrics live during Mass.", photos: [["assets/av/control-room-2021-a.jpg", "The old control room, 21 March 2021"], ["assets/av/control-room-2021-b.jpg", "Mixing and projecting during Mass, 21 March 2021"], ["assets/career/2021-canon.jpg", "With a Canon camera, 21 January 2021"]] },
    { date: "April 2022", title: "Behind the camera", text: "Assistant camera operator with NewDawn Media Creations, capturing live liturgical events for editing.", photos: [["assets/photos/on-set-02.jpg", "Operating a tripod-mounted camera, April 2022"]] },
    { date: "Today", title: "Digital sound and video", text: "Midas M32, PTZ cameras, live switching, OBS and EasyWorship for five Sunday Masses and large celebrations.", photos: [["assets/av/sound-desk.jpg", "At the Midas M32 desk"], ["assets/av/live-coverage.jpg", "Live liturgy coverage"]] },
  ],

  languages: "English, Kiswahili, Dholuo",
};

if (typeof module !== "undefined" && module.exports) module.exports = CONTENT;  // lets the checks in tests/ read this file
