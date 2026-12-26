/* Dynamic.IO — page-wide 3D scene (Three.js r170 + post-processing, bundled in assets/vendor/three.bundle.min.js).

   One fixed canvas (.stage) sits behind the page. Each <section data-pose="x:3 y:.4 s:.9 ex:0 o:1 g:1">
   says where the three facets rest while that section is centred on screen; data-pose-m overrides on phones.
     x,y position · s scale · ex how far the facets come apart · o brightness of the whole layer · g floor-grid strength
   Between sections the pose is interpolated by scroll position, so the logo moves continuously with the page.

   The home and 404 pages show the logo, built here. Other pages name their own object with
   <div class="stage" data-scene="services">; those live in models.js.

   Phones and tablets draw straight to the screen (4x antialiased, retina, same model and lighting) and skip the
   full-screen film passes, which cost far more than the logo itself. Desktop gets the full pipeline:

   Picture: physically based materials lit by a studio environment, 4x multisampled HDR render,
   soft bloom on highlights, then a finishing pass (grain, vignette, speed-dependent colour fringe, layer fade). */
(async function () {
  const host = document.querySelector('.stage');
  const told0 = () => dispatchEvent(new Event('dio:scene')), here = document.currentScript;
  /* no graphics chip (or no WebGL): a picture of the same object, at the top of the page. Live 3D would only slow these devices down. */
  let flat = true;
  try { const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (gl) { const info = gl.getExtension('WEBGL_debug_renderer_info'); flat = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } } catch (e) { /* stays flat */ }
  if (flat && host) {
    const img = new Image(), size = innerWidth <= 760 ? 'm' : 'd';
    img.alt = ''; img.src = new URL(`../img/3d/${host.dataset.scene || 'logo'}-${size}.webp`, here.src).href; host.classList.add('flat'); host.appendChild(img); told0(); return;
  }
  if (!host || !window.THREE) { told0(); return; }
  const T = window.THREE;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 760px)');
  const touch = matchMedia('(hover: none), (pointer: coarse)').matches;
  const BG = 0x0c0e11;

  /* ---------- renderer ---------- */
  let renderer;
  try { renderer = new T.WebGLRenderer({ antialias: touch, alpha: false, stencil: false, powerPreference: 'high-performance' }); }
  catch (e) { told0(); return; }
  if (!renderer.capabilities.isWebGL2) { renderer.dispose(); told0(); return; }
  /* a graphics chip that turns out not to keep up: the object holds still and updates when scrolling stops,
     so the page itself always stays quick. Everyone else gets full quality. */
  let weak = false;
  const calm = () => weak || reduce.matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(host.clientWidth, host.clientHeight, false);
  const breathe = () => new Promise((go) => setTimeout(go));   /* start-up runs in short steps, so taps and scrolling are never held up */
  renderer.setClearColor(BG, 1);
  renderer.toneMapping = T.NeutralToneMapping;   /* keeps the brand blue true; ACES would shift it */
  renderer.toneMappingExposure = 1.0;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);

  const scene = new T.Scene();
  scene.background = new T.Color(BG);
  scene.fog = new T.Fog(BG, 10, 24);
  const camera = new T.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 11.5);

  /* ---------- light: a real studio environment for reflections, plus a key, a blue rim and a cool back light ---------- */
  {
    const pm = new T.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new T.RoomEnvironment(), 0.035).texture;
    pm.dispose();
    scene.environmentIntensity = 0.85;
  }
  await breathe();
  const key = new T.DirectionalLight(0xffffff, 2.6); key.position.set(-4, 6, 6); scene.add(key);
  const rim = new T.PointLight(0x2b8cff, 70, 24, 2); rim.position.set(3.5, -2, -3); scene.add(rim);
  const back = new T.DirectionalLight(0xd8e4ff, 1.6); back.position.set(2, 3, -6); scene.add(back);
  scene.add(new T.HemisphereLight(0xdfe8f5, 0x0c0e11, 0.25));

  /* ---------- the mark: three facets traced from the logo, corners rounded like the print ---------- */
  const C = [195, 92], S = 1 / 46;
  const pts = (a) => a.map(([x, y]) => new T.Vector2((x - C[0]) * S, -(y - C[1]) * S));
  function rounded(points, r) {
    const n = points.length, sh = new T.Shape();
    const cut = (a, b, d) => { const v = b.clone().sub(a); const L = v.length(); return a.clone().add(v.multiplyScalar(Math.min(d, L * 0.42) / L)); };
    for (let i = 0; i < n; i++) {
      const p = points[i], a = cut(p, points[(i + n - 1) % n], r), b = cut(p, points[(i + 1) % n], r);
      if (i === 0) sh.moveTo(a.x, a.y); else sh.lineTo(a.x, a.y);
      sh.quadraticCurveTo(p.x, p.y, b.x, b.y);
    }
    sh.closePath(); return sh;
  }
  const facets = [
    { p: [[198, 2], [268, 126], [156, 67]], r: 0.13, out: [0.4, 1.4, 0.6],          /* brushed silver */
      m: { color: 0xf3f5f8, metalness: 1, roughness: 0.2, anisotropy: 0.55, anisotropyRotation: 0.6, clearcoat: 0.5, clearcoatRoughness: 0.08 } },
    { p: [[148, 80], [205, 107], [165, 178], [95, 172]], r: 0.11, out: [-1.4, -0.7, 0.9], /* lacquered brand blue */
      m: { color: 0x2486ff, metalness: 0, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.03, iridescence: 0.22, iridescenceIOR: 1.35, sheen: 0.4, sheenColor: 0x7fb6ff, sheenRoughness: 0.4 } },
    { p: [[215, 122], [282, 148], [292, 172], [188, 178]], r: 0.1, out: [1.3, -1, -0.5],  /* polished graphite */
      m: { color: 0x8a95a3, metalness: 1, roughness: 0.28, clearcoat: 0.6, clearcoatRoughness: 0.1 } }
  ];
  /* Extruded shapes come out faceted. Give the bevels and rounded corners true smooth normals,
     while the front, back and straight sides stay perfectly flat. */
  function polish(geo, half, bevel) {
    const P = geo.attributes.position, n = P.count, nor = new Float32Array(n * 3), sum = new Map(), cap = new Uint8Array(n);
    const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), zMax = half + bevel;
    const id = (i) => Math.round(P.getX(i) * 1e4) + '_' + Math.round(P.getY(i) * 1e4) + '_' + Math.round(P.getZ(i) * 1e4);
    for (let i = 0; i < n; i += 3) {
      a.fromBufferAttribute(P, i); b.fromBufferAttribute(P, i + 1); c.fromBufferAttribute(P, i + 2);
      if ([a, b, c].every((v) => Math.abs(Math.abs(v.z) - zMax) < 1e-4)) { cap[i] = cap[i + 1] = cap[i + 2] = 1; continue; }
      b.sub(a); c.sub(a); b.cross(c); /* length = area, so large flat sides dominate */
      for (let k = 0; k < 3; k++) { const key = id(i + k); const v = sum.get(key) || new T.Vector3(); v.add(b); sum.set(key, v); }
    }
    for (let i = 0; i < n; i++) {
      const z = P.getZ(i), az = Math.abs(z);
      if (cap[i] || Math.abs(az - zMax) < 1e-4) a.set(0, 0, Math.sign(z));
      else { a.copy(sum.get(id(i))); if (az <= half + 1e-4) a.z = 0; a.normalize(); }
      a.toArray(nor, i * 3);
    }
    geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
  }
  const group = new T.Group(); scene.add(group);
  const ghosts = [];
  const kind = host.dataset.scene || 'logo';
  const pieces = kind !== 'logo' ? [] : facets.map((f, i) => {
    const shape = rounded(pts(f.p), f.r);
    const geo = new T.ExtrudeGeometry(shape, { depth: 0.4, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.07, bevelSegments: touch ? 8 : 16, curveSegments: touch ? 14 : 24 });
    geo.translate(0, 0, -0.2); polish(geo, 0.2, 0.09); geo.computeBoundingBox();
    const c = new T.Vector3(); geo.boundingBox.getCenter(c); geo.translate(-c.x, -c.y, 0);
    const look = { ...f.m, envMapIntensity: 1 };
    if (touch) for (const k of ['anisotropy', 'anisotropyRotation', 'iridescence', 'iridescenceIOR', 'sheen', 'sheenColor', 'sheenRoughness']) delete look[k]; /* invisible at phone size, expensive per pixel */
    const mesh = new T.Mesh(geo, new T.MeshPhysicalMaterial(look));
    mesh.userData = { home: c.clone(), out: new T.Vector3(...f.out), spin: (i - 1) * 0.6 + 0.3, seed: i * 2.1 + 0.7 };
    /* blueprint ghost: the outline stays where the piece belongs while it flies apart */
    const outline = shape.getPoints(32).map((v) => new T.Vector3(v.x - c.x, v.y - c.y, 0));
    const gm = new T.LineBasicMaterial({ color: 0x4a9dff, transparent: true, opacity: 0, depthWrite: false });
    const ghost = new T.Group();
    for (const z of [0.29, -0.29]) { const l = new T.LineLoop(new T.BufferGeometry().setFromPoints(outline), gm); l.position.z = z; ghost.add(l); }
    ghost.position.copy(c); group.add(ghost); ghosts.push(gm);
    group.add(mesh); return mesh;
  });

  /* ---------- every other page: its own object ---------- */
  const inFacet = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  const model = kind !== 'logo' && window.DIO_MODELS ? window.DIO_MODELS({ T, group, touch, polish, facets, inFacet })[kind]() : null;

  await breathe();
  /* ---------- floor: an anti-aliased blueprint grid that fades into the distance ---------- */
  const gridMat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false,
    uniforms: { uStrength: { value: 0 }, uShift: { value: 0 } },
    vertexShader: 'varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec2 vP; uniform float uStrength, uShift;
      float line(vec2 p, float s){ vec2 g = abs(fract(p / s - .5) - .5) / fwidth(p / s); return 1. - min(min(g.x, g.y), 1.); }
      void main(){
        vec2 p = vP + vec2(0., uShift);
        float minor = line(p, 1.), major = line(p, 5.);
        float fade = smoothstep(26., 4., length(vP));
        vec3 col = mix(vec3(.24,.27,.31), vec3(.17,.55,1.), major);
        gl_FragColor = vec4(col, max(minor * .35, major * .9) * fade * uStrength);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const grid = new T.Mesh(new T.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), gridMat);
  grid.position.y = -3.2; scene.add(grid);

  /* ---------- dust: soft round particles ---------- */
  const N = touch ? 120 : 600, dp = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { dp[i * 3] = (Math.random() - 0.5) * 24; dp[i * 3 + 1] = (Math.random() - 0.5) * 14; dp[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2; }
  const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3));
  const dot = document.createElement('canvas'); dot.width = dot.height = 64;
  { const g = dot.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }
  const dotTex = new T.CanvasTexture(dot); dotTex.colorSpace = T.SRGBColorSpace;
  const dust = new T.Points(dg, new T.PointsMaterial({ color: 0xb8c4d2, size: 0.06, map: dotTex, transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(dust);

  /* ---------- post-processing: HDR + 4x MSAA → bloom → tone map → finish ---------- */
  let composer = null, finish = null;
  if (!touch) {
  const rt = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: 4 });
  composer = new T.EffectComposer(renderer, rt);
  composer.setPixelRatio(dpr);
  composer.addPass(new T.RenderPass(scene, camera));
  /* the other pages' objects have large flat metal faces that can mirror a studio light head-on: cap those highlights so they shine without flaring */
  if (model) composer.addPass(new T.ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float m = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(m > .7 ? c * (.7 + .5 * (1. - exp(-(m - .7) * .9))) / m : c, 1.); }' }));
  const bloom = new T.UnrealBloomPass(new T.Vector2(1, 1), model ? 0.2 : 0.32, model ? 0.4 : 0.55, 0.82);
  composer.addPass(bloom);
  composer.addPass(new T.OutputPass());
  finish = new T.ShaderPass({
    uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uFringe: { value: 0 }, uFade: { value: 1 }, uRes: { value: new T.Vector2(1, 1) },
                uBg: { value: new T.Color(BG).convertLinearToSRGB() } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uFringe, uFade; uniform vec2 uRes; uniform vec3 uBg; varying vec2 vUv;
      float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      void main(){
        vec2 d = vUv - .5;
        vec2 off = d * uFringe;                                   /* colour fringe grows with scroll speed */
        vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
        col *= 1. - smoothstep(.45, 1.05, length(d * vec2(uRes.x / uRes.y, 1.))) * .55; /* vignette */
        col = mix(uBg, col, uFade);                               /* the layer's brightness for this section */
        col += (hash(vUv * uRes + fract(uTime) * 91.7) - .5) * .028; /* fine film grain */
        gl_FragColor = vec4(col, 1.);
      }`
  });
  composer.addPass(finish);
  }

  /* ---------- poses, interpolated by scroll ---------- */
  const KEYS = ['x', 'y', 's', 'ex', 'o', 'g', 'yaw', 'idx'];
  const DEF = { x: 0, y: 0, s: 0.9, ex: 0, o: 1, g: 0, yaw: 0, idx: 0 };
  const parse = (str) => { const o = { ...DEF }; (str || '').trim().split(/\s+/).forEach((kv) => { const [k, v] = kv.split(':'); if (k in o) o[k] = parseFloat(v); }); return o; };
  const sections = [...document.querySelectorAll('[data-pose]')];
  let anchors = [], exits = [], poses = [];
  function measure() {
    const vh = host.clientHeight || innerHeight;
    poses = sections.map((el) => parse(small.matches && el.dataset.poseM ? el.dataset.poseM : el.dataset.pose));
    /* phones: a composed three-quarter view per section, turning from one side to the other */
    poses.forEach((q, i) => { q.idx = i; q.yaw = i % 2 ? 0.42 : -0.42; if (model) q.yaw = q.x > 1 ? -0.38 : q.x < -1 ? 0.38 : i % 2 ? 0.25 : -0.25; });
    anchors = sections.map((el, i) => {
      const box = el.parentElement && el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el;
      const r = box.getBoundingClientRect(), top = r.top + scrollY;
      if (i === 0) return 0;
      return Math.max(0, top + Math.min(r.height, vh) * 0.5 - vh * 0.5); /* scroll position where the section sits centred */
    });
    /* a section taller than the window keeps its pose until its last line has come into view */
    exits = sections.map((el, i) => { if (small.matches || !model || i === sections.length - 1) return anchors[i]; const r = el.getBoundingClientRect(); return Math.max(anchors[i], Math.min(anchors[i + 1] - vh * 0.6, r.bottom + scrollY - vh)); });
  }
  /* desktop logo: whole turns over the page, so it faces the visitor again at the last section */
  const turn = () => { const end = anchors[anchors.length - 1]; return end > 0 ? (Math.PI * 2 * Math.max(1, Math.round((end * 0.0009) / (Math.PI * 2)))) / end : 0; };
  const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const goal = { ...DEF };
  function poseAt(y) {
    if (!poses.length) return;
    let i = 0;
    while (i < anchors.length - 1 && anchors[i + 1] <= y) i++;
    const a = poses[i], b = poses[Math.min(i + 1, poses.length - 1)];
    const from = small.matches ? anchors[i] : exits[i], span = (anchors[i + 1] ?? from + 1) - from;
    let t = span > 0 ? (y - from) / span : 0;
    t = smoother(Math.min(1, Math.max(0, (t - 0.12) / 0.76))); /* hold each pose briefly, then glide */
    for (const k of KEYS) goal[k] = a[k] + (b[k] - a[k]) * t;
    /* desktop: crossing from one side to the other, it dims so the text it passes stays readable */
    if (model && !small.matches && a.x * b.x < 0) goal.o *= 1 - 0.7 * Math.sin(Math.PI * t);
    /* phones: the object steps back while a section's text passes over it, then returns with the next one */
    if (model && small.matches && b !== a) { const r = (y - from) / span; goal.o *= 1 - 0.72 * smoother(Math.min(1, Math.max(0, (r - 0.05) / 0.22))) * (1 - smoother(Math.min(1, Math.max(0, (r - 0.72) / 0.22)))); }
  }

  let lw = 0, lh = 0;
  function layout() {
    const w = host.clientWidth, h = host.clientHeight;
    if (touch && w === lw && Math.abs(h - lh) < 160) return; /* Safari's toolbar moving: leave the canvas alone */
    lw = w; lh = h;
    if (renderer.domElement.width !== Math.floor(w * renderer.getPixelRatio()) || renderer.domElement.height !== Math.floor(h * renderer.getPixelRatio())) renderer.setSize(w, h, false);
    if (composer) { composer.setSize(w, h); finish.uniforms.uRes.value.set(w * dpr, h * dpr); }
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  addEventListener('resize', () => { layout(); measure(); });
  addEventListener('load', measure);
  addEventListener('dio:motion', () => { measure(); if (window.ScrollTrigger) ScrollTrigger.addEventListener('refresh', measure); });
  small.addEventListener('change', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  layout(); measure(); poseAt(scrollY);
  try { await renderer.compileAsync(scene, camera); } catch (e) { /* compiled on first draw instead */ }
  poseAt(scrollY);
  const cur = { ...goal };

  /* ---------- input ---------- */
  /* the logo answers to scrolling only: no mouse-follow, no click or hover reactions */
  let kick = 0, vel = 0;

  /* ---------- frame loop ---------- */
  const ease = (t) => 1 - Math.pow(1 - t, 4);
  const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));
  const t0 = performance.now();
  let readyAt = window.__dioReady ? t0 : Infinity;
  addEventListener('dio:ready', () => { readyAt = performance.now(); sy = scrollY; vel = 0; measure(); }, { once: true });
  let running = false, sy = scrollY, prev = t0, told = false;

  /* the first seconds on a real device decide: if most frames take longer than 50 ms, switch to the still version */
  let seen = 0, slow = 0;
  function watch(ms) {
    if (seen > 90 || ms > 250 || document.hidden || performance.now() - readyAt < 1200) return;
    seen++; if (ms > 50) slow++;
    if (seen === 60 && slow > 36) { weak = true; composer = null; renderer.setPixelRatio(1); lw = 0; layout(); renderer.setRenderTarget(null); setTimeout(sync); }
  }
  function frame(now) {
    now = now || performance.now();
    const t = (now - t0) / 1000, still = calm();
    if (!still) watch(now - prev);
    const dt = Math.min(0.05, Math.max(0.001, (now - prev) / 1000)); prev = now;
    const intro = still ? 1 : ease(Math.min(1, Math.max(0, (now - readyAt) / 2400)));

    /* scroll position is smoothed once; everything else, speed included, is read from the smoothed value,
       so uneven scroll events on phones never reach the picture */
    const before = sy;
    sy = still ? scrollY : damp(sy, scrollY, 10, dt);
    poseAt(sy);
    for (const k of KEYS) cur[k] = still ? goal[k] : damp(cur[k], goal[k], 16, dt);
    vel = damp(vel, Math.abs(sy - before) / dt, 6, dt);       /* px per second */
    const pull = still || intro < 1 ? 0 : touch ? Math.min(0.45, vel * 0.00012) : Math.min(1.2, vel * 0.0006);
    kick = damp(kick, pull, 5, dt);

    if (model) model.update({ t: still ? 0 : t, idx: cur.idx, kick, intro, still });
    const split = cur.ex + kick;
    pieces.forEach((m, i) => {
      const u = m.userData, e = split + (1 - intro) * 6;
      const bob = still ? 0 : Math.sin(t * 0.8 + u.seed) * 0.045 * (1 + cur.ex);
      m.position.set(u.home.x + u.out.x * e, u.home.y + u.out.y * e + bob, u.out.z * e);
      m.rotation.set(u.spin * e * 0.6 + (still ? 0 : Math.sin(t * 0.4 + u.seed) * 0.07 * cur.ex), u.spin * e, (1 - intro) * (i - 1) * 1.4);
    });
    ghosts.forEach((g) => (g.opacity = Math.min(0.7, Math.max(0, split - 0.15) * 0.5) * intro));
    group.scale.setScalar(cur.s);
    /* keep other pages' objects fully on screen, whatever the window's proportions */
    const room = Math.max(0, Math.tan((camera.fov * Math.PI) / 360) * 11.5 * camera.aspect - (model ? model.reach : 0) * cur.s - 0.15);
    group.position.set(model ? Math.min(room, Math.max(-room, cur.x)) : cur.x, cur.y, 0);
    const idle = still ? 0 : Math.sin(t * 0.35) * 0.14;
    if (model) group.rotation.set(model.pitch, cur.yaw + idle, 0);
    else if (touch) group.rotation.set(-0.12, cur.yaw + idle, 0);
    else group.rotation.set(-0.12 + Math.sin(sy * 0.0011) * 0.22, -0.35 + idle + sy * turn(), 0);

    if (!still) {
      key.position.x = -4 + Math.sin(t * 0.3) * 4; rim.position.x = 3.5 + Math.cos(t * 0.4) * 2;
      scene.environmentRotation.y = t * 0.06 + sy * 0.00025;  /* reflections drift slowly across the surfaces */
      dust.rotation.y = t * 0.015 + sy * 0.0002;
    }
    camera.position.set(0, 0, 11.5 + (1 - intro) * 4); camera.lookAt(0, 0, 0);

    gridMat.uniforms.uStrength.value = 0.85 * cur.g;
    gridMat.uniforms.uShift.value = still ? 0 : t * 0.25;
    if (composer) {
      finish.uniforms.uTime.value = t;
      finish.uniforms.uFringe.value = still ? 0 : Math.min(0.006, vel * 0.0000018);
      finish.uniforms.uFade.value = cur.o;
      composer.render(dt);
    } else {
      renderer.domElement.style.opacity = cur.o.toFixed(3);
      renderer.render(scene, camera);
    }
    if (!told) { told = true; told0(); }
  }
  const start = () => { if (!running) { running = true; prev = performance.now(); renderer.setAnimationLoop(frame); } };
  const stop = () => { running = false; renderer.setAnimationLoop(null); };
  function sync() { if (calm()) { stop(); frame(); } else (document.hidden ? stop() : start()); }
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', sync);
  let rest = 0;
  addEventListener('scroll', () => { if (reduce.matches && !weak) frame(); else if (weak) { clearTimeout(rest); rest = setTimeout(frame, 140); } }, { passive: true });
  addEventListener('resize', () => { if (calm()) frame(); });
  sync();
})();
