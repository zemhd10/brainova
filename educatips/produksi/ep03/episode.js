// EP03 — The Panama Canal Lifts Ships Without a Single Pump
// Main set (one lock chamber): 1 unit = 10 m → chamber 300 × 33 m = 30 × 3.3 u, ship 28 × 3.23 u,
//   one lift step ≈ 0.87 u (water 1.35 → 2.22), wall top 2.55.
// Flight set (shot 3, schematic): three chambers sea → lake, chambers shortened (9 u) and the
//   vertical exaggerated ×2 so the 26 m staircase reads in a portrait frame.
// Continent set (shot 9, schematic): 1 unit = 1 degree lon/lat (x = lon + 70, z = −(lat + 10)).
export default {
  sky: 'day',
  keywords: ['Panama', 'Canal', 'pump.', 'locks', 'man-made', 'lake.', 'chamber', 'long,', 'wide.', 'squeeze', 'valves', 'gravity', 'sea.', 'shortcut', 'South', 'America.', 'Educatips'],
  sources: 'Britannica · Linda Hall Library · UF Panama Canal Museum · Practical Engineering · Marine Insight',
  init({ THREE, L, stage, W }) {
    const { B, V } = L; const S = stage.scene; const o = this.o = {}; this.L = L; this.stage = stage; this.THREE = THREE;
    stage.setFog(160, 900);
    const CW = 3.3, FL = 0.05, WT = 2.55; this.CW = CW; this.FL = FL;
    this.LOW = 1.35; this.HIGH = 2.22;
    const CONC = 0xe9e1cf, CONC2 = 0xd9cfba, LAND = 0xb9cc95, STEEL = 0x56677a;
    const waterMat = L.mat(0x4f9fc4, { roughness: .15, metalness: .1, opacity: .84 });
    const seaMat = L.mat(0x6fa9c6, { roughness: .2, metalness: .1 });
    const jetMat = L.mat(0xe6f6fc, { opacity: .78, emissive: 0x9fd6ee, emissiveIntensity: .3, roughness: .3 });
    const tree = (x, z, y, s) => { const g = new THREE.Group(); g.add(L.cyl(.06 * s, .08 * s, .35 * s, 0x8a6a45)); const c = L.mesh(new THREE.ConeGeometry(.42 * s, 1.1 * s, 7), L.mat(0x5d8a4e), 0, .35 * s + .55 * s, 0); g.add(c); g.position.set(x, y, z); return g; };

    // ---------- container ship (keel at y=0, bow toward −z) ----------
    const ctex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 32); g.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 64; i += 4) g.fillRect(i, 0, 1.5, 32); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, 64, 2); g.fillRect(0, 30, 64, 2); g.fillRect(0, 0, 2, 32); g.fillRect(62, 0, 2, 32); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const cmats = {}; const cmat = col => cmats[col] || (cmats[col] = new THREE.MeshStandardMaterial({ color: col, map: ctex, roughness: .8 }));
    const mkShip = () => {
      const g = new THREE.Group(); const hw = 1.615;
      const sh = new THREE.Shape(); sh.moveTo(-hw, -14); sh.lineTo(hw, -14); sh.lineTo(hw, 11.2); sh.lineTo(1.15, 13.2); sh.lineTo(0, 14); sh.lineTo(-1.15, 13.2); sh.lineTo(-hw, 11.2); sh.closePath();
      const ex = d => new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }).rotateX(-Math.PI / 2);
      const lo = L.mesh(ex(1.15), L.mat(0xa8452f)); const hi = L.mesh(ex(.7), L.mat(0x23314f)); hi.position.y = 1.15;
      g.add(lo, hi);
      g.add(L.box(3.0, .06, 26.6, 0x6d7480, 0, 1.85, -.5));
      // bridge near the stern (+z) and funnel
      g.add(L.box(3.0, 1.55, 1.1, 0xf4f1ea, 0, 1.85, 11.4));
      g.add(L.box(3.04, .26, 1.14, 0x1d2a44, 0, 3.0, 11.4));
      g.add(L.box(3.6, .08, 1.0, 0xf4f1ea, 0, 3.38, 11.4));
      g.add(L.box(.6, .55, .6, 0xe7e2d6, 0, 1.85 + 1.55, 12.4)); g.add(L.box(.62, .14, .62, 0x23314f, 0, 1.85 + 1.98, 12.4));
      g.add(L.box(2.4, .35, 1.2, 0xe7e2d6, 0, 1.85, -12.6));
      // container bays
      const pal = [0xb5532f, 0x2f6db3, 0x3f8f5a, 0xd8c39a, 0x8a8f96, 0xc98a2e, 0x6a4a8c, 0xa33a3a, 0x2c8a8f];
      let k = 0;
      for (let b = 0; b < 17; b++) {
        const z = 10.1 - .65 - b * 1.33; let slot = 0;
        while (slot < 13) {
          const run = Math.min(13 - slot, 1 + Math.floor(L.rnd(k * 7 + 1) * 4)); const tiers = 2 + Math.floor(L.rnd(k * 5 + 3) * 4);
          const col = pal[Math.floor(L.rnd(k * 11 + 2) * pal.length)];
          const w = run * .238; const x = -1.55 + slot * .238 + w / 2;
          g.add(L.box(w - .012, tiers * .26, 1.24, cmat(col), x, 1.88, z));
          slot += run; k++;
        }
      }
      return g;
    };

    // ================= MAIN SET =================
    o.main = new THREE.Group(); S.add(o.main); const M = o.main;
    M.add(L.box(CW, FL, 30, 0xcfc6b2, 0, 0, 0));                                     // chamber floor
    [-1, 1].forEach(s => {
      M.add(L.box(1.2, WT, 31, CONC, s * (CW / 2 + .6), 0, 0));                        // chamber walls
      M.add(L.box(3, .03, 31, CONC2, s * (CW / 2 + 1.2 + 1.5), WT, 0));               // concrete apron strip
      M.add(L.box(60, WT, 31, LAND, s * (CW / 2 + 1.2 + 30), 0, 0));                  // land
      M.add(L.box(.08, .05, 31, 0x6b6f75, s * (CW / 2 + .35), WT, 0));                // rail line on wall top
      M.add(L.box(.08, .05, 31, 0x6b6f75, s * (CW / 2 + .85), WT, 0));
    });
    // floor ports (culvert outlets)
    o.ports = [];
    for (let i = 0; i < 10; i++) for (const x of [-.8, .8]) {
      const z = -12.6 + i * 2.8;
      M.add(L.cyl(.2, .2, .02, 0x2d3b48, x, FL, z, 14));
      const col = L.mesh(new THREE.CylinderGeometry(.1, .17, 1, 12).translate(0, .5, 0), jetMat, x, FL, z, false);
      const dome = L.mesh(new THREE.SphereGeometry(.24, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2), jetMat, x, 0, z, false);
      M.add(col, dome); o.ports.push({ col, dome, ph: L.rnd(i * 3 + (x > 0 ? 1 : 0)) * 6 });
    }
    // chamber water (height animated)
    o.water = L.mesh(new THREE.BoxGeometry(CW - .02, 1, 29.6).translate(0, .5, 0), waterMat, 0, FL, 0, false); M.add(o.water);
    // lake (upstream, high) and sea (downstream, low)
    o.lake = L.mesh(new THREE.PlaneGeometry(500, 400).rotateX(-Math.PI / 2), seaMat, 0, this.HIGH, -15.3 - 200, false); M.add(o.lake);
    o.sea = L.mesh(new THREE.PlaneGeometry(500, 400).rotateX(-Math.PI / 2), seaMat, 0, this.LOW, 15.3 + 200, false); M.add(o.sea);
    // miter gates (V pointing upstream, −z)
    const leaf = (x1, z1, x2, z2, h) => { const len = Math.hypot(x2 - x1, z2 - z1); const m = L.box(len, h, .2, STEEL, 0, 0, 0); m.position.set((x1 + x2) / 2, FL + h / 2, (z1 + z2) / 2); m.rotation.y = Math.atan2(-(z2 - z1), x2 - x1); const top = L.box(len, .06, .34, 0xd8d2c4, 0, 0, 0); top.position.set(m.position.x, FL + h, m.position.z); top.rotation.y = m.rotation.y; M.add(m, top); };
    const gate = (zEnd, a) => { leaf(CW / 2, zEnd, 0, zEnd - a, WT - FL); leaf(-CW / 2, zEnd, 0, zEnd - a, WT - FL); };
    gate(-15, .5); gate(15, .5);
    // ship
    o.ship = mkShip(); M.add(o.ship);
    // gold gaps between hull and walls
    const gapMat = L.mat(0xffd36a, { emissive: 0xffb020, emissiveIntensity: 1.3, roughness: .3 });
    const haloMat = L.mat(0xffd36a, { emissive: 0xffb020, emissiveIntensity: 1.2, opacity: .75 });
    o.halo = [-1, 1].map(s => { const m = L.mesh(new THREE.BoxGeometry(.22, .02, 29), haloMat, s * (CW / 2 - .0175), 0, 0, false); M.add(m); return m; });
    o.gaps = [-1, 1].map(s => { const m = L.mesh(new THREE.BoxGeometry(.035, 1, 27).translate(0, .5, 0), gapMat, s * (CW / 2 - .0175), 0, 0, false); M.add(m); return m; });
    // intake whirls in the lake (shot 6) and outflow ripples in the sea (shot 8)
    const ringMat = L.mat(0xf2fbff, { opacity: .8, emissive: 0xbfe6f5, emissiveIntensity: .35 });
    const rings = (x, y, z) => { const arr = []; for (let k = 0; k < 4; k++) { const r = L.mesh(new THREE.TorusGeometry(1, .045, 6, 40).rotateX(Math.PI / 2), ringMat, x, y, z, false); M.add(r); arr.push(r); } return arr; };
    o.intake = [...rings(-2.25, this.HIGH + .01, -17.4), ...rings(2.25, this.HIGH + .01, -17.4)];
    o.outflow = [...rings(-2.25, this.LOW + .01, 17.6), ...rings(2.25, this.LOW + .01, 17.6)];
    o.outDome = [-2.25, 2.25].map(x => { const d = L.mesh(new THREE.SphereGeometry(.6, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), jetMat, x, this.LOW, 17.6, false); M.add(d); return d; });
    // gold dimension lines (shot 4): 300 m along the left apron, 33 m across the chamber
    const G = L.GOLD();
    o.lenLine = L.mesh(new THREE.BoxGeometry(.22, .14, 30).translate(0, 0, -15), G, -(CW / 2 + 1.55), WT + .1, 15, false); M.add(o.lenLine);
    o.lenTicks = [15, -15].map(z => { const m = L.box(1.0, .14, .22, G, -(CW / 2 + 1.55), WT + .03, z); M.add(m); return m; });
    o.widLine = L.mesh(new THREE.BoxGeometry(1, .14, .22), G, 0, WT + .1, -5, false); M.add(o.widLine);
    o.widTicks = [-1, 1].map(s => { const m = L.box(.22, .14, .9, G, s * CW / 2, WT + .03, -5); M.add(m); return m; });
    // surroundings: trees, a control house, low hills
    for (let i = 0; i < 70; i++) { const s = i % 2 ? 1 : -1; const x = s * (7 + L.rnd(i * 3) * 34), z = -14 + L.rnd(i * 7) * 28; M.add(tree(x, z, WT, .9 + L.rnd(i) * .6)); }
    M.add(L.box(2.4, 1.3, 1.8, 0xf1ece0, 6.5, WT, -6)); M.add(L.box(2.7, .16, 2.1, 0xb5532f, 6.5, WT + 1.3, -6));
    for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1; const h = 2 + L.rnd(i * 5) * 4; const x = s * (14 + L.rnd(i * 9) * 60), z = -60 - L.rnd(i * 13) * 90; M.add(L.box(18 + L.rnd(i) * 20, h, 14 + L.rnd(i + 4) * 14, 0xa9c287, x, this.HIGH - .3, z)); M.add(L.box(10 + L.rnd(i + 2) * 8, h + 2.5, 8 + L.rnd(i + 6) * 6, 0x9cb87c, x + 2, this.HIGH - .3, z - 2)); }

    // ================= FLIGHT SET (schematic) =================
    o.flight = new THREE.Group(); S.add(o.flight); const F = o.flight;
    const L0 = .4, LV = [2.0, 3.6, 5.2], CLN = 9; this.F = { L0, LV, CLN };
    F.add(L.mesh(new THREE.PlaneGeometry(500, 300).rotateX(-Math.PI / 2), seaMat, 0, L0, 150, false));
    LV.forEach((lv, i) => {
      const zc = -(i + .5) * CLN, fl = lv - 1.3;
      F.add(L.box(CW, fl, CLN, 0xcfc6b2, 0, 0, zc));
      [-1, 1].forEach(s => { F.add(L.box(1.0, lv + .35, CLN, CONC, s * (CW / 2 + .5), 0, zc)); F.add(L.box(60, lv + .3, CLN, LAND, s * (CW / 2 + 1 + 30), 0, zc)); });
      F.add(L.mesh(new THREE.BoxGeometry(CW - .02, 1.3, CLN - .1).translate(0, .65, 0), waterMat, 0, fl, zc, false));
      for (let k = 0; k < 8; k++) { const s = k % 2 ? 1 : -1; F.add(tree(s * (5 + L.rnd(i * 20 + k) * 20), zc - 4 + L.rnd(i * 30 + k) * 8, lv + .3, 1.1)); }
    });
    [[0, LV[0]], [-CLN, LV[1]], [-2 * CLN, LV[2]], [-3 * CLN, LV[2]]].forEach(([z, top]) => F.add(L.box(CW, top + .35, .25, STEEL, 0, 0, z)));
    F.add(L.mesh(new THREE.PlaneGeometry(80, 70).rotateX(-Math.PI / 2), seaMat, 0, LV[2], -3 * CLN - 35, false));
    [-1, 1].forEach(s => F.add(L.box(40, LV[2] + .4, 70, LAND, s * 36, 0, -3 * CLN - 35)));
    F.add(L.box(120, LV[2] + 3, 20, 0xa9c287, 0, 0, -3 * CLN - 78)); F.add(L.box(60, LV[2] + 6, 14, 0x9cb87c, -18, 0, -3 * CLN - 84));
    for (let k = 0; k < 16; k++) { const s = k % 2 ? 1 : -1; F.add(tree(s * (17 + L.rnd(k * 4) * 16), -3 * CLN - 6 - L.rnd(k * 9) * 50, LV[2] + .4, 1.2)); }
    o.fship = mkShip(); o.fship.scale.set(.82, .8, .27); o.fship.position.set(0, LV[0] - .88, -.5 * CLN); F.add(o.fship);
    o.fmeas = B.measure(LV[2] - L0, 19.6); o.fmeas.rotation.y = Math.PI / 2; o.fmeas.position.set(-4.4, L0 - .2, 1.8); F.add(o.fmeas);

    // ================= CONTINENT SET (schematic) =================
    o.cont = new THREE.Group(); S.add(o.cont); const C = o.cont;
    const P = (lon, lat) => [lon + 70, lat + 10];   // shape coords (u, v) → world (u, ·, −v)
    const outline = [[-79.5, 8.5], [-80, 1], [-81, -5], [-77, -12], [-71, -18], [-70.5, -25], [-71.5, -33], [-73.5, -40], [-74.5, -48], [-73, -53], [-68, -55.5], [-65, -55], [-68.5, -51], [-65.5, -45], [-63, -41], [-57, -38], [-58, -35], [-53, -34], [-48, -27], [-42, -23], [-39, -15], [-35, -8], [-35, -5], [-40, -3], [-48, -1], [-51, 4], [-57, 6], [-62, 10.5], [-67, 10.5], [-72, 12], [-75, 11], [-77, 8.5], [-79.3, 9.6],
      [-83, 10.5], [-83.5, 15], [-88, 16], [-87, 21.5], [-90.5, 21], [-91, 19], [-95, 18.5], [-97.5, 22], [-97.5, 26], [-94, 29.5], [-89, 30], [-83, 29.5], [-81, 25], [-80, 27], [-81, 31], [-76, 35], [-74, 40], [-70, 42], [-66, 45], [-60, 47], [-58, 54], [-128, 54], [-124, 48], [-124, 42], [-122, 37], [-118, 34], [-115, 30], [-110, 23], [-105, 20], [-97, 16], [-92, 14.5], [-87, 13], [-85, 10], [-83, 8], [-80.2, 7.4]];
    const shp = new THREE.Shape(); outline.forEach(([lo, la], i) => { const [u, v] = P(lo, la); i ? shp.lineTo(u, v) : shp.moveTo(u, v); }); shp.closePath();
    const land = L.mesh(new THREE.ExtrudeGeometry(shp, { depth: .7, bevelEnabled: false }).rotateX(-Math.PI / 2), L.mat(0xc9d6a0), 0, 0, 0); C.add(land);
    C.add(L.mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2), L.mat(0x7fb3cf, { roughness: .3 }), 0, .2, 0, false));
    // a few raised "mountain" blocks along the west of South America
    [[-75, -8], [-71, -20], [-70, -30], [-71.5, -40]].forEach(([lo, la], i) => { const [u, v] = P(lo, la); C.add(L.box(2.2, .9 + i * .1, 7, 0xb9c48d, u, .7, -v)); });
    const route = (pts, r, seg) => { const curve = new THREE.CatmullRomCurve3(pts.map(([lo, la]) => { const [u, v] = P(lo, la); return V(u, 1.0, -v); })); const geo = new THREE.TubeGeometry(curve, seg, r, 8); const m = L.mesh(geo, G, 0, 0, 0, false); m.userData.total = geo.index.count; C.add(m); return m; };
    o.longR = route([[-79.6, 10.6], [-75, 12.8], [-68, 13.5], [-60, 12], [-52, 7], [-44, 1.5], [-33.5, -5], [-34, -10], [-37, -17], [-40, -24.5], [-47, -30.5], [-54, -37.5], [-60, -44], [-64, -50.5], [-66, -57], [-70, -58.3], [-75.5, -55], [-77.5, -48], [-76.5, -40], [-74.5, -30], [-73.5, -20], [-80, -12.5], [-83.5, -4], [-82.5, 3], [-80, 6.4]], .55, 500);
    o.shortR = route([[-79.6, 10.6], [-79.7, 9.0], [-80, 6.4]], .8, 30);
    o.shortR.material = L.mat(0xfff1c4, { emissive: 0xffc94a, emissiveIntensity: .9, roughness: .3 });
    o.pin = [P(-79.6, 10.6), P(-80, 6.4)].map(([u, v]) => { const m = L.cyl(.6, .6, .4, 0x1d2a44, u, .9, -v, 20); C.add(m); return m; });

    // ---------- anchors ----------
    const T = this.T = {};
    T.n197 = W.at('197'); T.s2 = W.at('and'); T.pump = W.at('not');
    T.s3 = W.at('Giant'); T.n26 = W.at('26');
    T.s4 = W.at('Each', 0, T.n26); T.n300 = W.at('300'); T.only = W.at('only'); T.n33 = W.at('33');
    T.s5 = W.at('The', 0, T.n33); T.n60 = W.at('60');
    T.s6 = W.at('Then'); T.valves = W.at('valves'); T.gravity = W.at('gravity');
    T.s7 = W.at('water', 0, T.s6); T.rises = W.at('rises');
    T.s8 = W.at('Afterwards,'); T.drains = W.at('drains');
    T.s9 = W.at('Coast'); T.shortcut = W.at('shortcut'); T.n15k = W.at('15,000'); T.america = W.at('America.');
    T.end = W.at('Follow');
  },
  duration({ W }) { return W.end + 1.4; },
  cuts() { const T = this.T; return [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.end]; },
  frame(t, { L, stage, OV }) {
    const { V, lerpV, eio, eo, span } = L; const cam = stage.cam; const o = this.o, T = this.T;
    const sun = (d, f, s) => stage.setSun(d, f, s);
    const FL = this.FL, WT = 2.55;
    // defaults
    o.main.visible = true; o.flight.visible = false; o.cont.visible = false;
    o.ship.visible = false; o.gaps.forEach(g => g.visible = false); o.halo.forEach(g => g.visible = false);
    o.intake.forEach(r => r.visible = false); o.outflow.forEach(r => r.visible = false); o.outDome.forEach(d => d.visible = false);
    o.lenLine.visible = false; o.lenTicks.forEach(m => m.visible = false); o.widLine.visible = false; o.widTicks.forEach(m => m.visible = false);
    stage.setFog(160, 900); cam.fov = 38;
    let top = this.LOW, jets = 0;
    const setWater = y => { top = y; o.water.scale.y = Math.max(.01, y - FL); };
    const shipAt = y => { o.ship.visible = true; o.ship.position.set(0, y - 1.1, 0); };
    const doJets = (k) => o.ports.forEach(p => { const on = k > 0; p.col.visible = p.dome.visible = on; if (!on) return; const pul = .5 + .5 * Math.sin(t * 9 + p.ph); p.col.scale.set(1, (top - FL) + k * (.28 + .1 * pul), 1); p.dome.position.y = top + k * (.12 + .06 * pul); p.dome.scale.set(1 + .15 * pul, .35 + .3 * pul * k, 1 + .15 * pul); });
    const ringsAnim = (arr, inward) => arr.forEach((r, i) => { r.visible = true; const ph = ((t * .55 + (i % 4) / 4) % 1); const s = inward ? 1.6 - 1.45 * ph : .3 + 2.4 * ph; r.scale.set(s, 1, s); });

    if (t < T.s2) {                                    // S1 close-up: water boils up from the floor ports
      const u = span(t, 0, T.s2);
      setWater(FL + .25 + .3 * u); jets = 1;
      sun(V(.4, 1, .8), V(0, 0, 4), 12);
      cam.position.copy(lerpV(V(.1, 1.9, 12.2), V(0, 2.05, 8.6), eio(u))); cam.lookAt(lerpV(V(-.1, .35, 4.5), V(-.1, .45, .8), eio(u))); cam.fov = 46;
      OV.num(t, T.n197 - .1, T.s2 - .05, '197 MILLION', 'LITRES PER SHIP', { size: 86 });
    } else if (t < T.s3) {           // S2 medium: pull back — empty chamber, no machines
      const u = span(t, T.s2, T.s3);
      setWater(FL + .55 + .1 * u); jets = 1;
      sun(V(.5, 1, .9), V(0, 1, 4), 22);
      cam.position.copy(lerpV(V(4.5, 8.5, 22), V(6, 10.5, 27), eio(u))); cam.lookAt(V(0, 1.0, 0)); cam.fov = 40;
      OV.tag(t, T.pump - .1, T.s3 - .05, 'ZERO PUMPS');
    } else if (t < T.s4) {                             // S3 wide: schematic flight of three locks, 26 m lift
      const u = span(t, T.s3, T.s4);
      o.main.visible = false; o.flight.visible = true;
      sun(V(-.55, 1, .8), V(0, 2, -12), 34);
      cam.position.copy(lerpV(V(-19, 13, 22), V(-17, 12, 19), eio(u))); cam.lookAt(V(-1, 3, -11)); cam.fov = 40;
      o.fmeas.userData.set(span(t, T.n26 - .2, T.n26 + 1.0), span(t, T.n26 + .7, T.n26 + 1.4));
      OV.num(t, T.n26 - .1, T.s4 - .05, { to: 26, dur: .9, suffix: ' M' }, 'LIFT');
      OV.tag(t, T.s3 + .2, T.s4 - .05, 'PANAMA CANAL · PANAMA');
    } else if (t < T.s5) {                             // S4 high oblique: 300 m long, only 33 m wide
      const u = span(t, T.s4, T.s5);
      setWater(this.LOW);
      sun(V(-.45, 1, .9), V(0, 1, 2), 24);
      cam.position.copy(lerpV(V(7, 23, 33), V(5.5, 25, 30), eio(u))); cam.lookAt(V(-.5, 1, -1.5));
      const a = span(t, T.n300 - .1, T.n300 + 1.0); o.lenLine.visible = a > 0; o.lenLine.scale.z = Math.max(.001, eo(a)); o.lenTicks[0].visible = a > 0; o.lenTicks[1].visible = a > .95;
      const b = span(t, T.only, T.n33 + .5); o.widLine.visible = b > 0; o.widLine.scale.x = Math.max(.001, eo(b) * this.CW); o.widTicks.forEach(m => m.visible = b > 0);
      OV.num(t, T.n300 - .1, T.s5 - .05, { to: 300, dur: 1.0, suffix: ' M' }, 'LONG');
      OV.tag(t, T.only, T.s5 - .05, 'ONLY 33 M WIDE');
    } else if (t < T.s6) {                             // S5 close-up from the chamber end: ~60 cm each side
      const u = span(t, T.s5, T.s6);
      setWater(this.LOW); shipAt(top);
      o.gaps.forEach(g => { g.visible = t > T.n60 - .3; g.position.y = top; g.scale.y = WT - .02 - top; g.material.emissiveIntensity = 1.1 + .5 * Math.sin(t * 6); });
      o.halo.forEach(g => { g.visible = t > T.n60 - .3; g.position.set(Math.sign(g.position.x) * (this.CW / 2 + .05), WT + .012, 0); });
      sun(V(.35, 1, 1), V(0, 2, 8), 18);
      cam.position.copy(lerpV(V(.3, 8.8, 9.5), V(.2, 8.0, 7.5), eio(u))); cam.lookAt(V(0, 1.5, -5)); cam.fov = 40;
      OV.num(t, T.n60 - .1, T.s6 - .05, '60 CM', 'EACH SIDE');
    } else if (t < T.s7) {                             // S6 close-up: valves open, lake water drawn into the culverts
      const u = span(t, T.s6, T.s7);
      setWater(this.LOW + .12 * span(t, T.valves, T.s7)); shipAt(top);
      if (t > T.valves - .2) ringsAnim(o.intake, true);
      sun(V(.5, 1, -.9), V(0, 2, -15), 14);
      cam.position.copy(lerpV(V(6.2, 5.6, -24.5), V(5.4, 5.0, -23.0), eio(u))); cam.lookAt(V(-.3, 2.0, -14.5)); cam.fov = 42;
      OV.tag(t, T.valves - .1, T.s7 - .05, 'VALVES OPEN · GRAVITY TAKES OVER');
    } else if (t < T.s8) {                             // S7 medium: water rises, ship rises, camera rises with it
      const u = span(t, T.s7, T.s8);
      const k = eio(span(t, T.s7 - .2, T.s8 - .4));
      setWater(this.LOW + .12 + (this.HIGH - this.LOW - .12) * k); shipAt(top);
      sun(V(.6, 1, .7), V(0, 2, 0), 20);
      cam.position.copy(lerpV(V(5.5, 6.2, 10), V(5.0, 7.2, 8.8), eio(u))); cam.lookAt(lerpV(V(0, 2.4, -4), V(0, 3.2, -5), eio(u))); cam.fov = 40;
      OV.tag(t, T.s7 + .1, T.s8 - .05, 'GRAVITY DOES THE WORK');
    } else if (t < T.s9) {                             // S8 wide: the chamber drains into the sea
      const u = span(t, T.s8, T.s9);
      setWater(this.HIGH - (this.HIGH - this.LOW) * eio(span(t, T.s8 + .2, T.s9 - .1)));
      ringsAnim(o.outflow, false); o.outDome.forEach((d, i) => { d.visible = true; const p = .5 + .5 * Math.sin(t * 8 + i); d.scale.set(1 + .2 * p, .5 + .4 * p, 1 + .2 * p); });
      sun(V(-.45, 1, .9), V(0, 1, 10), 22);
      cam.position.copy(lerpV(V(-8.5, 8.5, 35), V(-7, 9.5, 32), eio(u))); cam.lookAt(V(0, 1.6, 8));
      OV.tag(t, T.drains - .1, T.s9 - .05, 'EVERY SHIP · EVERY TIME');
    } else if (t < T.end) {                            // S9 rise high above the Americas: the long way vs the shortcut
      const u = span(t, T.s9, T.end);
      o.main.visible = false; o.cont.visible = true; stage.setFog(400, 2000);
      sun(V(-.3, 1, .6), V(5, 0, 10), 70);
      cam.position.copy(lerpV(V(-12, 58, 8), V(9, 138, 52), eio(span(t, T.s9, T.n15k + .6)))); cam.lookAt(lerpV(V(-9.5, 0, -17), V(9, 0, 13), eio(span(t, T.s9, T.n15k + .6))));
      const s = span(t, T.shortcut - .1, T.shortcut + .5); o.shortR.visible = s > 0; o.shortR.geometry.setDrawRange(0, Math.floor(o.shortR.userData.total * eo(s) / 6) * 6);
      const lr = span(t, T.n15k - .3, T.america + .4); o.longR.visible = lr > 0; o.longR.geometry.setDrawRange(0, Math.floor(o.longR.userData.total * lr / 6) * 6);
      OV.num(t, T.n15k - .1, T.end - .05, { to: 15000, dur: 1.2, suffix: ' KM' }, 'SAVED');
    } else {                                           // end card
      o.main.visible = false; o.cont.visible = true;
      cam.position.set(9, 138, 52); cam.lookAt(V(9, 0, 13));
      OV.endcard(t, T.end); OV.hideCaptionsFrom(T.end + .45);
    }
    if (o.main.visible) doJets(jets);
  },
};
