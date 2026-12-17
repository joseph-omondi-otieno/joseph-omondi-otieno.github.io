// Browser check for tailored versions. Paste into the console (or run via the preview tool)
// on any page of the site; it returns { ok, problems }.
async function checkVersionPage() {
  const C = window.CONTENT || CONTENT, problems = [];
  const id = (new URLSearchParams(location.search).get("for") || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
  const v = (C.versions || []).find((x) => x.id === id) || null;
  const ALL = ["profile", "toolkits", "administration", "media", "technology", "photography", "films", "experience"];
  const shown = [...document.querySelectorAll("main > section[id]")].map((s) => s.id === "finance-studio" && s.querySelector("#toolkits") ? "toolkits" : s.id).filter((s) => ALL.includes(s));
  const want = v ? v.sections : ["experience", ...ALL.filter((s) => s !== "experience")];
  if (JSON.stringify(shown) !== JSON.stringify(want)) problems.push(`sections ${shown} != ${want}`);
  const nums = shown.map((s) => document.querySelector(`#${s === "toolkits" ? "finance-studio" : s} .eyebrow span:first-child`)?.textContent.trim());
  if (nums.some((n, i) => i && +n <= +nums[i - 1])) problems.push(`eyebrow numbers out of order ${nums}`);
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    const h = a.getAttribute("href");
    if (h.length > 1 && !document.getElementById(h.slice(1))) problems.push(`dead link ${h} (${a.textContent.trim()})`);
  }
  for (const a of document.querySelectorAll('a[href*="?for="], a[href*="cv"]')) if (a.offsetParent === null && a.closest("main, footer, aside")) continue;
  const note = document.getElementById("version-note");
  if (v) {
    if (!note || note.hidden) problems.push("version note missing");
    else if (!note.textContent.includes(`This page is tailored for ${v.label} roles`)) problems.push("version note text");
    if (document.body.dataset.version !== v.id) problems.push("body data-version not set");
    await new Promise((r) => setTimeout(r, 800));
    const cv = document.getElementById("cv-link")?.getAttribute("href");
    const exists = v.cv ? (await fetch(v.cv, { method: "HEAD" })).ok : false;
    const wantCv = exists ? v.cv : C.cv;   // general page: the CV library
    if (cv !== wantCv) problems.push(`cv link ${cv} != ${wantCv}`);
    if (document.querySelector(".hero__title")?.textContent !== v.heroTitle) problems.push("hero title");
  } else if (note && !note.hidden) problems.push("version note shown on full site");
  if (document.documentElement.scrollWidth > innerWidth + 1) problems.push("horizontal scroll");
  return { version: v ? v.id : "full", ok: problems.length === 0, problems };
}

// Statue panel: full site shows it with 6 symbol hotspots + 5 buttons; versions hide it.
async function checkStatue() {
  const problems = [], v = document.body.dataset.version;
  const fig = document.getElementById("statue");
  if (v) { if (fig) problems.push("statue shown in a version"); return { ok: !problems.length, problems }; }
  if (!fig) return { ok: false, problems: ["statue missing"] };
  const img = fig.querySelector("img");
  img.loading = "eager";
  await Promise.race([new Promise((r) => (img.complete ? r() : (img.onload = r))), new Promise((r) => setTimeout(r, 4000))]);
  if (!(img.naturalWidth > 0)) problems.push("image not loaded");
  const want = ["?for=guest", "?for=admin", "?for=finance", "?for=stage", "#photography"];
  const symbols = ["#finance", "#administration", "#photography", "#entertainment", "#skills", "#experience"];
  const hot = [...fig.querySelectorAll(".statue__hot")].map((a) => a.getAttribute("href"));
  const btn = [...fig.querySelectorAll(".statue__words a")].map((a) => a.getAttribute("href"));
  if (JSON.stringify(hot) !== JSON.stringify(symbols)) problems.push(`hotspots ${hot}`);
  if (JSON.stringify(btn) !== JSON.stringify(want)) problems.push(`buttons ${btn}`);
  const cap = "AI-generated artwork of my five fields: service, administration, finance, media and faith.";
  if (fig.querySelector("figcaption .statue__cap")?.textContent.trim() !== cap) problems.push("caption");
  return { ok: !problems.length, problems };
}

// Career record: role list + photo panel (desktop) / accordion (phone). Pass the iframe window if testing inside one.
async function checkRoles(w = window) {
  const d = w.document, problems = [], C = w.CONTENT || CONTENT;
  const id = (new URLSearchParams(w.location.search).get("for") || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
  const v = (C.versions || []).find((x) => x.id === id);
  const xp = C.experience.filter((x) => !v || !x.for || x.for.includes(v.id));
  const roles = [...d.querySelectorAll("#roles .role")];
  if (roles.length !== xp.length) return { ok: false, problems: [`roles ${roles.length} != ${xp.length}`] };
  if (d.querySelector('#roles [role="tablist"], #roles [role="tab"]')) problems.push("tab roles used; should be an accordion of buttons");
  if (roles[0].getAttribute("aria-expanded") !== "true") problems.push("first role not expanded");
  const wait = () => new Promise((r) => setTimeout(r, 80));
  const desktop = w.innerWidth >= 900;
  for (let i = 0; i < roles.length; i++) {
    const b = roles[i];
    const tapped = !b.classList.contains("is-open"); if (tapped) b.click();
    await wait();
    if (b.getAttribute("aria-expanded") !== "true") problems.push(`role ${i} not expanded after click`);
    const ctl = (b.getAttribute("aria-controls") || "").split(/\s+/).map((x) => d.getElementById(x));
    if (!ctl.length || ctl.some((x) => !x)) problems.push(`role ${i} aria-controls points nowhere`);
    const box = desktop ? d.querySelector(".roles__panel") : d.getElementById(`role-drawer-${i}`);
    if (!box || box.offsetParent === null) { problems.push(`role ${i} panel/drawer not visible`); continue; }
    if (desktop && box.querySelector("h3")?.textContent !== xp[i].role) problems.push(`panel title ${i}`);
    const img = box.querySelector("img");
    // The dossier intentionally uses one office portrait across all roles.
    if (!img || img.getAttribute("src") !== C.experience[0].photo || img.closest("button")?.dataset.src !== C.experience[0].photo || !box.querySelector(".role__meta")?.textContent.includes(xp[i].period)) problems.push(`role ${i} media`);
    if (!desktop && tapped) {
      const top = b.getBoundingClientRect().top;
      if (top < 0 || top > w.innerHeight) problems.push(`role ${i} scrolled off screen after tap (top ${Math.round(top)})`);
    }
  }
  if (!desktop && roles.length) {
    const last = roles[roles.length - 1]; last.click(); await wait();
    if (last.getAttribute("aria-expanded") !== "false") problems.push("tapping an open role should close it on phones");
  }
  if (roles.length > 1) {
    roles[0].click(); await wait(); if (roles[0].getAttribute("aria-expanded") !== "true") { roles[0].click(); await wait(); }
    roles[0].focus();
    roles[0].dispatchEvent(new w.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true })); await wait();
    if (d.activeElement !== roles[1] || roles[1].getAttribute("aria-expanded") !== "true") problems.push("ArrowDown did not open the next role");
  }
  return { ok: !problems.length, problems };
}

// Web & photography: intro line, details strip on each photo, touch screens always show it, lightbox caption.
async function checkPhotos(w = window) {
  const d = w.document, problems = [], C = w.CONTENT || CONTENT;
  const intro = C.photographyIntro;
  if (!d.getElementById("photography")) return { ok: true, problems: [] };
  if (d.getElementById("photo-intro")?.textContent.trim() !== intro) problems.push("intro line");
  const btns = [...d.querySelectorAll("#gallery button")];
  btns.forEach((b, i) => {
    const p = C.photos[i], info = b.querySelector(".ph-info");
    if (!info || info.querySelector("b")?.textContent !== p.caption) problems.push(`photo ${i} caption strip`);
    if (p.camera && !info?.querySelector("small")?.textContent.includes(p.camera)) problems.push(`photo ${i} camera details`);
    if (!p.camera && info?.querySelector("small")) problems.push(`photo ${i} shows settings it doesn't have`);
    if (w.matchMedia("(hover: none)").matches && info) {
      const cs = w.getComputedStyle(info);
      if (cs.transform !== "none" || cs.opacity === "0" || info.offsetHeight === 0) problems.push(`photo ${i} details hidden on touch`);
    }
  });
  if (btns[0]) {
    btns[0].click(); await new Promise((r) => setTimeout(r, 100));
    const cap = d.querySelector("#lightbox figcaption")?.textContent || "";
    if (!cap.includes(C.photos[0].caption)) problems.push("lightbox caption");
    d.getElementById("lightbox")?.close();
  }
  return { ok: !problems.length, problems, hoverNone: w.matchMedia("(hover: none)").matches };
}
