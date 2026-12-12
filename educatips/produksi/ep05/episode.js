// EP05 — Rome's Colosseum Had Numbered Gates and Tickets
// Main set: 1 unit = 4 m → Colosseum 189 × 156 m = ellipse semi-axes 23.6 (x, long axis) × 19.5 (z); height ≈ 48 m ≈ 12.1 u
//   (3 arcade storeys of 2.6 u + cornices, attic 8.34–11.9, top cornice to 12.1). 80 bays, equal arc length,
//   bay 0 on the +x axis; bays 0/20/40/60 = the 4 unnumbered axis entrances, the other 76 numbered I…LXXVI.
//   North = −z. Arena 10.8 × 6.4 u, 12 seating tiers in 4 zones. Ticket enlarged for legibility (maket licence).
// Cutaway set (travertine blocks + iron clamps) far away at (CX, 0, CZ): 1 unit = 0.5 m.
export default {
  sky: 'day',
  keywords: ['arena', 'gates...', 'tickets', 'Colosseum', 'Rome:', 'long,', 'spectators.', 'arches.', 'public.', 'ticket', 'arch', 'section,', 'class.', 'travertine', 'iron', 'clamps.', 'northern', 'still', 'Educatips'],
  sources: 'Britannica · World History Encyclopedia · Parco archeologico del Colosseo · the-colosseum.net · Interesting Engineering',
  init({ THREE, L, stage, W }) {
    const { B, V } = L; const S = stage.scene; const o = this.o = {}; this.THREE = THREE; this.L = L;
    stage.setFog(180, 900);
    const A = 23.6, BZ = 19.5, NB = 80, D = .9; this.D = D;
    const STONE = 0xe9dcbc, STONE2 = 0xdccca6, CORN = 0xd2bf93, DARK = 0x5e5040;

    // ---- arc-length table of the ellipse
    const NS = 4000, th = [], acc = [0];
    for (let i = 0; i <= NS; i++) th.push(i / NS * Math.PI * 2);
    for (let i = 1; i <= NS; i++) { const a = th[i - 1], b = th[i]; acc.push(acc[i - 1] + Math.hypot(A * (Math.cos(b) - Math.cos(a)), BZ * (Math.sin(b) - Math.sin(a)))); }
    const PER = acc[NS]; this.PER = PER;
    const ell = (s) => {
      s = ((s % PER) + PER) % PER; let lo = 0, hi = NS; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (acc[m] <= s) lo = m; else hi = m; }
      const f = (s - acc[lo]) / (acc[hi] - acc[lo]), t = th[lo] + (th[hi] - th[lo]) * f;
      const T = V(-A * Math.sin(t), 0, BZ * Math.cos(t)).normalize(), n = V(BZ * Math.cos(t), 0, A * Math.sin(t)).normalize();
      return { p: V(A * Math.cos(t), 0, BZ * Math.sin(t)), T, n };
    };
    // point at (fractional) bay index i, `out` units outward from the wall centre line, height y
    const bay = this.bay = (i, out = 0, y = 0) => { const e = ell(i / NB * PER); return V(e.p.x + e.n.x * out, y, e.p.z + e.n.z * out); };
    const basis = (i, out = 0, y = 0, facing = false) => {   // facing=true → local +z points outward
      const e = ell(i / NB * PER); const X = facing ? e.T.clone().negate() : e.T.clone(), Y = V(0, 1, 0), Z = facing ? e.n.clone() : e.n.clone().negate();
      return new THREE.Matrix4().makeBasis(X, Y, Z).setPosition(e.p.x + e.n.x * out, y, e.p.z + e.n.z * out);
    };
    this.basis = basis;
    const BW = PER / NB * 1.035;
    const inst = (geo, material, n, shadow = true) => { const m = new THREE.InstancedMesh(geo, material, n); m.castShadow = m.receiveShadow = shadow; S.add(m); return m; };

    // ---- surroundings: elliptical piazza, roads, trees, low city
    const pz = L.cyl(1, 1, .14, 0xeadfc6, 0, 0, 0, 72); pz.scale.set(35, 1, 30); S.add(pz);
    S.add(L.box(240, .1, 7, 0xd9d0bd, 0, 0, 37)); S.add(L.box(7, .1, 240, 0xd9d0bd, -44, 0, 0));
    const city = B.city({ inner: 52, outer: 200, count: 420, seed: 7, maxH: 6, colors: [0xead9bf, 0xe3c9a4, 0xdcc6a8, 0xefe2cb] });
    city.children.slice().forEach(m => { const { x, z } = m.position; if (Math.abs(z - 37) < 6 || Math.abs(x + 44) < 6) city.remove(m); });
    S.add(city);
    o.trees = new THREE.Group(); S.add(o.trees);
    for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + .1; const tr = L.group(L.cyl(.14, .2, 1.4, 0x8a6a45), L.mesh(new THREE.SphereGeometry(1.1, 10, 8), L.mat(0x7d9c5f), 0, 2.2, 0)); tr.position.set(Math.cos(a) * 32.5, 0, Math.sin(a) * 27.5); o.trees.add(tr); }

    // ---- facade: arcade panels (arched opening extruded), cornices, engaged columns, attic
    const archShape = (w, h, r, y0, ys) => {
      const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.lineTo(-w / 2, 0);
      const hole = new THREE.Path(); hole.moveTo(-r, y0); hole.lineTo(r, y0); hole.lineTo(r, ys); hole.absarc(0, ys, r, 0, Math.PI, false); hole.lineTo(-r, y0);
      s.holes.push(hole); return s;
    };
    const LH = 2.6, CH = .18; const LV = [0, LH + CH, 2 * (LH + CH)]; this.LV = LV;
    const panelMat = L.mat(STONE, { roughness: .85 });
    const g1 = new THREE.ExtrudeGeometry(archShape(BW, LH, .5, 0, 1.43), { depth: D, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, -D / 2);
    const g2 = new THREE.ExtrudeGeometry(archShape(BW, LH, .48, .42, 1.5), { depth: D, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, -D / 2);
    const P1 = inst(g1, panelMat, NB), P2 = inst(g2, panelMat, NB * 2);
    const cor = inst(new THREE.BoxGeometry(BW, CH, D + .3).translate(0, CH / 2, 0), L.mat(CORN), NB * 4);
    const col = inst(new THREE.CylinderGeometry(.16, .16, LH, 10).translate(0, LH / 2, 0), L.mat(STONE2), NB * 3);
    const attY = 3 * (LH + CH), attH = 3.56;
    const att = inst(new THREE.BoxGeometry(BW, attH, D).translate(0, attH / 2, 0), panelMat, NB);
    const pil = inst(new THREE.BoxGeometry(.3, attH, .14).translate(0, attH / 2, 0), L.mat(STONE2), NB);
    const win = inst(new THREE.BoxGeometry(.42, .7, .06), L.mat(DARK), NB / 2, false);
    const M = new THREE.Matrix4(), M2 = new THREE.Matrix4();
    for (let i = 0; i < NB; i++) {
      P1.setMatrixAt(i, basis(i, 0, 0));
      P2.setMatrixAt(i * 2, basis(i, 0, LV[1])); P2.setMatrixAt(i * 2 + 1, basis(i, 0, LV[2]));
      for (let k = 0; k < 3; k++) { cor.setMatrixAt(i * 4 + k, basis(i, 0, LV[k] + LH)); col.setMatrixAt(i * 3 + k, basis(i + .5, D / 2 + .1, LV[k])); }
      cor.setMatrixAt(i * 4 + 3, basis(i, 0, attY + attH));
      att.setMatrixAt(i, basis(i, 0, attY)); pil.setMatrixAt(i, basis(i + .5, D / 2 + .05, attY));
      if (i % 2 === 0) win.setMatrixAt(i / 2, basis(i, D / 2 + .02, attY + 1.55));
    }
    // corridor floors + top walkway between the outer wall and the seating
    const ring = (ao, bo, ai, bi, y0, y1, color) => {
      const s = new THREE.Shape(); s.absellipse(0, 0, ao, bo, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absellipse(0, 0, ai, bi, 0, Math.PI * 2, true); s.holes.push(h);
      const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 120 }).rotateX(-Math.PI / 2).translate(0, y0, 0);
      const m = new THREE.Mesh(g, typeof color === 'object' ? color : L.mat(color)); m.castShadow = m.receiveShadow = true; S.add(m); return m;
    };
    const IA = 21.6, IB = 17.5;
    ring(A - D / 2 + .05, BZ - D / 2 + .05, IA, IB, LV[1] - .02, LV[1], 0xcdbb98);
    ring(A - D / 2 + .05, BZ - D / 2 + .05, IA, IB, LV[2] - .02, LV[2], 0xcdbb98);
    ring(A - D / 2 + .05, BZ - D / 2 + .05, IA, IB, 7.55, attY, 0xd8c7a2);
    ring(IA, IB, IA - .35, IB - .35, 0, 8.0, 0xd8c7a2);   // inner wall of the top gallery
    // seating: 12 stepped tiers, 4 zones (3 tiers each)
    const AR = 10.8, BR = 6.4, NT = 12, dA = (IA - .35 - AR) / NT, dB = (IB - .35 - BR) / NT;
    o.tierMat = []; this.tierY = []; this.tierBase = [];
    for (let k = 0; k < NT; k++) {
      const base = new THREE.Color(k % 2 ? 0xe4d6b6 : 0xd9c9a5); this.tierBase.push(base);
      const m = new THREE.MeshStandardMaterial({ color: base.clone(), roughness: .9 }); o.tierMat.push(m);
      const y = 2.1 + k * .48; this.tierY.push(y);
      ring(AR + (k + 1) * dA, BR + (k + 1) * dB, AR + k * dA, BR + k * dB, 0, y, m);
    }
    const sand = L.cyl(1, 1, .5, 0xd8b98a, 0, 0, 0, 64); sand.scale.set(AR, 1, BR); S.add(sand);
    // spectators (instanced), filled bottom → top
    const specs = [];
    for (let k = 0; k < NT; k++) for (let r = 0; r < 2; r++) {
      const fa = AR + (k + .3 + r * .45) * dA, fb = BR + (k + .3 + r * .45) * dB; const per = Math.PI * (3 * (fa + fb) - Math.sqrt((3 * fa + fb) * (fa + 3 * fb)));
      const n = Math.floor(per / .5);
      for (let j = 0; j < n; j++) { const a = (j + r * .5) / n * Math.PI * 2; specs.push({ k, x: fa * Math.cos(a), z: fb * Math.sin(a), y: this.tierY[k], key: k + L.rnd(specs.length * 1.7 + 3) * .95 }); }
    }
    specs.sort((p, q) => p.key - q.key);
    o.spec = new THREE.InstancedMesh(new THREE.BoxGeometry(.2, .34, .2).translate(0, .17, 0), new THREE.MeshStandardMaterial({ roughness: .8 }), specs.length);
    const pal = [0xf4f1ea, 0xc8643b, 0x2d4a7a, 0xe0b04a, 0x8a5a9a, 0xf0e3c8, 0x6f8f4f];
    specs.forEach((p, i) => { M.makeTranslation(p.x, p.y, p.z); o.spec.setMatrixAt(i, M); o.spec.setColorAt(i, new THREE.Color(pal[Math.floor(L.rnd(i * 3.3) * pal.length)])); });
    o.spec.count = 0; o.spec.frustumCulled = false; S.add(o.spec); this.NSPEC = specs.length;

    // ground-floor arch fills (gold = lit, navy = unnumbered)
    const fs = new THREE.Shape(); fs.moveTo(-.5, 0); fs.lineTo(.5, 0); fs.lineTo(.5, 1.43); fs.absarc(0, 1.43, .5, 0, Math.PI, false); fs.lineTo(-.5, 0);
    o.fill = new THREE.InstancedMesh(new THREE.ShapeGeometry(fs, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }), NB);
    this.fillM = []; for (let i = 0; i < NB; i++) { const m = basis(i, D / 2 - .12, .02); this.fillM.push(m); o.fill.setMatrixAt(i, m); o.fill.setColorAt(i, new THREE.Color(0xffc94d)); }
    o.fill.frustumCulled = false; S.add(o.fill); this.ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
    this.cGold = new THREE.Color(0xffc94d); this.cNavy = new THREE.Color(0x1f2f62);

    // roman numerals above the 76 public arches
    const roman = (n) => { const v = [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [k, c] of v) while (n >= k) { s += c; n -= k; } return s; };
    this.num = i => (i % 20 === 0 ? 0 : i - Math.floor(i / 20));
    o.rn = [];
    for (let i = 0; i < NB; i++) {
      const n = this.num(i); if (!n) { o.rn.push(null); continue; }
      const c = document.createElement('canvas'); c.width = 256; c.height = 88; const g = c.getContext('2d');
      g.font = 'bold 66px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.lineWidth = 9; g.strokeStyle = '#5a3a0c'; g.strokeText(roman(n), 128, 48);
      const gr = g.createLinearGradient(0, 14, 0, 80); gr.addColorStop(0, '#fff1bf'); gr.addColorStop(.5, '#f5c65a'); gr.addColorStop(1, '#c98d1c'); g.fillStyle = gr; g.fillText(roman(n), 128, 48);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.12, .385), new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: .05 }));
      m.matrixAutoUpdate = false; m.matrix.copy(basis(i, D / 2 + .015, 2.27, true)); S.add(m); o.rn.push(m);
    }
    this.rnDim = new THREE.Color(0x7c705a); this.rnLit = new THREE.Color(0xffffff);

    // ticket (plain gold slip)
    o.ticket = L.group(L.mesh(new THREE.BoxGeometry(.9, .44, .05), L.GOLD()), L.mesh(new THREE.BoxGeometry(.03, .38, .06), L.mat(0xb8801c), .22, 0, 0));
    S.add(o.ticket);
    // 189 m measuring line along the long axis, in front of the south facade
    const G = L.GOLD();
    o.mBar = L.mesh(new THREE.BoxGeometry(1, .35, .35), G, 0, .45, BZ + 4.2, false); S.add(o.mBar);
    o.mTk = [-1, 1].map(s => { const m = L.mesh(new THREE.BoxGeometry(.35, 3.2, .35), G, s * A, 1.6, BZ + 4.2, false); S.add(m); return m; });
    o.mGd = [-1, 1].map(s => { const m = L.mesh(new THREE.BoxGeometry(.18, .18, 4.6), G, s * A, .3, BZ + 2.0, false); S.add(m); return m; });

    // ================= CUTAWAY SET: travertine blocks + iron clamps (1 u = 0.5 m) =================
    const CX = this.CX = 700, CZ = this.CZ = 700; const C = new THREE.Group(); C.position.set(CX, 0, CZ); S.add(C);
    C.add(L.box(16, .3, 7, 0xcfc2a6, 0, 0, 0));
    const bh = 1.2, bl = 2.4, WW = 9.6, y0 = .3; o.blocks = []; o.clamps = [];
    o.back = L.mesh(new THREE.BoxGeometry(WW - .2, 1, 1.3).translate(0, .5, 0), L.mat(0x3f352b), 0, y0, 0); C.add(o.back); this.BH = bh;
    const tones = [0xe6d9bb, 0xdccdaa, 0xebe0c6, 0xd8c8a2];
    for (let k = 0; k < 6; k++) {
      let x0 = -WW / 2 - (k % 2 ? bl / 2 : 0); const joints = [];
      while (x0 < WW / 2 - .01) {
        const xa = Math.max(x0, -WW / 2), xb = Math.min(x0 + bl, WW / 2);
        if (xb - xa > .3) { const b = L.box(xb - xa - .07, bh - .07, 1.6, tones[(k * 3 + o.blocks.length) % 4], (xa + xb) / 2, y0 + k * bh + .035, 0); C.add(b); o.blocks.push({ m: b, k, y: b.position.y, ord: k * 5 + o.blocks.length % 5 }); }
        if (xb < WW / 2 - .01) joints.push(xb); x0 += bl;
      }
      joints.forEach(jx => {
        const cl = L.group(L.mesh(new THREE.BoxGeometry(.8, .13, .09), L.mat(0x6a6e78, { metalness: .45, roughness: .4 }), 0, 0, 0),
          ...[-1, 1].map(s => L.mesh(new THREE.BoxGeometry(.13, .34, .09), L.mat(0x6a6e78, { metalness: .45, roughness: .4 }), s * .335, -.2, 0)));
        cl.position.set(jx, y0 + (k + 1) * bh - .26, .85); C.add(cl); o.clamps.push({ g: cl, k, x: jx });
      });
    }
    // hero clamp: course 3 joint nearest the centre
    let hero = null; o.clamps.forEach(c => { if (c.k === 3 && (!hero || Math.abs(c.x) < Math.abs(hero.x))) hero = c; });
    this.hero = hero; o.clamps.sort((p, q) => Math.hypot(p.x - hero.x, (p.k - hero.k) * 1.2) - Math.hypot(q.x - hero.x, (q.k - hero.k) * 1.2));
    const man = B.person(0x2d4a7a, 3.6); man.position.set(6.2, .3, 1.6); C.add(man);

    // ---- anchors
    const T = this.T = {};
    T.n2000 = W.at('2,000'); T.and1 = W.at('and'); T.s2 = W.at('This', 0, W.at('match')); T.colos = W.at('Colosseum'); T.n189 = W.at('189');
    T.s3 = W.at('built'); T.n50k = W.at('50,000'); T.s4 = W.at('Around'); T.n80 = W.at('80');
    T.s5 = W.at('Of'); T.n76 = W.at('76'); T.numbered = W.at('numbered', 0, T.s5);
    T.s6 = W.at('Your'); T.arch = W.at('arch', 0, T.s6); T.inside = W.at('Inside'); T.section = W.at('section'); T.assigned = W.at('assigned');
    T.s7 = W.at('Holding'); T.n100k = W.at('100,000'); T.s8 = W.at('and', 0, W.at('stone')); T.n300 = W.at('300');
    T.s9 = W.at('Look'); T.northern = W.at('northern'); T.some = W.at('some'); T.end = W.at('Follow');
  },
  duration({ W }) { return W.end + 1.4; },
  cuts() { const T = this.T; return [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.end]; },
  frame(t, { L, stage, OV }) {
    const { V, lerpV, eio, eo, eback, span } = L; const cam = stage.cam; const o = this.o, T = this.T, bay = this.bay;
    const lerp = (a, b, k) => a + (b - a) * k; const CX = this.CX, CZ = this.CZ;
    // ---- defaults
    cam.fov = 38; stage.sun.color.set(0xfff1dc); stage.sun.intensity = 3.0;
    o.ticket.visible = false; o.spec.count = 0; o.trees.visible = t >= T.s2 && t < T.s3;
    o.mBar.visible = false; o.mTk.forEach(m => m.visible = false); o.mGd.forEach(m => m.visible = false);
    o.tierMat.forEach((m, k) => m.color.copy(this.tierBase[k]));
    const lit = new Array(80).fill(0);           // numeral brightness 0..1
    const fill = new Array(80).fill(0);          // 0 none, 1 gold, 2 navy
    const fillS = new Array(80).fill(1);
    o.blocks.forEach(b => b.m.position.y = b.y); o.back.scale.y = 6 * this.BH - .1;
    o.clamps.forEach(c => { c.g.visible = false; c.g.scale.setScalar(1); });
    const sun = (dir, f, s) => stage.setSun(dir, f, s);
    const sunN = V(-.3, .8, -1), sunS = V(.55, .9, .8);

    if (t < T.s2) {                                    // S1 close-up: north arcade, numerals light up; ticket at LII
      sun(sunN, bay(52, 0, 3), 16);
      for (let i = 41; i < 80; i++) lit[i] = .35;
      const nLit = 45 + 9.5 * span(t, .25, T.and1 - .2);
      for (let i = 45; i < 80; i++) if (i <= nLit) lit[i] = Math.min(1, (nLit - i) * 2.5);
      if (t < T.and1) {
        const u = span(t, 0, T.and1);
        cam.position.copy(lerpV(bay(48.6, 7.2, 1.5), bay(51.6, 6.4, 1.6), eio(u))); cam.lookAt(lerpV(bay(51, 0, 3.0), bay(53.6, 0, 2.9), eio(u))); cam.fov = 42;
      } else {
        const u = span(t, T.and1, T.s2);
        cam.position.copy(lerpV(bay(51.6, 6.4, 1.6), bay(53.85, 6.2, 1.55), eio(span(t, T.and1, T.and1 + 1.4)))); cam.lookAt(lerpV(bay(53.6, 0, 2.9), bay(54, 1.75, 1.6), eio(span(t, T.and1, T.and1 + 1.4)))); cam.fov = 42;
        const k = span(t, T.and1, T.and1 + .45); o.ticket.visible = k > 0; o.ticket.scale.setScalar(Math.max(.001, eback(k)));
        o.ticket.position.copy(bay(54, 1.75, 1.25 + .05 * Math.sin(t * 3))); o.ticket.rotation.set(.12, t * 1.6, 0);
        lit[54] = 1; fill[54] = 1; fillS[54] = eo(span(t, T.and1 + .1, T.and1 + .5));
        OV.tag(t, T.and1 + .05, T.s2 - .05, 'NUMBERED TICKETS');
      }
      OV.num(t, T.n2000 - .1, T.and1 - .05, { to: 2000, dur: .9 }, 'YEARS AGO');
    } else if (t < T.s3) {                             // S2 wide: whole amphitheatre, rise + orbit, 189 m line
      const u = span(t, T.s2, T.s3); sun(sunS, V(0, 4, 4), 46);
      const az = lerp(40, 27, eio(u)) * Math.PI / 180, R = lerp(132, 120, eio(u)), h = lerp(30, 46, eio(u));
      cam.position.set(R * Math.sin(az), h, R * Math.cos(az)); cam.lookAt(V(0, lerp(1, -1, u), 2));
      const k = span(t, T.n189 - .1, T.n189 + 1.1); o.mBar.visible = k > 0; o.mBar.scale.x = Math.max(.001, 47.2 * eo(k));
      o.mTk.forEach(m => m.visible = k > .9); o.mGd.forEach(m => m.visible = k > .9);
      OV.tag(t, T.colos, T.s3 - .05, 'COLOSSEUM · ROME');
      OV.num(t, T.n189 - .05, T.s3 - .05, { to: 189, dur: 1.0, suffix: ' M' }, 'LONG');
    } else if (t < T.s4) {                             // S3 medium from above the stands: spectators fill up
      const u = span(t, T.s3, T.s4); sun(V(.3, 1, .7), V(0, 3, -2), 26);
      cam.position.copy(lerpV(V(-6, 31, 27), V(4, 29, 24), eio(u))); cam.lookAt(V(0, 2, -4));
      o.spec.count = Math.floor(this.NSPEC * eio(span(t, T.s3 + .1, T.s4 - .35)));
      OV.num(t, T.n50k - .1, T.s4 - .05, { to: 50000, dur: 1.1 }, 'SPECTATORS');
    } else if (t < T.s5) {                             // S4 low orbit: 80 arches light up around the ring
      const u = span(t, T.s4, T.s5); sun(sunS, V(4, 4, 12), 34);
      const az = lerp(14, 52, eio(u)) * Math.PI / 180, R = lerp(74, 68, eio(u)), h = lerp(12, 9, eio(u));
      cam.position.set(R * Math.sin(az), h, R * Math.cos(az)); cam.lookAt(V(lerp(2, 6, u), 4.2, lerp(6, 4, u)));
      const n = 80 * eio(span(t, T.n80 - .35, T.s5 - .3)), i0 = 15;
      for (let i = 0; i < 80; i++) { const d = Math.min((i - i0 + 80) % 80, (i0 - i + 80) % 80); if (d * 2 <= n) { fill[i] = 1; fillS[i] = eo(Math.min(1, (n - d * 2) / 3)); } }
      OV.num(t, T.n80 - .1, T.s5 - .05, '80', 'ENTRANCE ARCHES');
    } else if (t < T.s6) {                             // S5 medium: 76 public (gold + numbered), 4 axis gates navy
      const u = span(t, T.s5, T.s6); sun(V(.8, .9, .7), V(12, 3, 10), 26);
      cam.position.copy(lerpV(bay(21.6, 25, 5.5), bay(18.6, 23, 4.8), eio(u))); cam.lookAt(lerpV(bay(20.6, 0, 3.6), bay(19.6, 0, 3.6), eio(u)));
      const k = span(t, T.n76 - .05, T.n76 + .35);
      for (let i = 0; i < 80; i++) { if (i % 20 === 0) { fill[i] = k > 0 ? 2 : 1; fillS[i] = k > 0 ? .6 + .4 * eback(k) : 1; } else { fill[i] = 1; lit[i] = span(t, T.n76 - .05, T.n76 + .6); } }
      OV.num(t, T.n76 - .1, T.s6 - .05, '76', 'PUBLIC GATES');
      OV.tag(t, T.numbered, T.s6 - .05, '4 FOR VIPS & PERFORMERS');
    } else if (t < T.s7) {                             // S6 ticket → arch XIV → crane over the wall → seating zones
      sun(sunS, V(6, 5, 10), 30); const TB = 14;
      lit[TB] = span(t, T.arch - .3, T.arch + .2);
      if (t < T.inside) {
        const u = eio(span(t, T.s6, T.inside));
        cam.position.copy(lerpV(bay(TB, 16, 3.4), bay(TB, 5.2, 1.8), u)); cam.lookAt(lerpV(bay(TB, 0, 2.2), bay(TB, 0, 1.9), u));
        const k = eio(span(t, T.s6 + .05, T.arch + .1));
        o.ticket.visible = true; o.ticket.scale.setScalar(1); o.ticket.position.copy(lerpV(bay(TB, 14.5, 2.9), bay(TB, 1.6, 1.3), k));
        o.ticket.position.y += Math.sin(k * Math.PI) * 1.2; o.ticket.rotation.set(.15, Math.PI * .5 + k * Math.PI * 3, 0);
        fill[TB] = t > T.arch ? 1 : 0; fillS[TB] = eo(span(t, T.arch, T.arch + .4));
      } else {
        const a = eio(span(t, T.inside, T.inside + 1.6)), b = eio(span(t, T.inside + 1.3, T.s7 - .3));
        const p0 = bay(TB, 5.2, 1.8), p1 = bay(TB, 9, 16), p2 = V(4, 37, 31);
        cam.position.copy(b > 0 ? lerpV(p1, p2, b) : lerpV(p0, p1, a));
        const l0 = bay(TB, 0, 1.9), l1 = bay(TB, -6, 9), l2 = V(0, 1, -3);
        cam.lookAt(b > 0 ? lerpV(l1, l2, b) : lerpV(l0, l1, a));
        fill[TB] = 1; o.ticket.visible = t < T.inside + .6; o.ticket.position.copy(bay(TB, 1.6, 1.3)); o.ticket.scale.setScalar(Math.max(.001, 1 - span(t, T.inside, T.inside + .6)));
        const ZC = [0xf2c14e, 0xe08a55, 0x7fa9d1, 0x9cbf7e];
        for (let z = 0; z < 4; z++) { const kz = eo(span(t, T.section - .3 + z * .42, T.section + z * .42 + .1)); for (let j = 0; j < 3; j++) o.tierMat[z * 3 + j].color.copy(this.tierBase[z * 3 + j]).lerp(new this.THREE.Color(ZC[z]), kz); }
      }
      OV.tag(t, T.s6 + .2, T.assigned - .1, 'TICKET → ARCH → SECTION');
      OV.tag(t, T.assigned, T.s7 - .05, 'SEATS BY SOCIAL CLASS');
    } else if (t < T.s8) {                             // S7 cutaway: travertine blocks stack, dolly back
      const u = span(t, T.s7, T.s8); sun(V(.55, .8, 1), V(CX, 3.5, CZ), 12);
      cam.position.copy(lerpV(V(CX + 3.2, 4.6, CZ + 17), V(CX + 5.6, 5.2, CZ + 24.5), eio(u))); cam.lookAt(V(CX + .2, 3.4, CZ));
      o.blocks.forEach(b => { const k = span(t, T.s7 + b.ord * .045, T.s7 + b.ord * .045 + .4); b.m.position.y = b.y + 5 * (1 - eo(k)); b.m.visible = k > 0 || t > T.s7 + 2.5; });
      let top = 0; for (let k = 0; k < 6; k++) { if (o.blocks.filter(b => b.k === k).every(b => b.m.position.y - b.y < .02)) top = k + 1; else break; }
      o.back.scale.y = Math.max(.001, top * this.BH - .1);
      OV.num(t, T.n100k - .1, T.s8 - .05, '100,000 M³', 'OF TRAVERTINE');
    } else if (t < T.s9) {                             // S8 close-up: iron clamps pop across the joints
      const u = span(t, T.s8, T.s9); const h = this.hero; const hy = .3 + (h.k + 1) * 1.2 - .26;
      sun(V(.5, .8, 1), V(CX + h.x, hy, CZ), 8);
      cam.position.copy(lerpV(V(CX + h.x + .9, hy + .45, CZ + 3.6), V(CX + h.x + 1.8, hy + .9, CZ + 7.2), eio(u))); cam.lookAt(V(CX + h.x + .1, hy - .15, CZ + .8));
      o.blocks.forEach(b => b.m.visible = true);
      o.clamps.forEach((c, j) => { const t0 = j === 0 ? T.n300 - .05 : T.n300 + .55 + j * .07; const k = span(t, t0, t0 + .35); c.g.visible = k > 0; c.g.scale.setScalar(Math.max(.001, eback(k))); });
      OV.num(t, T.n300 - .1, T.s9 - .05, { to: 300, dur: .8 }, 'TONNES OF IRON CLAMPS');
    } else {                                           // S9 north facade in warm light: numerals still there
      const tt = Math.min(t, T.end); const u = span(tt, T.s9, T.end);
      stage.sun.color.set(0xffbf80); stage.sun.intensity = 3.3; sun(V(-.75, .45, -1), bay(52, 0, 4), 26);
      cam.position.copy(lerpV(bay(50.5, 36, 5.2), bay(51.5, 28, 4.6), eio(u))); cam.lookAt(lerpV(bay(52.5, 0, 4.8), bay(52.5, 0, 4.2), eio(u)));
      for (let i = 41; i < 80; i++) if (this.num(i)) lit[i] = .35;
      for (let i = 46; i <= 60; i++) if (this.num(i)) { const k = span(tt, T.northern + (i - 46) * .09, T.northern + (i - 46) * .09 + .4); lit[i] = .35 + .65 * k * (.8 + .2 * Math.sin(t * 4 + i)); }
      OV.tag(t, T.northern, T.end - .05, 'STILL VISIBLE TODAY');
      OV.endcard(t, T.end); OV.hideCaptionsFrom(T.end + .45);
    }
    if (t < T.s7 || t >= T.s9) o.blocks.forEach(b => b.m.visible = true);
    // apply numerals + arch fills
    o.rn.forEach((m, i) => { if (m) m.material.color.copy(this.rnDim).lerp(this.rnLit, Math.max(0, Math.min(1, lit[i]))); });
    const M = new this.THREE.Matrix4(), Sc = new this.THREE.Matrix4();
    for (let i = 0; i < 80; i++) {
      if (!fill[i] || fillS[i] <= .001) o.fill.setMatrixAt(i, this.ZERO);
      else { Sc.makeScale(fillS[i], fillS[i], 1); M.copy(this.fillM[i]).multiply(Sc); o.fill.setMatrixAt(i, M); }
      o.fill.setColorAt(i, fill[i] === 2 ? this.cNavy : this.cGold);
    }
    o.fill.instanceMatrix.needsUpdate = true; o.fill.instanceColor.needsUpdate = true;
  },
};
