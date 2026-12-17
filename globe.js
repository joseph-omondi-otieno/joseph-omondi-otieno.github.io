/* Genuine 3D rotating Emerald Armillary globe, replacing the flat baked
   sphere in the Contact section with a real, geographically-positioned
   WebGL globe (Three.js, loaded from a CDN — no build step needed).

   Falls back to doing nothing — leaving the existing still artwork and
   flat gold route-lines exactly as they were — whenever: reduced motion
   is requested, WebGL is unavailable, the network/module/data fetch
   fails, or any runtime error occurs. The fallback is never removed
   from the DOM until this script has a working first frame to show. */
(function () {
  "use strict";
  const sky = document.querySelector(".contact__sky");
  if (!sky) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const probe = document.createElement("canvas");
  if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return;

  // Real geography, from Natural Earth 110m data (world-atlas topojson for
  // continents; the Natural Earth lakes layer for Lake Victoria). Kenya and
  // the lake are shipped inline below — both are tiny (under 40 points each)
  // — continents are fetched from assets/data/land-110m.json (~55KB).
  const KISUMU = { lat: -0.1022, lon: 34.7617 };
  // Career-aspiration destinations (international interest, not employment
  // or travel history) the gold routes reach toward: Western Europe, the
  // Gulf, maritime South-East Asia, North America.
  const ROUTES = [
    { lat: 51.5, lon: -0.12 },
    { lat: 25.2, lon: 55.3 },
    { lat: 1.35, lon: 103.8 },
    { lat: 25.76, lon: -80.19 },
  ];
  const KENYA_RING = [[[39.2,-4.68],[37.77,-3.68],[37.7,-3.1],[34.07,-1.06],[33.9,-0.95],[33.89,0.11],[34.18,0.52],[34.67,1.18],[35.04,1.91],[34.59,3.05],[34.48,3.55],[34.0,4.25],[34.62,4.85],[35.3,5.51],[35.82,5.34],[35.82,4.78],[36.16,4.45],[36.86,4.45],[38.12,3.6],[38.44,3.59],[38.67,3.62],[38.89,3.5],[39.56,3.42],[39.85,3.84],[40.77,4.26],[41.17,3.92],[41.86,3.92],[40.98,2.78],[40.99,-0.86],[41.59,-1.68],[40.88,-2.08],[40.64,-2.5],[40.26,-2.57],[40.12,-3.28],[39.8,-3.68],[39.61,-4.35],[39.2,-4.68]]];
  const LAKE_VICTORIA_RING = [[33.85,0.13],[33.85,0.13],[34.14,-0.32],[34.07,-1.06],[33.58,-1.51],[33.25,-1.96],[33.65,-2.3],[33.08,-2.55],[32.95,-2.43],[32.37,-2.49],[31.93,-2.71],[31.65,-2.33],[31.84,-1.63],[31.87,-1.03],[31.82,-0.64],[32.27,-0.06],[32.91,0.09],[33.33,0.32],[33.85,0.13]];

  const THREE_URL = "https://unpkg.com/three@0.169.0/build/three.module.js";
  const LAND_URL = "assets/data/land-110m.json";

  const deg = Math.PI / 180;
  function toVec3(lon, lat, r) {
    const la = lat * deg, lo = lon * deg;
    return [r * Math.cos(la) * Math.cos(lo), r * Math.sin(la), r * Math.cos(la) * Math.sin(lo)];
  }

  // ---- minimal TopoJSON decoder (land-110m.json only needs this much) ----
  function decodeArcs(topo) {
    const tf = topo.transform, sx = tf.scale[0], sy = tf.scale[1], tx = tf.translate[0], ty = tf.translate[1];
    return topo.arcs.map((arc) => {
      let x = 0, y = 0;
      return arc.map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, y * sy + ty]; });
    });
  }
  function arcCoords(i, arcs) { const rev = i < 0, idx = rev ? ~i : i, pts = arcs[idx]; return rev ? pts.slice().reverse() : pts; }
  function ringCoords(ring, arcs) {
    let pts = [];
    ring.forEach((ai, k) => { const seg = arcCoords(ai, arcs); pts = pts.concat(k === 0 ? seg : seg.slice(1)); });
    return pts;
  }
  function topologyRings(topo) {
    const arcs = decodeArcs(topo);
    const obj = topo.objects[Object.keys(topo.objects)[0]];
    const rings = [];
    obj.geometries.forEach((g) => {
      if (g.type === "Polygon") g.arcs.forEach((r) => rings.push(ringCoords(r, arcs)));
      else if (g.type === "MultiPolygon") g.arcs.forEach((poly) => poly.forEach((r) => rings.push(ringCoords(r, arcs))));
    });
    return rings;
  }

  async function init() {
    const THREE = await import(THREE_URL);
    const landRes = await fetch(LAND_URL);
    if (!landRes.ok) throw new Error("land data unavailable");
    const landTopo = await landRes.json();
    const landRings = topologyRings(landTopo);

    const canvas = document.createElement("canvas");
    canvas.className = "globe-gl";
    canvas.setAttribute("aria-hidden", "true");
    const reflCanvas = document.createElement("canvas");
    reflCanvas.className = "globe-gl globe-gl--reflection";
    reflCanvas.setAttribute("aria-hidden", "true");
    sky.appendChild(reflCanvas);
    sky.appendChild(canvas);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
    camera.position.set(0, 0, 5.0);

    scene.add(new THREE.HemisphereLight(0x2a8a63, 0x05030a, 0.9));
    const key = new THREE.DirectionalLight(0xffb066, 1.5);
    key.position.set(-3, 1.4, 2.2);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x6fe3b0, 0.7);
    rim.position.set(2.5, -0.5, -1.5);
    scene.add(rim);

    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.x = -0.16;
    tiltGroup.rotation.z = 0.05;
    scene.add(tiltGroup);
    const spinGroup = new THREE.Group();
    tiltGroup.add(spinGroup);

    // emerald glass sphere
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x0c3d2b, emissive: 0x08261a, emissiveIntensity: 0.55,
      roughness: 0.3, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.28,
      transparent: true, opacity: 0.93,
    });
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 56, 56), sphereMat);
    spinGroup.add(sphere);

    // thin additive fresnel glow shell, cheap stand-in for true transmission
    const glowMat = new THREE.ShaderMaterial({
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide,
      uniforms: { c: { value: new THREE.Color(0x36e39a) } },
      vertexShader: `varying vec3 vN; varying vec3 vP; void main(){ vN=normalize(normalMatrix*normal); vP=(modelViewMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*vec4(vP,1.0); }`,
      fragmentShader: `uniform vec3 c; varying vec3 vN; varying vec3 vP; void main(){ float f=pow(1.0-abs(dot(normalize(vN),normalize(-vP))),2.4); gl_FragColor=vec4(c,f*0.6); }`,
    });
    spinGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.045, 48, 48), glowMat));

    // gold orbital ring — fixed, does not spin with the continents, as on a
    // real armillary sphere
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.038, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0xe9ae48, metalness: 0.85, roughness: 0.3, emissive: 0x3a2403, emissiveIntensity: 0.4 })
    );
    ring.rotation.x = Math.PI / 2.35;
    ring.rotation.y = 0.3;
    tiltGroup.add(ring);

    // --- line art: continents, Kenya, Lake Victoria ---
    function ringSegments(rings, r) {
      const pos = [];
      rings.forEach((ring) => {
        for (let i = 0; i < ring.length - 1; i++) {
          const a = toVec3(ring[i][0], ring[i][1], r), b = toVec3(ring[i + 1][0], ring[i + 1][1], r);
          pos.push(...a, ...b);
        }
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      return g;
    }
    const landLines = new THREE.LineSegments(ringSegments(landRings, 1.004), new THREE.LineBasicMaterial({ color: 0xb98a3f, transparent: true, opacity: 0.85 }));
    spinGroup.add(landLines);
    const kenyaLines = new THREE.LineSegments(ringSegments(KENYA_RING, 1.006), new THREE.LineBasicMaterial({ color: 0xfff1b8, transparent: true, opacity: 1 }));
    spinGroup.add(kenyaLines);
    const lakeLines = new THREE.LineSegments(ringSegments([LAKE_VICTORIA_RING], 1.006), new THREE.LineBasicMaterial({ color: 0x7fd8ff, transparent: true, opacity: 0.95 }));
    spinGroup.add(lakeLines);

    // Kisumu marker (glows subtly)
    const kisumuPos = toVec3(KISUMU.lon, KISUMU.lat, 1.012);
    const marker = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfff6c4 }));
    marker.position.set(...kisumuPos);
    spinGroup.add(marker);
    const markerGlow = new THREE.PointLight(0xfff0a0, 0.9, 0.5);
    markerGlow.position.copy(marker.position);
    spinGroup.add(markerGlow);

    // golden arcs from Kisumu toward each aspirational region, with a
    // travelling light pulse along each (animated, not a static image)
    const arcs = ROUTES.map((dest) => {
      const a = new THREE.Vector3(...toVec3(KISUMU.lon, KISUMU.lat, 1));
      const b = new THREE.Vector3(...toVec3(dest.lon, dest.lat, 1));
      const pts = [];
      const N = 48;
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const p = new THREE.Vector3().copy(a).lerp(b, t).normalize();
        const bulge = 1 + 0.22 * Math.sin(Math.PI * t);
        p.multiplyScalar(bulge);
        pts.push(p);
      }
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xf6c45d, transparent: true, opacity: 0.8 }));
      spinGroup.add(line);
      const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff6c4, transparent: true }));
      spinGroup.add(pulse);
      return { pts, pulse, phase: Math.random() };
    });

    // --- layout: map the "contain"-fitted k-lake artwork onto a live canvas region ---
    const IMG_W = 1017, IMG_H = 760, GLOBE_CX = 517, GLOBE_CY = 305, GLOBE_R = 252;
    function layout() {
      const box = sky.getBoundingClientRect();
      if (!box.width || !box.height) return null;
      const containerAR = box.width / box.height, imageAR = IMG_W / IMG_H;
      let renderedW, renderedH, offX, offY;
      if (containerAR > imageAR) { renderedH = box.height; renderedW = renderedH * imageAR; offX = (box.width - renderedW) / 2; offY = 0; }
      else { renderedW = box.width; renderedH = renderedW / imageAR; offX = 0; offY = (box.height - renderedH) / 2; }
      const scale = renderedW / IMG_W;
      const cx = offX + GLOBE_CX * scale, cy = offY + GLOBE_CY * scale, r = GLOBE_R * scale;
      const pad = 1.51, size = r * 2 * pad;
      return { left: cx - size / 2, top: cy - size / 2, size };
    }
    function resize() {
      const l = layout();
      if (!l || l.size < 10) return;
      canvas.style.left = l.left + "px"; canvas.style.top = l.top + "px";
      canvas.style.width = l.size + "px"; canvas.style.height = l.size + "px";
      reflCanvas.style.left = l.left + "px"; reflCanvas.style.width = l.size + "px";
      reflCanvas.style.top = l.top + l.size * 0.72 + "px"; reflCanvas.style.height = l.size + "px";
      renderer.setSize(l.size, l.size, false);
      camera.aspect = 1;
      camera.updateProjectionMatrix();
      try { reflCanvas.width = canvas.width; reflCanvas.height = canvas.height; } catch (e) {}
    }
    const ro = new ResizeObserver(resize);
    ro.observe(sky);
    resize();

    // --- interaction: drag (mouse + touch), inertia, idle return-to-Africa ---
    const faceCameraYaw = KISUMU.lon * deg - Math.PI / 2;
    spinGroup.rotation.y = faceCameraYaw;
    let dragging = false, committed = false, lastX = 0, lastY = 0, velY = 0;
    let lastT = performance.now(), lastInteract = lastT;
    const IDLE_MS = 4500, AUTO_SPEED = 0.00028;

    function wrap(a) { const twoPi = Math.PI * 2; a = a % twoPi; if (a < 0) a += twoPi; return a; }
    function angDiff(a, b) { let d = wrap(a - b); if (d > Math.PI) d -= Math.PI * 2; return d; }

    canvas.style.touchAction = "pan-y";
    canvas.addEventListener("pointerdown", (e) => {
      dragging = true; committed = e.pointerType !== "touch";
      lastX = e.clientX; lastY = e.clientY; lastInteract = performance.now();
      if (committed) { try { canvas.setPointerCapture(e.pointerId); } catch (err) {} }
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      if (e.pointerType === "touch" && !committed) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dx) <= Math.abs(dy) * 1.3) { dragging = false; return; }
        committed = true;
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      }
      if (committed) e.preventDefault();
      spinGroup.rotation.y += dx * 0.006;
      velY = dx * 0.006;
      lastX = e.clientX; lastY = e.clientY; lastInteract = performance.now();
    }, { passive: false });
    function endDrag() { dragging = false; committed = false; }
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("pointerleave", () => { if (!committed) dragging = false; });

    // --- render loop, paused while off-screen ---
    let running = false, raf = null;
    const io = new IntersectionObserver((es) => {
      running = es[0].isIntersecting;
      if (running && !raf) tick();
      if (!running && raf) { cancelAnimationFrame(raf); raf = null; }
    }, { threshold: 0.01 });
    io.observe(sky);

    function tick() {
      raf = requestAnimationFrame(tick);
      const now = performance.now(), dt = Math.min(now - lastT, 50); lastT = now;
      if (!dragging) {
        if (now - lastInteract > IDLE_MS) {
          const d = angDiff(faceCameraYaw, spinGroup.rotation.y);
          if (Math.abs(d) > 0.004) spinGroup.rotation.y += d * 0.02;
          else spinGroup.rotation.y += AUTO_SPEED * dt;
        } else {
          spinGroup.rotation.y += velY;
          velY *= 0.93;
        }
      }
      marker.material.opacity = 0.75 + 0.25 * Math.sin(now / 420);
      markerGlow.intensity = 0.7 + 0.35 * Math.sin(now / 420);
      arcs.forEach((a) => {
        const t = ((now / 2600 + a.phase) % 1);
        const idx = Math.min(a.pts.length - 1, Math.floor(t * a.pts.length));
        a.pulse.position.copy(a.pts[idx]);
        a.pulse.material.opacity = Math.sin(Math.PI * (idx / a.pts.length));
      });
      renderer.render(scene, camera);
      try {
        const rc = reflCanvas.getContext("2d");
        rc.save(); rc.clearRect(0, 0, reflCanvas.width, reflCanvas.height);
        rc.translate(0, reflCanvas.height); rc.scale(1, -1);
        rc.drawImage(canvas, 0, 0);
        rc.restore();
      } catch (e) {}
    }

    // reveal: hide the flat fallback only once a frame has actually rendered
    renderer.render(scene, camera);
    sky.classList.add("globe-live");
    if (document.visibilityState !== "hidden" && sky.getBoundingClientRect().bottom > 0) tick();
  }

  init().catch(() => { /* leave the static artwork + flat routes exactly as they were */ });
})();
