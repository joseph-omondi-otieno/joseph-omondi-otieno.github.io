/* Builds the skills, AV, website, credentials and field-notes sections from content.js.
   Runs before script.js, which then tailors, numbers and animates them. */
(function () {
  const RAW = window.CONTENT || CONTENT;
  const V = window.Versions ? Versions.pickVersion(RAW, location.search) : null;
  const C = window.Versions ? Versions.filterContent(RAW, V) : RAW;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const html = (sel, s) => { const el = $(sel); if (el) el.innerHTML = s; };
  const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${esc(id)}"/></svg>`;
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);

  /* ----- skills: pick a strength, see the evidence ----- */
  const G = C.skillGroups || [];
  html("#skill-tabs", G.map((g, i) => `<button type="button" class="skill" data-i="${i}" aria-controls="skill-panel" aria-pressed="false">${icon(g.icon)}<span>${esc(g.title)}</span></button>`).join(""));
  function openSkill(i) {
    const g = G[i]; if (!g) return;
    document.querySelectorAll(".skill").forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    html("#skill-panel", `<div class="skillview">
      <div><h3>${esc(g.title)}</h3><p>${esc(g.story)}</p>
        <p class="skillview__links">${g.links.map(([l, h]) => `<a href="${esc(h)}"${h.endsWith(".pdf") ? " download" : ""}>${esc(l)} →</a>`).join("")}</p></div>
      <ul>${g.items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`);
    // a tailored page may not carry every section
    if (document.readyState === "complete") document.querySelectorAll('#skill-panel a[href^="#"]').forEach((a) => { if (!document.querySelector(a.getAttribute("href"))) a.remove(); });
  }
  $("#skill-tabs")?.addEventListener("click", (e) => { const b = e.target.closest(".skill"); if (!b) return;
    if (b.getAttribute("aria-pressed") === "true") { b.setAttribute("aria-pressed", "false"); html("#skill-panel", ""); } else openSkill(+b.dataset.i); });
  const first = { finance: "finance", admin: "ops", guest: "guest", it: "ict", stage: "av" }[V?.id] || "guest";
  if (V) openSkill(Math.max(0, G.findIndex((g) => g.id === first)));   // tailored pages open on their strength

  /* ----- CV library (the list is written by tools/cv/build.py) ----- */
  const day = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const own = V && V.cv;   // a tailored page lists its own CV first
  const list = [...(window.CV_LIST || [])].sort((a, b) => (b.pdf === own) - (a.pdf === own));
  html("#cv-cards", list.map((c) => `<li class="cvcard">
      <a class="cvcard__page" href="${esc(c.pdf)}" target="_blank" rel="noopener" aria-label="Preview the ${esc(c.title)}"><img src="${esc(c.preview)}?v=${esc(c.rev)}" alt="" loading="lazy" width="455" height="643" /></a>
      <div class="cvcard__body">
        ${icon(c.icon)}
        <h3>${esc(c.title)}</h3><p class="cvcard__field">${esc(c.field)}</p><p>${esc(c.about)}</p>
        <p class="cvcard__date">Updated ${esc(day(c.updated))} · PDF, 2 pages</p>
        <p class="cvcard__actions"><a class="btn btn--gold" href="${esc(c.pdf)}" download>${icon("down")}<span>Download</span></a><a href="${esc(c.pdf)}" target="_blank" rel="noopener">Preview</a></p>
      </div></li>`).join(""));

  /* ----- AV: what I do and which roles it fits ----- */
  html("#av-fit", `
    <ul class="chips" aria-label="Audiovisual experience">${(C.avSkills || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    <div class="av-fit__roles"><h3>Relevant to</h3><ul>${(C.avRoles || []).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
    <p>Gained in land-based production at St. Theresa's Cathedral; I have not yet worked aboard a ship.</p></div>`);
  if (C.showreel) html("#showreel", `<div class="showreel"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(C.showreel)}" title="Technical showreel" allowfullscreen></iframe></div>`);
  else if (local) html("#showreel", `<div class="showreel showreel--empty">Showreel area (local preview only): add a YouTube id to <code>showreel</code> in content.js.</div>`);

  /* ----- cathedral website case study ----- */
  const W = C.website;
  if (W) html("#website", `
    <div class="site">
      <figure class="site__shots">
        <img class="site__desk" src="${esc(W.desktop)}" alt="Cathedral website home page on a desktop screen" loading="lazy" width="1280" height="800">
        <img class="site__phone" src="${esc(W.mobile)}" alt="Cathedral website on a phone" loading="lazy" width="390" height="844">
      </figure>
      <div class="site__body">
        <p class="site__status"><span class="dot"></span>${esc(W.status)}</p>
        <h3>${esc(W.title)}</h3>
        <p>${esc(W.summary)}</p>
        <ul class="chips">${W.offers.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
        <a class="btn btn--gold" href="${esc(W.url)}" target="_blank" rel="noopener">Visit Live Website ↗</a>
      </div>
    </div>
    <h3 class="sub">My responsibilities</h3>
    <ol class="steps">${W.work.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("")}</ol>`);

  /* ----- credentials ----- */
  html("#cred-groups", (C.credentials || []).map((g) => `
    <h3 class="sub">${esc(g.group)}</h3>
    <ul class="cred-grid">${g.items.map((c) => `<li class="cred reveal">${icon("award")}<h4>${esc(c.title)}</h4><p>${esc(c.org)}</p><small>${esc(c.when)}</small></li>`).join("")}</ul>`).join(""));

  /* ----- field notes: live entries, or labelled drafts in the local preview ----- */
  const notes = C.notes || [], shown = notes.length ? notes : (local ? C.noteDrafts || [] : []);
  if (shown.length && !V) {
    $("#notes").hidden = false;
    html("#note-list", shown.map((n) => `<article class="note-card reveal"><small>${esc(n.date || "Draft · not published")}</small><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></article>`).join(""));
  } else $("#notes")?.remove();
})();
