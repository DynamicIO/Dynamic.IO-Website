/* Dynamic.IO — one 3D object per page, all in the logo's three finishes (silver, brand blue, graphite).
   The home and 404 pages use the logo itself (scene.js). <div class="stage" data-scene="…"> picks one of:
     services  six objects in orbit; each steps forward for its own section
     process   a tower that is drawn, framed, built and lit as you scroll
     studio    100+ tiles: a globe, a field, two skylines (New York and Miami), then the logo
     contact   a paper plane
     blog      a fan of pages
     product   a wristwatch that opens, recolours and becomes its blueprint, for the 3D page
     web, mobile, design, secure, miami, newyork   one object each, for the service and city pages
     lock      the padlock from Services, for the privacy page
   Each builder gets a kit from scene.js and returns { pitch, reach, update(s) } (reach = half its width), where s = { t, idx, kick, intro, still }.
   idx is the scroll position counted in sections: 0 = hero centred, 1 = second section, 1.5 = halfway to the third. */
window.DIO_MODELS = (kit) => {
  const { T, group, touch, polish, facets, inFacet } = kit;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
  const mix = (a, b, t) => a + (b - a) * t;
  /* read a value from a list with one entry per section */
  const at = (list, idx) => { const i = clamp(Math.floor(idx), 0, list.length - 1); return mix(list[i], list[Math.min(i + 1, list.length - 1)], clamp(idx - i)); };

  /* ---------- finishes ---------- */
  const phys = (o) => new T.MeshPhysicalMaterial({ clearcoat: 0.6, clearcoatRoughness: 0.08, ...o });
  const silver = phys({ color: 0xf3f5f8, metalness: 1, roughness: 0.22 });
  const blue = phys({ color: 0x2486ff, metalness: 0, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.04 });
  const graphite = phys({ color: 0x8a95a3, metalness: 1, roughness: 0.28 });
  const ink = phys({ color: 0x12161c, metalness: 0.2, roughness: 0.25, clearcoat: 1 });
  const glow = phys({ color: 0x2486ff, metalness: 0, roughness: 0.3, emissive: 0x2b8cff, emissiveIntensity: 1.1 });

  /* ---------- shapes ---------- */
  const B = touch ? 3 : 6, CS = touch ? 6 : 10;
  function solid(shape, d, b) {
    const g = new T.ExtrudeGeometry(shape, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: B, curveSegments: CS });
    g.translate(0, 0, -(d / 2 - b)); polish(g, d / 2 - b, b); return g;
  }
  function slab(w, h, d, r, b = Math.min(0.04, d * 0.3)) {
    /* corner points are listed once each: a doubled point leaves a notch in the bevel */
    const x = w / 2 - r, y = h / 2 - r, o = [], add4 = (cx, cy, a) => { for (let i = 0; i <= CS; i++) { const q = a + (i / CS) * Math.PI / 2, v = new T.Vector2(cx + Math.cos(q) * r, cy + Math.sin(q) * r); if (!o.length || o[o.length - 1].distanceTo(v) > 1e-4) o.push(v); } };
    add4(x, -y, -Math.PI / 2); add4(x, y, 0); add4(-x, y, Math.PI / 2); add4(-x, -y, Math.PI); if (o[0].distanceTo(o[o.length - 1]) < 1e-4) o.pop();
    const s = new T.Shape(o);
    return solid(s, d, b);
  }
  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
  const many = (parent, geo, mat, n) => { const m = new T.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); parent.add(m); return m; };
  const D = new T.Object3D();
  const put = (m, i, x, y, z, s = 1, rx = 0, ry = 0, rz = 0) => { D.position.set(x, y, z); D.rotation.set(rx, ry, rz); typeof s === 'number' ? D.scale.setScalar(Math.max(s, 1e-4)) : D.scale.set(...s.map((v) => Math.max(v, 1e-4))); D.updateMatrix(); m.setMatrixAt(i, D.matrix); };

  /* ================= the six service objects ================= */

  /* custom software: modules that lock into one system around a blue core */
  function modules() {
    const g = new T.Group(), geo = slab(0.74, 0.74, 0.74, 0.1, 0.05), cells = { s: [], k: [], b: [] };
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
      if (x === 1 && y === 1 && z === 1) continue;                       /* one module still on its way in */
      const n = Math.abs(x * 5 + y * 3 + z * 7 + 40);
      (x === 0 && y === 0 ? cells.b : n % 3 === 0 ? cells.k : cells.s).push([x, y, z]);
    }
    const sets = [[many(g, geo, silver, cells.s.length), cells.s], [many(g, geo, graphite, cells.k.length), cells.k], [many(g, geo, blue, cells.b.length), cells.b]];
    const last = add(g, geo, blue);
    return { g, pitch: 0.42, turn: -0.35, update({ t, open }) {
      const gap = 0.8 + open * 0.5 + Math.sin(t * 0.7) * 0.012;
      for (const [m, list] of sets) { list.forEach((c, i) => put(m, i, c[0] * gap, c[1] * gap, c[2] * gap)); m.instanceMatrix.needsUpdate = true; }
      const out = 1.35 + open + Math.sin(t * 0.9) * 0.06; last.position.set(gap * out, gap * out, gap * out); last.rotation.set(open + 0.12, open + 0.2, 0.08);
    } };
  }

  /* mobile: a phone whose interface lifts off the glass */
  function phone() {
    const g = new T.Group();
    add(g, slab(1.9, 3.8, 0.24, 0.32, 0.07), graphite); add(g, slab(1.74, 3.64, 0.05, 0.26, 0.015), ink, 0, 0, 0.115);
    const parts = [
      [slab(1.44, 0.92, 0.09, 0.14), blue, 0, 0.98, 0.34], [slab(0.66, 0.66, 0.09, 0.14), silver, -0.39, 0.06, 0.26], [slab(0.66, 0.66, 0.09, 0.14), graphite, 0.39, 0.06, 0.26],
      [slab(1.44, 0.3, 0.08, 0.12), silver, 0, -0.56, 0.2], [slab(1.44, 0.3, 0.08, 0.12), graphite, 0, -0.96, 0.2], [slab(0.62, 0.09, 0.06, 0.04), silver, 0, -1.56, 0.17]
    ].map(([geo, mat, x, y, z]) => [add(g, geo, mat, x, y, z), z]);
    return { g, pitch: 0.08, turn: 0.12, update({ t, open }) { parts.forEach(([m, z], i) => (m.position.z = z + open * (0.5 + i * 0.1) + Math.sin(t * 0.8 + i) * 0.015)); } };
  }

  /* SaaS: tenants stacked on one platform, with the dashboard on top */
  function layers() {
    const g = new T.Group(), geo = slab(2.7, 2.7, 0.2, 0.34, 0.05).rotateX(-Math.PI / 2);
    const plates = [graphite, blue, silver, ink].map((m) => add(g, geo, m)), top = new T.Group(); g.add(top);
    const bars = [0.35, 0.6, 0.5, 0.95, 1.25].map((h, i) => { const m = add(top, slab(0.28, 1, 0.28, 0.06, 0.03).translate(0, 0.5, 0), i === 4 ? blue : silver, -0.84 + i * 0.42, 0.1, 0); m.userData.h = h; return m; });
    return { g, pitch: 0.46, turn: -0.45, update({ t, open }) {
      const gap = 0.5 + open * 0.45;
      plates.forEach((p, i) => (p.position.y = -1.15 + i * gap)); top.position.y = -1.15 + 3 * gap;
      bars.forEach((b, i) => (b.scale.y = b.userData.h * (1 + Math.sin(t * 0.9 + i * 1.3) * 0.07)));
    } };
  }

  /* AI: a network with signals travelling to and from its core */
  function network() {
    const g = new T.Group(), R = 1.75, src = new T.IcosahedronGeometry(1, 1).attributes.position, V = [];
    for (let i = 0; i < src.count; i++) { const v = new T.Vector3().fromBufferAttribute(src, i); if (!V.some((u) => u.distanceTo(v) < 0.01)) V.push(v); }
    const E = []; V.forEach((a, i) => V.forEach((b, j) => { if (j > i && a.distanceTo(b) < 0.7) E.push([i, j]); }));
    const seg = touch ? 10 : 18, ball = new T.SphereGeometry(1, seg * 2, seg);
    const nodes = many(g, ball, silver, V.length), links = many(g, new T.CylinderGeometry(1, 1, 1, 8, 1, true), graphite, E.length), sig = many(g, ball, glow, 10);
    const core = add(g, new T.SphereGeometry(0.62, 48, 32), blue), up = new T.Vector3(0, 1, 0), a = new T.Vector3(), b = new T.Vector3();
    return { g, pitch: 0.15, turn: 0, update({ t, open }) {
      const r = R * (1 + open * 0.18), P = V.map((v, i) => v.clone().multiplyScalar(r * (1 + Math.sin(t * 0.7 + i * 1.7) * 0.025)));
      P.forEach((p, i) => put(nodes, i, p.x, p.y, p.z, i % 5 ? 0.075 : 0.13));
      E.forEach(([i, j], k) => { a.copy(P[i]); b.copy(P[j]); D.position.copy(a).add(b).multiplyScalar(0.5); D.scale.set(0.014, a.distanceTo(b), 0.014); D.quaternion.setFromUnitVectors(up, b.sub(a).normalize()); D.updateMatrix(); links.setMatrixAt(k, D.matrix); });
      for (let k = 0; k < 10; k++) { const e = E[(k * 11 + Math.floor(t * 0.45 + k * 0.37) * 7) % E.length], f = (t * 0.45 + k * 0.37) % 1; a.lerpVectors(P[e[0]], P[e[1]], f); put(sig, k, a.x, a.y, a.z, 0.07 * Math.sin(f * Math.PI)); }
      nodes.instanceMatrix.needsUpdate = links.instanceMatrix.needsUpdate = sig.instanceMatrix.needsUpdate = true;
      core.scale.setScalar(1 + Math.sin(t * 1.1) * 0.03); g.children.forEach((c) => (c.rotation.y = t * 0.12));
    } };
  }

  /* brand: circle, square, triangle — the first shapes of any identity */
  function identity() {
    const g = new T.Group(), ring = add(g, new T.TorusGeometry(1.55, 0.2, touch ? 20 : 36, touch ? 72 : 128), silver);
    const tri = new T.Shape(), p = [0, 1, 2].map((i) => new T.Vector2(Math.sin(i * 2.0944) * 1.15, Math.cos(i * 2.0944) * 1.15));
    [0, 1, 2].forEach((i) => { const q = p[i], u = p[(i + 2) % 3].clone().lerp(q, 0.86), v = p[(i + 1) % 3].clone().lerp(q, 0.86); i ? tri.lineTo(u.x, u.y) : tri.moveTo(u.x, u.y); tri.quadraticCurveTo(q.x, q.y, v.x, v.y); }); tri.closePath();
    const wedge = add(g, solid(tri, 0.44, 0.07), blue), box = add(g, slab(0.62, 0.62, 0.62, 0.1, 0.05), graphite), ball = add(g, new T.SphereGeometry(0.3, 40, 28), silver);
    return { g, pitch: 0.1, turn: 0.2, update({ t, open }) {
      ring.rotation.set(0.35 + Math.sin(t * 0.3) * 0.12, open * 1.4 + t * 0.15, 0); wedge.rotation.set(0, Math.sin(t * 0.4) * 0.3 - open, 0);
      const a = t * 0.3, r = 2 + open * 0.4; box.position.set(Math.cos(a) * r, Math.sin(a) * 0.9, Math.sin(a) * r * 0.6); box.rotation.set(a, a * 0.7, 0);
      ball.position.set(-Math.cos(a) * r, -Math.sin(a) * 0.9, -Math.sin(a) * r * 0.6);
    } };
  }

  /* security: a padlock that closes as its section arrives */
  function padlock() {
    const g = new T.Group(), up = new T.Group(); g.add(up);
    add(g, slab(2.5, 2.05, 0.95, 0.32, 0.12), graphite, 0, -0.62, 0);
    add(g, slab(1.9, 1.45, 0.1, 0.22, 0.03), blue, 0, -0.62, 0.49);
    add(g, new T.CylinderGeometry(0.2, 0.2, 0.08, 40).rotateX(Math.PI / 2), silver, 0, -0.48, 0.56); add(g, slab(0.15, 0.46, 0.08, 0.05, 0.02), silver, 0, -0.76, 0.56);
    class Arch extends T.Curve { getPoint(u, v = new T.Vector3()) { const leg = 0.85, r = 0.78, len = leg * 2 + Math.PI * r, d = u * len; if (d < leg) return v.set(-r, d, 0); if (d > len - leg) return v.set(r, len - d, 0); const a = Math.PI - (d - leg) / r; return v.set(Math.cos(a) * r, leg + Math.sin(a) * r, 0); } }
    add(up, new T.TubeGeometry(new Arch(), touch ? 56 : 110, 0.17, touch ? 14 : 28), silver);
    return { g, pitch: 0.1, turn: 0.15, update({ open }) { const o = clamp(open); up.position.set(-0.78, 0.15 + smooth(o * 2) * 0.5, 0); up.children[0].position.x = 0.78; up.rotation.y = -smooth(o * 2 - 0.7) * 0.9; } };
  }

  /* ================= pages ================= */
  const M = {};

  M.services = () => {
    const items = [modules(), phone(), layers(), network(), identity(), padlock()];
    items.forEach((it) => { it.h = new T.Group(); it.h.add(it.g); group.add(it.h); });
    return { pitch: 0.12, reach: 2.3, update({ t, idx, kick, intro }) {
      const ring = Math.max(smooth(1 - idx * 1.8), smooth((idx - 6) * 1.8 - 0.8));   /* orbit for the hero and the closing sections */
      items.forEach((it, i) => {
        const away = Math.abs(idx - (i + 1)), focus = smooth(1 - away * 2);
        const a = t * 0.16 + (i / 6) * Math.PI * 2 + idx * 0.5 + (1 - intro) * 2.5, R = 1.6 * (2 - intro);
        const s = Math.max(focus, 0.36 * ring * intro);
        it.h.visible = s > 0.004; if (!it.h.visible) return;
        const k = 1 - focus;
        it.h.position.set(Math.cos(a) * R * k * (ring > 0.01 ? 1 : 0), Math.sin(a) * 0.75 * k * (ring > 0.01 ? 1 : 0), Math.sin(a) * R * k * (ring > 0.01 ? 1 : 0));
        it.h.scale.setScalar(s * 0.98);
        it.g.rotation.set(it.pitch, it.turn + (idx - (i + 1)) * 2.2 * k + Math.sin(t * 0.35 + i) * 0.1, 0);
        it.update({ t, open: clamp(away * 1.6) * (ring > 0.5 ? 0 : 1) + kick * 0.5 });
      });
    } };
  };

  M.lock = () => { const it = padlock(); group.add(it.g); return { pitch: 0.1, reach: 1.5, update({ t, kick, intro }) { it.update({ t, open: (1 - intro) * 1.2 + kick * 0.6 }); it.g.rotation.y = Math.sin(t * 0.3) * 0.12; } }; };

  /*                       hero  discover architect build launch principles cta */
  M.process = () => {
    const F = 13, H = 0.275, base = -1.95, tw = new T.Group(); group.add(tw);
    const floors = many(tw, slab(1.9, 1.9, 0.1, 0.22, 0.03).rotateX(-Math.PI / 2), silver, F + 1);
    const lit = phys({ color: 0x1a2634, metalness: 0.3, roughness: 0.18, clearcoat: 1, emissive: 0x2b8cff, emissiveIntensity: 0 });
    const glass = many(tw, slab(1.62, 1.62, H - 0.1, 0.18, 0.02).rotateX(-Math.PI / 2), lit, F);
    const dark = many(tw, glass.geometry, ink, F), asleep = (i) => i === 2 || i === 6 || i === 7 || i === 11;   /* a few floors stay dark, like any real building */
    const core = add(tw, new T.CylinderGeometry(0.3, 0.3, 1, 40).translate(0, 0.5, 0), graphite, 0, base, 0);
    const spire = add(tw, new T.CylinderGeometry(0.025, 0.06, 1, 20).translate(0, 0.5, 0), blue);
    add(tw, slab(2.6, 2.6, 0.14, 0.3, 0.04).rotateX(-Math.PI / 2), graphite, 0, base - 0.16, 0);
    const plan = new T.LineBasicMaterial({ color: 0x4a9dff, transparent: true, opacity: 0, depthWrite: false }), draw = new T.Group(); tw.add(draw);
    const sq = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, z]) => new T.Vector3(x * 0.95, 0, z * 0.95)), sg = new T.BufferGeometry().setFromPoints(sq);
    const size = (i) => 1 - i * 0.026, twist = (i) => i * 0.085;
    for (let i = 0; i <= F; i++) { const l = new T.LineLoop(sg, plan); l.position.y = base + i * H; l.rotation.y = twist(i); l.scale.setScalar(size(i)); draw.add(l); }
    for (let c = 0; c < 4; c++) draw.add(new T.Line(new T.BufferGeometry().setFromPoints(Array.from({ length: F + 1 }, (_, i) => sq[c].clone().multiplyScalar(size(i)).applyAxisAngle(new T.Vector3(0, 1, 0), twist(i)).setY(base + i * H))), plan));
    const Fl = [1, 0, 0.05, 0.62, 1, 1, 1], Co = [1, 0, 1, 1, 1, 1, 1], Pl = [0, 0.95, 0.8, 0.45, 0, 0, 0], Li = [0.9, 0, 0, 0.05, 1, 1, 1];
    return { pitch: 0.24, reach: 2.05, update({ t, idx, kick, intro }) {
      const built = at(Fl, idx) * intro, l = at(Li, idx) * intro;
      for (let i = 0; i <= F; i++) {
        const q = smooth(clamp((built * (F + 4) - i) / 3)), y = base + i * H + (1 - q) * 2.2 + kick * i * 0.03, s = size(i) * smooth(q * 1.6), r = twist(i) + (1 - q) * 1.3;
        put(floors, i, 0, y, 0, s, 0, r); if (i < F) { put(glass, i, 0, y + H / 2, 0, asleep(i) ? 0 : s * 0.995, 0, r); put(dark, i, 0, y + H / 2, 0, asleep(i) ? s * 0.995 : 0, 0, r); }
      }
      floors.instanceMatrix.needsUpdate = glass.instanceMatrix.needsUpdate = dark.instanceMatrix.needsUpdate = true;
      core.scale.y = Math.max(0.001, at(Co, idx) * intro * F * H); const top = smooth((built - 0.86) * 8);
      spire.visible = top > 0.01; spire.position.y = base + F * H; spire.scale.y = Math.max(0.001, top * 0.5);
      plan.opacity = at(Pl, idx) * intro; draw.visible = plan.opacity > 0.01;
      lit.emissiveIntensity = l * (0.42 + Math.sin(t * 0.8) * 0.05);
      tw.rotation.y = 0.5 + idx * 0.7 + Math.sin(t * 0.25) * 0.12;
    } };
  };

  /*                    hero globe → field → skylines → logo */
  M.studio = () => {
    const step = 11, cells = [];
    for (let y = 4; y < 180; y += step) for (let x = 92; x < 296; x += step) { const f = facets.findIndex((q) => inFacet(q.p, x, y)); if (f >= 0) cells.push([x, y, f]); }
    const N = cells.length, tile = many(group, slab(0.215, 0.215, 0.13, 0.045, 0.02), phys({ color: 0xffffff, metalness: 0.75, roughness: 0.24, clearcoat: 1 }), N);
    const col = [0xf3f5f8, 0x2486ff, 0x7e8997].map((c) => new T.Color(c)); cells.forEach((c, i) => tile.setColorAt(i, col[c[2]]));
    const order = cells.map((_, i) => (i * 47) % N), rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
    const M4 = new T.Matrix4(), Z = new T.Vector3(), U = new T.Vector3(0, 1, 0);
    const globe = [], field = [], city = [], mark = [];
    const tallNY = [3, 5, 4, 8, 6, 10, 5, 7, 4], tallMI = [2, 4, 3, 5, 7, 4, 6, 3, 2], spots = [];
    [[tallNY, -1.25], [tallMI, 1.25]].forEach(([h, cx]) => h.forEach((n, c) => { for (let k = 0; k < n; k++) spots.push([cx + (c % 3 - 1) * 0.36, -1.5 + k * 0.25, (Math.floor(c / 3) - 1) * 0.36]); }));
    for (let i = 0; i < N; i++) {
      const j = order[i], y = 1 - (j + 0.5) / N * 2, r = Math.sqrt(1 - y * y), a = j * 2.39996;
      Z.set(Math.cos(a) * r, y, Math.sin(a) * r); M4.lookAt(Z, new T.Vector3(), U);
      globe.push({ p: Z.clone().multiplyScalar(1.85), q: new T.Quaternion().setFromRotationMatrix(M4), s: 1.15 });
      field.push({ p: new T.Vector3((rnd(i, 1) - 0.5) * 9, (rnd(i, 2) - 0.5) * 5.4, (rnd(i, 3) - 0.5) * 4 - 1), q: new T.Quaternion().setFromEuler(new T.Euler(rnd(i, 4) * 6, rnd(i, 5) * 6, 0)), s: 1 });
      const sp = spots[j];
      if (sp) city.push({ p: new T.Vector3(...sp), q: new T.Quaternion(), s: 1.1 });
      else { const u = (j - spots.length + 0.5) / Math.max(1, N - spots.length); city.push({ p: new T.Vector3(mix(-0.89, 1.25, u), mix(1.08, 0.36, u) + Math.sin(u * Math.PI) * 0.85, 0), q: new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), Math.PI / 4), s: 0.5 }); }
      mark.push({ p: new T.Vector3((cells[i][0] - 195) / 46, -(cells[i][1] - 92) / 46, 0), q: new T.Quaternion(), s: 1 });
    }
    const forms = [globe, field, globe, globe, city, mark], P = new T.Vector3(), Q = new T.Quaternion(), S = new T.Vector3(), spun = new T.Group(); spun.add(tile); group.add(spun);
    return { pitch: 0.12, reach: 2.25, update({ t, idx, kick, intro }) {
      const i0 = clamp(Math.floor(idx), 0, forms.length - 2), f = clamp(idx - i0), A = forms[i0], Bf = forms[i0 + 1];
      for (let i = 0; i < N; i++) {
        const e = smooth(clamp(f * 1.5 - rnd(i, 6) * 0.5)), a = A[i], b = Bf[i], arc = Math.sin(e * Math.PI);
        P.lerpVectors(a.p, b.p, e); P.z += arc * (0.4 + rnd(i, 7) * 0.9); P.y += arc * (rnd(i, 8) - 0.5) * 0.9 + Math.sin(t * 0.7 + i) * 0.012;
        P.multiplyScalar(1 + kick * 0.18 + (1 - intro) * (1 + rnd(i, 9) * 2)); Q.slerpQuaternions(a.q, b.q, e); S.setScalar(mix(a.s, b.s, e) * Math.max(0.001, intro));
        M4.compose(P, Q, S); tile.setMatrixAt(i, M4);
      }
      tile.instanceMatrix.needsUpdate = true;
      const round = at([1, 1, 1, 1, 0, 0], idx);                                   /* the globe turns; skylines and logo face you */
      spun.rotation.y = round * Math.sin(t * 0.12) * 1.2 + (1 - round) * Math.sin(t * 0.3) * 0.1;
    } };
  };

  M.contact = () => {
    /* folded sheet: every face is a thin solid prism, so edges catch the light */
    const V = (x, y, z) => new T.Vector3(x, y, z);
    function fold(a, b, c, th = 0.035) {
      const n = b.clone().sub(a).cross(c.clone().sub(a)).normalize().multiplyScalar(th / 2), hi = [a, b, c].map((v) => v.clone().add(n)), lo = [a, b, c].map((v) => v.clone().sub(n)), o = [];
      const tri = (...v) => v.forEach((p) => o.push(p.x, p.y, p.z)); tri(...hi); tri(lo[2], lo[1], lo[0]);
      for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; tri(lo[i], lo[j], hi[j]); tri(lo[i], hi[j], hi[i]); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(o, 3)); g.computeVertexNormals(); return g;
    }
    const plane = new T.Group(), nose = V(2.1, 0, 0), spine = V(-1.5, 0.02, 0), keel = V(-1.35, -0.72, 0); group.add(plane);
    for (const s of [1, -1]) {
      const wing = [nose, spine.clone().setZ(0.1 * s), V(-1.75, 0.3, 1.55 * s)], side = [nose, keel, spine.clone().setZ(0.1 * s)];
      add(plane, fold(...(s > 0 ? [wing[0], wing[1], wing[2]] : [wing[0], wing[2], wing[1]])), s > 0 ? silver : blue); add(plane, fold(...side), graphite);
    }
    const n = 16, trail = many(group, slab(0.24, 0.07, 0.07, 0.034, 0.016), blue, n), home = V(0, 0, 0);
    return { pitch: 0.05, reach: 2.2, update({ t, idx, kick, intro }) {
      const g = 1 - intro, bob = Math.sin(t * 0.8) * 0.09;
      plane.position.set(home.x - g * 6, bob - g * 2.5 + kick * 0.2, 0);
      plane.rotation.set(0.66 + Math.sin(t * 0.55) * 0.1 + idx * 0.12, 0.25 + idx * 0.35, 0.42 + Math.sin(t * 0.8 + 0.8) * 0.05 - g * 0.3);
      for (let i = 0; i < n; i++) { /* dashes curl away behind the tail */
        const u = (i + (t * 0.5) % 1) / n, x = -1.45 - u * 1.25, y = -0.75 - u * 0.35 - Math.sin(u * 5.2) * 0.42; put(trail, i, x, y + bob * (1 - u), -u * 0.6, Math.sin(Math.min(1, u * 5) * Math.PI / 2) * (1 - u) * intro, 0, 0, 0.35 + Math.cos(u * 5.2) * 0.75);
      }
      trail.instanceMatrix.needsUpdate = true;
    } };
  };

  M.blog = () => {
    const page = slab(2.1, 2.9, 0.05, 0.12, 0.014).translate(0, 1.45, 0), n = 7, mats = [graphite, silver, graphite, silver, graphite, blue, silver];
    const sheets = mats.map((m) => { const p = new T.Group(); add(p, page, m); group.add(p); return p; }), front = sheets[n - 1];
    add(front, slab(1.5, 0.62, 0.05, 0.07, 0.014), blue, 0, 2.32, 0.05);
    [1.5, 1.5, 1.32, 1.5, 0.9].forEach((w, i) => add(front, slab(w, 0.085, 0.03, 0.035, 0.01), ink, (w - 1.5) / 2, 1.72 - i * 0.24, 0.035));
    return { pitch: 0.14, reach: 1.95, update({ t, idx, kick, intro }) {
      const spread = (0.11 + Math.sin(t * 0.4) * 0.008 + kick * 0.08 + at([0.03, 0, 0.05], idx)) * intro;
      sheets.forEach((p, i) => { const k = i - (n - 1) / 2; p.position.set(-k * 0.05, -1.55, (i - n / 2) * 0.13); p.rotation.set(0, 0, -k * spread + 0.02); });
    } };
  };

  /*                    hero uses configurator build phones team faq cta
     a wristwatch, modelled in code: it opens into its parts, changes finish, turns into its own blueprint, then goes back together */
  M.product = () => {
    const seg = touch ? 72 : 144, arc = touch ? 5 : 9, w = new T.Group(); group.add(w);
    /* every shape carries its own drawing: clean outlines for the blueprint view */
    const drawing = (loops) => { const o = []; for (const l of loops) l.forEach((a, i) => { const b = l[(i + 1) % l.length]; o.push(...a, ...b); }); return new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(o, 3)); };
    const circle = (r, z) => Array.from({ length: 96 }, (_, i) => [Math.cos(i / 48 * Math.PI) * r, Math.sin(i / 48 * Math.PI) * r, z]);
    const inked = (geo, loops) => { geo.userData.lines = drawing(loops); return geo; };
    const move = (geo, f, ...v) => { geo[f](...v); geo.userData.lines[f](...v); return geo; };
    const plateOf = (wd, h, d, r, b) => { const p = []; [[wd / 2 - r, h / 2 - r, 0], [r - wd / 2, h / 2 - r, 90], [r - wd / 2, r - h / 2, 180], [wd / 2 - r, r - h / 2, 270]].forEach(([x, y, a]) => { for (let i = 0; i <= 5; i++) { const q = (a + i * 18) * Math.PI / 180; p.push([x + Math.cos(q) * r, y + Math.sin(q) * r]); } }); return inked(slab(wd, h, d, r, b), [p.map(([x, y]) => [x, y, d / 2]), p.map(([x, y]) => [x, y, -d / 2])]); };
    const lathe = (p) => new T.LatheGeometry(p.map(([x, y]) => new T.Vector2(x, y)), seg).rotateX(Math.PI / 2);
    const ring = (ri, ro, h, r) => { const p = []; [[ro - r, -h / 2 + r, -90], [ro - r, h / 2 - r, 0], [ri + r, h / 2 - r, 90], [ri + r, -h / 2 + r, 180]].forEach(([x, y, a]) => { for (let i = 0; i <= arc; i++) { const q = (a + (90 * i) / arc) * Math.PI / 180; p.push([x + Math.cos(q) * r, y + Math.sin(q) * r]); } }); p.push(p[0]); return inked(lathe(p), [circle(ro, h / 2), circle(ro, -h / 2), circle(ri, h / 2), circle(ri, -h / 2)]); };
    const disc = (ro, h, r) => { const p = [[0.0001, -h / 2]]; [[-h / 2 + r, -90], [h / 2 - r, 0]].forEach(([y, a]) => { for (let i = 0; i <= arc; i++) { const q = (a + (90 * i) / arc) * Math.PI / 180; p.push([ro - r + Math.cos(q) * r, y + Math.sin(q) * r]); } }); p.push([0.0001, h / 2]); return inked(lathe(p), [circle(ro, h / 2), circle(ro, -h / 2)]); };
    function gear(r, teeth, d) {
      const s = new T.Shape(), n = teeth * 4;
      const rim = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, q = i % 4 < 2 ? r : r * 0.87; rim.push([Math.cos(a) * q, Math.sin(a) * q, d / 2]); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } s.closePath();
      for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2, h = new T.Path(); h.absarc(Math.cos(a) * r * 0.52, Math.sin(a) * r * 0.52, r * 0.17, 0, Math.PI * 2, true); s.holes.push(h); }
      return inked(solid(s, d, 0.012), [rim]);
    }
    /* each finish is its own copy, so this page can recolour it */
    const metal = silver.clone(), trim = blue.clone(), strap = graphite.clone(), face = ink.clone(), steel = silver.clone(), accent = blue.clone(), plate = graphite.clone();
    const mats = [metal, trim, strap, face, steel, accent, plate], own = mats.map((m) => ({ c: m.color.clone(), m: m.metalness, r: m.roughness })), draft = new T.Color(0x0d1620);
    const line = new T.LineBasicMaterial({ color: 0x4a9dff, transparent: true, opacity: 0, depthWrite: false }), wires = [];
    const part = (parent, geo, mat, x = 0, y = 0, z = 0) => { const m = add(parent, geo, mat, x, y, z); const l = new T.LineSegments(geo.userData.lines, line); m.add(l); wires.push(l); return m; };
    const layer = (z, out) => { const g = new T.Group(); g.userData = { z, out }; w.add(g); return g; };

    const back = layer(-0.3, -1.75); part(back, disc(1.16, 0.1, 0.035), metal);
    const works = layer(-0.12, -0.95); part(works, disc(1.08, 0.08, 0.02), plate);
    const cogs = [[0.5, 22, -0.36, 0.3, 1], [0.36, 16, 0.44, 0.46, -22 / 16], [0.42, 18, 0.36, -0.42, 22 / 18], [0.26, 12, -0.42, -0.5, -22 / 12]].map(([r, n, x, y, v], i) => { const m = part(works, gear(r, n, 0.08), i % 2 ? steel : accent, x, y, 0.09); m.userData.v = v; return m; });
    const body = layer(0, 0); part(body, ring(1.18, 1.5, 0.56, 0.12), metal); 
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const l = part(body, plateOf(0.26, 0.8, 0.4, 0.075, 0.035), metal, sx * 0.76, sy * 1.42, -0.1); l.rotation.x = sy * 0.3; }
    const crown = part(body, move(ring(0.02, 0.17, 0.24, 0.04), 'rotateY', Math.PI / 2), trim, 1.67, 0, 0); part(body, move(disc(0.09, 0.2, 0.02), 'rotateY', Math.PI / 2), metal, 1.52, 0, 0);
    const dial = layer(0.1, 0.45); part(dial, disc(1.17, 0.06, 0.015), face);
    const tick = plateOf(0.07, 0.24, 0.05, 0.02, 0.012), tick2 = plateOf(0.11, 0.3, 0.06, 0.03, 0.014);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, m = part(dial, i % 3 ? tick : tick2, i ? steel : accent, Math.sin(a) * 0.95, Math.cos(a) * 0.95, 0.05); m.rotation.z = -a; }
    part(dial, ring(0.2, 0.235, 0.03, 0.01), steel, 0, -0.45, 0.035); const small = part(dial, move(plateOf(0.03, 0.16, 0.02, 0.012, 0.006), 'translate', 0, 0.06, 0), accent, 0, -0.45, 0.045);
    if (!touch) { const dash = plateOf(0.018, 0.07, 0.02, 0.006, 0.004); for (let i = 0; i < 60; i++) if (i % 5) { const a = (i / 60) * Math.PI * 2, m = part(dial, dash, steel, Math.sin(a) * 1.04, Math.cos(a) * 1.04, 0.035); m.rotation.z = -a; } }
    const hands = layer(0.2, 0.95), hand = (wd, len, tail, mat, z) => part(hands, move(plateOf(wd, len + tail, 0.035, wd * 0.36, 0.008), 'translate', 0, (len - tail) / 2, 0), mat, 0, 0, z);
    const hh = hand(0.1, 0.56, 0.12, steel, 0), mh = hand(0.075, 0.86, 0.14, steel, 0.045), sh = hand(0.028, 0.92, 0.26, accent, 0.09); part(hands, disc(0.075, 0.16, 0.02), accent, 0, 0, 0.05);
    hh.rotation.z = -(10 + 9 / 60) / 12 * Math.PI * 2; mh.rotation.z = -(9 / 60) * Math.PI * 2;                /* nine past ten, as watches are always shown */
    const bezel = layer(0.33, 1.4); part(bezel, ring(1.17, 1.43, 0.15, 0.06), trim); const stud = disc(0.03, 0.05, 0.012); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; part(bezel, stud, steel, Math.sin(a) * 1.3, Math.cos(a) * 1.3, 0.07); };
    const top = layer(0.35, 1.95), glass = add(top, disc(1.14, 0.07, 0.03), new T.MeshPhysicalMaterial({ color: 0xdcecff, metalness: 0, roughness: 0.06, transparent: true, opacity: 0.05, depthWrite: false, envMapIntensity: 0.8 }));
    part(top, ring(1.115, 1.165, 0.09, 0.02), steel); glass.renderOrder = 2;
    const layers = [back, works, body, dial, hands, bezel, top];

    /* bracelet: links that wrap around a wrist, or lie flat while the watch is open */
    const L = 7, wide = plateOf(0.62, 0.3, 0.2, 0.07, 0.035), slim = plateOf(0.27, 0.3, 0.17, 0.06, 0.03), links = [];
    for (const s of [1, -1]) for (let i = 0; i < L; i++) { const g = new T.Group(); w.add(g); part(g, wide, i % 2 ? metal : strap); part(g, slim, strap, -0.46); part(g, slim, strap, 0.46); links.push({ g, s, i }); }

    /*            hero uses  conf build phone team faq  cta */
    const Open = [0,   1,    0,   0.16, 0,    0.1, 0,   0], Wire = [0, 0, 0, 1, 0, 0, 0, 0], Yaw = [-0.12, -0.72, 0.3, -0.35, 0.3, -0.3, 0.2, -0.12], Pit = [0.02, 0.3, 0.02, 0.22, 0.05, 0.16, 0.1, 0.02];
    const skins = [[0xf3f5f8, 0x2486ff, 0x8a95a3], [0x2486ff, 0xf3f5f8, 0x1d5fb8], [0x3b434e, 0xf3f5f8, 0x23282f]].map((s) => s.map((c) => new T.Color(c))), mixc = new T.Color();
    return { pitch: 0.1, reach: 2, update({ t, idx, kick, intro }) {
      const open = smooth(at(Open, idx)) * 1 + kick * 0.12 + (1 - intro) * 1.3, wire = smooth(at(Wire, idx) * 1.4 - 0.2);
      layers.forEach((g) => (g.position.z = g.userData.z + g.userData.out * open * 0.92));
      cogs.forEach((m) => (m.rotation.z = (t * 0.35 + idx * 1.6) * m.userData.v)); sh.rotation.z = -t * 0.105; small.rotation.z = -t * 0.4; crown.rotation.x = idx * 2;
      const bend = 1 - clamp(open) * 0.55, st = 0.29;
      for (const s of [1, -1]) { let y = 1.3, z = -0.05, a = 0.2; for (const l of links) { if (l.s !== s) continue; a += 0.235 * bend; y += Math.cos(a) * st; z -= Math.sin(a) * st; l.g.position.set(0, y * s, z); l.g.rotation.x = -a * s; } }
      /* finishes: silver → brand blue → graphite across the configurator section, then back */
      const f = clamp((idx - 1.45) / 1.1) * 2.999, k = Math.min(2, Math.floor(f)), n = Math.min(2, k + 1), m = smooth((f - k) * 2.2 - 1.2), home = smooth((idx - 2.75) * 3);
      [metal, trim, strap].forEach((mat, i) => { mixc.copy(skins[k][i]).lerp(skins[n][i], k === n ? 0 : m).lerp(own[i].c, home); mat.color.copy(mixc); });
      mats.forEach((mat, i) => { if (i > 2) mat.color.copy(own[i].c); if (wire > 0) mat.color.lerp(draft, wire); mat.metalness = mix(own[i].m, 0.2, wire); });
      line.opacity = wire * 0.9; wires.forEach((l) => (l.visible = wire > 0.01));
      w.rotation.set(at(Pit, idx), at(Yaw, idx) + Math.sin(t * 0.3) * 0.08 + (1 - intro) * 1.6, 0);
    } };
  };

  /* ================= service and city pages: one object each ================= */

  /* web development: a browser window whose page lifts off in layers */
  function browser() {
    const g = new T.Group(), W = 3.9, H = 2.7;
    add(g, slab(W, H, 0.2, 0.2, 0.06), graphite); add(g, slab(W - 0.14, H - 0.52, 0.05, 0.1, 0.015), ink, 0, -0.19, 0.1);
    [silver, silver, blue].forEach((m, i) => add(g, new T.CylinderGeometry(0.055, 0.055, 0.05, 28).rotateX(Math.PI / 2), m, -W / 2 + 0.24 + i * 0.17, H / 2 - 0.21, 0.11));
    add(g, slab(2.1, 0.16, 0.05, 0.07, 0.015), silver, 0.25, H / 2 - 0.21, 0.11);
    const parts = [
      [slab(1.55, 0.26, 0.09, 0.07), silver, -0.92, 0.55, 0.26], [slab(1.25, 0.12, 0.07, 0.05), graphite, -1.07, 0.24, 0.22], [slab(0.62, 0.24, 0.1, 0.08), blue, -1.38, -0.07, 0.32],
      [slab(1.5, 1.05, 0.1, 0.12), blue, 0.98, 0.18, 0.36],
      [slab(1.08, 0.62, 0.09, 0.1), silver, -1.2, -0.86, 0.24], [slab(1.08, 0.62, 0.09, 0.1), graphite, 0, -0.86, 0.24], [slab(1.08, 0.62, 0.09, 0.1), silver, 1.2, -0.86, 0.24]
    ].map(([geo, mat, x, y, z]) => [add(g, geo, mat, x, y, z), z]);
    return { g, pitch: 0.08, turn: 0.1, reach: 2.1, update({ t, open }) { parts.forEach(([m, z], i) => (m.position.z = z + open * (0.35 + (i % 4) * 0.22) + Math.sin(t * 0.8 + i * 1.1) * 0.015)); } };
  }

  /* design: the parts of an interface, floating in register over their layout grid */
  function kitOfParts() {
    const g = new T.Group(), sheet = add(g, slab(3.3, 3.3, 0.07, 0.2, 0.02), ink), bar = slab(3.3, 0.012, 0.012, 0.005, 0.002), post = slab(0.012, 3.3, 0.012, 0.005, 0.002);
    for (let i = 1; i < 6; i++) { add(g, bar, graphite, 0, -1.65 + i * 0.55, 0.045); add(g, post, graphite, -1.65 + i * 0.55, 0, 0.045); }
    const knob = new T.Group(); add(knob, slab(1.02, 0.5, 0.14, 0.24, 0.04), blue); const dot = add(knob, new T.SphereGeometry(0.19, 40, 28), silver, 0.24, 0, 0.1);
    const parts = [[knob, -0.96, 1.05, 0.3], [add(g, slab(1.4, 0.9, 0.12, 0.16), silver), 0.72, 0.95, 0.24], [add(g, new T.TorusGeometry(0.44, 0.1, touch ? 18 : 30, touch ? 56 : 96), blue), 0.98, -0.42, 0.42],
      [add(g, slab(1.7, 0.26, 0.1, 0.11), graphite), -0.62, 0.12, 0.26], [add(g, slab(1.7, 0.26, 0.1, 0.11), silver), -0.62, -0.32, 0.34], [add(g, slab(1.05, 0.4, 0.14, 0.18, 0.045), blue), -0.94, -1.08, 0.46], [add(g, slab(0.62, 0.62, 0.12, 0.14), graphite), 0.32, -1.16, 0.28]];
    g.add(knob); sheet.position.z = 0;
    return { g, pitch: 0.1, turn: -0.15, reach: 1.9, update({ t, open }) { dot.position.x = Math.sin(t * 0.6) > 0 ? mix(dot.position.x, 0.24, 0.12) : mix(dot.position.x, -0.24, 0.12); parts.forEach(([m, x, y, z], i) => m.position.set(x * (1 + open * 0.18), y * (1 + open * 0.18), z + open * (0.35 + (i % 3) * 0.32) + Math.sin(t * 0.7 + i * 1.3) * 0.02)); } };
  }

  /* cities: blocks that rise as you arrive. New York is a dense grid with setbacks; Miami is rounded towers on the water */
  function city(ny) {
    const g = new T.Group(), rnd = (i) => { const v = Math.sin(i * 127.1 + (ny ? 3.3 : 71.7)) * 43758.5453; return v - Math.floor(v); }, b0 = -1.35, list = [];
    add(g, slab(3.9, 3.9, 0.16, 0.3, 0.04).rotateX(-Math.PI / 2), graphite, 0, b0 - 0.1, 0);
    const lit = phys({ color: 0x2486ff, roughness: 0.2, metalness: 0, emissive: 0x2b8cff, emissiveIntensity: 0.35, clearcoat: 1 }), mats = [silver, graphite, lit];
    const box = slab(1, 1, 1, 0.1, 0.035).translate(0, 0.5, 0), tube = new T.LatheGeometry([[0.0001, 0], [0.5, 0], [0.5, 0.95], [0.47, 0.985], [0.42, 1], [0.0001, 1]].map(([x, y]) => new T.Vector2(x, y)), touch ? 40 : 72);
    if (ny) {
      for (let x = 0; x < 6; x++) for (let z = 0; z < 6; z++) {
        if ((x === 2 || x === 3) && z === 4) continue;                                       /* the park */
        const i = x * 6 + z, d = Math.hypot(x - 2.5, z - 2) / 3.6, h = 0.45 + (1 - d) * 1.5 * (0.45 + rnd(i)) , m = i % 7 === 3 ? 2 : i % 3 === 0 ? 1 : 0, px = (x - 2.5) * 0.6, pz = (z - 2.5) * 0.6;
        list.push([0, m, px, pz, 0.46, h, 0]); if (h > 1.05) { list.push([0, m, px, pz, 0.32, h * 0.28, h]); if (h > 1.5) list.push([0, m, px, pz, 0.18, h * 0.2, h * 1.28]); }
      }
      list.push([0, 0, -0.3, -0.3, 0.5, 1.9, 0], [0, 0, -0.3, -0.3, 0.36, 0.5, 1.9], [0, 0, -0.3, -0.3, 0.2, 0.34, 2.4], [1, 2, -0.3, -0.3, 0.045, 0.6, 2.74]);
      add(g, slab(1.06, 0.46, 0.05, 0.08, 0.015).rotateX(-Math.PI / 2), blue, 0, b0, 0.9);
    } else {
      const water = add(g, slab(1.35, 3.7, 0.08, 0.24, 0.025).rotateX(-Math.PI / 2), blue, 1.22, b0 + 0.01, 0); water.renderOrder = 0;
      [[-1.5, -1.3, 1.5], [-0.9, -1.4, 2.1], [-0.25, -1.25, 1.25], [-1.45, -0.6, 2.5], [-0.75, -0.65, 1.5], [-0.05, -0.45, 1.9], [-1.5, 0.15, 1.2], [-0.8, 0.1, 2.9], [-0.1, 0.35, 1.05], [-1.4, 0.85, 1.8], [-0.7, 0.9, 1.1], [-0.05, 1.1, 1.55], [-1.35, 1.5, 0.9], [-0.55, 1.55, 0.7]].forEach(([x, z, h], i) => {
        const round = i % 3 !== 1, w = 0.46 + rnd(i) * 0.1; list.push([round ? 1 : 0, i % 5 === 3 ? 2 : i % 4 === 2 ? 1 : 0, x, z, w, h, 0]);
        if (h > 1.4) for (let k = 1; k * 0.36 < h - 0.12; k++) list.push([round ? 1 : 0, 1, x, z, w * 1.07, 0.03, k * 0.36]);       /* balcony lines */
      });
      [[0.78, -1.3], [0.62, -0.1], [0.7, 0.75], [0.6, 1.6]].forEach(([x, z]) => list.push([1, 0, x, z, 0.12, 0.1, 0]));
      const sail = (s) => { const q = new T.Shape(); q.moveTo(0, 0); q.lineTo(0.3 * s, 0); q.lineTo(0, 0.62 * s); q.closePath(); return solid(q, 0.03, 0.008); }; [[1.35, -0.7, 1], [1.55, 0.7, 0.75]].forEach(([x, z, s]) => add(g, sail(s), silver, x, b0 + 0.09, z));
    }
    const sets = []; for (const k of [0, 1]) for (const m of [0, 1, 2]) { const L = list.filter((q) => q[0] === k && q[1] === m); if (L.length) sets.push([many(g, k ? tube : box, mats[m], L.length), L]); }
    return { g, pitch: 0.42, turn: ny ? -0.5 : 0.35, reach: 2.85, update({ t, open, rise }) {
      for (const [m, L] of sets) { L.forEach(([, , x, z, w, h, y], i) => { const late = clamp(rise * 1.7 - (Math.abs(x) + Math.abs(z)) * 0.2), q = smooth(late); put(m, i, x * (1 + open * 0.14), b0 + y * q * (1 + open * 0.12), z * (1 + open * 0.14), [w, Math.max(0.001, h * q * (1 + open * 0.12)), w]); }); m.instanceMatrix.needsUpdate = true; }
      lit.emissiveIntensity = 0.35 + Math.sin(t * 0.9) * 0.12;
    } };
  }

  /*  open/closed per section; the object keeps turning a little further with every one */
  const solo = (make, opens, swing = 0.5) => () => { const it = make(); group.add(it.g); return { pitch: 0.04, reach: it.reach || 2, update({ t, idx, kick, intro }) {
    it.update({ t, open: smooth(at(opens, idx)) + kick * 0.4 + (1 - intro) * 0.8, rise: intro }); it.g.rotation.set(it.pitch, it.turn + Math.sin(idx * 1.25) * swing + Math.sin(t * 0.32) * 0.07 + (1 - intro) * 1.4, 0);
  } }; };
  M.web = solo(browser, [0, 1, 0.1, 0.8, 0, 0.3, 0]);
  M.mobile = solo(phone, [0, 1, 0.1, 0.9, 0.2, 0, 0]);
  M.design = solo(kitOfParts, [0, 1, 0.2, 0.8, 0, 0.3, 0]);
  M.secure = solo(padlock, [0, 0.9, 0, 0.7, 0, 0, 0], 0.35);
  M.miami = solo(() => city(false), [0, 0.5, 0, 0.6, 0, 0, 0], 0.7);
  M.newyork = solo(() => city(true), [0, 0.5, 0, 0.6, 0, 0, 0], 0.7);

  return M;
};
