/* Gold squares around the portrait. The photo itself is never covered: the squares are drawn
   behind it, drift gently, move away from the pointer and ripple on a tap. No need to edit this. */
(function () {
  const C = window.CONTENT || CONTENT;
  const hero = document.querySelector(".hero");
  const canvas = document.getElementById("mosaic");
  const img = document.getElementById("portrait");
  if (!hero || !canvas || !img) return;
  if (C.portrait && img.getAttribute("src") !== C.portrait) img.src = C.portrait;
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lowPower = matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency || 8) <= 4;
  const GLOW = "233,174,72";
  const COLOURS = ["#ffe6a8", "#f4c25c", "#e8a434", "#c9a45c", "#d8c39a"];

  let W = 0, H = 0, tiles = [], ripples = [], mouse = { x: -9999, y: -9999 }, running = false, visible = true, last = 0, calm = 0;

  function build() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // read the outline of the person from the photo, at roughly one sample per square
    const hr = hero.getBoundingClientRect(), r = img.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const cell = Math.max(4, Math.round(r.height / 95));
    const cols = Math.round(r.width / cell), rows = Math.round(r.height / cell);
    const ox = r.left - hr.left, oy = r.top - hr.top;
    const off = document.createElement("canvas");
    off.width = cols; off.height = rows;
    const o = off.getContext("2d", { willReadFrequently: true });
    o.drawImage(img, 0, 0, cols, rows);
    const px = o.getImageData(0, 0, cols, rows).data;
    const solid = (x, y) => x >= 0 && y >= 0 && x < cols && y < rows && px[(Math.floor(y) * cols + Math.floor(x)) * 4 + 3] >= 90;
    const edges = [];
    for (let y = 0; y < rows * 0.84; y++) for (let x = 1; x < cols - 1; x++)
      if (solid(x, y) && (!solid(x - 1, y) || !solid(x + 1, y) || !solid(x, y - 1))) edges.push([x, y]);

    const instant = reduce || document.hidden;
    const make = (hx, hy, s, a) => tiles.push({ hx, hy, s, a, c: COLOURS[(Math.random() * COLOURS.length) | 0],
      x: instant ? hx : hx + (Math.random() - 0.5) * 240, y: instant ? hy : hy + (Math.random() - 0.5) * 240,
      vx: 0, vy: 0, k: 0.03 + Math.random() * 0.04, p: Math.random() * 6.283, g: 0 });

    tiles = [];
    const mobile = W < 760;
    const ceiling = (document.querySelector(".nav")?.offsetHeight || 0) + 6;   // keep the menu clear
    const place = (count, reach, size, alpha, rightBias) => {
      for (let n = 0, tries = 0; n < count && tries < count * 6 && edges.length; tries++) {
        const [x, y] = edges[(Math.random() * edges.length) | 0];
        const right = x > cols / 2;
        if (!right && Math.random() < rightBias) continue;
        const dx = x - cols / 2, dy = y - rows * 0.55, len = Math.hypot(dx, dy) || 1;
        const d = 0.6 + Math.pow(Math.random(), 1.9) * reach * (right ? 1 : 0.55);
        const tx = x + (dx / len) * d + (Math.random() - 0.5) * 2, ty = y + (dy / len) * d + (Math.random() - 0.5) * 2;
        if (solid(tx, ty) || oy + ty * cell < ceiling) continue;
        const near = 1 - d / (reach + 1);
        make(ox + tx * cell, oy + ty * cell, cell * size * (0.45 + Math.random() * 0.75), alpha * (0.3 + 0.7 * near));
        n++;
      }
    };
    place(mobile ? 90 : 230, 2.5, 0.85, 0.95, 0.2);            // close halo
    place(mobile ? 70 : 210, 22, 1.25, 0.9, 0.62);             // squares lifting away
    for (let n = mobile ? 20 : 70; n > 0; n--)                 // a few far specks in the background
      make(W * (0.5 + Math.random() * 0.5), ceiling + Math.random() * (H * 0.88 - ceiling), 2 + Math.random() * 4, 0.2 + Math.random() * 0.35);
    calm = 0;
    draw(0);
  }

  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    const drift = reduce || lowPower ? 0 : 2.2;
    for (const t of tiles) {
      const x = t.x + (drift && Math.sin(now / 1600 + t.p) * drift), y = t.y + (drift && Math.cos(now / 1900 + t.p) * drift);
      ctx.globalAlpha = Math.min(1, t.a + t.g); ctx.fillStyle = t.c; ctx.fillRect(x, y, t.s, t.s);
      if (t.g > 0.02) { ctx.globalAlpha = t.g * 0.35; ctx.fillStyle = `rgb(${GLOW})`; ctx.fillRect(x - t.s, y - t.s, t.s * 3, t.s * 3); }
    }
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1.2;
    for (const r of ripples) { ctx.strokeStyle = `rgba(${GLOW},${(0.45 * (1 - r.r / 260)).toFixed(2)})`; ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, 6.283); ctx.stroke(); }
  }

  function step(now) {
    let moving = 0;
    const R = 120, R2 = R * R;
    for (const r of ripples) r.r += 6;
    ripples = ripples.filter((r) => r.r < 260);
    for (const t of tiles) {
      let ax = (t.hx - t.x) * t.k, ay = (t.hy - t.y) * t.k, glow = 0;
      const dx = t.x - mouse.x, dy = t.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < R2) { const f = 1 - d2 / R2, d = Math.sqrt(d2) || 1; ax += (dx / d) * f * 2.4; ay += (dy / d) * f * 2.4; glow = f * 0.9; }
      for (const r of ripples) {
        const rx = t.hx - r.x, ry = t.hy - r.y, d = Math.hypot(rx, ry) || 1;
        if (Math.abs(d - r.r) < 16) { const f = 1 - r.r / 260; ax += (rx / d) * f * 1.6; ay += (ry / d) * f * 1.6; glow = Math.max(glow, f); }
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
    else if (now - last > 50) { last = now; draw(now); }            // gentle ambient movement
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
  const ready = () => { build(); start(); };
  if (img.complete && img.naturalWidth) ready(); else img.addEventListener("load", ready, { once: true });
})();
