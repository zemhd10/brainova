// EP04 — One Penny Keeps Big Ben on Time (Great Clock of Westminster, penny regulation)
// Exterior set: 1 unit = 2 m → tower ≈ 96 m ≈ 48 u (shaft 0–27, clock stage 27.5–35.5, belfry 35.9–39.9,
//   spire to ≈ 48.6), dial 7 m = 3.5 u diameter (r 1.75), dial centre y = 31.5.
//   Bell slightly enlarged for legibility (maket licence).
// Interior set (cutaway of the clock room / pendulum pit), placed far away at (IX, 0, IZ):
//   1 unit = 0.5 m → pendulum 4.4 m = 8.8 u (pivot y 12.5 → bob centre y 3.7).
//   Coins enlarged ×6 so the stack reads on screen (plain discs, no faces or marks).
// Pendulum: beat = 2 s → θ(t) = A·sin(πt/2).
export default {
  sky: 'day',
  keywords: ['penny', 'London', 'Big', 'Ben', 'dials', 'pendulum', 'beat', 'two', 'pennies', 'Add', 'gains', 'Remove', 'loses', 'year', 'fast', 'bell', 'steps', 'Educatips'],
  sources: 'UK Parliament · Britannica · Worn & Wound · Mental Floss · The Week',
  init({ THREE, L, stage, W }) {
    const { B, V } = L; const S = stage.scene; const o = this.o = {}; this.THREE = THREE;
    stage.setFog(170, 900);
    const CREAM = 0xe6d6ab, CREAM2 = 0xeee1bb, RIB = 0xd6c18a, DARK = 0x6f6046, SLATE = 0x56657a, PALEGOLD = 0xe2c06a;
    const G = L.GOLD();
    const Yd = this.Yd = 31.5;

    // ================= EXTERIOR =================
    // embankment + river (east of the tower, +z) + far bank
    S.add(L.box(260, .5, 22, 0xd9d2c2, 0, 0, -4));
    S.add(L.box(260, .9, .6, 0xcfc6b2, 0, 0, 7.3));
    const river = B.water(500, 170, 0x7fa9bd); river.position.z = 7.6 + 85; S.add(river);
    S.add(L.box(500, .6, 300, 0xd6cfbf, 0, 0, 177 + 150));
    const far = B.city({ inner: 0, outer: 120, count: 150, seed: 11, maxH: 7 }); far.position.z = 300; S.add(far);
    // bridge (generic, green deck on stone piers)
    S.add(L.box(5, .55, 172, 0x5f8a6b, 15, 1.7, 91));
    S.add(L.box(.15, .45, 172, 0x4b6f56, 12.6, 2.25, 91)); S.add(L.box(.15, .45, 172, 0x4b6f56, 17.4, 2.25, 91));
    for (let z = 16; z < 176; z += 14) S.add(L.box(1.4, 1.7, 3, 0xd8cfbd, 15, 0, z));
    // long low palace block to the west of the tower
    S.add(L.box(78, 9, 13, CREAM, -44, 0, -1));
    S.add(L.box(78, .5, 13.6, PALEGOLD, -44, 9, -1));
    for (let x = -80; x <= -8; x += 6) { S.add(L.box(.7, 2.2, .7, CREAM2, x, 9.4, 5.1)); S.add(L.box(.7, 2.2, .7, CREAM2, x, 9.4, -7.1)); }
    for (let x = -82; x <= -6; x += 2.4) for (let y = 2; y < 8.5; y += 2.6) S.add(L.box(.7, 1.4, .1, DARK, x, y, 5.52));
    // city behind (west / north), kept off the river and the palace
    const city = B.city({ inner: 22, outer: 170, count: 360, seed: 4, maxH: 6 });
    city.children.slice().forEach(m => { const { x, z } = m.position; if (z > 4 || (x < 0 && x > -90 && z > -14)) city.remove(m); });
    S.add(city);
    for (let i = 0; i < 16; i++) { const x = -78 + i * 5; const tr = L.group(L.cyl(.12, .16, 1.2, 0x8a6a45), L.mesh(new THREE.SphereGeometry(.9, 10, 8), L.mat(0x6f9a5c), 0, 1.9, 0)); tr.position.set(x, .5, 8.6 - 2.5); S.add(tr); }

    // the tower
    const T4 = (fn) => { for (let k = 0; k < 4; k++) { const g = new THREE.Group(); g.rotation.y = k * Math.PI / 2; fn(g, k); S.add(g); } };
    S.add(L.box(6.4, 27.5, 6.4, CREAM, 0, 0, 0));
    T4(g => {
      [-2.2, 0, 2.2].forEach(x => g.add(L.box(.3, 27.5, .22, RIB, x, 0, 3.25)));
      [4, 8.5, 13, 17.5, 22].forEach(y => [-1.1, 1.1].forEach(x => g.add(L.box(.55, 1.9, .14, DARK, x, y, 3.24))));
      [9, 18].forEach(y => g.add(L.box(6.9, .3, .3, RIB, 0, y, 3.25)));
    });
    S.add(L.box(7.2, .5, 7.2, PALEGOLD, 0, 27, 0));
    S.add(L.box(8, 8, 8, CREAM2, 0, 27.5, 0));
    S.add(L.box(8.5, .45, 8.5, PALEGOLD, 0, 35.5, 0));
    // dials
    const dtex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
      const gr = g.createRadialGradient(256, 256, 20, 256, 256, 256); gr.addColorStop(0, '#fffaf0'); gr.addColorStop(1, '#f1e6c9');
      g.fillStyle = gr; g.beginPath(); g.arc(256, 256, 256, 0, 7); g.fill();
      g.strokeStyle = 'rgba(150,125,80,.35)'; g.lineWidth = 3; [150, 205].forEach(r => { g.beginPath(); g.arc(256, 256, r, 0, 7); g.stroke(); });
      g.fillStyle = '#2b2a2c';
      for (let i = 0; i < 60; i++) { g.save(); g.translate(256, 256); g.rotate(i / 60 * Math.PI * 2); if (i % 5) g.fillRect(-2, -246, 4, 14); else g.fillRect(-6, -246, 12, 40); g.restore(); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    })();
    const faceMat = new THREE.MeshStandardMaterial({ map: dtex, roughness: .6, emissive: 0x5a5242, emissiveIntensity: .45 });
    const handMat = L.mat(0x1f2430, { roughness: .5 });
    const ghostMat = L.mat(0xffd36a, { emissive: 0xffb020, emissiveIntensity: .9, opacity: .7 });
    this.dotDim = L.mat(0x9a8a66); this.dotLit = L.mat(0xffd36a, { emissive: 0xffb020, emissiveIntensity: 1.3 });
    o.dials = [];
    T4((g, k) => {
      const d = new THREE.Group(); d.position.set(0, Yd, 4.0); g.add(d);
      d.add(L.mesh(new THREE.BoxGeometry(4.5, 4.5, .14), L.mat(PALEGOLD), 0, 0, .07));
      d.add(L.mesh(new THREE.TorusGeometry(1.86, .13, 10, 48), G, 0, 0, .18));
      d.add(L.mesh(new THREE.CircleGeometry(1.75, 48), faceMat, 0, 0, .16, false));
      const hand = (w, len, z, m) => { const p = new THREE.Group(); p.position.z = z; p.add(L.mesh(new THREE.BoxGeometry(w, len, .05).translate(0, len / 2 - .18, 0), m, 0, 0, 0, false)); d.add(p); return p; };
      const hr = hand(.17, 1.05, .22, handMat), mn = hand(.1, 1.6, .27, handMat);
      d.add(L.cyl(.1, .1, .1, G, 0, 0, .3).rotateX(Math.PI / 2));
      const dial = { d, hr, mn };
      if (k === 0) {
        dial.ghost = hand(.1, 1.6, .25, ghostMat);
        dial.dots = []; for (let i = 0; i < 365; i++) { const a = i / 365 * Math.PI * 2; const m = L.mesh(new THREE.BoxGeometry(.045, .09, .03), this.dotDim, Math.sin(a) * 1.6, Math.cos(a) * 1.6, .19, false); m.rotation.z = -a; d.add(m); dial.dots.push(m); }
      }
      o.dials.push(dial);
      // corner pinnacles
      const pn = L.mesh(new THREE.ConeGeometry(.38, 1.8, 6), L.mat(CREAM2), 4.0, 36.85, 4.0); g.add(pn);
    });
    // belfry (open arcade) + bell
    T4(g => {
      g.add(L.box(1.0, 4.0, 1.0, CREAM2, 3.4, 35.95, 3.4));
      [-1.95, 1.95].forEach(x => g.add(L.box(.38, 4.0, .38, CREAM2, x, 35.95, 3.55)));
      g.add(L.box(7.6, .55, .5, RIB, 0, 39.3, 3.55));
    });
    S.add(L.box(7.8, .5, 7.8, PALEGOLD, 0, 39.9, 0));
    S.add(L.box(6.6, .2, 6.6, 0x8d7b5a, 0, 35.95, 0));
    S.add(L.box(7, .4, .45, 0x6b4a2e, 0, 39.3, 0));
    const bronze = L.mat(0xc08a48, { metalness: .45, roughness: .4, emissive: 0x7a4a1c, emissiveIntensity: .6 });
    o.bell = L.group(
      L.mesh(new THREE.CylinderGeometry(.55, 1.2, 1.5, 28).translate(0, .75, 0), bronze, 0, 0, 0),
      L.mesh(new THREE.TorusGeometry(1.18, .09, 8, 32).rotateX(Math.PI / 2), bronze, 0, .04, 0),
      L.mesh(new THREE.SphereGeometry(.56, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), bronze, 0, 1.5, 0),
      L.cyl(.12, .12, .5, 0x6b4a2e, 0, 1.9, 0));
    o.bell.position.set(0, 36.9, 0); S.add(o.bell);
    // spire
    const sp = B.pyramid({ half: 3.5, height: 6.6, layers: 12, color: SLATE }); sp.position.y = 40.4; S.add(sp);
    S.add(L.box(1.1, 1.0, 1.1, PALEGOLD, 0, 46.6, 0));
    S.add(L.mesh(new THREE.ConeGeometry(.35, 1.4, 8), G, 0, 48.3, 0));
    // gold dimension across the front dial (7 m) and 334-steps line beside the tower
    o.dw = L.mesh(new THREE.BoxGeometry(1, .14, .14), G, 0, Yd, 4.45, false); S.add(o.dw);
    o.dwT = [-1, 1].map(s => { const m = L.mesh(new THREE.BoxGeometry(.14, .7, .14), G, s * 1.75, Yd, 4.45, false); S.add(m); return m; });
    o.steps = B.measure(35.7, 1.4); o.steps.position.set(-4.6, 0, 4.7); S.add(o.steps);

    // ================= INTERIOR (cutaway) =================
    const IX = this.IX = -600, IZ = this.IZ = 600; const I = o.int = new THREE.Group(); I.position.set(IX, 0, IZ); S.add(I);
    const WALL = 0x7a4f35, WALLCUT = 0xe6d6ab;
    I.add(L.box(16, .3, 13, 0x5c4231, 0, 0, -1.5));
    I.add(L.box(16, 18, .7, WALL, 0, 0, -5.4));
    [-1, 1].forEach(s => { I.add(L.box(.8, 18, 10, WALL, s * 7.6, 0, -.6)); I.add(L.box(.82, 18, .25, WALLCUT, s * 7.6, 0, 4.4)); });
    I.add(L.box(16, .8, 6, 0x5c4231, 0, 17, -2.6));
    for (let y = 1.5; y < 17; y += 1.1) I.add(L.box(14.5, .05, .05, 0x6a4430, 0, y, -5.03));
    // clock-room platform + movement
    I.add(L.box(15, .45, 4, 0x4e3b2c, 0, 13, -3.2));
    I.add(L.box(5.5, 2.2, 2.2, 0x3e5a48, 0, 13.45, -3.4));
    [[-1.8, .9], [-.4, .7], [1.0, 1.0], [2.2, .55]].forEach(([x, r], i) => I.add(L.cyl(r * .8, r * .8, .18, 0x8f7442, x, 13.9 + (i % 2) * .4, -2.4, 28).rotateX(Math.PI / 2)));
    I.add(L.box(1.2, .6, 1.6, 0x3e5a48, 0, 12.5, -.8));
    // pendulum
    const PIV = this.PIV = 12.5;
    o.pend = new THREE.Group(); o.pend.position.set(0, PIV, 0); I.add(o.pend);
    const steel = L.mat(0x5a616b, { metalness: .5, roughness: .45 }), brass = L.mat(0xc9a24a, { metalness: .5, roughness: .35 });
    o.pend.add(L.cyl(.07, .07, 8.8, steel, 0, -8.8, 0));
    o.pend.add(L.mesh(new THREE.CylinderGeometry(.95, .95, .45, 36).rotateX(Math.PI / 2), L.mat(0x474c54, { metalness: .4, roughness: .45 }), 0, -8.8, 0));
    o.pend.add(L.mesh(new THREE.TorusGeometry(.95, .06, 8, 36), brass, 0, -8.8, .0));
    // penny tray on the rod
    const TY = this.TY = -4.6;
    o.pend.add(L.box(1.0, .07, .7, brass, 0, TY, .3));
    o.pend.add(L.box(.16, .35, .16, brass, 0, TY - .35, .05));
    const coinMat = L.mat(0xc8873f, { metalness: .55, roughness: .35 });
    const CH = this.CH = .05; this.CT = TY + .07;
    o.coins = []; for (let i = 0; i < 9; i++) { const c = L.cyl(.21, .21, CH, coinMat, 0, 0, 0, 36); c.position.set((L.rnd(i) - .5) * .04, this.CT + CH / 2 + i * CH, .38 + (L.rnd(i + 9) - .5) * .04); o.pend.add(c); o.coins.push(c); }
    // gold arrows (up = faster, down = slower)
    const arrow = () => L.group(L.mesh(new THREE.BoxGeometry(.09, .42, .09).translate(0, -.21, 0), G, 0, 0, 0, false), L.mesh(new THREE.ConeGeometry(.17, .26, 12).translate(0, .13, 0), G, 0, 0, 0, false));
    o.up = arrow(); o.up.position.set(-.43, TY + .35, .38); o.pend.add(o.up);
    o.down = arrow(); o.down.rotation.z = Math.PI; o.down.position.set(.43, TY + .35, .38); o.pend.add(o.down);
    // 4.4 m measure
    o.pm = B.measure(8.8, 1.6); o.pm.position.set(-1.7, PIV - 8.8 - .2, .5); I.add(o.pm);

    // anchors
    const T = this.T = {};
    T.s2 = W.at('0.4'); T.s3 = W.at("That's"); T.london = W.at('London'); T.four = W.at('four'); T.seven = W.at('7');
    T.s4 = W.at('hangs'); T.n44 = W.at('4.4'); T.n310 = W.at('310');
    T.s5 = W.at('Each', 0, W.at('kilograms')); T.two = W.at('two'); T.fine = W.at('To'); T.old = W.at('old');
    T.s6 = W.at('Add'); T.gains = W.at('gains'); T.n04b = W.at('0.4', 1);
    T.s7 = W.at('Remove'); T.loses = W.at('loses');
    T.s8 = W.at('Leave'); T.year = W.at('year'); T.two2 = W.at('two', 1);
    T.s9 = W.at('And', 0, W.at('fast')); T.bell = W.at('13.7-tonne'); T.n334 = W.at('334');
    T.end = W.at('Follow');
  },
  duration({ W }) { return W.end + 1.4; },
  cuts() { const T = this.T; return [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.end]; },
  frame(t, { L, stage, OV }) {
    const { V, lerpV, eio, eo, eback, span } = L; const cam = stage.cam; const o = this.o, T = this.T;
    const IX = this.IX, IZ = this.IZ, Yd = this.Yd, PIV = this.PIV, CT = this.CT, CH = this.CH, TY = this.TY;
    const lerp = (a, b, k) => a + (b - a) * k;
    const IV = (x, y, z) => V(IX + x, y, IZ + z);
    // pendulum swing (beat 2 s)
    const A = .04, th = A * Math.sin(Math.PI * t / 2); o.pend.rotation.z = th;
    const tray = (dy = 0) => { const p = V(0, TY + dy, .38).applyAxisAngle(V(0, 0, 1), th); return IV(p.x, PIV + p.y, p.z); };
    // coin stack state: 7 base coins; coin 7 drops in shot 1, coin 8 added in shot 6 and removed in shot 7
    const cy = i => CT + CH / 2 + i * CH;
    o.coins.forEach((c, i) => { c.visible = i < 7; c.position.y = cy(i); });
    const c7 = o.coins[7], c8 = o.coins[8];
    { const u = span(t, .05, .6); c7.visible = true; c7.position.y = cy(7) + .5 * (1 - u * u) + (t > .6 ? .04 * Math.sin(span(t, .6, .85) * Math.PI) : 0); }
    if (t >= T.s6 && t < T.s7) { const u = span(t, T.s6, T.s6 + .5); c8.visible = true; c8.position.y = cy(8) + 1.4 * (1 - u * u) + (t > T.s6 + .5 ? .04 * Math.sin(span(t, T.s6 + .5, T.s6 + .75) * Math.PI) : 0); }
    if (t >= T.s7 && t < T.s8) { const u = eio(span(t, T.s7 + .05, T.s7 + .9)); c8.visible = u < 1; c8.position.y = cy(8) + 1.6 * u; c8.position.x = -.25 * u; }
    o.up.visible = false; o.down.visible = false; o.pm.visible = false; o.steps.visible = false;
    o.dw.visible = false; o.dwT.forEach(m => m.visible = false);
    // dial hands (all four dials): ≈ 10:08, minute hand creeps; shot 8 runs ahead of a gold ghost hand
    let minute = 8 + .4 * span(t, T.s2, T.s3);
    if (t >= T.s8) minute = 8.4 + 2.4 * eio(span(t, T.s8 + .3, T.two2 + .8));
    const hour = 10 + minute / 60;
    o.dials.forEach(d => { d.mn.rotation.z = -minute / 60 * Math.PI * 2; d.hr.rotation.z = -hour / 12 * Math.PI * 2; });
    const d0 = o.dials[0]; d0.ghost.visible = t >= T.s8 && t < T.s9; d0.ghost.rotation.z = -8.4 / 60 * Math.PI * 2;
    const lit = t >= T.s8 && t < T.s9 ? Math.floor(365 * eio(span(t, T.s8 + .3, T.two2 + .8))) : 0;
    d0.dots.forEach((m, i) => m.material = i < lit ? this.dotLit : this.dotDim);
    cam.fov = 38;
    const sunExt = (f, s) => stage.setSun(V(-.35, .75, 1), f, s);
    const sunInt = () => stage.setSun(V(.3, .7, 1), IV(0, 8, 0), 14);
    const follow = .75;

    if (t < T.s2) {                                    // S1 close-up: one penny drops on the stack
      sunInt(); const u = span(t, 0, T.s2); const p = tray();
      cam.fov = 34;
      cam.position.copy(lerpV(IV(1.2 + (p.x - IX) * follow, 9.0, 3.9), IV(1.0 + (p.x - IX) * follow, 8.9, 3.5), eio(u)));
      cam.lookAt(V(lerp(IX, p.x, follow), 8.3, IZ + .3));
      OV.num(t, .05, T.s2 - .05, '1', 'PENNY');
    } else if (t < T.s3) {                             // S2 close-up exterior dial, minute hand creeps
      sunExt(V(0, 31, 0), 14); const u = span(t, T.s2, T.s3);
      cam.position.copy(lerpV(V(1.6, 30.4, 21), V(1.1, 30.8, 19), eio(u))); cam.lookAt(V(0, 32.3, 4));
      OV.num(t, T.s2 - .02, T.s3 - .05, '0.4 SEC', 'PER DAY');
    } else if (t < T.s4) {                             // S3 wide → medium: tower by the river, orbit to the clock stage
      const u = eio(span(t, T.s3, T.s3 + 3.4)), u2 = span(t, T.s3 + 3.4, T.s4);
      sunExt(V(0, 24, 0), lerp(40, 16, u));
      const az = (26 - 12 * u - 4 * u2) * Math.PI / 180, R = lerp(92, 24, u) - 1.5 * u2, h = lerp(9, 31.2, u);
      cam.position.set(R * Math.sin(az), h, R * Math.cos(az)); cam.lookAt(V(0, lerp(23, 32.4, u), 0));
      const k = span(t, T.seven - .1, T.seven + .55); o.dw.visible = k > 0; o.dw.scale.x = Math.max(.001, 3.5 * eo(k)); o.dwT.forEach(m => m.visible = k > .95);
      OV.tag(t, T.london, T.four - .15, 'BIG BEN · LONDON');
      OV.tag(t, T.four, T.s4 - .05, '4 DIALS');
      OV.num(t, T.seven - .05, T.s4 - .05, '7 M', 'EACH DIAL');
    } else if (t < T.s5) {                             // S4 cutaway: pendulum 4.4 m, 310 kg
      sunInt(); const u = span(t, T.s4, T.s5);
      cam.position.copy(lerpV(IV(5.5, 7.6, 22.5), IV(3.6, 8.0, 20), eio(u))); cam.lookAt(IV(0, 8.6, 0));
      o.pm.visible = true; o.pm.userData.set(span(t, T.n44 - .15, T.n44 + .95), span(t, T.n44 + .8, T.n44 + 1.2));
      OV.num(t, T.n44 - .05, T.s5 - .05, '4.4 M', 'PENDULUM');
      OV.tag(t, T.n310, T.s5 - .05, '310 KG');
    } else if (t < T.s6) {                             // S5 close-up bob swinging → rise to the penny stack
      sunInt(); const p = tray();
      if (t < T.fine) {
        const u = span(t, T.s5, T.fine);
        cam.position.copy(lerpV(IV(1.6, 4.1, 7.2), IV(1.3, 4.2, 6.6), eio(u))); cam.lookAt(IV(0, 4.0, 0));
      } else {
        const u = eio(span(t, T.fine, T.fine + 2.2)), u2 = eio(span(t, T.fine + 2.2, T.s6));
        const a = IV(1.3, 4.2, 6.6), b = IV(1.4 + (p.x - IX) * follow, 8.95, 4.4), c = IV(1.15 + (p.x - IX) * follow, 8.85, 3.6);
        cam.position.copy(t < T.fine + 2.2 ? lerpV(a, b, u) : lerpV(b, c, u2));
        cam.lookAt(lerpV(IV(0, 4.0, 0), V(lerp(IX, p.x, follow), 8.3, IZ + .3), u));
        cam.fov = lerp(38, 34, u);
      }
      OV.num(t, T.two - .05, T.fine - .05, '2 SEC', 'PER BEAT');
      OV.tag(t, T.old, T.s6 - .05, 'OLD PENNIES');
    } else if (t < T.s7) {                             // S6 add one → faster
      sunInt(); const u = span(t, T.s6, T.s7); const p = tray(); cam.fov = 34;
      cam.position.copy(lerpV(IV(1.5 + (p.x - IX) * follow, 9.0, 3.8), IV(1.3 + (p.x - IX) * follow, 8.9, 3.4), eio(u)));
      cam.lookAt(V(lerp(IX, p.x, follow), 8.3, IZ + .3));
      const k = span(t, T.gains - .05, T.gains + .4); o.up.visible = k > 0; o.up.scale.setScalar(Math.max(.001, .8 * eback(k))); o.up.position.y = TY + .3 + .12 * Math.sin(t * 5);
      OV.tag(t, T.s6 + .05, T.s7 - .05, 'ADD = FASTER');
      OV.num(t, T.n04b - .05, T.s7 - .05, '+0.4 SEC', 'PER DAY');
    } else if (t < T.s8) {                             // S7 remove one → slower (other side)
      sunInt(); const u = span(t, T.s7, T.s8); const p = tray(); cam.fov = 34;
      cam.position.copy(lerpV(IV(-1.5 + (p.x - IX) * follow, 9.1, 3.8), IV(-1.3 + (p.x - IX) * follow, 8.95, 3.4), eio(u)));
      cam.lookAt(V(lerp(IX, p.x, follow), 8.35, IZ + .3));
      const k = span(t, T.loses - .05, T.loses + .4); o.down.visible = k > 0; o.down.scale.setScalar(Math.max(.001, .8 * eback(k))); o.down.position.y = TY + .45 - .12 * Math.sin(t * 5);
      OV.tag(t, T.s7 + .05, T.s8 - .05, 'REMOVE = SLOWER');
      OV.num(t, T.s7 + .03, T.s8 - .05, '−0.4 SEC', 'PER DAY');
    } else if (t < T.s9) {                             // S8 medium dial: a year of one extra coin
      sunExt(V(0, 31, 0), 14); const u = span(t, T.s8, T.s9);
      cam.position.copy(lerpV(V(-6.2, 28.6, 16.5), V(-5.0, 29.2, 14.2), eio(u))); cam.lookAt(V(0, 31.9, 4));
      OV.tag(t, T.s8 + .1, T.two2 - .15, '+0.4 SEC × 365 DAYS');
      OV.num(t, T.two2 - .05, T.s9 - .05, '2+ MIN', 'FAST PER YEAR');
    } else {                                           // S9 rise to the belfry: the real Big Ben (+ end card)
      const tt = Math.min(t, T.end);
      const ka = eio(span(tt, T.s9, T.n334 - .2)), kb = eio(span(tt, T.n334 - .2, T.end));
      sunExt(V(0, 34, 0), lerp(14, 22, kb));
      const p1 = V(-4.0, 30.4, 17.5), p2 = V(2.6, 37.4, 12.5), p3 = V(-1.0, 37.5, 28);
      cam.position.copy(tt < T.n334 - .2 ? lerpV(p1, p2, ka) : lerpV(p2, p3, kb));
      cam.lookAt(tt < T.n334 - .2 ? lerpV(V(0, 32.3, 4), V(0, 38.7, 0), ka) : lerpV(V(0, 38.7, 0), V(-1.6, 38.2, 0), kb));
      o.steps.visible = tt > T.n334 - .1; o.steps.userData.set(span(tt, T.n334 - .1, T.n334 + 1.3), span(tt, T.n334 + 1.2, T.n334 + 1.6));
      OV.num(t, T.bell - .05, T.end - .05, '13.7', 'TONNES · THE REAL BIG BEN');
      OV.tag(t, T.n334, T.end - .05, '334 STEPS UP');
      OV.endcard(t, T.end); OV.hideCaptionsFrom(T.end + .45);
    }
  },
};
