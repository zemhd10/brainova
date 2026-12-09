// EP02 — 2.3 Million Blocks and Not a Single Crane (Great Pyramid of Giza)
// Scale (main set): 1 unit = 20 m  → base 230 m = 11.5 u (half 5.75), height 146 m = 7.3 u, pitch 105×68 m = 5.2×3.4 u.
// Insert set (block vs car, shot 5) sits far away at INS and uses its own prop scale: 1 unit = 1 m.
export default {
  sky: 'desert',
  keywords: ['crane.', 'Great', 'Pyramid', 'Giza.', 'seven', 'football', 'two', 'half', 'tonnes,', 'car.', 'twenty', 'crew?', 'tallest', 'Educatips'],
  sources: 'Britannica · National Geographic · World History Encyclopedia · Mental Floss',
  init({ THREE, L, stage, W }) {
    const { B, V } = L; const S = stage.scene; const o = this.o = {}; this.L = L; this.stage = stage;
    const HALF = 5.75, HGT = 7.3, NL = 44; this.HALF = HALF; this.HGT = HGT;
    stage.setFog(140, 900);

    // ---- stone-course texture (one course per layer, staggered joints)
    const sc = document.createElement('canvas'); sc.width = 256; sc.height = 32; const g = sc.getContext('2d');
    for (let k = 0; k < 8; k++) { const v = Math.floor(L.rnd(k + 3) * 22); g.fillStyle = `rgb(${222 - v},${190 - v},${132 - v})`; g.fillRect(k * 32, 0, 32, 32); }
    g.fillStyle = 'rgba(120,84,40,.55)'; for (let k = 0; k < 8; k++) g.fillRect(k * 32, 0, 2, 32);
    g.fillStyle = 'rgba(255,240,205,.45)'; g.fillRect(0, 0, 256, 3);
    g.fillStyle = 'rgba(110,76,36,.5)'; g.fillRect(0, 29, 256, 3);
    const baseTex = new THREE.CanvasTexture(sc); baseTex.colorSpace = THREE.SRGBColorSpace; baseTex.wrapS = baseTex.wrapT = THREE.RepeatWrapping;

    // ---- the pyramid: NL stepped courses
    o.pyr = new THREE.Group(); o.layers = [];
    const LH = HGT / NL; this.LH = LH;
    for (let i = 0; i < NL; i++) {
      const h = HALF * (1 - (i + .5) / NL) + .06;
      const tx = baseTex.clone(); tx.needsUpdate = true; tx.repeat.set(Math.max(1, 2 * h / 2.2), 1); tx.offset.x = L.rnd(i * 5 + 1);
      const tint = new THREE.Color(0xffffff).lerp(new THREE.Color(0xf0dcc0), L.rnd(i * 9 + 2) * .6);
      const m = L.box(2 * h, LH, 2 * h, L.mat(tint.getHex(), { map: tx }), 0, i * LH, 0);
      o.pyr.add(m); o.layers.push(m);
    }
    S.add(o.pyr);

    // ---- desert surroundings: low dunes, a strip of palms far off (Nile side), small mastaba blocks
    for (let i = 0; i < 14; i++) {
      const a = L.rnd(i * 7 + 4) * Math.PI * 2, r = 70 + L.rnd(i * 3 + 9) * 120;
      const d = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10), L.mat(0xe0bd85)); d.scale.set(14 + L.rnd(i) * 18, 2 + L.rnd(i + 1) * 3, 10 + L.rnd(i + 2) * 12);
      d.position.set(Math.cos(a) * r, -0.6, Math.sin(a) * r); d.receiveShadow = true; S.add(d);
    }
    for (let i = 0; i < 26; i++) { const p = B.palm(1.3 + L.rnd(i * 2) * .6); p.position.set(-60 + i * 4.6 + L.rnd(i) * 2, 0, -70 - L.rnd(i * 4) * 6); S.add(p); }

    // ---- gold measuring line (146 m), left of the pyramid
    o.meas = B.measure(HGT, .01); o.meas.position.set(-HALF - 1.6, 0, 1.2); S.add(o.meas);

    // ---- gold base outline (230 m each side)
    o.outline = new THREE.Group(); const G = L.GOLD();
    [[0, HALF + .25, 2 * HALF + .8, .3], [0, -HALF - .25, 2 * HALF + .8, .3], [HALF + .25, 0, .3, 2 * HALF + .8], [-HALF - .25, 0, .3, 2 * HALF + .8]].forEach(([x, z, w, d]) => o.outline.add(L.box(w, .12, d, G, x, 0, z)));
    S.add(o.outline);

    // ---- 7 football pitches in front of the pyramid (rotated: 5.2 along x, 3.4 along z), 2 cols × 4 rows minus one
    o.pitches = [];
    const slots = [[-2.75, 9.4], [2.75, 9.4], [-2.75, 13.2], [2.75, 13.2], [-2.75, 17.0], [2.75, 17.0], [-2.75, 20.8]];
    slots.forEach(([x, z]) => { const p = B.pitch(3.4, 5.2); p.rotation.y = Math.PI / 2; p.position.set(x, .02, z); S.add(p); o.pitches.push(p); });

    // ---- construction ramp + teams of workers hauling blocks (shot 7). Figures exaggerated in size (maket).
    o.build = new THREE.Group(); S.add(o.build);
    const RTOP = 5.0, RZ0 = 24, RZ1 = HALF * (1 - RTOP / HGT) + .25; // ramp from (0,0,RZ0) to (0,RTOP,RZ1)
    const rlen = Math.hypot(RZ0 - RZ1, RTOP), rang = Math.atan2(RTOP, RZ0 - RZ1);
    const ramp = L.box(1.9, .3, rlen, 0xc9a56a, 0, 0, 0); ramp.geometry.translate(0, -.15, 0);
    const rh = new THREE.Group(); rh.add(ramp); rh.position.set(0, RTOP / 2 - .02, (RZ0 + RZ1) / 2); rh.rotation.x = rang; o.build.add(rh);
    // ramp support wall under it
    const wall = new THREE.Mesh(new THREE.BufferGeometry(), L.mat(0xbf9a60)); {
      const z0 = RZ0, z1 = RZ1, w = .85; const P = [[-w, 0, z0], [w, 0, z0], [w, 0, z1], [-w, 0, z1], [-w, RTOP - .3, z1], [w, RTOP - .3, z1]];
      const idx = [0, 3, 4, 1, 5, 2, 0, 1, 5, 0, 5, 4, 0, 4, 3, 1, 2, 5, 3, 2, 5, 3, 5, 4];
      const pos = []; idx.forEach(k => pos.push(...P[k])); wall.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); wall.geometry.computeVertexNormals();
      wall.material = new THREE.MeshStandardMaterial({ color: 0xbf9a60, roughness: 1, side: THREE.DoubleSide }); wall.castShadow = wall.receiveShadow = true;
    }
    o.build.add(wall);
    const rampPt = s => V(0, RTOP * s + .02, RZ0 + (RZ1 - RZ0) * s);
    const teams = [];
    const mkTeam = (seed) => {
      const tg = new THREE.Group(); const people = [];
      const blk = L.box(.34, .26, .34, 0xd9b77c, 0, .06, 0); tg.add(blk); tg.add(L.box(.42, .06, .5, 0x8a6236, 0, 0, 0));
      for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) {
        const p = B.person(L.rnd(seed * 31 + r * 2 + c) > .3 ? 0xf3ede0 : 0xe6d7b8, .34); p.position.set(c ? .2 : -.2, 0, -.55 - r * .36); p.rotation.x = -.18; tg.add(p); people.push(p);
      }
      tg.add(L.box(.03, .03, 1.55, 0x7a5a32, -.2, .2, -1.05)); tg.add(L.box(.03, .03, 1.55, 0x7a5a32, .2, .2, -1.05));
      o.build.add(tg); return { g: tg, people };
    };
    for (let i = 0; i < 7; i++) { const tm = mkTeam(i + 1); tm.kind = 'ramp'; tm.s0 = .04 + i * .135; tm.sp = .012; teams.push(tm); }
    // ground teams converge on the ramp foot from the quarry (+x, +z)
    for (let i = 0; i < 12; i++) {
      const tm = mkTeam(i + 20); tm.kind = 'ground';
      const lane = i % 3; tm.from = V(9 + lane * 2.2 + L.rnd(i), 0, 27.5 + lane * 1.6); tm.to = V(0, 0, RZ0 + .6);
      tm.s0 = (Math.floor(i / 3) / 4) + L.rnd(i * 3) * .08; tm.sp = .02; teams.push(tm);
    }
    // supervisors / spare crews standing around
    for (let i = 0; i < 26; i++) { const p = B.person(0xf3ede0, .34); const a = L.rnd(i * 13) * Math.PI * 2, r = .6 + L.rnd(i * 17) * 2.4; p.position.set(-2.6 + Math.cos(a) * r, 0, 23 + Math.sin(a) * r * .7); p.rotation.y = a; o.build.add(p); }
    // stockpile of finished blocks near the ramp foot
    for (let i = 0; i < 24; i++) o.build.add(L.box(.34, .26, .34, 0xd9b77c, -4.6 + (i % 6) * .42, Math.floor(i / 12) * .27, 22.5 + Math.floor((i % 12) / 6) * .42));
    this.teams = teams; this.rampPt = rampPt; this.rang = rang;

    // ---- insert set (1 u = 1 m): one average block on a wooden sledge next to a plain family car
    const INS = this.INS = V(70, 0, 70);
    o.ins = new THREE.Group(); o.ins.position.copy(INS); S.add(o.ins);
    o.ins.add(L.box(16, .04, 12, 0xe7c690, 0, 0, 0));
    const sled = new THREE.Group(); sled.position.set(-1.2, .04, .6);
    sled.add(L.box(.14, .14, 2.0, 0x7d5a33, -.48, 0, 0), L.box(.14, .14, 2.0, 0x7d5a33, .48, 0, 0));
    for (let k = 0; k < 6; k++) sled.add(L.box(1.25, .07, .2, 0x9a7244, 0, .14, -.8 + k * .32));
    const stx = baseTex.clone(); stx.needsUpdate = true; stx.repeat.set(.5, 1);
    sled.add(L.box(1.3, 1.0, 1.15, L.mat(0xffffff, { map: stx }), 0, .21, 0));
    sled.add(L.box(.04, .04, 2.6, 0xc9a97a, -.35, .3, -2.25), L.box(.04, .04, 2.6, 0xc9a97a, .35, .3, -2.25));
    o.ins.add(sled);
    const car = new THREE.Group(); car.position.set(1.45, 0, -1.3); car.rotation.y = 0;
    car.add(L.box(1.75, .72, 4.4, 0x86a9cc, 0, .3, 0));                 // body
    car.add(L.box(1.55, .55, 2.3, 0x7397bd, 0, 1.02, -.2));             // cabin
    car.add(L.box(1.57, .4, 2.0, 0xcfe0ee, 0, 1.08, -.2, { roughness: .2, metalness: .2 })); // window band
    [[-.82, 1.35], [.82, 1.35], [-.82, -1.35], [.82, -1.35]].forEach(([x, z]) => { const w = L.cyl(.33, .33, .24, 0x2c2c30, 0, 0, 0, 18); w.rotation.z = Math.PI / 2; w.position.set(x, .33, z); car.add(w); });
    o.ins.add(car);
    for (let k = 0; k < 2; k++) { const p = B.person(0xf3ede0, 1.95); p.position.set(-2.75 - k * .7, .04, -1.2 - k * .4); p.rotation.x = -.2; o.ins.add(p); }

    stage.setSun(V(.55, .95, 1), V(0, 2, 4), 32);
    this.sky = 'desert';

    // ---- anchors
    const T = this.T = {};
    T.and = W.at('and'); T.crane = W.at('crane.');
    T.s3 = W.at('This'); T.giza = W.at('Giza.'); T.n146 = W.at('146');
    T.s4 = W.at('Its'); T.base = W.at('base,'); T.n230 = W.at('230'); T.seven = W.at('seven');
    T.s5 = W.at('The', 0, T.seven); T.two = W.at('two', 0, T.s5); T.more = W.at('more', 0, T.s5);
    T.s6 = W.at('The', 0, T.more); T.twenty = W.at('twenty'); T.n315 = W.at('315');
    T.s7 = W.at('The', 0, T.n315); T.n20k = W.at('20,000');
    T.s8 = W.at('And', 0, T.n20k); T.tallest = W.at('tallest'); T.n3800 = W.at('3,800');
    T.end = W.at('Follow');
  },
  duration({ W }) { return W.end + 1.4; },
  cuts() { const T = this.T; return [T.and, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.end]; },
  setSky(name) { if (this.sky !== name) { this.stage.setSky(name); this.stage.setFog(140, 900); this.sky = name; } },
  frame(t, { L, stage, OV }) {
    const { V, lerpV, eio, eo, span } = L; const cam = stage.cam; const o = this.o, T = this.T, H = this.HALF, HG = this.HGT;
    // defaults
    o.meas.visible = false; o.outline.visible = false; o.pitches.forEach(p => p.visible = false); o.build.visible = false; o.ins.visible = false; o.pyr.visible = true;
    o.layers.forEach(m => { m.visible = true; m.scale.y = 1; m.position.y = m.userData.y0 ?? (m.userData.y0 = m.position.y); });
    cam.fov = 38;
    if (t < T.s8) this.setSky('desert');
    const sun = (d, f, s) => stage.setSun(d, f, s);

    if (t < T.and) {                                   // S1 close-up: dolly up the stepped corner
      const u = span(t, 0, T.and);
      sun(V(.6, .9, .85), V(4, 2, 4), 9);
      cam.position.copy(lerpV(V(8.6, 1.1, 7.4), V(7.4, 3.2, 8.4), eio(u))); cam.lookAt(lerpV(V(4.2, 1.8, 4.6), V(3.0, 3.8, 3.6), eio(u))); cam.fov = 44;
      OV.num(t, .1, T.and - .05, '2.3 MILLION', 'STONE BLOCKS', { size: 84 });
    } else if (t < T.s3) {                             // S2 medium: pull back, empty desert, no machines
      const u = span(t, T.and, T.s3);
      sun(V(.6, .9, .85), V(0, 2, 2), 22);
      cam.position.copy(lerpV(V(14, 3.2, 16), V(19, 4.2, 22), eio(u))); cam.lookAt(V(0, 3.6, 0)); cam.fov = 40;
      OV.tag(t, T.crane - .25, T.s3 - .05, 'NO CRANES · NO MACHINES', 250);
    } else if (t < T.s4) {                             // S3 wide: whole pyramid + 146 m measuring line
      const u = span(t, T.s3, T.s4);
      sun(V(.5, .95, 1), V(0, 2, 0), 26);
      cam.position.copy(lerpV(V(8, 2.4, 47), V(5, 3.2, 42), eio(u))); cam.lookAt(V(-1.2, 5.3, 0));
      o.meas.visible = t > T.n146 - .2; o.meas.userData.set(span(t, T.n146 - .2, T.n146 + 1.0), 0);
      OV.num(t, T.n146 - .1, T.s4 - .05, { to: 146, dur: 1.0, suffix: ' M' }, 'ORIGINAL HEIGHT');
      OV.tag(t, T.giza, T.s4 - .05, 'GIZA · EGYPT', 420);
    } else if (t < T.s5) {                             // S4 high oblique: base outline, then 7 pitches
      const u = span(t, T.s4, T.s5);
      sun(V(.45, 1, .7), V(0, 0, 8), 24);
      cam.position.copy(lerpV(V(1, 46, 44), V(.6, 48, 41), eio(u))); cam.lookAt(V(0, 0, 3.0));
      o.outline.visible = t > T.base - .15; o.outline.scale.setScalar(.9 + .1 * L.eback(span(t, T.base - .15, T.base + .3)));
      o.pitches.forEach((p, i) => { const k = span(t, T.seven - .55 + i * .12, T.seven - .55 + i * .12 + .25); p.visible = k > 0; p.scale.setScalar(.4 + .6 * L.eback(k)); });
      OV.num(t, T.seven - .1, T.s5 - .05, '≈7', 'FOOTBALL PITCHES');
      OV.tag(t, T.n230, T.s5 - .05, '230 M EACH SIDE');
    } else if (t < T.s6) {                             // S5 insert close-up: block on sledge vs family car (1 u = 1 m)
      const u = span(t, T.s5, T.s6); const I = this.INS;
      o.ins.visible = true; o.pyr.visible = true;
      sun(V(.7, .85, .9), I.clone().add(V(0, 0, 0)), 8);
      cam.position.copy(lerpV(V(I.x + .2, 3.2, I.z + 15.5), V(I.x, 2.8, I.z + 14.0), eio(u))); cam.lookAt(V(I.x - .4, .3, I.z - .3)); cam.fov = 40;
      OV.num(t, T.two - .1, T.s6 - .05, '2.5', 'TONNES · AVERAGE BLOCK');
      OV.tag(t, T.more, T.s6 - .05, 'MORE THAN A FAMILY CAR', 395);
    } else if (t < T.s7) {                             // S6 medium orbit: courses rise one by one
      const u = span(t, T.s6, T.s7);
      sun(V(.55, .95, 1), V(0, 2, 0), 18);
      const a = .35 + .55 * eio(u), R = 33;
      cam.position.set(Math.sin(a) * R, 4.5 + u * 1.5, Math.cos(a) * R); cam.lookAt(V(0, 6.0, 0)); cam.fov = 36;
      const prog = .22 + .78 * span(t, T.s6 + .1, T.s7 - .35); const n = o.layers.length; const f = prog * n;
      o.layers.forEach((m, i) => { const k = L.clamp(f - i); m.visible = k > 0; m.scale.y = Math.max(.001, eo(k)); m.position.y = m.userData.y0 - this.LH / 2 * (1 - m.scale.y); });
      OV.num(t, T.n315 - .1, T.s7 - .05, { to: 315, dur: .9 }, 'BLOCKS PER DAY');
      OV.tag(t, T.twenty, T.s7 - .05, 'FOR ~20 YEARS');
    } else if (t < T.s8) {                             // S7 wide low: crews haul blocks up the ramp
      const u = span(t, T.s7, T.s8);
      o.build.visible = true;
      const n = o.layers.length; o.layers.forEach((m, i) => { m.visible = i < n * .7; });
      sun(V(.75, .9, .8), V(3, 1, 22), 18);
      cam.position.copy(lerpV(V(4.6, 4.2, 29), V(4.0, 4.0, 27), eio(u))); cam.lookAt(V(-.4, 3.0, 10));
      this.teams.forEach((tm, i) => {
        const s = tm.s0 + tm.sp * t; let p, yaw = 0, pitch = 0;
        if (tm.kind === 'ramp') { p = this.rampPt(Math.min(s, .98)); pitch = this.rang; yaw = 0; }
        else { p = lerpV(tm.from, tm.to, Math.min(s, 1)); yaw = Math.atan2(tm.to.x - tm.from.x, tm.to.z - tm.from.z) + Math.PI; }
        tm.g.position.copy(p); tm.g.rotation.set(0, 0, 0); tm.g.rotation.y = yaw; tm.g.rotateX(pitch);
        tm.people.forEach((pp, j) => { pp.position.y = Math.abs(Math.sin(t * 6 + j * 1.3 + i)) * .03; });
      });
      OV.num(t, T.n20k - .1, T.s8 - .05, { to: 20000, dur: 1.0 }, 'WORKERS');
    } else if (t < T.end) {                            // S8 dusk: camera rises from the base to the apex
      const u = span(t, T.s8, T.end);
      this.setSky('dusk');
      sun(V(.35, .55, 1), V(0, 2, 0), 16);
      cam.position.copy(lerpV(V(4.5, .9, 15), V(12, 9.5, 30), eio(u))); cam.lookAt(lerpV(V(0, 2.4, 0), V(0, 6.0, 0), eio(u))); cam.fov = lerp(44, 38, eio(u));
      OV.tag(t, T.tallest, T.n3800 - .2, 'TALLEST THING HUMANS HAD BUILT');
      OV.num(t, T.n3800 - .1, T.end - .05, { to: 3800, dur: 1.1, suffix: '+' }, 'YEARS AS THE TALLEST');
    } else {                                           // end card
      this.setSky('dusk');
      cam.position.set(12, 9.5, 30); cam.lookAt(V(0, 6, 0));
      OV.endcard(t, T.end); OV.hideCaptionsFrom(T.end + .45);
    }
    function lerp(a, b, k) { return a + (b - a) * k; }
  },
};
