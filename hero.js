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

  const GLOW = "233,174,72";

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
    const cell = Math.max(3, Math.round(ph / (lowPower ? 130 : 190)));   // whole pixels keep the grid even
    const cols = Math.max(1, Math.round(pw / cell)), rows = Math.max(1, Math.round(ph / cell));
    const ox = Math.round(sr.left - hr.left + (sr.width - cols * cell) / 2), oy = Math.round(sr.bottom - hr.top - rows * cell);

    const off = document.createElement("canvas");
    off.width = cols; off.height = rows;
    const o = off.getContext("2d", { willReadFrequently: true });
    o.imageSmoothingQuality = "high";
    o.filter = "contrast(1.08) saturate(1.1)";
    o.drawImage(img, 0, 0, cols, rows);
    const px = o.getImageData(0, 0, cols, rows).data;
    const solid = (x, y) => x >= 0 && y >= 0 && x < cols && y < rows && px[(y * cols + x) * 4 + 3] >= 120;
    const instant = reduce || document.hidden;
    const make = (hx, hy, s, c, extra) => ({ hx, hy, s, c,
      x: instant ? hx : hx + (Math.random() - 0.5) * 260, y: instant ? hy : hy + (Math.random() - 0.5) * 260,
      vx: 0, vy: 0, k: 0.035 + Math.random() * 0.045, p: Math.random() * 6.283, g: 0, ...extra });
    const warm = (v, gain, lift) => Math.max(0, Math.min(255, Math.round(v * gain + lift)));
    const deep = (x, y, n) => solid(x - n, y) && solid(x + n, y) && solid(x, y - n) && solid(x - n, y - n) && solid(x + n, y - n);

    tiles = [];
    const rights = [];
    for (let y = 0; y < rows; y++) {
      let right = -1;
      for (let x = 0; x < cols; x++) {
        if (!solid(x, y)) continue;
        right = x;
        const i = (y * cols + x) * 4, hx = ox + x * cell, hy = oy + y * cell;
        const fade = Math.min(1, (rows - y) / (rows * 0.09));                 // melt into the bands below
        const rim = !deep(x, y, 1);
        const near = !rim && !deep(x, y, 3);
        // the face is drawn solid, like the photo; the edges and shoulders break into separate squares
        const face = !rim && !near && deep(x, y, 6) && y < rows * 0.74;
        let r = warm(px[i], 1.03, 0), g = warm(px[i + 1], 0.93, -3), b = warm(px[i + 2], 0.83, -5);
        if (near) { r = warm(r, 0.5, 118); g = warm(g, 0.5, 76); b = warm(b, 0.5, 18); }
        const c = rim ? (Math.random() < 0.3 ? "rgb(255,224,150)" : "rgb(242,180,70)") : `rgb(${r},${g},${b})`;
        tiles.push(make(hx, hy, face ? cell : cell - 1, c, { a: fade, back: face ? 0 : cell, still: face, rim: rim && fade > 0.5 && (x + y) % 2 === 0 }));
      }
      if (right >= 0) rights.push([right, y]);
    }
    // loose squares lifting away from the right-hand side
    const count = W < 760 ? 70 : 190;
    for (let n = 0; n < count && rights.length; n++) {
      const [x, y] = rights[Math.floor(Math.pow(Math.random(), 1.4) * rights.length * 0.8)];
      const d = Math.pow(Math.random(), 1.8);
      const size = cell * (0.9 + Math.random() * 1.8 * (1 - d * 0.6));
      tiles.push(make(ox + (x + 2 + d * cols * 0.24) * cell, oy + (y - Math.random() * 6) * cell, size,
        Math.random() < 0.25 ? "rgb(255,222,140)" : "rgb(232,160,52)", { a: 0.9 - d * 0.7 }));
    }
    calm = 0;
    draw(0);
  }

  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    const drift = reduce || lowPower ? 0 : 0.6;
    for (const t of tiles) {
      const sway = t.still ? 0 : drift;   // solid tiles stay put so no seams open in the face
      const x = t.x + (sway && Math.sin(now / 1400 + t.p) * sway), y = t.y + (sway && Math.cos(now / 1700 + t.p) * sway);
      if (t.rim) { ctx.globalAlpha = 0.13; ctx.fillStyle = `rgb(${GLOW})`; ctx.fillRect(x - t.s, y - t.s, t.s * 3, t.s * 3); }
      ctx.globalAlpha = t.a;
      if (t.back) { ctx.fillStyle = "rgb(58,28,12)"; ctx.fillRect(x, y, t.back, t.back); }
      ctx.fillStyle = t.c; ctx.fillRect(x, y, t.s, t.s);
      if (t.g > 0.02) { ctx.fillStyle = `rgba(${GLOW},${(t.g * 0.8).toFixed(2)})`; ctx.fillRect(x, y, t.s, t.s); }
    }
    ctx.globalAlpha = 1;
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
