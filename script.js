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
  if (V && C.cv && cv) { cv.href = C.cv; cv.setAttribute("download", ""); }   // a tailored page downloads its own CV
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
  html("#about-photo", C.aboutPhoto ? `<img src="${esc(C.aboutPhoto)}" alt="${esc(C.name)}" loading="lazy" width="320" height="320"><figcaption>${esc(C.name)}<i>${esc(C.location)}</i><strong>${esc(C.storyRole)}</strong>${esc(C.storyPlace)}<small>${esc(C.storyDisciplines)}</small></figcaption>` : "");
  if (!C.aboutPhoto) $("#about-photo")?.remove();

  /* ----- key figures ----- */
  const rate=RAW.displayRate;
  const usd=n=>`<small class="usd">≈ US$${(n/rate.kes/1000).toFixed(1)}K</small>`;
  const rateNote=`<a class="rate-note" href="${rate.source}">Central Bank of Kenya · ${rate.date} · KSh ${rate.kes.toFixed(2)} per US$1</a>`;
  // Convert only explicitly denominated headline amounts. Counts remain untouched.
  function secondaryCurrency(value){
    const m=/^(?:KSh|KES)\s*([0-9,]+(?:\.\d+)?)\s*([MK])?$/i.exec(value.trim());
    if(!m)return "";
    const amount=Number(m[1].replaceAll(",",""))*({M:1e6,K:1e3}[m[2]?.toUpperCase()]||1);
    if(amount>=rate.kes*10000)return usd(amount);
    return `<small class="usd">≈ US$${Math.round(amount/rate.kes).toLocaleString("en-US")}</small>`;
  }
  document.querySelectorAll(".study__figures dt").forEach(el=>{
    const fx=secondaryCurrency(el.textContent);
    if(fx)el.insertAdjacentHTML("beforeend",fx);
  });
  html("#fx-date",rateNote);
  document.querySelectorAll(".fin-fx").forEach((el,i)=>el.outerHTML=usd([9047607,8217625][i]));
  const principal={"#mpesa":9047607,"#budget":8217625};
  $("#impact .figures__note")?.insertAdjacentHTML("beforeend"," "+rateNote);
  html("#stats", (C.stats || []).map((s) => `<li class="kf"><a href="${esc(s.href)}"><svg class="ico" aria-hidden="true"><use href="#i-${esc(s.icon || "trend")}"/></svg><b>${esc(s.value)}</b>${/^KSh/.test(s.value)&&principal[s.href]?usd(principal[s.href]):""}<span>${esc(s.label)}</span></a></li>`).join(""));

  /* ----- profile ----- */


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
    const kpis = (d.kpis || []).map(([v, l]) => `<div class="kpi"><b>${esc(v)}</b>${secondaryCurrency(String(v))}<span>${esc(l)}</span></div>`).join("");
    return `<div class="dashboard">
      <div class="kpis" style="--k:${(d.kpis || []).length}">${kpis}</div>
      ${(d.meter || d.bars) ? `<div class="viz-row${d.meter && d.bars ? " viz-row--2" : ""}">${d.meter ? meterHTML(d.meter) : ""}${d.bars ? barsHTML(d.bars) : ""}</div>` : ""}
    </div>`;
  }

  const cases=C.caseStudies || [];
  const library=$("#toolkit-list"),room=$("#control-room");
  const caseName=code=>"case-"+code;
  const moneyInText=text=>secondaryCurrency(text.match(/KSh\s*[\d,.]+[MK]?/)?.[0]||"");
  library.innerHTML=cases.map(t=>`
    <button class="display-case" id="${caseName(t.code)}" aria-haspopup="dialog" aria-controls="control-room">
      <img loading="lazy" decoding="async" src="assets/art/case-art-${Number(t.code)}.webp" width="344" height="212" alt="">
      <span class="plaque"><strong>${esc(t.name)}</strong><span>${esc(RAW.exhibition.results[t.code]||t.result)}</span>${moneyInText(RAW.exhibition.results[t.code]||t.result)}</span>
    </button>`).join("");
  function openControlRoom(t){
    if(!t)return;
    const d=D[t.code],method=C.caseMethod?.[t.code],first=t.code==="01";
    const labels=RAW.exhibition.sections;
    const steps=RAW.exhibition.workflow;
    const proof=t.exhibit?`<button type="button" class="proof" data-lb="evidence-${t.code}" data-src="${esc(t.exhibit)}" data-cap="${esc(t.exhibitCaption)}">View anonymised screenshot →</button>`:
      "<p>Original workbook available at interview with personal details hidden.</p>";
    const solution=`<ul>${t.does.map(line=>`<li>${esc(line)}</li>`).join("")}</ul>`;
    const workflow=`<div class="route">${steps.map((word,i)=>`<span><img width="156" height="116" src="assets/art/process-${i+1}.webp" alt="">${esc(word)}</span>`).join("")}</div>`;
    const facts=first?RAW.exhibition.kibuye:d.kpis;
    const panels=[esc(t.problem),esc(t.role),solution,esc(method.how),esc(method.checked),esc(t.outcome)+dashHTML(t.code),proof.replace("evidence-","preview-")];
    room.innerHTML=`<div class="room-wrap">
      <button class="room-close" aria-label="Close case study" autofocus>×</button>
      <h2 id="room-name">${esc(t.name)}</h2><p class="medium">${esc(t.area)}</p>
      <div class="room-stats pane">${facts.map(([n,l])=>`<div><b>${esc(n)}</b>${secondaryCurrency(String(n))}<span>${esc(l)}</span></div>`).join("")}</div>
      <div class="room-grid"><nav aria-label="Case study sections" class="pane">${labels.map((l,i)=>`<button type="button" data-topic="${i}" aria-controls="room-detail">${esc(l)}</button>`).join("")}</nav>
      <div class="pane" id="room-detail" role="region" aria-live="polite" tabindex="0"></div></div>
      <div class="room-bottom pane"><div><h3>Validation and testing</h3>${esc(method.checked)}</div>
      <div>${first?esc(RAW.exhibition.records):esc(t.result)}${first?"":moneyInText(t.result)}</div>
      <div><h3>Supporting evidence</h3>${proof}</div></div>
      <footer>${rateNote} <button class="fx-toggle"></button><button type="button" class="back-library">Back to library</button></footer></div>`;
    const buttons=[...room.querySelectorAll("[data-topic]")];
    function topic(i){
      buttons.forEach((b,j)=>j===i?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current"));
      const detail=$("#room-detail");
      detail.innerHTML=i===2?`<h3>${labels[0]}</h3><p>${panels[0]}</p><h3>${labels[1]}</h3><p>${panels[1]}</p>
        ${first?workflow+"<div class='capabilities'>"+esc(RAW.exhibition.capabilities)+"</div>":""}
        <details ${first?"":"open"}><summary>System and solution</summary>${solution}</details>`:
        `<h3>${labels[i]}</h3><div>${panels[i]}</div>`;
      if(i===6&&t.exhibit)detail.insertAdjacentHTML("beforeend",`<img class="proof-preview" alt="${esc(t.exhibitCaption)}" src="${esc(t.exhibit)}">`);
      detail.scrollTop=0;
    }
    buttons.forEach((b,i)=>{
      b.onclick=()=>topic(i);
      b.onkeydown=e=>{const delta={ArrowDown:1,ArrowUp:-1,ArrowRight:1,ArrowLeft:-1}[e.key];if(delta){e.preventDefault();const j=(i+delta+7)%7;buttons[j].focus();topic(j)}};
    });
    topic(2);syncCurrency();
    $(".back-library",room).onclick=$(".room-close",room).onclick=()=>room.close();
    if(!room.open)room.showModal();
    room.scrollTop=0;
    $(".room-close",room).focus({preventScroll:true});
  }
  function syncCurrency(){
    const kes=document.body.classList.contains("kes-only");
    document.querySelectorAll(".fx-toggle").forEach(b=>{b.textContent=kes?"KES · Show USD":"KES + USD";b.setAttribute("aria-pressed",String(!kes));b.title="Show approximate US dollar equivalents"});
  }
  document.addEventListener("click",e=>{if(e.target.closest(".fx-toggle")){document.body.classList.toggle("kes-only");syncCurrency()}});
  syncCurrency();
  library.addEventListener("click",e=>{
    const card=e.target.closest(".display-case");if(!card)return;
    if(location.hash!=="#"+card.id)history.pushState(null,"","#"+card.id);
    openControlRoom(cases.find(t=>caseName(t.code)===card.id));
  });
  room.addEventListener("close",()=>{
    if(location.hash.startsWith("#case-")){
      const source=document.getElementById(location.hash.slice(1));
      history.replaceState(null,"","#toolkit-list");
      source?.focus();
    }
  });
  function fromCaseLink(){
    const legacy=/^#tk-(\d+)$/.exec(location.hash);
    const t=legacy?cases[Number(legacy[1])]:cases.find(item=>location.hash==="#"+caseName(item.code));
    if(legacy&&t)history.replaceState(null,"","#"+caseName(t.code));
    if(t){selectFinTab("fin-tab-overview");openControlRoom(t)}
    else if(room.open)room.close();
  }
  addEventListener("hashchange",fromCaseLink);
  queueMicrotask(fromCaseLink);
  for(const surface of [$(".fin-hero"),...library.children]){
    const art=surface=== $(".fin-hero")?$(".fin-sculpture img"):surface.querySelector("img");
    const limit=surface.classList.contains("fin-hero")?6:4;
    surface.addEventListener("pointermove",e=>{
      if(e.pointerType!=="mouse"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
      const r=surface.getBoundingClientRect();
      art.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width*2-1)*limit}deg) rotateX(${(1-(e.clientY-r.top)/r.height*2)*limit}deg)`;
    });
    surface.addEventListener("pointerleave",()=>art.style.transform="");
  }

  /* hover / focus tooltip for the bar charts */
  const tip = $("#viz-tip");
  function showTip(el) {
    if (!tip || !el?.dataset.tip || room.contains(el)) return;
    tip.textContent = el.dataset.tip; tip.hidden = false;
    const r = el.querySelector("i").getBoundingClientRect(), host = $("#finance-studio").getBoundingClientRect();
    tip.style.left = (r.left + r.width / 2 - host.left) + "px";
    tip.style.top = (r.top - host.top - 10) + "px";
  }
  const hideTip = () => { if (tip) tip.hidden = true; };

  $("#finance-studio").addEventListener("pointerover", (e) => showTip(e.target.closest(".bar")));
  $("#finance-studio").addEventListener("pointerout", (e) => { if (e.target.closest(".bar")) hideTip(); });
  $("#finance-studio").addEventListener("focusin", (e) => showTip(e.target.closest(".bar")));
  $("#finance-studio").addEventListener("focusout", hideTip);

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
  html("#controls", (C.controls || []).map((c) => `<div class="control"><b>${esc(c.title)}</b><span>${esc(c.text)}</span></div>`).join(""));

  /* ----- administration ----- */
  const office=C.officeGallery;
  $(".office__lede").textContent=office.description;
  $(".office-year").textContent=office.year;
  html("#admin-list",office.groups.map((name,g)=>`<section class="office-pane">
    <h3>${esc(name)}</h3>
    ${C.admin.slice(g*3,g*3+3).map(({value,label},j)=>{
      const i=g*3+j;
      return `<details>
        <summary><img src="assets/art/office-${i}.webp" alt="" loading="lazy">
          <b>${esc(value)}${i===8?`<small>${office.unit}</small>`:""}</b>
          <span>${esc(office.short[i])}</span></summary>
        <p>${esc(label)}</p>
      </details>`;
    }).join("")}</section>`).join(""));
  html("#admin-also",`<em>${office.more}</em><ul>${C.adminAlso.map(item=>`<li>${esc(item)}</li>`).join("")}</ul>`);

  /* ----- cathedral renovation case study ----- */
  const ren=C.renovation;
  html("#renovation",`<div class="renovation reveal">
    <header class="ren__head">
      <p class="eyebrow"><span></span> Case study</p>
      <h3>${esc(ren.title)}</h3>
      <p class="ren__loc">${esc(ren.location)}</p>
      <p>${esc(ren.summary)}</p>
    </header>
    <dl class="study__figures ren__figures">${ren.figures.map(([v,l])=>`<div><dt>${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join("")}</dl>
    <div class="ren__blueprint reveal" aria-hidden="true"><svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path class="bp-line" d="M40,190 V90 Q40,30 90,30 Q140,30 140,90 Q140,30 190,30 Q240,30 240,90 V190" stroke="currentColor" stroke-width="1.1"/>
      <path class="bp-line" d="M20,188 H260" stroke="currentColor" stroke-width=".6" stroke-dasharray="2 5"/>
      <path class="bp-line" d="M40,190 V197 M240,190 V197 M20,188 V194 M260,188 V194" stroke="currentColor" stroke-width=".6"/>
    </svg></div>
    <div class="flow ren__flow">${ren.work.map(([step,desc])=>`<div class="flow__step"><b>${esc(step)}</b>${esc(desc)}</div>`).join("")}</div>
    <h4>In pictures</h4>
    <ul class="ren__gallery">${ren.photos.map(p=>`<li><img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy" decoding="async"><figcaption>${esc(p.caption)}</figcaption></li>`).join("")}</ul>
    <p class="ren__evidence">${esc(ren.evidence)} <a href="${esc(ren.evidenceLink[1])}">${esc(ren.evidenceLink[0])} →</a></p>
  </div>`);
  document.querySelectorAll("#renovation .study__figures dt").forEach(el=>{
    const fx=secondaryCurrency(el.textContent);
    if(fx)el.insertAdjacentHTML("beforeend",fx);
  });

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
    [String(XP.length), "roles on record"],
    since ? [String(new Date().getFullYear() - since), `years working, since ${since}`] : null,
    [String(XP.filter((x) => /present/i.test(x.period)).length), "roles held today"],
  ].filter(Boolean).map(([v, l]) => `<div><dt>${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join(""));
  const FR = C.careerFrames || [];
  html("#frames", FR.length ? `<div class="frames__track">${FR.map((f, i) => `
    <button class="frame" data-lb="frames" data-src="${esc(f.src)}" data-cap="${esc(`${f.caption} · ${f.date}`)}" aria-label="Open photo: ${esc(f.caption)}, ${esc(f.date)}">
      <span class="sling"><span class="frame__img"><img src="${esc(f.src)}" alt="${esc(f.caption)}" loading="lazy" draggable="false"></span>
      <span class="frame__meta"><b>${esc(f.date)}</b>${esc(f.caption)}</span></span>
    </button>`).join("")}</div>
    <div class="frames__bar"><span>Career in frames · ${FR.length} photos · drag or scroll</span><i><b id="frames-progress"></b></i></div>` : "");
  if (!FR.length) $("#frames")?.remove();
  /* ----- career record: numbered roles + a panel that swaps to the chosen role ----- */
  const officePortrait=RAW.careerFrames.find(f=>f.src===RAW.experience[0].photo);
  const live = (x) => /present/i.test(x.period);
  const roleBody = (x,placement="drawer") => `
      <figure class="role__photo"><button type="button" data-lb="profile-${XP.indexOf(x)}-${placement}" data-src="${esc(RAW.experience[0].photo)}" data-cap="${esc(C.name)} · ${esc(officePortrait.caption)} · ${esc(officePortrait.date)}" aria-label="Enlarge full-length office portrait"><img src="${esc(RAW.experience[0].photo)}" alt="${esc(C.name)}" loading="lazy"></button></figure>
      <div class="role__text">
        <h3>${esc(x.role)}</h3><p class="org">${esc(x.org)}</p>
        <p class="role__meta">${esc(x.period)}${live(x) ? ' <span class="live">Current role</span>' : ""}</p>
        ${x.highlights?`<div class="wins">${x.highlights.map(([n,label])=>`<div><b>${typeof n==="number"?"KSh "+(n/1e6).toFixed(2)+"M":esc(n)}</b>${typeof n==="number"?usd(n):""}${esc(label)}</div>`).join("")}</div>`:""}
        <h4>Responsibilities &amp; impact</h4>
        <ul>${x.points.slice(0,4).map(p=>`<li>${esc(p)}</li>`).join("")}</ul>
        ${x.points.length>4?`<details><summary>More responsibilities</summary><ul>${x.points.slice(4).map(p=>`<li>${esc(p)}</li>`).join("")}</ul></details>`:""}
        ${x.skills?`<p class="applied"><b>Skills applied</b> ${x.skills.map(esc).join(" · ")}</p>`:""}
        ${x.highlights?.some(([n])=>typeof n==="number")?rateNote:""}
        ${x.photo&&x.photo!==RAW.experience[0].photo?`<button class="work-photo" data-lb="work-${XP.indexOf(x)}-${placement}" data-src="${esc(x.photo)}" data-cap="${esc(x.role)}">View role photograph ↗</button>`:""}
        ${x.evidence ? `<p class="role__evidence">Evidence: ${x.evidence.map(([l, h]) => `<a href="${esc(h)}">${esc(l)}</a>`).join("")}</p>` : ""}
      </div>`;
  function renderRoles(xp) {
    const tones=["#00c98a","#e5c78b","#67aeff","#d29a61","#b997ff","#ffae37"];
    const tone=x=>tones[RAW.experience.findIndex(y=>y.role===x.role)];
    const box = $("#roles"); if (!box) return;
    if (!xp.length) { box.remove(); return; }
    // An accordion of buttons: on phones each role opens below itself; on wide screens the panel on the right shows the open role.
    box.innerHTML = `<div class="roles__list">${xp.map((x, i) => `
      <div class="role-item" style="--tone:${tone(x)}">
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
        if (on && user) { dr.classList.remove("swap"); void dr.offsetWidth; dr.classList.add("swap"); }
      });
      panel.style.setProperty("--tone",tone(xp[i]));
      panel.setAttribute("aria-labelledby", b.id);
      if (user) panel.setAttribute("aria-live", "polite");   // announce changes only after a visitor acts, not on page load
      panel.innerHTML = `<div class="${user?"swap":"role-initial"}">${roleBody(xp[i],"panel")}</div>`;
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
  const [sea,training,school]=RAW.credentials.map(group=>group.items);
  const records=[training[0],training[2],{...training[1],title:RAW.education[2].title},school[0],sea[5],...sea.slice(0,5)];
  const sets=[[0,1,2,3,4],[5,6,8],[0,3],[1,2],[4,7,9]];
  const icons=["award","monitor","grid","doc","briefcase","anchor","anchor","doc","anchor","doc"];
  html(".subjects",RAW.credentialCategories.map(label=>`<button type="button">${esc(label)}</button>`).join(""));
  const subjectButtons=[...document.querySelectorAll(".subjects button")];
  const plinth=$(".diploma");
  const reflect=$(".diploma-reflect"),glow=$(".diploma-glow");
  const reflTints=["#36e39a","#4fb8ff","#36e39a","#5c8dff","#f4d79a"]; // Overview·Education emerald, Maritime ocean-blue, ICT sapphire, Compliance clear/champagne-gold
  const sculptures=[plinth.firstElementChild];
  let category=0;
  function showCredentials(i){
    category=i;
    $("#education").style.setProperty("--accent",["#72efbf","#8bcaff","#ffd477","#9bbaff","#ffdfa0"][i]);
    if(!sculptures[i]){
      const img=new Image();
      img.alt="";
      img.src="assets/art/credential-"+i+".webp";
      sculptures[i]=img;
      plinth.append(img);
    }
    if(!sculptures[i].classList.contains("on")){
      if(reflect&&glow){reflect.style.opacity=0;glow.style.opacity=0;}
      sculptures[i].decode().then(()=>{
        if(category!==i)return;
        sculptures.forEach((image,j)=>image.classList.toggle("on",i===j));
        // the reflection and light spill swap together with the sculpture, same crossfade window
        if(reflect){reflect.style.backgroundImage=`url(assets/art/credential-${i}.webp)`;reflect.style.opacity="";}
        if(glow){glow.style.background=`radial-gradient(closest-side,${reflTints[i]} 0%,transparent 72%)`;glow.style.opacity="";}
      }).catch(()=>{}); // Keep the last loaded artwork if a request fails.
    }
    subjectButtons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
    html("#qualifications",sets[i].map(n=>{
      const item=records[n];
      const year=RAW.education[n]?.period||item.when.replace("Issued ","").split(" · ")[0];
      return `<details><summary><svg class="ico" aria-hidden="true"><use href="#i-${icons[n]}"/></svg>
        <span><strong>${esc(item.title)}</strong><small>${esc(item.org)}</small></span><time>${esc(year)}</time></summary>
        <p>${esc(item.when)} · ${esc(item.detail||"Original document available to recruiters on request.")}</p></details>`;
    }).join(""));
  }
  subjectButtons.forEach((btn,i)=>btn.onclick=()=>showCredentials(i));
  showCredentials(0);

  /* ----- contact ----- */
  const k = C.contact || {};
  const emailBtn = $("#email-btn");
  const copyBtn = $("#copy-email");
  if (k.email) {
    $("#send-mail").href = emailBtn.href = `mailto:${k.email}`; emailBtn.textContent = k.email;
    copyBtn?.addEventListener("click", async () => {
      const note = $(".address output");
      try { await navigator.clipboard.writeText(k.email); note.textContent = C.copied; }
      catch {
        const range = document.createRange();
        range.selectNodeContents(emailBtn);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        note.textContent = C.manual;
      }
      setTimeout(() => note.textContent = "", 3000);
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
  html("#contact-links", links.filter(([h]) => h && h !== C.cv).map(([href, text]) =>
    href ? `<li><a href="${esc(href)}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(text)}</a></li>` : `<li class="plain">${esc(text)}</li>`).join(""));
  $("#footer-reach")?.insertAdjacentHTML("beforeend", links.filter(([h]) => h && h !== C.cv).map(([href, text]) =>
    `<a href="${esc(href)}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(text)}</a>`).join(""));
  const fclock = $("#footer-clock");
  const tick = () => { if (fclock) fclock.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Nairobi", hour: "2-digit", minute: "2-digit" }); };
  function minute() {
    tick();
    setTimeout(minute, 60000 - Date.now() % 60000);
  }
  minute();
  document.addEventListener("visibilitychange", tick);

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
    const ALL = ["profile", "finance-studio", "administration", "media", "technology", "photography", "films", "experience"];
    const keep = Array.isArray(V.sections) && V.sections.length ? V.sections.map(id => id === "toolkits" ? "finance-studio" : id) : ALL;  // a missing list shows everything, never a blank page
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

  let ticking = false;
  function onFrame() {
    ticking = false;
    const max = document.scrollingElement.scrollHeight - document.scrollingElement.clientHeight;
    const p = max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0;
    toTop.style.setProperty("--angle", (360*p)+"deg");
    toTop.classList.toggle("ending", max-scrollY < 100);
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (ring) ring.style.strokeDashoffset = RING * (1 - p);
    toTop?.classList.toggle("is-shown", scrollY > innerHeight * 0.8);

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

  new ResizeObserver(req).observe(document.body);
  addEventListener("pageshow", req);
  addEventListener("load", req, true);
  toTop.addEventListener("click", () => {
    document.body.tabIndex = -1;
    document.body.focus({preventScroll:true});
    if (!reduce) toTop.animate([{filter:"brightness(2)"},{filter:"none"}], 280);
  });
  const scenes = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting}) => {
    if (isIntersecting) { target.classList.add("lit"); scenes.unobserve(target); }
  }));
  scenes.observe($("#contact"));
  scenes.observe($("#kisumu"));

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
    const navLinks = [...menu.querySelectorAll('a[href^="#"]')];
    const sections = [...document.querySelectorAll("main > section[id]")];
    function updateNavigation() {
      const line = window.innerHeight * 0.35;
      const current = sections.find(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= line && rect.bottom > line;
      });
      const id = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
        ? "contact" : current?.id;
      navLinks.forEach(link => {
        const active = !!id && (link.hash === "#" + id || (link.dataset.also || "").split(",").includes(id));
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
    window.addEventListener("scroll", updateNavigation, { passive: true });
    window.addEventListener("resize", updateNavigation);
    window.addEventListener("load", updateNavigation);
    updateNavigation();
  } else {
    document.querySelectorAll(".reveal, .rise").forEach((el) => el.classList.add("is-visible"));
  }
  // Single-line pen alphabet. Each M starts a separate nib contact.
  const scriptLetters = {
    a:"M9 8C4 3 -1 13 2 16Q5 18 10 7Q8 21 13 14",
    b:"M1 16Q9 -3 4 0Q1 2 1 15C8 0 15 10 7 15Q2 18 3 13Q7 17 12 12",
    c:"M9 9C10 3 1 7 1 13Q1 20 11 13",
    d:"M9 9C5 2 -2 14 3 16Q7 17 11 0Q7 22 14 13",
    e:"M0 13C13 10 8 2 3 8C-3 17 6 18 11 13",
    f:"M0 11Q14 -4 7 0C3 1 4 26 1 22Q-2 19 9 12M0 8L10 7",
    g:"M10 9C6 2 -2 14 3 16Q7 17 10 7C9 27 -3 26 1 21L13 13",
    h:"M1 16Q10 -4 4 0Q2 1 1 16C10 -2 10 11 9 14Q9 18 13 13",
    i:"M2 7Q-1 21 6 13M3 3l.3 -.6",
    j:"M5 7C6 24 -3 26 0 21L8 13M5 3l.4 -.5",
    k:"M1 16L4 0M2 13Q13 1 10 9L5 12Q8 19 13 13",
    l:"M0 12C11 -2 3 -5 2 5Q-1 22 7 13",
    m:"M1 7L1 16Q9 -2 8 16Q16 -2 15 14Q15 18 19 13",
    n:"M1 7L1 16Q11 -2 10 14Q10 18 14 13",
    o:"M8 7C2 4 -2 16 4 16C10 16 12 4 6 7Q5 11 12 10",
    p:"M3 7L1 23M3 13C11 -2 16 14 6 16Q3 16 5 13",
    q:"M9 8C4 3 -1 13 2 16Q6 17 10 7L9 23L13 16",
    r:"M0 13Q6 4 3 6Q1 9 9 7Q5 20 12 13",
    s:"M0 13L7 6C4 10 12 15 5 16Q0 16 3 14L11 13",
    t:"M5 2Q-1 23 9 13M0 8L10 7",
    u:"M2 7Q-1 25 10 7Q8 21 14 13",
    v:"M1 7Q3 25 10 7Q9 12 13 10",
    w:"M1 7Q1 25 8 8Q9 25 17 7Q15 12 20 10",
    x:"M1 8Q5 6 8 15Q9 17 12 14M10 7L1 16",
    y:"M2 7Q-1 25 10 7C9 26 -3 26 1 21L14 13",
    z:"M1 8Q5 6 10 7L2 16Q14 10 9 20Q6 25 2 21L13 14",
    A:"M0 16L10 0L14 16M3 11L15 10",
    B:"M4 1L2 16M0 3C16 -5 19 6 5 8C20 5 15 19 1 16",
    C:"M14 5C18 -6 0 2 2 13Q4 20 15 12",
    D:"M4 2L2 16M0 3C22 -8 20 18 1 16",
    E:"M13 3C10 -4 -5 5 9 7C-4 8 0 22 14 13",
    F:"M0 3L15 0M7 2L4 16M1 9L12 8",
    G:"M15 4C15 -6 0 3 2 13Q5 21 13 10L11 18M8 10L16 9",
    H:"M4 0L1 16M15 0L12 16M0 10L16 7",
    I:"M1 2L11 0M7 1L4 16M0 16L9 15",
    K:"M4 0L1 16M15 0L3 10L13 16",
    L:"M0 10C15 -4 6 -3 5 4L2 16Q6 14 14 16",
    M:"M0 16L5 0L9 15L19 0L17 16",
    N:"M0 16L4 0L12 16L16 0",
    O:"M9 1C0 1 -2 20 10 16C18 12 18 -2 7 1",
    P:"M4 1L2 16M0 3C19 -6 18 12 5 10",
    R:"M4 1L2 16M0 3C18 -5 18 9 5 9L14 16",
    S:"M14 4C16 -4 -3 1 7 7C22 14 1 20 1 13",
    T:"M0 3L16 0M9 2L6 16",
    V:"M1 0L4 16L15 0",
    W:"M1 1L3 16L11 1L13 16L22 0",
    "2":"M1 5C5 -6 18 1 1 16L12 15","0":"M7 0C-1 1 0 18 6 16C13 14 14 -1 7 0",
    "1":"M1 6L7 0L5 16","9":"M11 5C10 -5 -2 3 3 9Q7 12 11 4Q10 13 3 17",
    ".":"M2 15l.3 1",",":"M3 15L1 19",";":"M3 8l.2 1M3 15L1 19","-":"M1 11L8 10"
  };
  if ($("#profile")) {
  const profile = $("#profile");
  const journal = $(".journal");
  const pageText = $("#about-text");
  const leaf = $(".journal-leaf");
  const pen = $(".desk-pen");
  const fullStory = $("#story-full");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const storyBodies=[C.about[0], RAW.about[2], C.about[1], RAW.about[3]];
  const chapters = C.storyTitles.map((title,i)=>({title,body:storyBodies[i]}));
  html(".story-index",chapters.map(({title},i)=>`<button type="button"><span>0${i+1}</span>${esc(title)}</button>`).join(""));
  html(".full-copy",`<p>${esc(C.intro)}</p>`+chapters.map(({title,body})=>`<h3>${esc(title)}</h3><p>${esc(body)}</p>`).join(""));
  const links = [...profile.querySelectorAll(".story-index button")];
  const [prev,read,pause,next] = profile.querySelectorAll(".story-actions button");
  read.onclick=()=>{fullStory.showModal();fullStory.scrollTop=0};
  const advance=c=>" .,;".includes(c)?6:"ijl".includes(c)?7:"mwMW".includes(c)?21:"ft-1I".includes(c)?10:/[A-Z]/.test(c)?17:12.7;
  let chapter=0, paths=[], lastPath=-1, duration=0, bookWidth, bookHeight;
  let paused=false, skipInk=false, elapsed=0, phase="ink", target=0;
  let visible=false, frame=0, previousTime=0, lastTip, dock, gripWidth;
  const lengths=new Map(), skipButton=$("#skip-ink");
  const grip=$(".author-hand"), turnHand=$(".turn-grip"), left=$(".previous-leaf");
  const canvas=$(".turn-sheet"), ctx=canvas.getContext("2d");
  const paper=new Image();
  paper.src="assets/art/journal-leaf.webp";
  const staticMode=()=>reduced.matches||skipInk;
  const mobile=()=>matchMedia("(max-width:740px)").matches&&!journal.classList.contains("spread");
  const spread=$("#story-spread");
  spread.textContent=C.storySpread[0];
  spread.onclick=()=>{
    const wide=journal.classList.toggle("spread");
    spread.textContent=C.storySpread[Number(wide)];
    layoutStory();
  };
  const clamp=t=>Math.max(0,Math.min(1,t));
  const smooth=t=>clamp(t)**2*(3-2*clamp(t));
  const mix=(a,b,t)=>a+(b-a)*t;
  const move=(a,b,t)=>a.map((n,i)=>mix(n,b[i],t));
  // Relative bursts and brief holds from local pen-tip sampling. No traced coordinates.
  const cadence=[1.12,.88,.79,.94,1.06,1.32,.82,1.01,.91,1.17];
  function compose(i){
    chapter=i;
    links.forEach((link,j)=>j===i?link.setAttribute("aria-current","step"):link.removeAttribute("aria-current"));
    const {title,body}=chapters[i];
    leaf.querySelector("h3").textContent=title;
    pageText.replaceChildren();
    paths=[];lastPath=-1;duration=0;
    const book=journal.getBoundingClientRect();
    bookWidth=book.width;bookHeight=book.height;gripWidth=grip.offsetWidth;
    dock=mobile()?[bookWidth*.45,bookHeight*.995,-6]:[bookWidth*1.021,bookHeight*.31,81];
    const width=pageText.clientWidth;
    const available=leaf.clientHeight-pageText.offsetTop-5;
    let scale=Math.min(.97,width/254),rows;
    do {
      rows=[""];let x=0;
      for(const word of body.split(" ")){
        const length=[...word].reduce((n,c)=>n+advance(c),0);
        if(x+length+4>width/scale){rows.push("");x=0}
        rows[rows.length-1]+=word+" ";x+=length+6;
      }
      if(rows.length*35*scale<=available)break;
      scale-=.025;
    }while(scale>.3);

    if([...body].some(c=>c!==" "&&!scriptLetters[c])){
      pageText.textContent=body;return;
    }
    const originX=leaf.offsetLeft+pageText.offsetLeft;
    let originY=leaf.offsetTop+pageText.offsetTop;
    const fragment=document.createDocumentFragment();
    for(const row of rows){
      const line=document.createElement("span");
      line.className="written";
      line.style.cssText=`height:${35*scale}px;font-size:${25*scale}px;line-height:${35*scale}px`;
      line.textContent=row;
      fragment.append(line);
      const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
      svg.setAttribute("viewBox",`0 0 ${width/scale} 35`);
      svg.setAttribute("aria-hidden","true");
      svg.setAttribute("fill","none");svg.setAttribute("stroke","currentColor");
      svg.setAttribute("stroke-width","1.5");svg.setAttribute("stroke-linecap","round");svg.setAttribute("stroke-linejoin","round");
      line.append(svg);
      let x=3;
      for(const c of row){
        const segments=c===" "?[]:scriptLetters[c].match(/M[^M]+/g);
        const ms=98*cadence[paths.length%cadence.length]/Math.max(1,segments.length);
        for(const d of segments){
          const path=document.createElementNS(svg.namespaceURI,"path");
          path.setAttribute("transform",`translate(${x} 4) skewX(-12)`);
          path.setAttribute("d",d);svg.append(path);
          const length=lengths.get(d) || path.getTotalLength();
          lengths.set(d,length);
          path.style.strokeDasharray=length;
          paths.push({path,length,scale,x:originX+x*scale,y:originY+4*scale,start:duration,ms});
          duration+=ms;
        }
        duration+=c===' '?112:c==='.'?460:c===','||c===';'?180:16;
        x+=advance(c);
      }
      duration+=290;
      originY+=35*scale;
    }
    pageText.append(fragment);
  }

  function point(stroke,t){
    const p=stroke.path.getPointAtLength(stroke.length*t);
    return [stroke.x+(p.x-.21256*p.y)*stroke.scale,stroke.y+p.y*stroke.scale,
      32+5*(stroke.y/bookHeight)+2.2*Math.sin(stroke.x/bookWidth*13)];
  }
  function pose([x,y,angle],lift=0){
    grip.style.transform=`translate3d(${x}px,${y-lift}px,0) rotate(${angle-30.5}deg) translate(-11.795%,-11.538%)`;
    const pressure=clamp(lift/6);
    grip.firstElementChild.style.opacity=1-pressure;grip.lastElementChild.style.opacity=pressure;
  }
  function write(time){
    let end=lastPath<0?0:lastPath;
    while(end<paths.length&&paths[end].start+paths[end].ms<=time)end++;
    const active=paths[end],part=active?clamp((time-active.start)/active.ms):1;
    const stop=lastPath<0?paths.length:Math.min(paths.length,end+1);
    for(let j=Math.max(0,lastPath);j<stop;j++){
      const s=paths[j];
      s.path.style.strokeDashoffset=s.length*(j<end?0:j===end?1-part:1);
    }
    lastPath=end;
    if(!paths.length){lastTip=dock;pose(dock);return}
    lastTip=active?point(active,part):point(paths.at(-1),1);
    let lift=0;
    if(active&&time<active.start&&end){
      const before=paths[end-1],gap=active.start-before.start-before.ms;
      const t=smooth(1-(active.start-time)/gap);
      lastTip=move(point(before,1),lastTip,t);
      lift=Math.sin(t*Math.PI)*Math.min(13,gap*.055);
    }
    pose(lastTip,lift);
  }
  function showPage(i,amount=0){
    grip.style.opacity=1;
    leaf.hidden=false; // Measure the newly revealed page at its rendered size.
    left.replaceChildren();
    if(i>0&&!mobile()){
      compose(i-1);write(duration);
      const copy=pageText.cloneNode(true);
      copy.removeAttribute("id");
      left.append(leaf.firstElementChild.cloneNode(true),copy);
    }
    compose(i);
    elapsed=duration*amount;
    write(elapsed);
    leaf.hidden=false;
    canvas.hidden=turnHand.hidden=true;
    pen.style.transform=`translate(${dock[0]}px,${dock[1]}px) rotate(${dock[2]-30.5}deg) translate(-11.795%,-11.538%)`;
    grip.hidden=staticMode()||amount===1;
    pen.hidden=!grip.hidden;
    prev.disabled=i===0;next.disabled=i===chapters.length-1;
    phase=amount===1?"rest":amount===0&&i===0?"enter":"ink";
    if(phase==="enter")pose([bookWidth*1.15,bookHeight*.68,44]);
  }
  // Rasterise just one completed leaf, once per turn. Resting pages stay selectable.
  const texture=document.createElement("canvas");
  let hinge,span;
  function prepareSheet(){
    hinge=mobile()?0:bookWidth/2;span=bookWidth-hinge;
    const scale=Math.min(2,1200/span);
    texture.width=Math.round(span*scale);texture.height=Math.round(bookHeight*scale);
    canvas.width=Math.round(bookWidth*scale);canvas.height=Math.round(bookHeight*1.3*scale);
    ctx.setTransform(scale,0,0,scale,0,bookHeight*.2*scale);
    const g=texture.getContext("2d");
    g.scale(scale,scale);
    g.fillStyle="#f5dfc2";g.fillRect(0,0,span,bookHeight);
    if(paper.naturalWidth)g.drawImage(paper,50,28,320,400,0,0,span,bookHeight);
    g.translate(-hinge,0);
    const heading=leaf.firstElementChild;
    g.font=getComputedStyle(heading).font;
    g.fillStyle="#392719";g.textBaseline="middle";
    g.fillText(heading.textContent,leaf.offsetLeft,leaf.offsetTop+heading.offsetHeight/2);
    g.strokeStyle="#14223b";g.lineWidth=1.5;g.lineCap=g.lineJoin="round";
    for(const s of paths){
      g.save();g.translate(s.x,s.y);g.scale(s.scale,s.scale);
      g.transform(1,0,-.21256,1,0,0);
      g.stroke(new Path2D(s.path.getAttribute("d")));g.restore();
    }
    leaf.hidden=true;canvas.hidden=false;
  }
  // Same parametric mesh as LakeJournal.blend. The bottom corner leads the top.
  // Draw each triangle through a local affine map. Only the moving sheet is rasterised.
  function turn(t){
    const h=bookHeight,arc=Math.sin(Math.PI*t);
    ctx.clearRect(0,-h*.21,bookWidth,h*1.32);
    const columns=24,rows=9;
    function project(u,v){
      const a=Math.PI*t+arc*(.68*(u-.7)+.79*(v-.42));
      const height=Math.sin(a)*u;
      return [hinge+span*u*Math.cos(a)*(.908+.08*v),
        h*(.04+.89*v-height*(.14+.19*v)-.12*arc*Math.sin(u*Math.PI)*v),height];
    }
    function paint(a,b,c,i,j,sign){
      const dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1];
      const det=dx*ey-dy*ex;
      if(Math.abs(det)<.01)return;
      ctx.save();
      ctx.transform(dx,dy,ex,ey,a[0],a[1]);
      ctx.beginPath();ctx.moveTo(-.018,-.012);ctx.lineTo(1.035,-.012);ctx.lineTo(-.018,1.03);ctx.closePath();ctx.clip();
      const sx=texture.width/columns,sy=texture.height/rows;
      if(sign<0)ctx.transform(-1,0,0,-1,1,1);
      if(det>0)ctx.drawImage(texture,i*sx,j*sy,sx,sy,-.02,-.013,1.04,1.026);
      else if(paper.naturalWidth)ctx.drawImage(paper,45+i*315/columns,25+j*380/rows,315/columns,380/rows,-.02,-.013,1.04,1.026);
      ctx.fillStyle=`rgba(87,42,8,${arc*(.055+.26*Math.pow(Math.cos(i/columns*3+j/rows*1.5+t*3),4))})`;
      ctx.fillRect(-.03,-.02,1.06,1.04);
      ctx.restore();
    }
    const grid=Array.from({length:rows+1},(_,j)=>Array.from({length:columns+1},(_,i)=>project(i/columns,j/rows)));
    const corner=grid[rows][columns];
    ctx.save();
    ctx.translate(corner[0],corner[1]+h*.04);ctx.scale(span*.56,h*.42);
    const shadow=ctx.createRadialGradient(0,0,0,0,0,1);
    shadow.addColorStop(0,`rgba(57,24,3,${arc*.5})`);shadow.addColorStop(1,"rgba(57,24,3,0)");
    ctx.fillStyle=shadow;ctx.fillRect(-1,-1,2,2);ctx.restore();
    for(let j=0;j<rows;j++)for(let i=0;i<columns;i++){
      const a=grid[j][i],b=grid[j][i+1],c=grid[j+1][i],d=grid[j+1][i+1];
      paint(a,b,c,i,j,1);paint(d,c,b,i,j,-1);
    }
    ctx.beginPath();
    for(const [x,y] of [...grid[rows],...grid.map(row=>row[columns]).reverse()])ctx.lineTo(x,y);
    ctx.lineWidth=1.7;ctx.strokeStyle="#d39a43";ctx.stroke();
    const [x,y]=project(.977,.914);
    turnHand.hidden=false;
    turnHand.style.opacity=clamp(t*18)*clamp((1-t)*8);
    turnHand.style.transform=`translate(${x}px,${y}px) rotate(${-10+arc*16}deg) translate(-22.9%,-17.8%)`;
  }

  function startTurn(i){
    target=i;
    write(duration);
    grip.style.opacity=1;grip.hidden=false;pen.hidden=true;
    phase="dock";elapsed=0;
  }
  function tick(now){
    frame=0;
    if(!running())return;
    elapsed+=previousTime?Math.min(80,now-previousTime):0;
    previousTime=now;
    if(phase==="enter"){
      const t=smooth(elapsed/910);
      pose(move([bookWidth*1.15,bookHeight*.68,44],lastTip,t),Math.sin(t*Math.PI)*25);
      if(t===1){phase="ink";elapsed=0}
    }else if(phase==="ink"){
      write(elapsed);
      if(elapsed>=duration+680)startTurn(chapter+1);
    }else if(phase==="dock"){
      const t=smooth(elapsed/640);
      if(t===1){pen.hidden=false;grip.style.opacity=1-clamp((elapsed-640)/190)}
      pose(move(lastTip,dock,t),bookHeight*.065*Math.sin(t*Math.PI));
      if(elapsed>=830){
        grip.hidden=true;pen.hidden=false;
        if(target===chapters.length){phase="rest";updateControl();return}
        prepareSheet();phase="turn";elapsed=0;
      }
    }else if(phase==="turn"){
      const t=smooth(elapsed/1870);
      turn(t);
      if(t===1){
        showPage(target);
        phase="pickup";elapsed=0;
        pose(dock);pen.hidden=false;grip.style.opacity=0;
      }
    }else if(phase==="pickup"){
      grip.style.opacity=clamp(elapsed/190);pen.hidden=elapsed>=190;
      const t=smooth((elapsed-190)/720);
      pose(move(dock,lastTip,t),bookHeight*.06*Math.sin(t*Math.PI));
      if(t===1){phase="ink";elapsed=0}
    }
    frame=requestAnimationFrame(tick);
  }
  function running(){
    return visible&&!paused&&!staticMode()&&!fullStory.open&&!document.hidden&&phase!=="rest";
  }
  function updateControl(){
    const replay=phase==="rest";
    pause.setAttribute("aria-label",replay?"Replay chapter":paused?"Resume writing":"Pause writing");
    pause.textContent=replay?"↻":paused?"▶":"Ⅱ";
  }
  function schedule(){
    updateControl();
    previousTime=0;
    if(frame)cancelAnimationFrame(frame);
    frame=running()?requestAnimationFrame(tick):0;
  }
  function selectChapter(i){
    if(i<0||i>=chapters.length)return;
    if(staticMode()||paused||i<=chapter||phase==="turn"||phase==="dock")showPage(i,1);
    else startTurn(i);
    schedule();
  }
  function layoutStory(){
    const i=phase==="turn"||phase==="dock"?Math.min(target,chapters.length-1):chapter;
    const amount=staticMode()||phase==="rest"?1:phase==="ink"&&duration?clamp(elapsed/duration):0;
    showPage(i,amount);
    pause.hidden=skipButton.hidden=staticMode();
    schedule();
  }
  prev.onclick=()=>selectChapter(chapter-1);
  next.onclick=()=>selectChapter(chapter+1);
  skipButton.onclick=()=>{skipInk=true;layoutStory();read.focus({preventScroll:true})};
  pause.onclick=()=>{
    if(phase==="rest"){paused=false;showPage(chapter)}
    else paused=!paused;
    schedule();
  };
  links.forEach((link,i)=>link.onclick=()=>{fullStory.close();showPage(i,1);schedule()});
  fullStory.addEventListener("close",schedule);
  $(".story-desk").addEventListener("keydown",event=>{
    if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
    if(event.key==="ArrowLeft"||event.key==="ArrowRight"){
      event.preventDefault();
      selectChapter(chapter+(event.key==="ArrowLeft"?-1:1));
    }
  });
  let press;
  journal.onpointerdown=e=>{if(e.isPrimary&&e.button===0)press=[e.clientX,e.clientY]};
  journal.onpointercancel=()=>press=null;
  journal.onpointerup=e=>{
    if(!press)return;
    const dx=e.clientX-press[0],dy=e.clientY-press[1];
    press=null;
    if(e.pointerType==="mouse"&&!getSelection().isCollapsed&&Math.abs(dx)<45)return;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)selectChapter(chapter-Math.sign(dx));
    else if(Math.abs(dx)+Math.abs(dy)<9){
      const x=(e.clientX-journal.getBoundingClientRect().left)/bookWidth;
      if(x<.14||x>.86)selectChapter(chapter+(x>.5?1:-1));
    }
  };
  layoutStory();
  new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.34;schedule();
  },{threshold:[0,.34]}).observe(journal);
  document.fonts.ready.then(layoutStory);
  window.addEventListener("resize",layoutStory);
  journal.addEventListener("journal-layout",layoutStory);
  document.addEventListener("visibilitychange",schedule);
  reduced.addEventListener("change",layoutStory);

  }
  /* ----- shareable links: content is built by script, so jump again once it exists ----- */
  function goHash() {
    const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (!el) return;

    el.scrollIntoView({ behavior: "instant", block: "start" });
  }
  addEventListener("hashchange", goHash);
  if (location.hash) { goHash(); addEventListener("load", goHash, { once: true }); }
})();
