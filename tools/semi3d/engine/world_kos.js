// Series "Pesan dari Nomorku Sendiri": gang malam (origin), lorong kos (x=60), kamar Raka (x=120).
import { makeKit } from './wkit.js';
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W);
  const R = P.rng(11);
  // ---------- ALLEY ----------
  const road = add(new THREE.PlaneGeometry(3.4, 72), toon({ map: K.tx(K.asphalt(), 2, 36) }), 0, 0, -22, W, { cast: false }); road.rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) { const gut = add(new THREE.BoxGeometry(0.25, 0.08, 72), toon({ color: '#8d8f96' }), s * 1.58, 0.04, -22, W); }
  const wallCols = ['#9cc7c0', '#efe2c4', '#e9b9b0', '#c9d6a3', '#d7d0e8', '#f1cf98'];
  const lit = glow('#ffd77a'), dark = toon({ color: '#2a3148' }), wood = toon({ color: '#7a5434' }), frame = toon({ color: '#f4f1ea' });
  for (const s of [-1, 1]) {
    let z = 12; let i = s > 0 ? 2 : 0;
    while (z > -56) {
      const len = 4 + R() * 3, h = 2.6 + R() * 1.4, col = wallCols[(i++) % wallCols.length];
      const m = add(K.tx ? tbox(0.4, h, len, 2) : null, toon({ map: K.tx(K.wall(col, '#7b7f8a', i), 1, 1) }), s * 1.85, h / 2, z - len / 2, W);
      // windows / doors on the inner face
      const fx = s * 1.64;
      if (R() < 0.7) { const wz = z - len * (0.3 + R() * 0.4), wy = 1.5 + R() * 0.4; const on = R() < 0.55;
        add(new THREE.BoxGeometry(0.06, 0.9, 0.95), frame, fx, wy, wz, W, { cast: false });
        add(new THREE.BoxGeometry(0.07, 0.76, 0.81), on ? lit : dark, fx - s * 0.005, wy, wz, W, { cast: false });
        add(new THREE.BoxGeometry(0.09, 0.05, 0.81), frame, fx - s * 0.01, wy, wz, W, { cast: false }); }
      if (R() < 0.5) { const dz = z - len * 0.75; add(new THREE.BoxGeometry(0.08, 2.0, 0.9), wood, fx, 1.0, dz, W, { cast: false }); }
      if (R() < 0.35) add(new THREE.BoxGeometry(0.35, 0.4, 0.75), toon({ color: '#e8e8ea' }), s * 1.45, 2.3, z - len * 0.5, W);  // AC unit
      if (R() < 0.4) K.plant(s * 1.35, z - len * 0.2, 1, W);
      z -= len;
    }
  }
  // wires
  for (let k = 0; k < 6; k++) { const wire = add(new THREE.CylinderGeometry(0.012, 0.012, 3.8, 4), toon({ color: '#1f2230' }), 0, 3.6 + (k % 2) * 0.2, 6 - k * 11, W, { cast: false }); wire.rotation.z = Math.PI / 2 + (k % 2 ? 0.05 : -0.04); }
  const lamps = [K.lamp(-1.5, 3, 4.2, 1, W), K.lamp(1.5, -11, 4.2, -1, W), K.lamp(-1.5, -26, 4.2, 1, W)];
  // minimarket (start of alley, right side)
  const mm = new THREE.Group(); mm.position.set(4.4, 0, 9); W.add(mm);
  add(tbox(5, 3.6, 4, 2), toon({ color: '#f4f4f4' }), 0, 1.8, 0, mm);
  add(new THREE.BoxGeometry(0.05, 2.2, 3.2), glow('#e9f6ff'), -2.52, 1.2, 0, mm, { cast: false });
  const mmSign = add(new THREE.BoxGeometry(0.12, 0.7, 3.8), [glow('#2a5bd7'), glow('#2a5bd7'), glow('#2a5bd7'), glow('#2a5bd7'), glow('#2a5bd7'), glow('#2a5bd7')], -2.6, 3.0, 0, mm, { cast: false });
  const mmTxt = add(new THREE.PlaneGeometry(3.6, 0.6), K.textMat('MINIMARKET 24 JAM', 1024, 170, '#2a5bd7', '#ffffff', 'bold 110px sans-serif', true), -2.67, 3.0, 0, mm, { cast: false }); mmTxt.rotation.y = -Math.PI / 2;
  // street sign
  const sign = add(new THREE.PlaneGeometry(0.9, 0.3), K.textMat('GG. MELATI II', 512, 170, '#1f6b3a', '#ffffff', 'bold 80px sans-serif', true, '#ffffff'), -1.6, 2.3, -30, W, { cast: false }); sign.rotation.y = Math.PI / 2;
  // houses roofs beyond walls
  for (let k = 0; k < 14; k++) for (const s of [-1, 1]) { const r = add(new THREE.ConeGeometry(3, 1.6, 4), toon({ color: k % 2 ? '#8a4a3a' : '#5a6a8a' }), s * (4.5 + R() * 2), 4 + R(), 8 - k * 5, W, { cast: false }); r.rotation.y = Math.PI / 4; }
  // kos facade at end
  const kos = new THREE.Group(); kos.position.set(0, 0, -58); W.add(kos);
  add(tbox(12, 7.2, 8, 2), toon({ map: K.tx(K.wall('#e8dcc0', '#8a7f6a', 7), 3, 2) }), 0, 3.6, -4, kos);
  add(new THREE.BoxGeometry(12.6, 0.25, 8.6), toon({ color: '#6a3f30' }), 0, 7.3, -4, kos);
  add(new THREE.BoxGeometry(12.4, 0.18, 1.2), toon({ color: '#cfc6b4' }), 0, 3.5, 0.5, kos);
  const kosSign = add(new THREE.PlaneGeometry(3.2, 0.8), K.textMat('KOS PUTRA', 800, 200, '#b8282b', '#ffffff', 'bold 130px sans-serif', true, '#ffffff'), 0, 6.6, 0.02, kos, { cast: false });
  const kwin = [];
  for (let row = 0; row < 2; row++) for (let c = 0; c < 4; c++) {
    const x = -4.5 + c * 3, y = 1.6 + row * 3.1;
    add(new THREE.BoxGeometry(1.4, 1.3, 0.08), frame, x, y, 0.02, kos, { cast: false });
    const on = (row === 1 && c === 2) ? null : (R() < 0.5);
    const pane = add(new THREE.PlaneGeometry(1.2, 1.1), on === null ? glow('#f6c860') : (on ? lit : dark), x, y, 0.07, kos, { cast: false });
    add(new THREE.BoxGeometry(0.06, 1.1, 0.04), frame, x, y, 0.12, kos, { cast: false });
    if (on === null) kwin.push(pane);
  }
  const win7 = kwin[0]; const win7Pos = new THREE.Vector3(1.5, 4.7, -57.8);
  const gate = add(new THREE.BoxGeometry(3, 1.3, 0.08), toon({ color: '#2f3a3f' }), 0, 0.65, 1.2, kos);
  // ---------- CORRIDOR (x=60) ----------
  const C = new THREE.Group(); C.position.set(60, 0, 0); W.add(C);
  const fl = add(new THREE.PlaneGeometry(2.8, 28), toon({ map: K.tx(K.tiles('#d9d2c4', '#cfc7b6', 8), 1.4, 14) }), 0, 0, -9, C, { cast: false }); fl.rotation.x = -Math.PI / 2;
  const ceil = add(new THREE.PlaneGeometry(2.8, 28), toon({ color: '#e9e6df' }), 0, 2.85, -9, C, { cast: false }); ceil.rotation.x = Math.PI / 2;
  const cwall = toon({ map: K.tx(K.wall('#bfd8cf', '#6f8a86', 4, 70), 1, 1) });
  add(tbox(0.2, 2.9, 28, 2.4), cwall, -1.5, 1.45, -9, C); add(tbox(0.2, 2.9, 28, 2.4), cwall, 1.5, 1.45, -9, C);
  add(tbox(2.8, 2.9, 0.2, 2.4), cwall, 0, 1.45, -23, C); add(tbox(2.8, 2.9, 0.2, 2.4), cwall, 0, 1.45, 5, C);
  add(new THREE.PlaneGeometry(1.0, 0.9), glow('#25305a'), 0, 1.7, -22.88, C, { cast: false });
  const doors = {}; const nums = [[5, -2], [6, -6], [7, -10], [8, -14]];
  for (const [n, z] of nums) {
    add(new THREE.BoxGeometry(0.1, 2.15, 1.05), frame, -1.39, 1.07, z, C, { cast: false });
    const piv = new THREE.Group(); piv.position.set(-1.36, 0, z + 0.45); C.add(piv);
    const d = add(new THREE.BoxGeometry(0.06, 2.0, 0.9), toon({ color: n === 7 ? '#8a5a36' : '#7a5434' }), 0.01, 1.0, -0.45, piv);
    const plate = add(new THREE.PlaneGeometry(0.22, 0.22), K.textMat(String(n), 128, 128, '#f6efe0', '#222', 'bold 100px sans-serif', false, '#333'), 0.05, 1.65, -0.45, piv, { cast: false }); plate.rotation.y = Math.PI / 2;
    add(new THREE.SphereGeometry(0.035, 8, 6), toon({ color: '#d9b24a' }), 0.06, 1.0, -0.8, piv);
    const under = add(new THREE.PlaneGeometry(0.03, 0.85), glow('#ffd77a'), -1.33, 0.012, z, C, { cast: false }); under.rotation.x = -Math.PI / 2;
    doors[n] = { piv, under };
    add(new THREE.BoxGeometry(0.3, 0.05, 0.6), toon({ color: '#4a3a2a' }), -1.2, 0.03, z - 0.75, C); // mat
  }
  // shoe rack + sandals
  add(new THREE.BoxGeometry(0.3, 0.45, 0.7), wood, 1.25, 0.23, -12, C);
  const cl = []; const clight = [];
  for (const z of [-1, -8, -15]) { cl.push(add(new THREE.BoxGeometry(0.25, 0.04, 1.1), glow('#f5f8ff'), 0, 2.82, z, C, { cast: false }));
    const L = new THREE.PointLight('#f2f4ff', 6, 9, 1.4); L.position.set(60, 2.5, z); scene.add(L); clight.push(L); }
  // ---------- ROOM (x=120) ----------
  const RM = new THREE.Group(); RM.position.set(120, 0, 0); W.add(RM);
  const rf = add(new THREE.PlaneGeometry(4, 4), toon({ map: K.tx(P.planks(3), 2, 2) }), 0, 0, -2, RM, { cast: false }); rf.rotation.x = -Math.PI / 2;
  const rwall = toon({ map: K.tx(K.wall('#f2e3c6', '#c9b28a', 9, 30), 1, 1) });
  add(tbox(0.15, 2.8, 4, 2), rwall, -2, 1.4, -2, RM); add(tbox(0.15, 2.8, 4, 2), rwall, 2, 1.4, -2, RM); add(tbox(4, 2.8, 0.15, 2), rwall, 0, 1.4, -4, RM);
  add(tbox(4, 2.8, 0.15, 2), rwall, 0, 1.4, 0.6, RM);
  const rc = add(new THREE.PlaneGeometry(4, 4.6), toon({ color: '#f4efe6' }), 0, 2.8, -1.7, RM, { cast: false }); rc.rotation.x = Math.PI / 2;
  add(new THREE.BoxGeometry(1.2, 0.35, 2.1), toon({ color: '#6a4a32' }), 1.3, 0.18, -2.9, RM);
  add(new THREE.BoxGeometry(1.15, 0.2, 2.0), toon({ color: '#f4f4f4' }), 1.3, 0.45, -2.9, RM);
  const blanket = add(new THREE.BoxGeometry(1.18, 0.12, 1.3), toon({ color: '#4a6fb0' }), 1.3, 0.58, -2.5, RM);
  add(new THREE.BoxGeometry(0.7, 0.14, 0.4), toon({ color: '#ffffff' }), 1.3, 0.6, -3.65, RM);
  add(new THREE.BoxGeometry(1.0, 0.06, 0.55), wood, -1.4, 0.75, -3.6, RM); add(new THREE.BoxGeometry(0.9, 0.72, 0.5), toon({ color: '#5a4030' }), -1.4, 0.36, -3.6, RM);
  add(new THREE.CylinderGeometry(0.06, 0.1, 0.35, 8), toon({ color: '#333' }), -1.7, 0.95, -3.7, RM);
  const poster = add(new THREE.PlaneGeometry(0.6, 0.85), K.textMat('★\nGOAL!', 256, 360, '#d94b3c', '#fff6d0', 'bold 70px sans-serif'), -1.0, 1.7, -3.92, RM, { cast: false });
  const rwin = add(new THREE.PlaneGeometry(1.1, 1.0), toon({ map: K.tx(K.curtainCanvas(), 1, 1), emissive: '#3a2a10' }), -1.92, 1.6, -1.6, RM, { cast: false }); rwin.rotation.y = Math.PI / 2;
  const rdoorPiv = new THREE.Group(); rdoorPiv.position.set(-1.0, 0, 0.52); RM.add(rdoorPiv);
  add(new THREE.BoxGeometry(0.9, 2.0, 0.06), toon({ color: '#8a5a36' }), 0.45, 1.0, 0, rdoorPiv);
  const rlight = new THREE.PointLight('#ffe2b0', 7, 8, 1.4); rlight.position.set(120, 2.5, -2); scene.add(rlight);
  const bulb = add(new THREE.SphereGeometry(0.1, 10, 8), glow('#fff2c8'), 0, 2.65, -2, RM, { cast: false });

  return {
    win7Pos,
    state(S, f, L) {
      const al = S.alleyLamps ?? 1; lamps.forEach((l, i) => { l.light.intensity = 9 * al; l.head.material.color.set(al > 0.5 ? '#ffe7a8' : '#444'); });
      const cOn = S.corr ?? 1; clight.forEach((l) => l.intensity = 6 * cOn); cl.forEach((m) => m.material.color.set(cOn > 0.5 ? '#f5f8ff' : '#3a3d48'));
      for (const n of [5, 6, 7, 8]) { doors[n].piv.rotation.y = n === 7 ? -(S.door7 || 0) * 1.6 : 0; doors[n].under.visible = n === 7 ? (S.under7 ?? 1) > 0.5 : n === 8; }
      win7.material.color.set((S.win7 ?? 1) > 0.5 ? '#f6c860' : '#2a3148');
      rlight.intensity = 7 * (S.room ?? 1); bulb.material.color.set((S.room ?? 1) > 0.5 ? '#fff2c8' : '#555');
      rdoorPiv.rotation.y = (S.rdoor || 0) * 1.4;
    },
  };
}
