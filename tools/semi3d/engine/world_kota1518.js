// Wabah Menari 1518 (Brainova × Arka, tayang 18 Des 2026). Membungkus world_arka.js (markas, atap, dll.) + 1 zona baru:
//  KT (480,0,0)  KOTA ABAD KE-16 (ilustratif, generik — bukan rekonstruksi bangunan nyata): jalan batu sepanjang z (x -3..3, z +8..-52),
//                rumah kayu bertiang (setengah kayu, atap pelana curam menghadap jalan) di kedua sisi, alun-alun z -8..-16 tanpa rumah,
//                panggung kayu di (0,0,-12.5) menghadap +z (state stage 0..1: tiang dulu, papan menyusul, bendera segitiga di akhir),
//                gereja batu merah muda dengan menara runcing generik di ujung jalan (z≈-50), tong kayu di tepi jalan (tempat duduk, y 0.55).
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const KT = [480, 0, 0];
export { MK, LB, GP, RF, PT, DS };
export const BARRELS = [[-2.45, 1.2], [2.45, -1.6], [-2.45, -4.6], [2.45, 2.6], [-2.45, -18.5], [2.45, -19.5]];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B = baseArka(api);
  const col = (c) => toon({ color: c });
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const T = new THREE.Group(); T.position.set(...KT); scene.add(T);
  // cobbles (street) + packed earth outside
  const cob = (() => { const [c, g] = cv(256, 256), r = P.rng(31); g.fillStyle = '#7a7068'; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 21) for (let x = (y / 21 % 2) * 12 - 12; x < 256; x += 25) { const l = 58 + r() * 16; g.fillStyle = `hsl(30,10%,${l}%)`; g.beginPath(); g.ellipse(x + 12, y + 10, 10.5 + r() * 1.5, 8.5, 0, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.ellipse(x + 9, y + 7, 5, 3, 0, 0, 7); g.fill(); } return c; })();
  flat(7.2, 62, toon({ map: K.tx(cob, 3, 26) }), 0, 0, -22, T);
  flat(40, 70, toon({ map: K.tx(P.dirt(32), 10, 16), color: '#b8a888' }), 0, -0.06, -22, T);
  // half-timbered facade: plaster + dark beams + braces
  const timber = (base, seed) => { const [c, g] = cv(256, 256), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(0,0,0,${0.02 + r() * 0.04})`; g.beginPath(); g.ellipse(r() * 256, r() * 256, 6 + r() * 20, 4 + r() * 10, 0, 0, 7); g.fill(); }
    g.strokeStyle = '#4a2e1e'; g.lineWidth = 12; g.strokeRect(6, 6, 244, 244);
    g.beginPath(); g.moveTo(0, 128); g.lineTo(256, 128); g.moveTo(85, 0); g.lineTo(85, 256); g.moveTo(171, 0); g.lineTo(171, 256); g.stroke();
    g.lineWidth = 9; g.beginPath(); g.moveTo(6, 128); g.lineTo(85, 6); g.moveTo(250, 128); g.lineTo(171, 6); g.moveTo(6, 250); g.lineTo(85, 128); g.moveTo(250, 250); g.lineTo(171, 128); g.stroke(); return c; };
  const facades = ['#efe2c8', '#f2d8b0', '#e8d0c0', '#f4e8d0', '#e2d6b8', '#f0d4bc'].map((c, i) => toon({ map: K.tx(timber(c, 40 + i), 1, 2) }));
  const roofCols = ['#8a3a2a', '#7a4030', '#9a4a32', '#6a3a2e'];
  const shutterCols = ['#2f6a5a', '#3a5a8a', '#8a3a2a', '#5a7a3a'];
  // side = -1 (left of street, front faces +x) or +1 (right, front faces -x)
  const house = (side, z, w, h, d, i) => {
    const xc = side * (3.6 + d / 2), fx = side * 3.6; // front plane x
    add(tbox(d, h, w, 2), facades[i % facades.length], xc, h / 2, z, T);
    add(tbox(d + 0.02, 0.5, w + 0.02, 1), col('#b8aa98'), xc, 0.25, z, T); // stone plinth
    // gable roof: triangle (w x rh) facing the street, extruded through the house depth
    const rh = w * 0.95; const sh = new THREE.Shape(); sh.moveTo(-w / 2 - 0.18, 0); sh.lineTo(0, rh); sh.lineTo(w / 2 + 0.18, 0); sh.closePath();
    const rg = new THREE.ExtrudeGeometry(sh, { depth: d + 0.3, bevelEnabled: false });
    const rf = new THREE.Mesh(rg, [col('#e8d8c0'), col(roofCols[i % roofCols.length])]); rf.rotation.y = Math.PI / 2; rf.position.set(xc - (d + 0.3) / 2, h, z); rf.castShadow = true; rf.receiveShadow = true; T.add(rf);
    // gable infill on the street side (plaster triangle with beams)
    // windows: 2 floors x 2, shutters
    const winM = col('#2e2a3a'), frM = col('#4a2e1e');
    for (const fl of [0, 1]) for (const k of [-1, 1]) { if (fl === 0 && k === -1) continue;
      const wy = 1.4 + fl * 1.9, wz = z + k * w * 0.24;
      add(new THREE.BoxGeometry(0.06, 0.8, 0.6), winM, fx + side * -0.0 - side * 0.0 + (side < 0 ? 0.03 : -0.03), wy, wz, T);
      add(new THREE.BoxGeometry(0.07, 0.86, 0.06), frM, fx + (side < 0 ? 0.04 : -0.04), wy, wz, T);
      for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.05, 0.84, 0.28), col(shutterCols[(i + fl) % shutterCols.length]), fx + (side < 0 ? 0.04 : -0.04), wy, wz + s * 0.46, T); }
    // attic window in gable
    add(new THREE.BoxGeometry(0.06, 0.5, 0.4), winM, fx + (side < 0 ? 0.03 : -0.03), h + 0.8, z, T);
    // door
    add(new THREE.BoxGeometry(0.08, 1.5, 0.75), col('#5a3420'), fx + (side < 0 ? 0.04 : -0.04), 0.75, z - w * 0.24, T);
    add(new THREE.BoxGeometry(0.4, 0.14, 0.9), col('#8a8278'), fx + side * -0.2, 0.07, z - w * 0.24, T); // step
  };
  const rowZ = (z0, z1) => { const out = []; let z = z0; let i = 0; while (z - 2.6 > z1) { const w = 2.6 + ((i * 7) % 3) * 0.3; out.push([z - w / 2, w, i]); z -= w + 0.04; i++; } return out; };
  for (const side of [-1, 1]) {
    for (const [z, w, i] of rowZ(8, -8.4)) house(side, z, w, 4.6 + ((i + (side > 0 ? 1 : 0)) % 3) * 0.6, 3.2, i + (side > 0 ? 3 : 0));
    for (const [z, w, i] of rowZ(-16.2, -42)) house(side, z, w, 4.6 + ((i + (side > 0 ? 2 : 0)) % 3) * 0.6, 3.2, i + (side > 0 ? 1 : 4));
  }
  // square edges: low stone wall + a well + trees behind the square
  for (const side of [-1, 1]) { add(tbox(0.4, 0.6, 7.6, 1), toon({ map: K.tx(P.stone(33, 30, 10, 60), 3, 1) }), side * 5.6, 0.3, -12.2, T);
    add(new THREE.CylinderGeometry(0.25, 0.32, 2.6, 8), col('#6a4a2e'), side * 7.5, 1.3, -11, T); add(new THREE.SphereGeometry(1.7, 12, 10), col('#5a8a44'), side * 7.5, 3.3, -11, T); }
  add(new THREE.CylinderGeometry(0.7, 0.75, 0.7, 16), toon({ map: K.tx(P.stone(34, 30, 10, 62), 3, 1) }), -4.2, 0.35, -9.4, T);
  add(new THREE.CylinderGeometry(0.62, 0.62, 0.02, 16), col('#2a3a4a'), -4.2, 0.7, -9.4, T);
  // stage (built over state.stage): 4 posts, 6 boards, bunting
  const stG = new THREE.Group(); stG.position.set(0, 0, -12.5); T.add(stG);
  const posts = [[-1.7, -0.95], [1.7, -0.95], [-1.7, 0.95], [1.7, 0.95]].map(([x, z]) => add(new THREE.BoxGeometry(0.16, 0.7, 0.16), col('#6a4a2e'), x, 0.35, z, stG));
  const boardM = toon({ map: K.tx(P.planks(35), 1, 1) });
  const boards = []; for (let i = 0; i < 6; i++) boards.push(add(new THREE.BoxGeometry(3.7, 0.07, 0.36), boardM, 0, 0.735, -0.95 + 0.18 + i * 0.37, stG));
  const front = add(new THREE.BoxGeometry(3.7, 0.62, 0.05), col('#8a6040'), 0, 0.36, 1.07, stG);
  const poles = [-1.8, 1.8].map((x) => add(new THREE.CylinderGeometry(0.04, 0.05, 2.6, 8), col('#5a3a22'), x, 1.3, -1.0, stG));
  const flags = []; const flagCols = ['#d23a32', '#f2b530', '#2f6a9a', '#f4efe4', '#3f8a44'];
  for (let i = 0; i < 11; i++) { const x = -1.6 + i * 0.32; const sh = new THREE.Shape(); sh.moveTo(-0.13, 0); sh.lineTo(0.13, 0); sh.lineTo(0, -0.26); sh.closePath();
    const m = add(new THREE.ShapeGeometry(sh), toon({ color: flagCols[i % 5], side: THREE.DoubleSide }), x, 2.5 - Math.sin((i / 10) * Math.PI) * 0.25, -1.0, stG, { cast: false }); flags.push(m); }
  const rope = add(new THREE.BoxGeometry(3.6, 0.02, 0.02), col('#3a2a20'), 0, 2.42, -1.0, stG, { cast: false });
  // barrels (seats)
  const barM = toon({ map: K.tx(P.planks(36), 2, 1), color: '#c8a070' });
  for (const [x, z] of BARRELS) { add(new THREE.CylinderGeometry(0.28, 0.25, 0.55, 12), barM, x, 0.275, z, T); add(new THREE.CylinderGeometry(0.29, 0.29, 0.04, 12), col('#3a3a40'), x, 0.45, z, T); }
  // church at the end (generic red sandstone, pointed spire)
  const sand = toon({ map: K.tx(P.stone(37, 8, 30, 62), 4, 6), color: '#e0a898' });
  add(tbox(9, 13, 9, 2), sand, 0, 6.5, -50, T);
  add(tbox(3.4, 22, 3.4, 2), sand, -2.2, 11, -45.6, T);
  add(new THREE.ConeGeometry(2.1, 12, 8), col('#b87868'), -2.2, 28, -45.6, T);
  const rose = add(new THREE.CircleGeometry(1.4, 20), col('#3a4a8a'), 1.6, 8.5, -45.48, T, { cast: false });
  add(new THREE.BoxGeometry(2.2, 3.6, 0.1), col('#4a2e1e'), 1.6, 1.8, -45.48, T);
  // distant roofs + hills
  for (let i = 0; i < 16; i++) { const x = (i % 2 ? 1 : -1) * (10 + (i * 3.7) % 14), z = -10 - i * 3.2; add(new THREE.BoxGeometry(4, 5 + (i % 3), 4), col(['#e8d8c0', '#d8c4a8', '#f0e0c8'][i % 3]), x, 2.5, z, T);
    const r = new THREE.Mesh(new THREE.ConeGeometry(3.1, 3, 4), col(roofCols[i % 4])); r.rotation.y = Math.PI / 4; r.position.set(x, 6.4 + (i % 3), z); T.add(r); }
  for (const [x, z, r] of [[-40, -90, 26], [30, -100, 32], [70, -70, 22], [-70, -60, 20]]) add(new THREE.SphereGeometry(r, 16, 10), col('#8aac7a'), x, -r * 0.55, z, T);
  const kl = new THREE.PointLight('#fff0d0', 2, 16, 1.2); kl.position.set(0, 4, 2); T.add(kl);
  return {
    state(S, f) {
      const z = S.zone || 'markas';
      B.state(S, f);
      const on = z === 'kota'; T.visible = on; kl.visible = on; kl.intensity = on ? (S.kl ?? 2) : 0;
      if (!on) return;
      const k = S.stage ?? 1; stG.visible = k > 0.001;
      posts.forEach((p, i) => { const t = Math.max(0, Math.min(1, k * 4 - i * 0.5)); p.scale.y = Math.max(0.01, t); p.position.y = 0.35 * t; p.visible = t > 0.01; });
      boards.forEach((b, i) => { const t = Math.max(0, Math.min(1, (k - 0.35) * 9 - i * 0.6)); b.visible = t > 0.01; b.position.y = 0.735 + (1 - t) * 0.5; });
      front.visible = k > 0.9; const fk = Math.max(0, Math.min(1, (k - 0.85) / 0.15));
      poles.forEach((p) => { p.visible = fk > 0.01; p.scale.y = Math.max(0.01, fk); p.position.y = 1.3 * fk; });
      flags.forEach((m, i) => { m.visible = fk > 0.99; m.rotation.x = Math.sin(f * 0.06 + i) * 0.15; }); rope.visible = fk > 0.99;
    },
  };
}
