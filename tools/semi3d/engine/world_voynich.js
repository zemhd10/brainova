// Manuskrip Voynich (Brainova × Arka, tayang 24 Des 2026). Membungkus world_arka.js (markas, lab dll.) + tambahan:
//  markas: meja kecil di DESK (depan kanan Arka) dengan buku kulit tua terbuka (halaman = ilustrasi & aksara KARANGAN SENDIRI). state book 0/1.
//  VL (1620,0,0)  RUANG VILA ITALIA 1912 (generik): lantai terakota, dinding oker, jendela lengkung siang (langit + pohon cemara + bukit dilukis),
//                 rak buku kiri, peti kayu di CHEST berisi buku tua; state lid 0..1 (tutup peti membuka ke belakang).
//  YL (1680,0,0)  RUANG ARSIP PERPUSTAKAAN MODERN (generik, tanpa logo/nama): lantai batu gelap, rak buku tinggi berlampu hangat di belakang,
//                 alas di CASE dengan kotak kaca berisi buku terbuka; lampu sorot redup. state spot 0..1.
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
import { pageDraw } from './props_voynich.js';
export const VL = [1620, 0, 0], YL = [1680, 0, 0];
export const DESK = [0.62, 0, -0.15], CHEST = [0.35, 0, -1.3], CASE = [0, 0, -1.0];
export { MK, LB, GP, RF, PT, DS };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B = baseArka(api);
  const col = (c) => toon({ color: c });
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const lights = { vila: [], yale: [] };
  const L = (zone, par, c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); par.add(l); lights[zone].push([l, i]); return l; };
  const pageTex = (kind, seed) => { const [c, g] = cv(360, 500); pageDraw(g, 0, 0, 360, 500, kind, seed, { s: 13 }); g.strokeStyle = 'rgba(80,50,20,.5)'; g.lineWidth = 4; g.strokeRect(2, 2, 356, 496); const t = K.tx(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
  const texL = pageTex('plant', 3), texR = pageTex('text', 7);
  /** open book: cover + two page blocks with painted tops; returns group (origin at spine, bottom) */
  const makeBook = (par, s = 1) => { const g = new THREE.Group(); par.add(g); g.scale.setScalar(s);
    add(new THREE.BoxGeometry(0.52, 0.025, 0.36), col('#6a3e22'), 0, 0.012, 0, g);
    for (const k of [-1, 1]) { const pg = new THREE.Group(); pg.position.set(0, 0.025, 0); pg.rotation.z = -k * 0.1; g.add(pg);
      add(new THREE.BoxGeometry(0.24, 0.03, 0.33), col('#e6d2a6'), k * 0.125, 0.015, 0, pg);
      const top = add(new THREE.PlaneGeometry(0.24, 0.33), new THREE.MeshToonMaterial ? toon({ map: k < 0 ? texL : texR }) : null, k * 0.125, 0.031, 0, pg, { cast: false }); top.rotation.x = -Math.PI / 2; }
    return g; };
  // ======================= MARKAS: small table + book =======================
  const MD = new THREE.Group(); MD.position.set(MK[0] + DESK[0], 0, MK[2] + DESK[2]); scene.add(MD);
  const wood = toon({ map: K.tx(P.planks(41), 1, 1) });
  wb(0.85, 0.05, 0.6, 0, 0.76, 0, wood, MD); for (const [x, z] of [[-0.37, -0.25], [0.37, -0.25], [-0.37, 0.25], [0.37, 0.25]]) add(new THREE.BoxGeometry(0.05, 0.74, 0.05), col('#5a3a22'), x, 0.37, z, MD);
  const bkM = makeBook(MD, 1.0); bkM.position.set(-0.05, 0.785, 0.02); bkM.rotation.y = 0.12;
  // ======================= VILA 1912 =======================
  const V = new THREE.Group(); V.position.set(...VL); scene.add(V);
  flat(7, 6, toon({ map: K.tx(K.tiles('#c8704a', '#b8603e', 8, 51), 4, 4) }), 0, 0, 0.5, V);
  const ochre = toon({ map: K.tx(K.wall('#e8c088', '#c89a62', 52, 30), 3, 1) });
  wb(7, 3.2, 0.14, 0, 1.6, -2.57, ochre, V); wb(0.14, 3.2, 6, -3.5, 1.6, 0.5, ochre, V); wb(0.14, 3.2, 6, 3.5, 1.6, 0.5, ochre, V);
  add(new THREE.PlaneGeometry(7, 6), col('#d8b080'), 0, 3.2, 0.5, V, { cast: false }).rotation.x = Math.PI / 2;
  for (let i = -3; i <= 3; i++) add(new THREE.BoxGeometry(0.16, 0.14, 6), col('#6a4428'), i * 1.1, 3.1, 0.5, V);
  const view = (() => { const [c, g] = cv(256, 384); const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#7ab8e8'); gr.addColorStop(1, '#d8ecf6'); g.fillStyle = gr; g.fillRect(0, 0, 256, 384);
    g.fillStyle = '#a8c088'; g.beginPath(); g.moveTo(0, 270); g.quadraticCurveTo(90, 220, 256, 260); g.lineTo(256, 384); g.lineTo(0, 384); g.fill(); g.fillStyle = '#8aa870'; g.beginPath(); g.moveTo(0, 310); g.quadraticCurveTo(140, 270, 256, 320); g.lineTo(256, 384); g.lineTo(0, 384); g.fill();
    for (const [x, h] of [[50, 120], [90, 150], [200, 130]]) { g.fillStyle = '#2f5a34'; g.beginPath(); g.ellipse(x, 300 - h / 2, 12, h / 2, 0, 0, 7); g.fill(); }
    g.fillStyle = '#e8d8b8'; g.fillRect(140, 250, 40, 26); g.fillStyle = '#b8603e'; g.beginPath(); g.moveTo(134, 252); g.lineTo(160, 236); g.lineTo(186, 252); g.fill(); return c; })();
  const archShape = new THREE.Shape(); archShape.moveTo(-0.6, 0); archShape.lineTo(-0.6, 1.2); archShape.absarc(0, 1.2, 0.6, Math.PI, 0, true); archShape.lineTo(0.6, 0); archShape.lineTo(-0.6, 0);
  const archGeo = new THREE.ShapeGeometry(archShape); { const pos = archGeo.attributes.position, uv = archGeo.attributes.uv; for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) + 0.6) / 1.2, pos.getY(i) / 1.8); }
  add(archGeo, new THREE.MeshBasicMaterial({ map: K.tx(view) }), -1.4, 0.9, -2.49, V, { cast: false, recv: false });
  add(new THREE.BoxGeometry(1.4, 0.1, 0.18), col('#6a4428'), -1.4, 0.88, -2.45, V); add(new THREE.BoxGeometry(0.05, 1.8, 0.04), col('#6a4428'), -1.4, 1.8, -2.46, V); add(new THREE.BoxGeometry(1.2, 0.05, 0.04), col('#6a4428'), -1.4, 1.55, -2.46, V);
  // shelf left with books
  wb(0.45, 2.3, 1.6, -3.2, 1.15, -1.2, toon({ map: K.tx(P.planks(53), 1, 1) }), V);
  for (let s = 0; s < 4; s++) for (let b = 0; b < 9; b++) add(new THREE.BoxGeometry(0.26, 0.28 + (b * 5 % 4) * 0.03, 0.12), col(['#6a2a22', '#3a4a2a', '#5a3a22', '#2a3a5a', '#7a5a2a'][(b + s) % 5]), -3.1, 0.5 + s * 0.52, -1.85 + b * 0.16, V);
  // chest with books (lid pivots at back top edge)
  const CH = new THREE.Group(); CH.position.set(...CHEST); V.add(CH);
  const chestW = toon({ map: K.tx(P.planks(54, 1), 1, 1), color: '#a87040' });
  wb(1.0, 0.5, 0.6, 0, 0.25, 0, chestW, CH); for (const x of [-0.42, 0.42]) add(new THREE.BoxGeometry(0.05, 0.52, 0.62), col('#3a3a40'), x, 0.25, 0, CH);
  add(new THREE.BoxGeometry(0.92, 0.02, 0.52), col('#2a1a10'), 0, 0.49, 0, CH);
  for (let i = 0; i < 5; i++) add(new THREE.BoxGeometry(0.22, 0.06, 0.3), col(['#6a3e22', '#7a2a22', '#4a3a2a', '#6a4a2a', '#5a2a1a'][i]), -0.32 + i * 0.16, 0.48, (i % 2) * 0.05 - 0.03, CH).rotation.y = (i - 2) * 0.12;
  const lid = new THREE.Group(); lid.position.set(0, 0.5, -0.3); CH.add(lid);
  wb(1.02, 0.08, 0.62, 0, 0.04, 0.31, chestW, lid); add(new THREE.BoxGeometry(0.06, 0.1, 0.64), col('#3a3a40'), -0.42, 0.04, 0.31, lid); add(new THREE.BoxGeometry(0.06, 0.1, 0.64), col('#3a3a40'), 0.42, 0.04, 0.31, lid);
  add(new THREE.BoxGeometry(0.12, 0.12, 0.03), col('#c8a040'), 0, -0.02, 0.62, lid);
  const rug = flat(2.4, 1.6, col('#8a3a2a'), 0.2, 0.02, -0.3, V); rug.material.polygonOffset = true; rug.material.polygonOffsetFactor = -2;
  L('vila', V, '#fff2d8', 3.2, 9, -1.2, 2.4, 0.5); L('vila', V, '#ffe8c0', 1.6, 7, 1.5, 2.0, 1.5);
  // ======================= YALE ARCHIVE (generic) =======================
  const Y = new THREE.Group(); Y.position.set(...YL); scene.add(Y);
  flat(8, 7, toon({ map: K.tx(K.tiles('#3a3e48', '#343842', 6, 61), 4, 4) }), 0, 0, 0.5, Y);
  wb(8, 4, 0.14, 0, 2, -3.0, col('#2a2e38'), Y); wb(0.14, 4, 7, -4, 2, 0.5, col('#2a2e38'), Y); wb(0.14, 4, 7, 4, 2, 0.5, col('#2a2e38'), Y);
  add(new THREE.PlaneGeometry(8, 7), col('#1e222a'), 0, 4, 0.5, Y, { cast: false }).rotation.x = Math.PI / 2;
  const spines = (() => { const [c, g] = cv(512, 512), r = P.rng(62); g.fillStyle = '#2a1e14'; g.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 6; row++) { let x = 0; while (x < 512) { const w = 12 + r() * 16, h = 60 + r() * 18; g.fillStyle = ['#7a3a2a', '#5a4a2a', '#3a4a5a', '#6a5a3a', '#4a2a22', '#8a6a3a'][Math.floor(r() * 6)]; g.fillRect(x, row * 85 + 85 - h, w - 2, h); g.fillStyle = 'rgba(255,220,150,.35)'; g.fillRect(x + 2, row * 85 + 85 - h + 10, w - 6, 3); x += w; }
      g.fillStyle = '#5a3e26'; g.fillRect(0, row * 85 + 80, 512, 6); } return c; })();
  const spM = toon({ map: K.tx(spines, 2, 1), emissive: '#ffcf8a', emissiveIntensity: 0.12 });
  add(new THREE.PlaneGeometry(7.6, 3.4), spM, 0, 1.8, -2.92, Y, { cast: false });
  for (const s of [-1, 1]) { const m = add(new THREE.PlaneGeometry(5, 3.4), spM, s * 3.92, 1.8, -0.5, Y, { cast: false }); m.rotation.y = -s * Math.PI / 2; }
  const glassF = new THREE.MeshPhysicalMaterial ? new THREE.MeshBasicMaterial({ color: '#c8e4ff', transparent: true, opacity: 0.16, depthWrite: false }) : null;
  add(new THREE.BoxGeometry(0.7, 1.0, 0.55), col('#1a1c22'), CASE[0], 0.5, CASE[2], Y); add(new THREE.BoxGeometry(0.76, 0.05, 0.6), col('#3a3e48'), CASE[0], 1.02, CASE[2], Y);
  const bkY = makeBook(Y, 0.95); bkY.position.set(CASE[0], 1.045, CASE[2]); bkY.rotation.y = 0.05;
  const gl = add(new THREE.BoxGeometry(0.66, 0.42, 0.5), glassF, CASE[0], 1.26, CASE[2], Y, { cast: false, recv: false }); gl.userData.ndSkip = true; gl.renderOrder = 3;
  const glEdges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.66, 0.42, 0.5)), new THREE.LineBasicMaterial({ color: '#d8ecff' })); glEdges.position.set(CASE[0], 1.26, CASE[2]); Y.add(glEdges); glEdges.userData.ndSkip = true;
  const spot = L('yale', Y, '#ffe8c0', 4, 4, CASE[0], 2.6, CASE[2] + 0.3); L('yale', Y, '#8a9ac8', 1.2, 12, 0, 3, 3);
  return { ...B,
    state(S, f, Lt) { B.state(S, f, Lt);
      const z = S.zone || 'markas';
      MD.visible = z === 'markas' && (S.book ?? 1) > 0;
      V.visible = z === 'vila'; Y.visible = z === 'yale';
      for (const n of ['vila', 'yale']) for (const [l, i] of lights[n]) { const on = n === z; l.visible = on; l.intensity = on ? i : 0; }
      if (V.visible) lid.rotation.x = -1.75 * (S.lid ?? 0);
      if (Y.visible) spot.intensity = 1.5 + 3 * (S.spot ?? 1);
    } };
}
