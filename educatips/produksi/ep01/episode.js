// EP01 — The World's Tallest Building Is Never Fully Clean (Burj Khalifa window cleaning)
// Scale: 1 unit = 20 m  (828 m tower = 41.4 units)
export default {
  sky: 'desert',
  keywords: ['Burj', 'Khalifa', 'Dubai', 'twelve', 'thirty-six', 'three', 'months', 'seventeen', 'Four', 'top', 'again.', 'Educatips'],
  sources: 'Khaleej Times · Emirates 24|7 · Burj Khalifa official data',
  init({ THREE, L, stage, W }) {
    const { B, V } = L; const S = stage.scene; const o = this.o = {};
    stage.setFog(160, 700);
    // ground: park plaza around the tower, maket city beyond
    S.add(L.box(68, .15, 68, 0xeee3cc, 0, 0, 0));
    S.add(B.city({ inner: 36, outer: 170, count: 340, seed: 5, maxH: 5 }));
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; const p = B.palm(1.6 + L.rnd(i) * .6); p.position.set(Math.cos(a) * 31, 0, Math.sin(a) * 31); S.add(p); }
    // the tower
    o.tower = B.setbackTower({ height: 41.4, core: 1.25, wingW: 1.7, spire: 6.2,
      tiers: [[6, 3.9], [11, 3.5], [16, 3.1], [21, 2.7], [25, 2.25], [28.5, 1.8], [31.2, 1.35], [33.4, .95]] });
    S.add(o.tower);
    // measuring line (828 m)
    o.meas = B.measure(41.4, 10); o.meas.position.set(-9, 0, 3); S.add(o.meas);
    // 17 football pitches in front of the tower
    o.pitches = [];
    for (let i = 0; i < 17; i++) { const c = i % 6, r = Math.floor(i / 6); const p = B.pitch(3.4, 5.2); p.position.set(-9.5 + c * 3.8, .1, 10 + r * 5.8); S.add(p); o.pitches.push(p); }
    // cleaning machines (gondolas) on the three wings' faces
    o.gond = [];
    const faces = [[0, 2.9, .85], [1, 2.4, .85], [2, 2.0, .85], [0, 2.0, -.85], [1, 3.0, -.85], [2, 2.6, -.85]];
    faces.forEach(([w, along, side], i) => {
      const g = B.gondola(1.5, 0xf3f3f0, .45); const ang = w * Math.PI * 2 / 3;
      const holder = new THREE.Group(); holder.rotation.y = ang; holder.add(g); g.position.set(along, 0, side + (side > 0 ? .18 : -.18)); if (side < 0) g.rotation.y = Math.PI;
      holder.userData = { base: 18 + (i % 3) * 5, speed: .35 + .05 * i }; S.add(holder); o.gond.push(holder);
    });
    // hero gondola with two workers (close-up) on wing 0 front face
    o.hero = new THREE.Group(); const hg = B.gondola(1.6, 0xf3f3f0, .5); o.hero.add(hg);
    o.w1 = B.person(0x2f6db3, 1.0); o.w1.position.set(-.35, .12, -.05); o.w2 = B.person(0x2f6db3, 1.0); o.w2.position.set(.4, .12, -.05);
    hg.add(o.w1, o.w2); o.hero.position.set(2.2, 16.6, .85 + .2); S.add(o.hero);
    // descending "clean" ring
    o.ring = new THREE.Mesh(new THREE.TorusGeometry(4.6, .12, 8, 48), L.GOLD()); o.ring.rotation.x = Math.PI / 2; S.add(o.ring);
    stage.setSun(V(.45, .95, 1), V(0, 18, 4), 48);
    // anchors
    const T = this.T = {};
    T.s2 = W.at('The'); T.s3 = W.at('Its'); T.pitch = W.at('roughly'); T.s4 = W.at('To'); T.twelve = W.at('twelve'); T.each = W.at('each');
    T.s5 = W.at('Inside'); T.n36 = W.at('thirty-six'); T.squee = W.at('squeegees'); T.s6 = W.at('Top'); T.s7 = W.at('And', 0, T.s6);
    T.back = W.at('They', 0, T.s7); T.four = W.at('Four'); T.end = W.at('Follow'); T.n828 = W.at('828'); T.dubai = W.at('Dubai'); T.n120 = W.at('120,000');
    T.clean = W.at('cleaning');
  },
  duration({ W }) { return W.end + 1.4; },
  cuts() { const T = this.T; return [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.end]; },
  frame(t, { L, stage, OV }) {
    const { V, lerpV, eio, eo, span } = L; const cam = stage.cam; const o = this.o, T = this.T;
    o.meas.visible = false; o.pitches.forEach(p => p.visible = false); o.ring.visible = false; o.hero.visible = true;
    o.gond.forEach((g, i) => { g.visible = true; g.position.y = g.userData.base - ((t * g.userData.speed) % 6); });
    cam.fov = 38;
    if (t < T.s2) {                                   // S1 hook: close facade, rising
      const u = span(t, 0, T.s2);
      cam.position.copy(lerpV(V(5.6, 9, 9.5), V(4.4, 15.5, 7.2), eio(u))); cam.lookAt(V(1.6, 12 + u * 6.5, 0)); cam.fov = 42;
      o.hero.visible = false;
      OV.num(t, .25, T.s2 - .05, { to: 24348, dur: 1.6 }, 'WINDOWS');
      OV.tag(t, T.clean, T.s2 - .05, 'BURJ KHALIFA · DUBAI');
    } else if (t < T.s3) {                            // S2 wide: 828 m
      const u = span(t, T.s2, T.s3);
      cam.position.copy(lerpV(V(30, 5, 70), V(18, 8, 60), eio(u))); cam.lookAt(V(-1, 19.5, 0));
      o.meas.visible = true; o.meas.userData.set(span(t, T.n828 - .2, T.n828 + 1.2), span(t, T.n828 + 1.0, T.n828 + 1.5));
      OV.num(t, T.n828 - .15, T.s3 - .05, { to: 828, dur: 1.1, suffix: ' M' }, 'TALLEST BUILDING ON EARTH');
      OV.tag(t, T.dubai, T.s3 - .05, 'DUBAI · UNITED ARAB EMIRATES');
    } else if (t < T.s4) {                            // S3 glass = 17 pitches
      const u = span(t, T.s3, T.s4);
      cam.position.copy(lerpV(V(14, 30, 52), V(8, 34, 46), eio(u))); cam.lookAt(V(1, 6, 10));
      o.pitches.forEach((p, i) => { const k = span(t, T.pitch + i * .075, T.pitch + i * .075 + .25); p.visible = k > 0; p.scale.setScalar(.4 + .6 * L.eback(k)); });
      OV.num(t, T.n120 - .1, T.s4 - .05, { to: 120000, dur: 1.2, suffix: ' M²' }, 'OF GLASS');
      OV.tag(t, T.pitch, T.s4 - .05, '≈ 17 FOOTBALL PITCHES');
    } else if (t < T.s5) {                            // S4 machines on tracks
      const u = span(t, T.s4, T.s5);
      cam.position.copy(lerpV(V(10, 14, 17), V(7.5, 17, 13.5), eio(u))); cam.lookAt(V(1, 19.5, 0));
      OV.num(t, T.twelve - .1, T.s5 - .05, '12', 'CLEANING MACHINES');
      OV.tag(t, T.each, T.s5 - .05, '13 TONNES EACH');
    } else if (t < T.s6) {                            // S5 close-up workers
      const u = span(t, T.s5, T.s6);
      o.hero.position.y = 16.6 - u * .6;
      o.w1.rotation.y = Math.sin(t * 5) * .5; o.w2.rotation.y = Math.sin(t * 5 + 1.6) * .5;
      const hy = o.hero.position.y; cam.position.copy(lerpV(V(2.75, hy + 1.0, 2.75), V(2.55, hy + .8, 2.2), eio(u))); cam.lookAt(V(2.2, hy + .2, 1.05)); cam.fov = 40;
      OV.num(t, T.n36 - .1, T.s6 - .05, '36', 'WORKERS', { top: 170 });
      OV.tag(t, T.squee, T.s6 - .05, 'SQUEEGEE + SOAPY WATER', 470);
    } else if (t < T.s7) {                            // S6 three months, ring descends
      const u = span(t, T.s6, T.s7);
      cam.position.copy(lerpV(V(26, 12, 44), V(22, 14, 40), eio(u))); cam.lookAt(V(0, 18, 0));
      o.ring.visible = true; o.ring.position.y = 34 - 32 * eio(u); const rr = 1 + (34 - o.ring.position.y) / 34 * .55; o.ring.scale.setScalar(.55 * rr + .1);
      o.hero.position.y = o.ring.position.y - .2;
      OV.num(t, T.s6 + .55, T.s7 - .05, '3', 'MONTHS, TOP TO BOTTOM');
    } else if (t < T.end) {                           // S7 reach the ground ... back to the top
      if (t < T.back) {
        const u = span(t, T.s7, T.back);
        o.hero.position.y = 1.9 - u * 1.3;
        cam.position.copy(lerpV(V(4.6, 1.3, 5.2), V(4.0, 1.0, 4.4), eio(u))); cam.lookAt(V(2.2, .9, 1));
        OV.tag(t, T.s7 + .2, T.back - .05, 'BOTTOM REACHED');
      } else {
        const u = span(t, T.back, T.back + 1.8);
        o.hero.position.y = .7 + 33 * eio(span(t, T.back + .2, T.back + 1.6));
        cam.position.copy(lerpV(V(4.0, 1.0, 4.4), V(9, 33, 15), eio(u))); cam.lookAt(V(1.8, lerp(1.0, 31, eio(u)), 0.4));
        o.ring.visible = t > T.four - .3; o.ring.position.y = 34 - 6 * span(t, T.four - .3, T.end); o.ring.scale.setScalar(.45);
        OV.num(t, T.four - .1, T.end - .05, '×4', 'EVERY YEAR');
        OV.tag(t, T.back + .3, T.four - .15, 'START AGAIN FROM THE TOP');
      }
    } else {                                          // end card
      cam.position.set(9, 33, 15); cam.lookAt(V(1.5, 31, 0));
      OV.endcard(t, T.end); OV.hideCaptionsFrom(T.end + .45);
    }
    function lerp(a, b, k) { return a + (b - a) * k; }
  },
};
