/* Signature portrait: the photo rebuilt from small gold squares. They light up and move away
   from the pointer, ripple on a click or tap, and settle back. You normally don't need to edit this. */
(function () {
  const C = window.CONTENT || CONTENT;
  const hero = document.querySelector(".hero");
  const canvas = document.getElementById("mosaic");
  const slot = document.getElementById("portrait-slot");
  if (!hero || !canvas || !slot || !C.portrait) return;
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lowPower = matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency || 8) <= 4;

  const clock = document.getElementById("clock");
  const tickClock = () => { if (clock) clock.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Nairobi" }) + " EAT"; };
  tickClock(); setInterval(tickClock, 30000);

  // dark to light: walnut, bronze, metallic gold, champagne, ivory
  const RAMP = [[0, 74, 48, 31], [0.3, 146, 116, 84], [0.58, 201, 164, 92], [0.8, 216, 195, 154], [1, 244, 237, 225]];
  const GLOW = "233,174,72";
  function tone(l) {
    let i = 1; while (i < RAMP.length - 1 && l > RAMP[i][0]) i++;
    const a = RAMP[i - 1], b = RAMP[i], k = Math.min(1, Math.max(0, (l - a[0]) / (b[0] - a[0])));
    return `rgb(${(a[1] + (b[1] - a[1]) * k) | 0},${(a[2] + (b[2] - a[2]) * k) | 0},${(a[3] + (b[3] - a[3]) * k) | 0})`;
  }

  let W = 0, H = 0, tiles = [], ripples = [], mouse = { x: -9999, y: -9999 }, running = false, visible = true, last = 0, calm = 0;
  const img = new Image();
  img.onload = () => { build(); start(); };
  img.src = C.portrait;

  function build() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // fit the photo inside its slot, keeping its proportions, standing on the slot's bottom edge
    const hr = hero.getBoundingClientRect(), sr = slot.getBoundingClientRect();
    const scale = Math.min(sr.width / img.width, sr.height / img.height);
    const pw = img.width * scale, ph = img.height * scale;
    const cell = Math.max(4, ph / (W < 760 ? 72 : 100));
    const cols = Math.max(1, Math.round(pw / cell)), rows = Math.max(1, Math.round(ph / cell));
    const ox = sr.left - hr.left + (sr.width - cols * cell) / 2, oy = sr.bottom - hr.top - rows * cell;

    const off = document.createElement("canvas");
    off.width = cols; off.height = rows;
    const o = off.getContext("2d", { willReadFrequently: true });
    o.drawImage(img, 0, 0, cols, rows);
    const px = o.getImageData(0, 0, cols, rows).data;
    const lum = (i) => (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
    let lo = 1, hi = 0;
    for (let i = 0; i < px.length; i += 4) if (px[i + 3] >= 110) { const v = lum(i); lo = Math.min(lo, v); hi = Math.max(hi, v); }
    const span = Math.max(0.05, hi - lo), instant = reduce || document.hidden;

    tiles = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      if (px[i + 3] < 110) continue;
      const l = Math.pow((lum(i) - lo) / span, 0.85);
      const hx = ox + x * cell, hy = oy + y * cell;
      tiles.push({
        hx, hy, x: instant ? hx : hx + (Math.random() - 0.5) * 260, y: instant ? hy : hy + (Math.random() - 0.5) * 260,
        vx: 0, vy: 0, s: cell * (0.52 + 0.38 * l), c: tone(l), k: 0.035 + Math.random() * 0.045, p: Math.random() * 6.283, g: 0,
      });
    }
    calm = 0;
    draw(0);
  }

  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    const drift = reduce || lowPower ? 0 : 0.6;
    for (const t of tiles) {
      const x = t.x + (drift && Math.sin(now / 1400 + t.p) * drift), y = t.y + (drift && Math.cos(now / 1700 + t.p) * drift);
      ctx.fillStyle = t.c; ctx.fillRect(x, y, t.s, t.s);
      if (t.g > 0.02) { ctx.fillStyle = `rgba(${GLOW},${t.g.toFixed(2)})`; ctx.fillRect(x, y, t.s, t.s); }
    }
    ctx.lineWidth = 1.2;
    for (const r of ripples) { ctx.strokeStyle = `rgba(${GLOW},${(0.5 * (1 - r.r / 260)).toFixed(2)})`; ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, 6.283); ctx.stroke(); }
  }

  function step(now) {
    let moving = 0;
    const R = 90, R2 = R * R;
    for (const r of ripples) r.r += 6;
    ripples = ripples.filter((r) => r.r < 260);
    for (const t of tiles) {
      let ax = (t.hx - t.x) * t.k, ay = (t.hy - t.y) * t.k, glow = 0;
      const dx = t.x - mouse.x, dy = t.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < R2) { const f = 1 - d2 / R2, d = Math.sqrt(d2) || 1; ax += (dx / d) * f * 2.6; ay += (dy / d) * f * 2.6; glow = f * 0.85; }
      for (const r of ripples) {
        const rx = t.hx - r.x, ry = t.hy - r.y, d = Math.hypot(rx, ry) || 1;
        if (Math.abs(d - r.r) < 14) { const f = 1 - r.r / 260; ax += (rx / d) * f * 1.6; ay += (ry / d) * f * 1.6; glow = Math.max(glow, f); }
      }
      t.g += (glow - t.g) * 0.16;
      t.vx = (t.vx + ax) * 0.8; t.vy = (t.vy + ay) * 0.8;
      t.x += t.vx; t.y += t.vy;
      if (Math.abs(t.vx) + Math.abs(t.vy) > 0.05 || t.g > 0.02) moving++;
    }
    draw(now);
    calm = moving || ripples.length ? 0 : calm + 1;
  }

  function loop(now) {
    if (!visible) { running = false; return; }
    const idle = calm > 40 && mouse.x < -999;
    if (idle && lowPower) { running = false; return; }              // phones rest completely
    if (!idle) step(now);
    else if (now - last > 66) { last = now; draw(now); }            // gentle ambient movement, ~15 fps
    requestAnimationFrame(loop);
  }
  function start() { if (reduce || running || !visible || !tiles.length) return; running = true; requestAnimationFrame(loop); }

  const at = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const away = () => { mouse = { x: -9999, y: -9999 }; };
  hero.addEventListener("pointermove", (e) => { mouse = at(e); calm = 0; start(); });
  hero.addEventListener("pointerdown", (e) => { if (e.target.closest("a, button")) return; mouse = at(e); ripples.push({ ...mouse, r: 8 }); calm = 0; start(); });
  ["pointerleave", "pointercancel"].forEach((n) => hero.addEventListener(n, away));
  hero.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") away(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting && !document.hidden; if (visible) start(); }).observe(hero);
  document.addEventListener("visibilitychange", () => { visible = !document.hidden && hero.getBoundingClientRect().bottom > 0; if (visible) start(); });
  let rt;
  new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { if (img.complete && (Math.abs(hero.clientWidth - W) > 2 || Math.abs(hero.clientHeight - H) > 60)) { build(); start(); } }, 150); }).observe(hero);
})();
