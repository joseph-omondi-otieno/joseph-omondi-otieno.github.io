// Measures real playback in headless Edge. Servers: tools/video/serve.py on 5511 (full speed) and 5512 (10 Mbps).
//   node tools/video/test-player.cjs [film numbers, e.g. 0 1 2 3]
const { spawn } = require("node:child_process"), fs = require("node:fs"), path = require("node:path"), os = require("node:os");
const films = process.argv.slice(2).length ? process.argv.slice(2).map(Number) : [0];
const out = path.resolve(__dirname, "../../preview/video"); fs.mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function run(W, H, port, label) {
  const phone = W < 800, dbg = 9400 + Math.floor(Math.random() * 400);
  const edge = spawn("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--mute-audio", `--remote-debugging-port=${dbg}`, `--user-data-dir=${fs.mkdtempSync(path.join(os.tmpdir(), "vt-"))}`, "about:blank"], { stdio: "ignore" });
  let page; for (let i = 0; i < 60 && !page; i++) { await sleep(200); try { page = (await (await fetch(`http://127.0.0.1:${dbg}/json`)).json()).find((t) => t.type === "page"); } catch {} }
  const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const wait = {}, errors = [], media = [];
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) return wait[m.id](m.result); if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description); if (m.method === "Network.requestWillBeSent" && m.params.request.url.includes("/media/")) media.push(m.params.request.url.split("/").pop()); };
  const send = (method, params = {}) => new Promise((r) => { wait[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  const js = async (expression) => { const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception.description + " :: " + expression.slice(0, 90)); return r.result.value; };
  const press = async (selector) => {          // a real pointer press, so autoplay rules apply as for a visitor
    const p = await js(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); e.scrollIntoView({ block: "center", behavior: "instant" }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
    const trail = [];
    for (let n = 0; n < 8; n++) { await sleep(150); trail.push(await js(`[Math.round(scrollY), Math.round(document.getElementById("vp").getBoundingClientRect().top + scrollY), Math.round(document.documentElement.scrollHeight)]`)); }
    if (process.env.TRAIL) console.error(label, JSON.stringify(trail));
    for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x: p.x, y: p.y, button: "left", clickCount: 1 });
  };
  const key = async (k, code, vk) => { for (const type of ["keyDown", "keyUp"]) await send("Input.dispatchKeyEvent", { type, key: k, code, windowsVirtualKeyCode: vk, text: type === "keyDown" && k.length === 1 ? k : undefined }); await sleep(400); };
  const until = async (expression, ms = 20000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await js(expression)) return true; await sleep(100); } return false; };
  await send("Page.enable"); await send("Runtime.enable"); await send("Network.enable"); await send("Network.setCacheDisabled", { cacheDisabled: true });
  await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: phone });
  if (phone) await send("Emulation.setTouchEmulationEnabled", { enabled: true });
  const R = { label, width: W, films: [] };
  for (const i of films) {
    media.length = 0;
    await send("Page.navigate", { url: `http://localhost:${port}/?t=${i}` }); await until(`document.querySelectorAll(".reel button").length === 4`); await sleep(1200);
    const beforeScroll = media.length;
    if (process.env.TRAIL) console.error(label, JSON.stringify(await js(`(() => { const w = ${W}; return { innerWidth, innerHeight, scale: visualViewport.scale, scrollWidth: document.documentElement.scrollWidth, wide: [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > w + 1 && (!e.parentElement || e.parentElement.getBoundingClientRect().right <= w + 1)).slice(0, 12).map((e) => e.tagName + "." + e.className + " in " + (e.closest("section")?.id || "-") + " " + Math.round(e.getBoundingClientRect().right)) }; })()`)));
    if (i) { await js(`document.querySelectorAll(".reel button")[${i}].scrollIntoView({ block: "center", behavior: "instant" })`); }
    await js(`document.getElementById("vp").scrollIntoView({ block: "center", behavior: "instant" })`);
    await sleep(1500);
    const prepared = await js(`document.getElementById("vp-video").readyState`);
    const boxBefore = await js(`document.getElementById("vp").getBoundingClientRect().height`);
    await js(`window.__t = null; (() => { const v = document.getElementById("vp-video"); addEventListener("pointerdown", () => { const t0 = performance.now(); const frame = () => v.requestVideoFrameCallback((now, m) => { if (v.currentTime > 0 && !v.paused) window.__t = Math.round(performance.now() - t0); else frame(); }); frame(); }, { capture: true, once: true }); })()`);
    await press(i ? `.reel li:nth-child(${i + 1}) button` : "#vp-big");
    const started = await until(`window.__t !== null`);
    const film = { title: await js(`document.querySelector("#vp-info h3").textContent`), preparedBeforePress: prepared >= 1, requestsBeforeSection: beforeScroll, onePress: started, startMs: await js(`window.__t`) };
    if (!started) {
      film.debug = await js(`(() => { const v = document.getElementById("vp-video"), b = document.getElementById("vp-big"), r = b.getBoundingClientRect(), hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { state: document.getElementById("vp-state").textContent, ready: v.readyState, network: v.networkState, paused: v.paused, time: v.currentTime, src: v.getAttribute("src"), buttonHidden: b.hidden, buttonTop: Math.round(r.y), under: hit && (hit.id || hit.closest("button, div")?.id || hit.tagName), started: document.getElementById("vp").className }; })()`);
      R.films.push(film); continue;
    }
    await sleep(1500);
    film.layoutShiftPx = Math.round((await js(`document.getElementById("vp").getBoundingClientRect().height`)) - boxBefore);
    film.advancing = await js(`document.getElementById("vp-video").currentTime > 0.8`);
    film.seek = await js(`new Promise((r) => { const v = document.getElementById("vp-video"), s = document.getElementById("vp-seek"), t0 = performance.now(); v.addEventListener("seeked", () => v.requestVideoFrameCallback(() => r({ toSeconds: Math.round(v.currentTime), ofSeconds: Math.round(v.duration), ms: Math.round(performance.now() - t0) })), { once: true }); s.value = 600; s.dispatchEvent(new Event("input", { bubbles: true })); })`);
    await press("#vp-play"); await sleep(250); film.pauses = await js(`document.getElementById("vp-video").paused`);
    await js(`document.getElementById("vp").focus()`);
    await key(" ", "Space", 32); film.spaceResumes = await js(`!document.getElementById("vp-video").paused`);
    const at = await js(`document.getElementById("vp-video").currentTime`); await key("ArrowRight", "ArrowRight", 39); film.arrowSeeks = (await js(`document.getElementById("vp-video").currentTime`)) - at > 4;
    await key("ArrowDown", "ArrowDown", 40); film.volumeKey = await js(`document.getElementById("vp-video").volume < 1`);
    await key("m", "KeyM", 77); film.muteKey = await js(`document.getElementById("vp-video").muted`);
    await press("#vp-full"); await sleep(600); film.fullscreen = await js(`document.fullscreenElement?.id === "vp"`); await js(`document.fullscreenElement && document.exitFullscreen()`); await sleep(500);
    film.pictureInPicture = await js(`document.pictureInPictureEnabled ? "offered" : "not supported"`);
    if (i === films[0]) { const b = await js(`(() => { const r = document.getElementById("vp").getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height, scale: 1 }; })()`); const s = await send("Page.captureScreenshot", { format: "jpeg", quality: 75, captureBeyondViewport: true, clip: b }); fs.writeFileSync(`${out}/${W}-playing.jpg`, Buffer.from(s.data, "base64")); }
    film.playersOnPage = await js(`document.querySelectorAll("video, #films iframe").length`);
    R.films.push(film);
  }
  if (!phone) {                               /* hover preview */
    await send("Page.navigate", { url: `http://localhost:${port}/?t=hover` }); await until(`document.querySelectorAll(".reel button").length === 4`); await sleep(800);
    const at = await js(`(() => { const e = document.querySelectorAll(".reel button")[1]; e.scrollIntoView({ block: "center", behavior: "instant" }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 3 }; })()`);
    await sleep(500); await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: at.x, y: at.y });
    R.hoverPreview = await until(`Boolean(document.querySelector(".reel__preview.is-on"))`, 8000);
  }
  /* a broken address must say so and offer a way on */
  await send("Page.navigate", { url: `http://localhost:${port}/?t=err` }); await until(`document.querySelectorAll(".reel button").length === 4`);
  await js(`CONTENT.films[0].src = "/media/missing.mp4"; document.querySelector(".reel button").click()`); await sleep(2000);
  R.errorMessage = await js(`document.getElementById("vp-state").textContent.trim()`);
  R.overflow = await js(`document.documentElement.scrollWidth - innerWidth`);
  await js(`(async () => { document.querySelectorAll("#films img").forEach((i) => (i.loading = "eager")); const s = document.createElement("style"); s.textContent = ".reveal,.rise,.rise *,.sec-head *{opacity:1!important;transform:none!important;transition:none!important}.nav,.to-top,.progress{display:none!important}"; document.head.append(s); })()`);
  await send("Page.navigate", { url: `http://localhost:${port}/?t=shot` }); await until(`document.querySelectorAll(".reel button").length === 4`);
  await js(`(async () => { const s = document.createElement("style"); s.textContent = ".reveal,.rise,.rise *{opacity:1!important;transform:none!important;transition:none!important}.nav,.to-top,.progress{display:none!important}"; document.head.append(s); document.querySelectorAll("#films img").forEach((i) => (i.loading = "eager")); await new Promise((r) => setTimeout(r, 2500)); })()`);
  const b = await js(`(() => { const r = document.getElementById("films").getBoundingClientRect(); return { x: 0, y: r.y + scrollY, width: innerWidth, height: r.height, scale: ${phone ? 1 : 0.75} }; })()`);
  const s = await send("Page.captureScreenshot", { format: "jpeg", quality: 78, captureBeyondViewport: true, clip: b }); fs.writeFileSync(`${out}/${W}-screening-room.jpg`, Buffer.from(s.data, "base64"));
  R.errors = errors; ws.close(); edge.kill(); return R;
}
(async () => {
  const all = [];
  for (const [W, H, port, label] of [[1440, 900, 5511, "desktop, full speed"], [390, 844, 5511, "phone size, full speed"], [1440, 900, 5512, "desktop, 10 Mbps"], [390, 844, 5512, "phone size, 10 Mbps"]]) all.push(await run(W, H, port, label));
  fs.writeFileSync(`${out}/results.json`, JSON.stringify(all, null, 1)); console.log(JSON.stringify(all, null, 1)); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
