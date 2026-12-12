/* The interior exhibits: CV folders, credentials, renovation study, screening room,
   photo collections, audiovisual showcase, craft timeline and one shared photo viewer.
   Words and pictures come from content.js. Runs before script.js. */
(function () {
  const RAW = window.CONTENT || CONTENT;
  const V = window.Versions ? Versions.pickVersion(RAW, location.search) : null;
  const C = window.Versions ? Versions.filterContent(RAW, V) : RAW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const html = (sel, s) => { const el = $(sel); if (el) el.innerHTML = s; };
  const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${esc(id)}"/></svg>`;
  const day = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const camLine = (p) => [p.camera, p.lens, p.settings, p.taken].filter(Boolean).join(" · ");
  const capOf = (p) => [p.caption, p.story, camLine(p)].filter(Boolean).join(" — ");
  const shot = (group, src, cap, cls, inner) =>
    `<button type="button" class="${cls}" data-lb="${group}" data-src="${esc(src)}" data-cap="${esc(cap)}" aria-label="Open photo: ${esc(cap)}">${inner || `<img src="${esc(src)}" alt="${esc(cap)}" loading="lazy">`}</button>`;

  /* ---------- CV library: folders that open into documents ---------- */
  const cvs = window.CV_LIST || [];
  const own = V && V.cv;                       // a tailored page opens the folder holding its own CV
  const folders = (C.cvFolders || []).map((f) => ({ ...f, docs: f.ids.map((id) => cvs.find((c) => c.id === id)).filter(Boolean).sort((a, b) => (b.pdf === own) - (a.pdf === own)) }));
  html("#cv-folders", folders.map((f) => `
    <button type="button" class="folder" id="folder-${f.id}" aria-expanded="false" aria-controls="drawer-${f.id}">
      <span class="folder__tab" aria-hidden="true"></span>
      ${icon(f.icon)}<span class="folder__name">${esc(f.title)}</span><span class="folder__about">${esc(f.about)}</span>
      <span class="folder__count">${f.docs.length} documents</span>
    </button>`).join(""));
  html("#cv-drawers", folders.map((f) => `
    <div class="drawer" id="drawer-${f.id}" role="region" aria-labelledby="folder-${f.id}" hidden>
      <h3>${esc(f.title)}</h3>
      <ul class="docs">${f.docs.map((c) => `<li class="doc">
        <img class="doc__page" src="${esc(c.preview)}?v=${esc(c.rev)}" alt="" loading="lazy" width="455" height="643">
        <div class="doc__text"><h4>${esc(c.title)}</h4><p>${esc(c.about)}</p>
          <p class="doc__meta">PDF · 2 pages · revised ${esc(day(c.updated))}</p>
          <p class="doc__file">${esc(c.pdf.split("/").pop())}</p></div>
        <p class="doc__actions">
          <button type="button" class="btn btn--ghost" data-preview="${esc(c.id)}">${icon("doc")}<span>Preview</span></button>
          <a class="btn btn--gold" href="${esc(c.pdf)}" download>${icon("down")}<span>Download</span></a>
        </p></li>`).join("")}</ul>
    </div>`).join(""));
  function openFolder(id) {
    $$("#cv-folders .folder").forEach((b) => {
      const on = b.id === `folder-${id}` && b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(on));
      $(`#${b.getAttribute("aria-controls")}`).hidden = !on;
    });
  }
  $("#cv-folders")?.addEventListener("click", (e) => { const b = e.target.closest(".folder"); if (b) openFolder(b.id.slice(7)); });
  openFolder((folders.find((f) => f.docs.some((c) => c.pdf === own)) || {}).id);

  const viewer = $("#pdfview");
  $("#cv-drawers")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-preview]"); if (!b || !viewer) return;
    const c = cvs.find((x) => x.id === b.dataset.preview); if (!c) return;
    const stem = c.preview.replace(/\.jpg$/, "");
    $("#pdfview-title").textContent = c.title;
    html("#pdfview-pages", [1, 2].map((n) => `<img src="${esc(stem)}-page-${n}.jpg?v=${esc(c.rev)}" alt="${esc(c.title)}, page ${n} of 2">`).join(""));
    const dl = $("#pdfview-dl"); dl.href = c.pdf;
    $("#pdfview-open").href = c.pdf;
    viewer.showModal(); $("#pdfview-pages").scrollTop = 0;
  });
  $("#pdfview-close")?.addEventListener("click", () => viewer.close());
  viewer?.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });

  /* ---------- credentials: three galleries, details on request ---------- */
  html("#cred-groups", (C.credentials || []).map((g) => `
    <section class="vault">
      <header class="vault__head">${icon(g.icon || "award")}<h3>${esc(g.group)}</h3></header>
      <ul class="vault__list">${g.items.map((c) => {
        const top = `<span class="vault__title">${esc(c.title)}</span><span class="vault__org">${esc(c.org)}</span><span class="vault__when">${esc(c.when)}</span>`;
        return c.detail ? `<li><details><summary>${top}</summary><p>${esc(c.detail)}</p></details></li>` : `<li><div class="vault__row">${top}</div></li>`;
      }).join("")}</ul>
    </section>`).join(""));

  /* ---------- renovation case study ---------- */
  const R = C.renovation;
  if (R) html("#renovation", `
    <article class="study">
      <p class="eyebrow">Case study · Administration</p>
      <h3>${esc(R.title)}</h3>
      <p class="study__lede">${esc(R.summary)}</p>
      <dl class="study__figures">${R.figures.map(([v, l]) => `<div><dt>${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join("")}</dl>
      <div class="study__body">
        <ol class="study__work">${R.work.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("")}</ol>
        <p class="study__evidence"><b>Supporting evidence</b> ${esc(R.evidence)} <a href="${esc(R.evidenceLink[1])}">${esc(R.evidenceLink[0])} →</a></p>
      </div>
      <div class="study__photos">${R.photos.map((p) => `<figure>${shot("renovation", p.src, capOf(p))}<figcaption>${esc(p.caption)}${camLine(p) ? `<small>${esc(camLine(p))}</small>` : ""}</figcaption></figure>`).join("")}</div>
    </article>`);

  /* ---------- screening room ---------- */
  const films = C.films || [];
  const thumb = (f) => f.poster || (f.youtube ? `https://i.ytimg.com/vi/${encodeURIComponent(f.youtube)}/hqdefault.jpg` : `https://drive.google.com/thumbnail?id=${encodeURIComponent(f.id)}&sz=w1280`);
  const oneClick = (f) => Boolean(f.src || f.youtube);
  if (films.length) {
    html("#screening", `
      <div class="screen">
        <div class="screen__stage" id="stage"></div>
        <div class="screen__info" id="screen-info" aria-live="polite"></div>
      </div>
      <ul class="reel" aria-label="Films">${films.map((f, i) => `<li><button type="button" data-i="${i}" aria-pressed="false">
        <span class="reel__still"><img src="${esc(thumb(f))}" alt="" loading="lazy" onerror="this.remove()"></span>
        <span class="reel__cat">${esc(f.tag || "")}</span><span class="reel__title">${esc(f.title)}</span></button></li>`).join("")}</ul>`);
    let cur = 0;
    const stage = $("#stage");
    const select = (i) => {
      cur = i; const f = films[i];
      $$(".reel button").forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
      stage.innerHTML = `<button type="button" class="screen__play" aria-label="Play ${esc(f.title)}"><img src="${esc(thumb(f))}" alt="" loading="lazy" onerror="this.remove()"><span class="screen__btn" aria-hidden="true"></span></button>`;
      html("#screen-info", `<p class="screen__cat">${esc(f.tag || "Film")}</p><h3>${esc(f.title)}</h3><p>${esc(f.note || "")}</p>
        ${f.role ? `<p class="screen__role"><b>My role</b> ${esc(f.role)}</p>` : ""}
        <p class="screen__actions"><button type="button" class="btn btn--ghost" id="screen-full">Fullscreen</button>
        ${f.id ? `<a href="https://drive.google.com/file/d/${encodeURIComponent(f.id)}/view" target="_blank" rel="noopener">Open in Google Drive ↗</a>` : ""}</p>
        ${oneClick(f) ? "" : `<p class="screen__hint">This film streams from Google Drive, which asks for a second press on its own play button. If it does not start, open it in Google Drive.</p>`}`);
    };
    const play = () => {
      const f = films[cur];
      stage.innerHTML = f.src ? `<video src="${esc(f.src)}" controls autoplay playsinline></video>`
        : `<iframe src="${f.youtube ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.youtube)}?autoplay=1` : `https://drive.google.com/file/d/${encodeURIComponent(f.id)}/preview`}" allow="autoplay; fullscreen" allowfullscreen title="Player: ${esc(f.title)}"></iframe>`;
    };
    stage.addEventListener("click", (e) => { if (e.target.closest(".screen__play")) play(); });
    $("#screening").addEventListener("click", (e) => {
      const b = e.target.closest(".reel button"); if (b) select(+b.dataset.i);
      if (e.target.closest("#screen-full")) { if ($(".screen__play", stage)) play(); (stage.requestFullscreen || stage.webkitRequestFullscreen)?.call(stage); }
    });
    select(0);
  }

  /* ---------- photo collections ---------- */
  const photos = C.photos || [];
  const sets = [...new Set(photos.map((p) => p.set).filter(Boolean))];
  html("#gallery-filters", sets.length ? ["All", ...sets].map((s, i) => `<button type="button" data-set="${i ? esc(s) : ""}" aria-pressed="${!i}">${esc(s)}</button>`).join("") : "");
  html("#gallery", photos.map((p) => `<figure data-set="${esc(p.set || "")}">${shot("gallery", p.src, capOf(p), "", `<img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy"><span class="ph-info"><b>${esc(p.caption)}</b>${p.story ? `<i>${esc(p.story)}</i>` : ""}${camLine(p) ? `<small>${esc(camLine(p))}</small>` : ""}</span>`)}</figure>`).join(""));
  $("#gallery-filters")?.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#gallery-filters button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $$("#gallery figure").forEach((f) => (f.hidden = Boolean(b.dataset.set) && f.dataset.set !== b.dataset.set));
  });

  /* ---------- audiovisual showcase ---------- */
  html("#av-show", (C.avShowcase || []).map((a) => `
    <article class="rig reveal">
      ${shot("av", a.photos[0][0], a.photos[0][1], "rig__main")}
      <div class="rig__text"><h3>${esc(a.title)}</h3><p>${esc(a.part)}</p>
        ${a.photos.length > 1 ? `<div class="rig__more">${a.photos.slice(1).map(([s, c]) => shot("av", s, c, "rig__thumb")).join("")}</div>` : ""}</div>
    </article>`).join(""));

  /* ---------- the evolution of my craft ---------- */
  const T = C.timeline || [];
  if (T.length && $("#craft")) {
    html("#craft", `
      <header class="craft__head"><p class="eyebrow">Archive</p><h3>The Evolution of My Craft</h3></header>
      <ol class="craft__line">${T.map((m, i) => `<li><button type="button" id="craft-tab-${i}" data-i="${i}" aria-pressed="false" aria-controls="craft-panel"><span>${esc(m.date)}</span>${esc(m.title)}</button></li>`).join("")}</ol>
      <div class="craft__panel" id="craft-panel" role="region" aria-live="polite"></div>`);
    const open = (i) => {
      const m = T[i], [first, ...rest] = m.photos;
      $$(".craft__line button").forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
      html("#craft-panel", `
        ${shot(`tl${i}`, first[0], first[1], "craft__photo")}
        <div class="craft__text"><p class="craft__date">${esc(m.date)}</p><h4>${esc(m.title)}</h4><p>${esc(m.text)}</p>
          ${rest.length ? `<button type="button" class="btn btn--ghost craft__toggle" aria-expanded="false" aria-controls="craft-more">Show ${rest.length} more photo${rest.length > 1 ? "s" : ""}</button>
          <div class="craft__more" id="craft-more" hidden>${rest.map(([s, c]) => shot(`tl${i}`, s, c, "craft__thumb")).join("")}</div>` : ""}</div>`);
    };
    $("#craft").addEventListener("click", (e) => {
      const tab = e.target.closest(".craft__line button"); if (tab) open(+tab.dataset.i);
      const t = e.target.closest(".craft__toggle");
      if (t) { const on = t.getAttribute("aria-expanded") !== "true"; t.setAttribute("aria-expanded", String(on)); $("#craft-more").hidden = !on; }
    });
    $("#craft").addEventListener("keydown", (e) => {
      const tab = e.target.closest(".craft__line button"); if (!tab) return;
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return;
      e.preventDefault();
      const n = (+tab.dataset.i + step + T.length) % T.length; open(n); $(`#craft-tab-${n}`).focus();
    });
    open(0);
  }

  /* ---------- one photo viewer for every collection ---------- */
  const lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
  let set = [], at = 0;
  const show = (i) => { at = (i + set.length) % set.length; const d = set[at].dataset; lbImg.src = d.src; lbImg.alt = d.cap; lbCap.textContent = d.cap; };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lb]"); if (!b || window.__framesDragged) return;
    set = $$(`[data-lb="${b.dataset.lb}"]`).filter((x) => !x.closest("figure[hidden]"));
    show(set.indexOf(b)); lb.showModal();
  });
  $(".lightbox__close", lb).onclick = () => lb.close();
  $(".lightbox__prev", lb).onclick = () => show(at - 1);
  $(".lightbox__next", lb).onclick = () => show(at + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
})();
