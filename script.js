/* Builds the page from content.js. You normally don't need to edit this file. */
(function () {
  const RAW = window.CONTENT || CONTENT;
  // ?for=stage etc. shows a tailored version (see "versions" in content.js)
  const V = window.Versions ? Versions.pickVersion(RAW, location.search) : null;
  const C = window.Versions ? Versions.filterContent(RAW, V) : RAW;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => (n == null ? "—" : Number(n).toLocaleString("en-US"));
  const html = (sel, s) => { const el = $(sel); if (el) el.innerHTML = s; };

  /* ----- simple text ----- */
  document.title = `${C.name} · ${C.heroTitle}`;
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const v = C[el.dataset.bind];
    if (v) el.textContent = v;
    else if (el.dataset.bind === "availability") el.closest(".kicker")?.remove();
  });
  $("#year").textContent = new Date().getFullYear();

  /* ----- ticker (duplicated for a seamless loop) ----- */
  const items = (C.ticker || []).map((t) => `<span>${esc(t)}<i>▲</i></span>`).join("");
  if (items) html("#ticker", items + items); else $(".ticker")?.remove();

  /* ----- hero words + CVs ----- */
  $("#hero-lead").textContent = V ? C.intro : C.heroIntro;
  $("#hero-sign").textContent = V ? C.heroCreds : C.signature;
  const cv = $("#cv-link");
  if (V && C.cv) { cv.href = C.cv; cv.setAttribute("download", ""); }   // a tailored page downloads its own CV
  document.querySelectorAll("[data-cruise-cv]").forEach((a) => { if (V && V.id !== "stage" && V.id !== "guest") a.remove(); else a.href = RAW.cruiseCv; });

  /* ----- social pills (hero) + nav counts ----- */
  const K = C.contact || {};
  const ICON = {
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  };
  const socials = [
    K.linkedin && ["LinkedIn", K.linkedin, ICON.linkedin],
    K.youtube && ["YouTube", K.youtube, ICON.youtube],
    K.email && ["Email", `mailto:${K.email}`, ICON.email],
    K.phone && ["Call", `tel:${K.phone.replace(/\s/g, "")}`, ICON.phone],
  ].filter(Boolean);
  html("#socials", socials.map(([label, href, icon]) =>
    `<li><a class="pill pill--link" href="${esc(href)}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${icon}<span>${esc(label)}</span></a></li>`).join(""));
  document.querySelectorAll("[data-count]").forEach((el) => {
    const n = (C[el.dataset.count] || []).length;
    el.textContent = n ? `[${String(n).padStart(2, "0")}]` : "";
  });

  /* ----- real headshot in the About section ----- */
  html("#about-photo", C.aboutPhoto ? `<img src="${esc(C.aboutPhoto)}" alt="Joseph Omondi Otieno" loading="lazy" width="480" height="480"><figcaption>${esc(C.name)} · ${esc(C.location)}</figcaption>` : "");
  if (!C.aboutPhoto) $("#about-photo")?.remove();

  /* ----- key figures ----- */
  html("#stats", (C.stats || []).map((s) => `<li class="kf"><a href="${esc(s.href)}"><svg class="ico" aria-hidden="true"><use href="#i-${esc(s.icon || "trend")}"/></svg><b>${esc(s.value)}</b><span>${esc(s.label)}</span></a></li>`).join(""));

  /* ----- profile ----- */
  html("#about-text", (C.about || []).map((p) => `<p>${esc(p)}</p>`).join(""));

  /* ----- marble statue (full site only): symbols open sections, plinth words open the versions ----- */
  const ST = C.statue, stEl = $("#statue");
  if (ST && stEl && !V) {
    const words = ST.words || [];
    stEl.innerHTML = `
      <div class="statue__frame">
        <img src="${esc(ST.src)}" alt="${esc(ST.caption)}" loading="lazy" width="880" height="1100">
        ${(ST.symbols || []).map((w) => `<a class="statue__hot" href="${esc(w.href)}" style="left:${w.x}%;top:${w.y}%;width:${w.w}%;height:${w.h}%" aria-label="${esc(w.label)}"><span>${esc(w.label)}</span></a>`).join("")}
      </div>
      <figcaption>
        <p class="eyebrow"><span>✦</span> The Legacy Gallery</p>
        <h3>${esc(ST.title)}</h3>
        <p class="statue__cap">${esc(ST.caption)}</p>
        <p class="statue__hint">Select a symbol on the marble to visit that work, or choose a tailored view:</p>
        <div class="statue__words">${words.map((w) => `<a href="${esc(w.href)}">${esc(w.label)}</a>`).join("")}</div>
      </figcaption>`;
    stEl.hidden = false;
  } else $("#monument")?.remove();

  /* ----- dashboard pieces for each case study ----- */
  const D = C.dashboards || {};
  const nf = (n) => Number(n).toLocaleString("en-US");
  function meterHTML(m) {
    const fill = Math.min(m.pct, 100);
    const over = m.pct > 100;
    return `<div class="card meter">
      <div class="card__head"><span>${esc(m.label)}</span><b>${m.pct}%</b></div>
      <div class="meter__track" role="img" aria-label="${esc(m.label)}: ${m.pct}%">
        <i style="width:${fill}%"></i>${over ? `<em class="meter__over">+${(m.pct - 100).toFixed(1)}% over target</em>` : ""}
      </div>
      <div class="card__foot">${esc(m.note || "")}</div>
    </div>`;
  }
  function barsHTML(b) {
    const max = Math.max(...b.data.map((d) => d[1]));
    const cols = b.data.map(([label, v]) => {
      const h = Math.max(2, (v / max) * 100);
      const val = (b.unit ? b.unit + " " : "") + nf(v);
      return `<div class="bar" data-tip="${esc(label)}: ${esc(val)}" tabindex="0" aria-label="${esc(label)}: ${esc(val)}">
        <span class="bar__val">${v === max ? esc(val) : ""}</span>
        <i style="height:${h}%"></i>
        <span class="bar__label">${esc(label)}</span>
      </div>`;
    }).join("");
    const table = `<table class="sr-only"><caption>${esc(b.title)}</caption>${b.data.map(([l, v]) => `<tr><th>${esc(l)}</th><td>${nf(v)}</td></tr>`).join("")}</table>`;
    return `<div class="card bars-card">
      <div class="card__head"><span>${esc(b.title)}</span>${b.unit ? `<small>${esc(b.unit)}</small>` : ""}</div>
      <div class="bars" style="--n:${b.data.length}">${cols}</div>${table}
    </div>`;
  }
  function dashHTML(code) {
    const d = D[code]; if (!d) return "";
    const kpis = (d.kpis || []).map(([v, l]) => `<div class="kpi"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
    return `<div class="dashboard">
      <div class="kpis" style="--k:${(d.kpis || []).length}">${kpis}</div>
      ${(d.meter || d.bars) ? `<div class="viz-row${d.meter && d.bars ? " viz-row--2" : ""}">${d.meter ? meterHTML(d.meter) : ""}${d.bars ? barsHTML(d.bars) : ""}</div>` : ""}
    </div>`;
  }

  /* ----- case studies ledger ----- */
  html("#toolkit-list", (C.caseStudies || []).map((t, i) => `
    <div class="tk" id="case-${esc(t.code)}">
      <button class="tk__row" aria-expanded="false" aria-controls="tk-${i}">
        <span class="tk__code">${esc(t.code)}</span>
        <span><span class="tk__name">${esc(t.name)}</span><span class="tk__area">${esc(t.area)}</span></span>
        <span class="tk__result">${esc(t.result)}</span>
        <span class="tk__chev" aria-hidden="true">+</span>
      </button>
      <div class="tk__body" id="tk-${i}" hidden>
        ${dashHTML(t.code)}
        <ol class="cs">
          ${[["Operational problem", esc(t.problem)], ["My responsibilities", esc(t.role)],
             ["System and solution", `<ul class="tk__reports">${(t.does || []).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`],
             ["Implementation", esc((C.caseMethod?.[t.code] || {}).how)], ["Validation and testing", esc((C.caseMethod?.[t.code] || {}).checked)],
             ["Measurable result", `<strong class="cs__result">${esc(t.outcome)}</strong>`],
             ["Supporting evidence", t.exhibit ? "Screenshot below, with names removed." : "The original workbook can be shown at interview, with personal details hidden."]]
            .map(([k, v]) => `<li><h4>${k}</h4><div>${v}</div></li>`).join("")}
        </ol>
        ${t.exhibit ? `<figure class="exhibit"><a href="${esc(t.exhibit)}" target="_blank" rel="noopener"><img src="${esc(t.exhibit)}" alt="${esc(t.exhibitCaption)}" loading="lazy"></a><figcaption><b>Exhibit</b> · ${esc(t.exhibitCaption)}</figcaption></figure>` : ""}
      </div>
    </div>`).join(""));
  /* hover / focus tooltip for the bar charts */
  const tip = $("#viz-tip");
  function showTip(el) {
    if (!tip || !el?.dataset.tip) return;
    tip.textContent = el.dataset.tip; tip.hidden = false;
    const r = el.querySelector("i").getBoundingClientRect(), host = $("#finance-studio").getBoundingClientRect();
    tip.style.left = (r.left + r.width / 2 - host.left) + "px";
    tip.style.top = (r.top - host.top - 10) + "px";
  }
  const hideTip = () => { if (tip) tip.hidden = true; };
  $("#toolkit-list").addEventListener("pointerover", (e) => showTip(e.target.closest(".bar")));
  $("#toolkit-list").addEventListener("pointerout", (e) => { if (e.target.closest(".bar")) hideTip(); });
  $("#toolkit-list").addEventListener("focusin", (e) => showTip(e.target.closest(".bar")));
  $("#toolkit-list").addEventListener("focusout", hideTip);

  /* ----- Financial Intelligence Studio: per-tab dashboards (reusing real case-study data only) ----- */
  html("#fin-collections", [
    ["01", "Kibuye Parish Finance Toolkit — overall reconciliation"],
    ["04", "Tithe Envelopes — Sunday collection"],
    ["06", "Fundraising Appeal Trackers — channel breakdown"],
  ].map(([code, label]) => `<div><h4 class="fin-sub">${esc(label)}</h4>${dashHTML(code)}</div>`).join(""));
  html("#fin-mission", dashHTML("02"));
  (() => {
    const ppcLines = 68, budgetLines = 159;
    html("#fin-ppc", `<div class="kpis" style="--k:2">
      <div class="kpi"><b>${ppcLines} / ${budgetLines}</b><span>PPC lines of the combined budget</span></div>
      <div class="kpi"><b>${Math.round((ppcLines / budgetLines) * 100)}%</b><span>share of the Cathedral Budget</span></div>
    </div>`);
  })();
  html("#fin-budget", dashHTML("05"));
  html("#fin-rental", dashHTML("03"));

  /* ----- Financial Intelligence Studio: accessible tabs (ARIA APG manual-activation pattern) ----- */
  const finTabs = [...document.querySelectorAll("#fin-tabs [role=tab]")];
  function selectFinTab(tabId, opts) {
    const tab = document.getElementById(tabId); if (!tab) return;
    finTabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    });
    if (opts && opts.focus) tab.focus();
  }
  finTabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectFinTab(tab.id));
    tab.addEventListener("keydown", (e) => {
      const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "Home" ? "home" : e.key === "End" ? "end" : null;
      if (dir == null) return;
      e.preventDefault();
      const next = dir === "home" ? 0 : dir === "end" ? finTabs.length - 1 : (i + dir + finTabs.length) % finTabs.length;
      selectFinTab(finTabs[next].id, { focus: true });
    });
  });
  document.querySelectorAll("[data-fin-goto]").forEach((btn) => btn.addEventListener("click", () => selectFinTab(btn.dataset.finGoto)));
  function revealFinPanelForHash() {
    const id = location.hash.slice(1);
    if (!id) return;
    const el = document.getElementById(id);
    const panel = el && el.closest(".fin-panel");
    if (panel && panel.hidden) selectFinTab(panel.id.replace("fin-panel-", "fin-tab-"));
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }
  window.addEventListener("hashchange", revealFinPanelForHash);
  revealFinPanelForHash();

  /* ----- Monte Carlo simulation: illustrative only, never real cathedral figures ----- */
  function mulberry32(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0; return h; }
  function gaussianFactory(rng) {
    let spare = null;
    return function () {
      if (spare != null) { const s = spare; spare = null; return s; }
      let u, v, s;
      do { u = rng() * 2 - 1; v = rng() * 2 - 1; s = u * u + v * v; } while (s === 0 || s >= 1);
      const mul = Math.sqrt((-2 * Math.log(s)) / s);
      spare = v * mul;
      return u * mul;
    };
  }
  const simForm = $("#fin-sim-form");
  if (simForm) simForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const income = +$("#sim-income").value || 0;
    const expenditure = +$("#sim-expenditure").value || 0;
    const incomeVar = (+$("#sim-income-var").value || 0) / 100;
    const expVar = (+$("#sim-exp-var").value || 0) / 100;
    const months = Math.max(1, +$("#sim-period").value || 1);
    const target = +$("#sim-target").value || 0;
    const seedRaw = $("#sim-seed").value.trim();
    const trials = 10000;
    const rng = seedRaw ? mulberry32(Number(seedRaw) || hashStr(seedRaw)) : Math.random;
    const gauss = gaussianFactory(rng);
    const outcomes = new Array(trials);
    for (let t = 0; t < trials; t++) {
      let net = 0;
      for (let m = 0; m < months; m++) {
        const inc = Math.max(0, income + gauss() * income * incomeVar);
        const exp = Math.max(0, expenditure + gauss() * expenditure * expVar);
        net += inc - exp;
      }
      outcomes[t] = net;
    }
    outcomes.sort((a, b) => a - b);
    const pctOf = (p) => outcomes[Math.min(trials - 1, Math.max(0, Math.round(p * (trials - 1))))];
    const median = pctOf(0.5), p5 = pctOf(0.05), p95 = pctOf(0.95);
    const prob = outcomes.filter((v) => v >= target).length / trials;
    const money = (n) => "KSh " + Math.round(n).toLocaleString("en-US");
    $("#sim-out-median").textContent = money(median);
    $("#sim-out-p5").textContent = money(p5);
    $("#sim-out-p95").textContent = money(p95);
    $("#sim-out-prob").textContent = (prob * 100).toFixed(1) + "%";
    const buckets = 24;
    const lo = outcomes[0], hi = outcomes[trials - 1];
    const span = Math.max(1, hi - lo);
    const counts = new Array(buckets).fill(0);
    outcomes.forEach((v) => { const b = Math.min(buckets - 1, Math.floor(((v - lo) / span) * buckets)); counts[b]++; });
    const maxCount = Math.max(...counts);
    const targetBucket = Math.min(buckets - 1, Math.max(0, Math.floor(((target - lo) / span) * buckets)));
    const bars = counts.map((c, i) => `<i class="${i === targetBucket ? "is-target" : ""}" style="height:${Math.max(2, (c / maxCount) * 100)}%" title="${nf(c)} of ${nf(trials)} trials"></i>`).join("");
    html("#fin-sim-histogram", `<div class="histogram" role="img" aria-label="Distribution of ${nf(trials)} simulated outcomes, from ${money(lo)} to ${money(hi)}">${bars}</div>`);
    html("#sim-assumptions", `Assumptions: ${nf(months)} month(s), income KSh ${nf(income)} ± ${Math.round(incomeVar * 100)}%, expenditure KSh ${nf(expenditure)} ± ${Math.round(expVar * 100)}%, target net surplus ${money(target)}, ${nf(trials)} trials${seedRaw ? `, seed "${esc(seedRaw)}"` : ", unseeded (a new run each time)"}. Illustrative only — not a real financial forecast.`);
    $("#fin-sim-results").hidden = false;
  });

  /* ----- films: the screening room itself is built in interior.js ----- */
  if (!(C.films || []).length) { $("#films")?.remove(); $('a[href="#films"]')?.remove(); }
  html("#films-pitch", esc(C.filmsPitch || ""));
  const ytCta = $("#yt-cta");
  if (ytCta) { if ((C.contact || {}).youtube) ytCta.href = C.contact.youtube; else ytCta.remove(); }

  html("#further", (C.furtherWork || []).map((f) => `<div class="control"${/M-Pesa/.test(f.title) ? ' id="mpesa"' : /Budget/.test(f.title) ? ' id="budget"' : ""}><b class="plain">${esc(f.title)}</b><span>${esc(f.text)}</span><em class="fig">${esc(f.figure)}</em></div>`).join(""));
  html("#workbooks-note", esc(C.workbooksNote));
  html("#languages", C.languages ? `<b>Languages:</b> ${esc(C.languages)}` : "");
  $("#toolkit-list").addEventListener("click", (e) => {
    const b = e.target.closest(".tk__row"); if (!b) return;
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", open);
    b.parentElement.classList.toggle("is-open", open);
    b.nextElementSibling.hidden = !open;
  });
  // open the first one so visitors see there's more inside
  $("#toolkit-list .tk__row")?.click();

  html("#controls", (C.controls || []).map((c) => `<div class="control"><b>${esc(c.title)}</b><span>${esc(c.text)}</span></div>`).join(""));

  /* ----- administration ----- */
  html("#admin-list", (C.admin || []).map((a) => `<li class="reveal"><b>${esc(a.value)}</b><span>${esc(a.label)}</span></li>`).join(""));
  html("#admin-also", (C.adminAlso || []).length ? `<span class="also__label">Also:</span>` + C.adminAlso.map((t) => `<span class="tag">${esc(t)}</span>`).join("") : "");

  /* ----- media ----- */
  const M = C.media || {};
  const yt = (C.contact || {}).youtube;
  html("#media-blurb", esc(M.blurb) + (yt ? `<br><a class="btn btn--small" style="margin-top:1rem" href="${esc(yt)}" target="_blank" rel="noopener">Watch my videos on YouTube ↗</a>` : ""));
  html("#photo-intro", esc(C.photographyIntro || ""));
  if (!C.photographyIntro) $("#photo-intro")?.remove();

  /* ----- audio (hidden when empty) ----- */
  const tracks = C.audio || [];
  if (!tracks.length) $("#audio").remove();
  else html("#tracks", tracks.map((t) => `
    <li class="track">
      <div class="track__info"><strong>${esc(t.title)}</strong><small>${esc(t.detail)}</small></div>
      ${t.src ? `<audio controls preload="none" src="${esc(t.src)}"></audio>`
        : t.link ? `<a class="btn btn--small" href="${esc(t.link)}" target="_blank" rel="noopener">Listen ↗</a>` : ""}
    </li>`).join(""));

  /* ----- experience ----- */
  const XP = C.experience || [];
  const years = XP.map((x) => +(String(x.period).match(/\d{4}/) || [0])[0]).filter(Boolean);
  const since = years.length ? Math.min(...years) : null;
  html("#record-meta", [
    [String(XP.length).padStart(2, "0"), "roles on record"],
    since ? [String(new Date().getFullYear() - since), `years working, since ${since}`] : null,
    [String(XP.filter((x) => /present/i.test(x.period)).length).padStart(2, "0"), "roles held today"],
  ].filter(Boolean).map(([v, l]) => `<div><dt>${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join(""));
  const FR = C.careerFrames || [];
  html("#frames", FR.length ? `<div class="frames__track">${FR.map((f, i) => `
    <button class="frame" data-lb="frames" data-src="${esc(f.src)}" data-cap="${esc(`${f.caption} · ${f.date}`)}" aria-label="Open photo: ${esc(f.caption)}, ${esc(f.date)}">
      <span class="frame__img"><img src="${esc(f.src)}" alt="${esc(f.caption)}" loading="lazy" draggable="false"></span>
      <span class="frame__meta"><b>${esc(f.date)}</b>${esc(f.caption)}</span>
    </button>`).join("")}</div>
    <div class="frames__bar"><span>Career in frames · ${FR.length} photos · drag or scroll</span><i><b id="frames-progress"></b></i></div>` : "");
  if (!FR.length) $("#frames")?.remove();
  /* ----- career record: numbered roles + a panel that swaps to the chosen role ----- */
  const live = (x) => /present/i.test(x.period);
  const roleBody = (x) => `
      ${x.photo ? `<figure class="role__photo"><img src="${esc(x.photo)}" alt="${esc(x.role)}" loading="lazy"></figure>`
        : `<div class="role__facts"><span>${esc(x.org)}</span><b>${esc(x.period)}</b></div>`}
      <div class="role__text">
        <p class="role__meta">${esc(x.period)}${live(x) ? ` <span class="live"><span class="dot"></span>Current</span>` : ""}</p>
        <h3>${esc(x.role)}</h3><p class="org">${esc(x.org)}</p>
        <ul>${(x.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        ${x.skills ? `<div class="tags">${x.skills.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
        ${x.evidence ? `<p class="role__evidence">Evidence: ${x.evidence.map(([l, h]) => `<a href="${esc(h)}">${esc(l)}</a>`).join("")}</p>` : ""}
      </div>`;
  function renderRoles(xp) {
    const box = $("#roles"); if (!box) return;
    if (!xp.length) { box.remove(); return; }
    // An accordion of buttons: on phones each role opens below itself; on wide screens the panel on the right shows the open role.
    box.innerHTML = `<div class="roles__list">${xp.map((x, i) => `
      <div class="role-item">
        <button class="role" id="role-btn-${i}" type="button" data-i="${i}" aria-expanded="false" aria-controls="role-drawer-${i} role-panel">
          <b>${String(i + 1).padStart(2, "0")}</b><span>${esc(x.role)}<small>${esc(x.period)}</small></span>
        </button>
        <div class="role__drawer" id="role-drawer-${i}" role="region" aria-labelledby="role-btn-${i}" hidden>${roleBody(x)}</div>
      </div>`).join("")}</div>
      <div class="roles__panel" id="role-panel" role="region"></div>`;
    const buttons = [...box.querySelectorAll(".role")];
    const panel = box.querySelector(".roles__panel");
    const phone = matchMedia("(max-width: 899px)");
    function open(i, user) {
      const b = buttons[i];
      if (user && phone.matches && b.classList.contains("is-open")) {   // phones: tap an open role again to close it
        b.classList.remove("is-open"); b.setAttribute("aria-expanded", "false"); b.nextElementSibling.hidden = true; return;
      }
      buttons.forEach((x, j) => {
        const on = i === j, dr = x.nextElementSibling;
        x.classList.toggle("is-open", on); x.setAttribute("aria-expanded", String(on)); dr.hidden = !on;
        if (on) { dr.classList.remove("swap"); void dr.offsetWidth; dr.classList.add("swap"); }
      });
      panel.setAttribute("aria-labelledby", b.id);
      if (user) panel.setAttribute("aria-live", "polite");   // announce changes only after a visitor acts, not on page load
      panel.innerHTML = `<div class="swap">${roleBody(xp[i])}</div>`;
      if (user && phone.matches) {   // keep the tapped role on screen, even while photos above it finish loading and push the page down
        const keep = () => b.scrollIntoView({ block: "start", behavior: "instant" });
        keep();
        const onLoad = () => keep();
        document.addEventListener("load", onLoad, true);
        setTimeout(() => document.removeEventListener("load", onLoad, true), 1200);
      }
    }
    box.addEventListener("click", (e) => { const b = e.target.closest(".role"); if (b) open(+b.dataset.i, true); });
    box.addEventListener("keydown", (e) => {
      const b = e.target.closest(".role"); if (!b) return;
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!step) return;
      e.preventDefault();
      const n = (+b.dataset.i + step + buttons.length) % buttons.length;
      open(n, true); buttons[n].focus();
    });
    open(0, false);
  }
  renderRoles(XP);
  html("#education", (C.education || []).map((e) => `
    <li><span><strong>${esc(e.title)}</strong><br><small>${esc(e.org)}</small></span><span class="num">${esc(e.period)}</span></li>`).join(""));

  /* ----- contact ----- */
  const k = C.contact || {};
  const emailBtn = $("#email-btn");
  const copyBtn = $("#copy-email");
  if (k.email) {
    emailBtn.href = `mailto:${k.email}`; emailBtn.textContent = k.email;
    copyBtn?.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(k.email); copyBtn.textContent = "Copied ✓"; }
      catch { copyBtn.textContent = k.email; }
      setTimeout(() => (copyBtn.textContent = "Copy address"), 2200);
    });
  } else { emailBtn.remove(); copyBtn?.remove(); }
  const links = [
    k.phone && [`tel:${k.phone.replace(/\s/g, "")}`, k.phone],
    k.linkedin && [k.linkedin, "LinkedIn"],
    k.youtube && [k.youtube, "YouTube"],
    k.github && [k.github, "GitHub"],
    k.whatsapp && [k.whatsapp, "WhatsApp"],
    C.cv && [C.cv, "CV (PDF)"],
    C.location && [null, C.location],
  ].filter(Boolean);
  html("#contact-links", links.map(([href, text]) =>
    href ? `<li><a href="${esc(href)}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(text)}</a></li>` : `<li class="plain">${esc(text)}</li>`).join(""));
  $("#footer-reach")?.insertAdjacentHTML("beforeend", links.filter(([h]) => h && h !== C.cv).map(([href, text]) =>
    `<a href="${esc(href)}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(text)}</a>`).join(""));
  const fclock = $("#footer-clock");
  const tick = () => { if (fclock) fclock.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Nairobi", hour: "2-digit", minute: "2-digit" }); };
  tick(); setInterval(tick, 30000);

  const navEl = $(".nav");
  const onScroll = () => navEl?.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ----- mobile menu ----- */
  const toggle = $(".nav__toggle"), menu = $("#menu");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", open); menu.classList.toggle("is-open", open);
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) { toggle.setAttribute("aria-expanded", "false"); menu.classList.remove("is-open"); } });

  /* ----- tailored version: keep only its sections, in its order ----- */
  if (V) {
    document.body.dataset.version = V.id;
    const main = $("#main"), contactSec = $("#contact");
    const ALL = ["profile", "toolkits", "administration", "media", "technology", "photography", "films", "experience"];
    const keep = Array.isArray(V.sections) && V.sections.length ? V.sections : ALL;  // a missing list shows everything, never a blank page
    main.querySelectorAll(":scope > section[id]").forEach((s) => { if (ALL.includes(s.id) && !keep.includes(s.id)) s.remove(); });
    const after = $("#credentials") || contactSec;
    keep.forEach((id) => { const s = document.getElementById(id); if (s) main.insertBefore(s, after); });
    $("#monument")?.remove();
    if (!(C.stats || []).length) $(".figures")?.remove();
    else document.querySelectorAll("#stats a").forEach((a) => { if (!document.getElementById(a.getAttribute("href").slice(1))) a.removeAttribute("href"); });
    if (keep[0]) $("#explore")?.setAttribute("href", `#${keep[0]}`);
    document.querySelectorAll('a[href^="#"]').forEach((a) => { const h = a.getAttribute("href"); if (h.length > 1 && !document.getElementById(h.slice(1))) a.remove(); });
    const note = $("#version-note");
    if (note) { note.innerHTML = `<div class="wrap"><span>This page is tailored for ${esc(V.label)} roles</span><a href="./">See my full portfolio →</a></div>`; note.hidden = false; }
    // a version whose CV hasn't been made yet offers the full CV instead
    if (V.cv && RAW.cv && V.cv !== RAW.cv) fetch(V.cv, { method: "HEAD" }).then((r) => r.ok, () => false).then((ok) => {
      if (!ok) document.querySelectorAll(`a[href="${V.cv}"]`).forEach((a) => a.setAttribute("href", RAW.cv));
    });
  }

  document.querySelectorAll("main > section:not([hidden]) .eyebrow > span:first-child").forEach((sp, i) => (sp.textContent = String(i + 1).padStart(2, "0")));

  /* ----- motion design ----- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // back to top: the old link pointed at the fixed header, so it never moved. Scroll the window instead.
  document.querySelectorAll('a[href="#top"]').forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); a.blur();
  }));

  // gentle background parallax behind the hero
  const sky = $(".hero__sky");
  if (sky && !reduce) addEventListener("scroll", () => { if (scrollY < innerHeight * 1.2) sky.style.transform = `translate3d(0, ${(scrollY * 0.12).toFixed(1)}px, 0)`; }, { passive: true });

  // scroll progress (top bar + ring on the back-to-top button) and frame parallax
  const bar = $("#progress"), ring = $("#to-top-ring"), toTop = $("#to-top");
  const RING = 2 * Math.PI * 21;
  if (ring) ring.style.strokeDasharray = RING;
  const frTrack = $(".frames__track"), frProg = $("#frames-progress");
  const frImgs = [...document.querySelectorAll(".frame__img img")];
  let ticking = false;
  function onFrame() {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (ring) ring.style.strokeDashoffset = RING * (1 - p);
    toTop?.classList.toggle("is-shown", scrollY > innerHeight * 0.8);
    if (!reduce) frImgs.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const c = (r.left + r.width / 2) / innerWidth - 0.5;
      img.style.transform = `scale(1.14) translateX(${(-c * 7).toFixed(2)}%)`;
    });
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(onFrame); } };
  addEventListener("scroll", req, { passive: true }); addEventListener("resize", req); onFrame();

  // career frames: drag with the mouse, progress line underneath
  if (frTrack) {
    const upd = () => { const m = frTrack.scrollWidth - frTrack.clientWidth; if (frProg) frProg.style.transform = `scaleX(${m > 0 ? Math.max(0.08, frTrack.scrollLeft / m) : 1})`; req(); };
    frTrack.addEventListener("scroll", upd, { passive: true }); upd();
    let sx = 0, sl = 0, down = false;
    frTrack.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; window.__framesDragged = false; sx = e.clientX; sl = frTrack.scrollLeft; });
    addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { window.__framesDragged = true; frTrack.classList.add("is-dragging"); } frTrack.scrollLeft = sl - dx; });
    addEventListener("pointerup", () => { if (!down) return; down = false; frTrack.classList.remove("is-dragging"); setTimeout(() => (window.__framesDragged = false), 0); });
  }

  // 3D tilt + light on the contact card
  const card = $("#contact-card");
  if (card && !reduce && matchMedia("(pointer: fine)").matches) {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
      card.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`); card.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
    });
    card.addEventListener("pointerleave", () => (card.style.transform = ""));
  }

  // subtle tilt + moving reflection on the homepage glass showcase cards
  if (!reduce && matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".hcard").forEach((hc) => {
      hc.addEventListener("pointermove", (e) => {
        const r = hc.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        hc.style.transform = `perspective(700px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
      });
      hc.addEventListener("pointerleave", () => (hc.style.transform = ""));
    });
  }

  // count-up for the figures ("116%", "10 / 10", "19,017", "10 min")

  // headings rise; most blocks fade up with a short stagger
  if (!reduce) {
    document.querySelectorAll("main h2").forEach((h) => { h.classList.add("rise"); h.parentElement.classList.add("rise-host"); });
    const auto = [".sec-head .eyebrow", ".sec-lede", ".lead", ".prose p", ".about-photo", ".comp", ".flow__step", ".tk", ".control", ".office .admin li", ".av-card", ".media-feature", ".project", ".frames", ".edu li", ".contact__sub", ".contact__card", ".figures__head", ".record__meta div", ".cvcard"];
    const sel = auto.join(",");
    document.querySelectorAll(sel).forEach((el) => {
      if (el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      const sibs = [...el.parentElement.children].filter((c) => c.matches(sel));
      el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 8) * 70}ms`);
    });
  }

  /* ----- reveal on scroll + active nav link ----- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-visible"); io.unobserve(en.target);
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".reveal, .rise-host").forEach((el) => io.observe(el));
    const navLinks = [...menu.querySelectorAll('a[href^="#"]'), ...document.querySelectorAll('.rail a[href^="#"]')];
    const spy = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) navLinks.forEach((a) => { const on = a.getAttribute("href") === `#${en.target.id}` || (a.dataset.also || "").split(",").includes(en.target.id); a.classList.toggle("is-active", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    }), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
  } else {
    document.querySelectorAll(".reveal, .rise").forEach((el) => el.classList.add("is-visible"));
  }
  /* ----- shareable links: content is built by script, so jump again once it exists ----- */
  function goHash() {
    const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (!el) return;
    const row = el.matches(".tk") ? el.querySelector('.tk__row[aria-expanded="false"]') : null;
    row?.click();
    el.scrollIntoView({ behavior: "instant", block: "start" });
  }
  addEventListener("hashchange", goHash);
  if (location.hash) { goHash(); addEventListener("load", goHash, { once: true }); }
})();
