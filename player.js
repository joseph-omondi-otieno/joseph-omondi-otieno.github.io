/* The screening room: one native video player, a featured film and the programme.
   A film plays natively (one press) when it has `src` in content.js. Until then it
   falls back to the Google Drive player. On this computer only, the web copy made by
   tools/video is used. */
(function () {
  const C = window.CONTENT || CONTENT;
  const films = C.films || [];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const room = $("#screening");
  const variant = window.Versions?.pickVersion(C, location.search);
  if (!room || !films.length || (variant?.sections?.length && !variant.sections.includes("films"))) return;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);
  const source = (f) => f.src || (local && f.file ? `/media/${f.file}` : "");
  const drive = (f, how) => `https://drive.google.com/file/d/${encodeURIComponent(f.id)}/${how}`;
  const clock = (s) => { s = Math.max(0, Math.floor(s || 0)); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
  const P = {
    play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
    sound: '<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/>',
    muted: '<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="m16 9.500 5 5m0-5-5 5"/>',
    cc: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10.500 10.500a2 2 0 1 0 0 3M17 10.500a2 2 0 1 0 0 3"/>',
    pip: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="12" width="7" height="5" fill="currentColor"/>',
    full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500v.01"/>',
  };
  const svg = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const tags = [...new Set(films.map((f) => f.tag).filter(Boolean))];

  room.innerHTML = `
    <div class="feature">
      <div class="vp" id="vp" tabindex="0" role="group" aria-label="Video player. Space plays or pauses, arrows seek and change volume, F fullscreen, M mute.">
        <video id="vp-video" playsinline preload="none"></video>
        <div class="vp__drive" id="vp-drive"></div>
        <button type="button" class="vp__big" id="vp-big">${svg(P.play)}</button>
        <p class="vp__state" id="vp-state" role="status"></p>
        <div class="vp__bar" id="vp-bar">
          <input class="vp__seek" id="vp-seek" type="range" min="0" max="1000" value="0" aria-label="Seek">
          <button type="button" id="vp-play" aria-label="Play">${svg(P.play)}</button>
          <span class="vp__time"><span id="vp-now">00:00</span> / <span id="vp-len">00:00</span></span>
          <button type="button" id="vp-mute" aria-label="Mute">${svg(P.sound)}</button>
          <input class="vp__vol" id="vp-vol" type="range" min="0" max="100" value="100" aria-label="Volume">
          <button type="button" id="vp-cc" aria-label="Captions" aria-pressed="false" hidden>${svg(P.cc)}</button>
          <button type="button" id="vp-pip" aria-label="Picture in picture" hidden>${svg(P.pip)}</button>
          <button type="button" id="vp-full" aria-label="Fullscreen">${svg(P.full)}</button>
        </div>
      </div>
      <div class="feature__info" id="vp-info" aria-live="polite"></div>
    </div>
    <div class="programme" role="group" aria-label="Film categories">${["", ...tags].map((t, i) => `<button type="button" data-tag="${esc(t)}" aria-pressed="${!i}">${esc(t || "All films")} <span>(${t ? films.filter((f) => f.tag === t).length : films.length})</span></button>`).join("")}</div>
    <ul class="reel" aria-label="Films">${films.map((f, i) => `<li data-tag="${esc(f.tag || "")}"><button type="button" data-i="${i}" aria-pressed="false">
      <span class="reel__still">${f.poster ? `<img src="${esc(f.poster)}" alt="" loading="lazy" width="640" height="360">` : ""}${f.duration ? `<em>${esc(f.duration)}</em>` : ""}<i aria-hidden="true">${svg(P.play)}</i></span>
      <span class="reel__title">${esc(f.title)}</span><span class="reel__cat">${esc(f.tag || "")}</span></button></li>`).join("")}</ul>`;

  const vp = $("#vp"), video = $("#vp-video"), holder = $("#vp-drive"), big = $("#vp-big"), bar = $("#vp-bar"), state = $("#vp-state");
  const seek = $("#vp-seek"), vol = $("#vp-vol"), ccBtn = $("#vp-cc"), pipBtn = $("#vp-pip");
  let cur = 0, pressedAt = 0;
  const film = () => films[cur];
  const say = (html) => { state.innerHTML = html || ""; };
  const attach = (preload) => {
    const src = source(film());
    if (!src || video.getAttribute("src") === src) return;
    video.preload = preload; video.src = src;
    (film().captions || []).forEach((c) => video.insertAdjacentHTML("beforeend", `<track kind="captions" src="${esc(c.src)}" srclang="${esc(c.lang)}" label="${esc(c.label)}">`));
    ccBtn.hidden = !(film().captions || []).length;
  };
  const detach = () => { video.pause(); video.removeAttribute("src"); video.innerHTML = ""; video.load(); holder.innerHTML = ""; };

  function select(i, andPlay) {
    cur = i; const f = film(), native = Boolean(source(f));
    detach(); say("");
    vp.classList.remove("is-playing", "is-started", "is-drive");
    video.poster = f.poster || "";
    $("#vp-now").textContent = "00:00"; $("#vp-len").textContent = f.duration || "00:00"; seek.value = 0; seek.style.setProperty("--p", "0%");
    big.hidden = false; big.setAttribute("aria-label", `Play ${f.title}`);
    $$(".reel button").forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    $("#vp-info").innerHTML = `
      <p class="feature__kicker">${i === 0 ? "Featured film" : "Now showing"}</p>
      <h3>${esc(f.title)}</h3>
      ${f.tag ? `<p class="feature__tag">${esc(f.tag)}</p>` : ""}
      <p>${esc(f.note || "")}</p>
      <ul class="feature__meta">${f.duration ? `<li>Running time <b>${esc(f.duration)}</b></li>` : ""}${f.role ? `<li>My role <b>${esc(f.role)}</b></li>` : ""}</ul>
      <p class="feature__actions"><button type="button" class="btn btn--gold" id="vp-watch">${svg(P.play)}<span>Watch now</span></button>
        <button type="button" class="btn btn--ghost" id="vp-details" aria-expanded="false" aria-controls="vp-more">${svg(P.info)}<span>Project details</span></button></p>
      <div class="feature__more" id="vp-more" hidden>
        <p>${native ? "Plays here in one press." : "This film still streams from Google Drive, which asks for a second press on its own play button."}</p>
        <p><a href="${esc(drive(f, "view"))}" target="_blank" rel="noopener">Open in Google Drive ↗</a></p>
      </div>`;
    if (andPlay) play(); else if (near) prepare();
  }

  function play() {
    const f = film();
    pressedAt = performance.now();
    if (!source(f)) {                       // no hosted copy yet: the Google Drive player
      vp.classList.add("is-drive"); big.hidden = true;
      holder.innerHTML = `<iframe src="${esc(drive(f, "preview"))}" allow="autoplay; fullscreen" allowfullscreen title="Player: ${esc(f.title)}"></iframe>`;
      return;
    }
    attach("auto");
    vp.classList.add("is-started"); big.hidden = true; say("Loading…");
    const p = video.play();
    if (p) p.catch((err) => {
      if (err.name === "NotAllowedError") { big.hidden = false; say("Press play to start."); }
      else if (err.name !== "AbortError") failed();
    });
  }
  const toggle = () => (video.paused || !video.getAttribute("src") ? play() : video.pause());
  function failed() {
    if (!video.getAttribute("src")) return;
    vp.classList.remove("is-playing"); big.hidden = false;
    say(`This film could not be loaded. <button type="button" id="vp-retry">Try again</button> or <a href="${esc(drive(film(), "view"))}" target="_blank" rel="noopener">watch it on Google Drive ↗</a>`);
  }
  const fullscreen = () => {
    if (document.fullscreenElement) return document.exitFullscreen();
    if (vp.requestFullscreen) return vp.requestFullscreen();
    video.webkitEnterFullscreen?.();        // iPhone
  };

  video.addEventListener("playing", () => { vp.classList.add("is-playing"); say(""); if (pressedAt) { vp.dataset.startMs = Math.round(performance.now() - pressedAt); pressedAt = 0; } });
  video.addEventListener("pause", () => vp.classList.remove("is-playing"));
  video.addEventListener("waiting", () => say("Buffering…"));
  video.addEventListener("seeked", () => say(""));
  video.addEventListener("canplay", () => { if (state.textContent === "Buffering…") say(""); });
  video.addEventListener("error", failed);
  video.addEventListener("ended", () => { big.hidden = false; vp.classList.remove("is-playing"); });
  video.addEventListener("loadedmetadata", () => { $("#vp-len").textContent = clock(video.duration); });
  video.addEventListener("timeupdate", () => {
    const part = video.duration ? video.currentTime / video.duration : 0;
    $("#vp-now").textContent = clock(video.currentTime); seek.value = Math.round(part * 1000); seek.style.setProperty("--p", `${part * 100}%`);
    seek.setAttribute("aria-valuetext", `${clock(video.currentTime)} of ${clock(video.duration)}`);
  });
  const icons = () => {
    $("#vp-play").innerHTML = svg(video.paused ? P.play : P.pause); $("#vp-play").setAttribute("aria-label", video.paused ? "Play" : "Pause");
    const quiet = video.muted || !video.volume;
    $("#vp-mute").innerHTML = svg(quiet ? P.muted : P.sound); $("#vp-mute").setAttribute("aria-label", quiet ? "Unmute" : "Mute");
    vol.value = quiet ? 0 : video.volume * 100; vol.style.setProperty("--p", `${vol.value}%`);
  };
  ["play", "pause", "volumechange", "emptied"].forEach((e) => video.addEventListener(e, icons));
  vol.style.setProperty("--p", "100%");

  seek.addEventListener("input", () => { if (video.duration) video.currentTime = (seek.value / 1000) * video.duration; });
  vol.addEventListener("input", () => { video.volume = vol.value / 100; video.muted = !video.volume; });
  video.addEventListener("click", toggle);
  big.addEventListener("click", play);
  $("#vp-play").addEventListener("click", toggle);
  $("#vp-mute").addEventListener("click", () => { video.muted = !video.muted; });
  $("#vp-full").addEventListener("click", () => { if (!source(film()) && !holder.firstChild) play(); fullscreen(); });
  ccBtn.addEventListener("click", () => { const on = ccBtn.getAttribute("aria-pressed") !== "true"; ccBtn.setAttribute("aria-pressed", String(on)); [...video.textTracks].forEach((t) => (t.mode = on ? "showing" : "hidden")); });
  if (document.pictureInPictureEnabled) {
    pipBtn.hidden = false;
    pipBtn.addEventListener("click", () => (document.pictureInPictureElement ? document.exitPictureInPicture() : video.requestPictureInPicture().catch(() => say("Picture in picture is available once the film is playing."))));
  }
  vp.addEventListener("keydown", (e) => {
    if (e.target.closest("input, a") || (e.target.closest("button") && (e.key === " " || e.key === "Enter"))) return;
    const k = e.key.toLowerCase();
    const act = { " ": toggle, k: toggle, arrowright: () => (video.currentTime += 5), arrowleft: () => (video.currentTime -= 5),
      arrowup: () => { video.muted = false; video.volume = Math.min(1, video.volume + .1); }, arrowdown: () => (video.volume = Math.max(0, video.volume - .1)),
      m: () => (video.muted = !video.muted), f: fullscreen }[k];
    if (act) { e.preventDefault(); act(); }
  });
  room.addEventListener("click", (e) => {
    const card = e.target.closest(".reel button"); if (card) { select(+card.dataset.i, true); vp.scrollIntoView({ block: "nearest" }); return; }
    if (e.target.closest("#vp-watch")) { play(); vp.scrollIntoView({ block: "nearest" }); vp.focus({ preventScroll: true }); }
    if (e.target.closest("#vp-retry")) { const at = video.currentTime; video.load(); video.currentTime = at; play(); }
    const d = e.target.closest("#vp-details");
    if (d) { const on = d.getAttribute("aria-expanded") !== "true"; d.setAttribute("aria-expanded", String(on)); $("#vp-more").hidden = !on; }
    const tab = e.target.closest(".programme button");
    if (tab) {
      $$(".programme button").forEach((b) => b.setAttribute("aria-pressed", String(b === tab)));
      $$(".reel li").forEach((li) => (li.hidden = Boolean(tab.dataset.tag) && li.dataset.tag !== tab.dataset.tag));
    }
  });

  /* Prepare only the chosen film, and only its index, as the section comes near.
     Nothing is fetched on a data-saver or 2G/3G connection until the visitor presses play. */
  const net = navigator.connection || {};
  const frugal = net.saveData || /2g|3g/.test(net.effectiveType || "");
  let near = false;
  const prepare = () => {
    if (frugal) return;
    const src = source(film());
    if (/^https?:/.test(src) && !$('link[data-media]')) document.head.insertAdjacentHTML("beforeend", `<link rel="preconnect" href="${esc(new URL(src).origin)}" data-media>`);
    if (src && !video.getAttribute("src")) attach("metadata");
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { near = true; prepare(); io.disconnect(); } }, { rootMargin: "400px 0px" });
    io.observe(room);
  }
  /* A card plays six silent seconds under the pointer. Nothing is fetched until then,
     and not at all on touch screens, data-saver or reduced motion. */
  if (!frugal && matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    $$(".reel button").forEach((b) => {
      const src = films[+b.dataset.i].preview;
      if (!src) return;
      let clip;
      const start = () => {
        if (!clip) {
          clip = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, src, className: "reel__preview" });
          clip.setAttribute("aria-hidden", "true");
          clip.addEventListener("playing", () => clip.classList.add("is-on"));
          b.querySelector(".reel__still img").after(clip);
        }
        clip.play().catch(() => {});
      };
      const stop = () => { if (clip) { clip.pause(); clip.classList.remove("is-on"); } };
      b.addEventListener("pointerenter", start); b.addEventListener("focus", start);
      b.addEventListener("pointerleave", stop); b.addEventListener("blur", stop); b.addEventListener("click", stop);
    });
  }
  select(0, false);
})();
