// Fakta "Suara di Rekaman" (11 Des 2026). KAMAR remaja siang hari at origin (floor x -3..3, z -3..3, ceiling 2.8):
//   window on back wall z=-3 (x -0.9..0.9, y 0.9..2.2, daylight sky), bed along the left wall, desk + laptop + mic on the right (x≈2.2, z≈-2.4),
//   beanbag + rug in the middle, posters. KLINIK THT at KL=(60,0,0): teal-white room, desk, ear diagram poster on back wall (z=-3), exam chair.
// state: { zone: 'kamar'|'klinik' }
import { makeKit } from './wkit.js';
export const KL = [60, 0, 0];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const wb = (w, h, d, x, y, z, m, par = W) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const dark = toon({ color: '#2a2c34' }), white = toon({ color: '#f2f2ee' });
  const L = (col, i, d, x, y, z) => { const l = new THREE.PointLight(col, i, d, 1.3); l.position.set(x, y, z); scene.add(l); return l; };
  // ---------- KAMAR ----------
  const KA = new THREE.Group(); W.add(KA);
  flat(6, 6, toon({ map: K.tx(P.planks(31), 3, 3), color: '#e8c8a0' }), 0, 0, 0, KA);
  add(new THREE.PlaneGeometry(6, 6), toon({ color: '#f6f2ea' }), 0, 2.8, 0, KA, { cast: false }).rotation.x = Math.PI / 2;
  const wM = toon({ map: K.tx(K.wall('#bfe0f0', '#f2d48a', 61, 40), 3, 1) });
  wb(0.1, 2.8, 6, -3.05, 1.4, 0, wM, KA); wb(0.1, 2.8, 6, 3.05, 1.4, 0, wM, KA); wb(6.1, 2.8, 0.1, 0, 1.4, 3.05, wM, KA);
  wb(2.1, 2.8, 0.1, -1.95, 1.4, -3.05, wM, KA); wb(2.1, 2.8, 0.1, 1.95, 1.4, -3.05, wM, KA); wb(1.8, 0.9, 0.1, 0, 0.45, -3.05, wM, KA); wb(1.8, 0.6, 0.1, 0, 2.5, -3.05, wM, KA);
  add(new THREE.PlaneGeometry(1.8, 1.3), new THREE.MeshBasicMaterial({ map: K.tx((() => { const [c, g] = cv(256, 192); const gr = g.createLinearGradient(0, 0, 0, 192); gr.addColorStop(0, '#7ec0ff'); gr.addColorStop(1, '#d8f0ff'); g.fillStyle = gr; g.fillRect(0, 0, 256, 192);
    g.fillStyle = '#ffffff'; for (const [x, y, r] of [[60, 50, 22], [84, 46, 28], [110, 54, 20], [190, 80, 18], [210, 74, 24]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillStyle = '#7ab86a'; g.fillRect(0, 160, 256, 32); return c; })()) }), 0, 1.55, -3.12, KA, { cast: false });
  for (const x of [-0.9, 0, 0.9]) add(new THREE.BoxGeometry(0.06, 1.3, 0.08), white, x, 1.55, -3.0, KA); add(new THREE.BoxGeometry(1.9, 0.06, 0.12), white, 0, 0.92, -2.98, KA);
  add(new THREE.BoxGeometry(0.5, 1.5, 0.06), toon({ map: K.tx(K.curtainCanvas('#f4a8b8'), 1, 1) }), -1.2, 1.6, -2.94, KA); add(new THREE.BoxGeometry(0.5, 1.5, 0.06), toon({ map: K.tx(K.curtainCanvas('#f4a8b8'), 1, 1) }), 1.2, 1.6, -2.94, KA);
  // bed (left)
  add(new THREE.BoxGeometry(1.4, 0.3, 2.1), toon({ color: '#8a6a4a' }), -2.25, 0.15, 0.6, KA); add(new THREE.BoxGeometry(1.36, 0.18, 2.04), toon({ color: '#f4f4f0' }), -2.25, 0.39, 0.6, KA);
  add(new THREE.BoxGeometry(1.38, 0.08, 1.3), toon({ color: '#5aa8d8' }), -2.25, 0.51, 0.95, KA); add(new THREE.BoxGeometry(0.6, 0.12, 0.36), white, -2.4, 0.55, -0.15, KA);
  // desk (right) + laptop + small mic
  add(new THREE.BoxGeometry(1.4, 0.04, 0.6), toon({ color: '#f0e6d4' }), 2.2, 0.74, -2.6, KA); for (const sx of [-0.65, 0.65]) add(new THREE.BoxGeometry(0.04, 0.72, 0.56), toon({ color: '#9aa2ae' }), 2.2 + sx, 0.36, -2.6, KA);
  const lap = add(new THREE.BoxGeometry(0.4, 0.26, 0.015), dark, 2.0, 0.9, -2.75, KA); lap.rotation.x = -0.25; add(new THREE.BoxGeometry(0.4, 0.02, 0.26), dark, 2.0, 0.77, -2.6, KA);
  add(new THREE.PlaneGeometry(0.36, 0.22), new THREE.MeshBasicMaterial({ color: '#6ab0e8' }), 2.0, 0.9, -2.741, KA, { cast: false }).rotation.x = -0.25;
  add(new THREE.CylinderGeometry(0.06, 0.08, 0.02, 12), dark, 2.55, 0.77, -2.5, KA); add(new THREE.CylinderGeometry(0.01, 0.01, 0.16, 6), dark, 2.55, 0.86, -2.5, KA);
  add(new THREE.CapsuleGeometry(0.04, 0.08, 4, 10), toon({ color: '#3a3e48' }), 2.55, 0.99, -2.5, KA);
  // rug, beanbag, posters, shelf
  flat(2.2, 1.6, toon({ color: '#f2b84a' }), 0.2, 0.006, 0.4, KA);
  add(new THREE.SphereGeometry(0.45, 16, 12), toon({ color: '#e05a4a' }), 1.6, 0.3, 1.4, KA).scale.set(1, 0.65, 1);
  add(new THREE.PlaneGeometry(0.7, 0.9), decal(toon({ map: K.tx(K.textCanvas('BAND\nSEKOLAH', 256, 330, '#3a3a6a', '#ffe14a', 'bold 56px sans-serif')) })), -3.0, 1.7, -1.6, KA, { cast: false }).rotation.y = Math.PI / 2;
  add(new THREE.PlaneGeometry(0.8, 0.6), decal(toon({ map: K.tx(K.textCanvas('♪', 256, 192, '#4ab08a', '#ffffff', 'bold 140px sans-serif')) })), 3.0, 1.7, 0.4, KA, { cast: false }).rotation.y = -Math.PI / 2;
  add(new THREE.BoxGeometry(0.35, 1.6, 1.0), toon({ color: '#c8a070' }), 2.85, 0.8, 1.6, KA);
  for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(0.2, 0.28, 0.06), toon({ color: ['#e05a4a', '#4a8ad8', '#f2c84a', '#5ab06a', '#9a6ac8', '#f08a3a'][i] }), 2.8, 1.2 + (i % 2) * 0.4, 1.3 + Math.floor(i / 2) * 0.25, KA);
  K.plant(-2.6, -2.6, 1.2, KA);
  const kL = [L('#fff4e0', 4, 12, 0, 2.5, 0), L('#dff0ff', 3, 9, 0, 1.6, -2.4)];
  // ---------- KLINIK ----------
  const KO = new THREE.Group(); KO.position.set(...KL); W.add(KO);
  flat(7, 7, toon({ map: K.tx(K.tiles('#e8f0f0', '#dce8e8', 8, 71), 3, 3) }), 0, 0, 0, KO);
  add(new THREE.PlaneGeometry(7, 7), toon({ color: '#f4f8f8' }), 0, 2.9, 0, KO, { cast: false }).rotation.x = Math.PI / 2;
  const cM = toon({ map: K.tx(K.wall('#e8f6f4', '#5ab0a8', 71, 60), 3, 1) });
  wb(7, 2.9, 0.1, 0, 1.45, -3.05, cM, KO); wb(0.1, 2.9, 7, -3.55, 1.45, 0, cM, KO); wb(0.1, 2.9, 7, 3.55, 1.45, 0, cM, KO);
  const ear = (() => { const [c, g] = cv(512, 640); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 640); g.strokeStyle = '#3a8a8a'; g.lineWidth = 12; g.strokeRect(6, 6, 500, 628);
    g.fillStyle = '#3a8a8a'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.fillText('TELINGA', 256, 80);
    g.fillStyle = '#f2c4a0'; g.beginPath(); g.ellipse(170, 330, 90, 160, 0, 0, 7); g.fill(); g.strokeStyle = '#a86a4a'; g.lineWidth = 8; g.stroke();
    g.fillStyle = '#e8a080'; g.fillRect(240, 310, 120, 34); g.fillStyle = '#f0c8d8'; g.beginPath(); g.arc(400, 330, 46, 0, 7); g.fill(); g.strokeStyle = '#c06a8a'; g.stroke();
    g.strokeStyle = '#c06a8a'; g.lineWidth = 10; g.beginPath(); g.arc(400, 330, 26, 0, 5); g.stroke(); g.fillStyle = '#5a6a7a'; g.font = '32px sans-serif'; g.fillText('koklea', 400, 420); return c; })();
  add(new THREE.PlaneGeometry(1.1, 1.375), decal(toon({ map: K.tx(ear) })), -1.0, 1.6, -2.99, KO, { cast: false });
  add(new THREE.PlaneGeometry(1.3, 0.3), decal(K.textMat('POLI THT', 520, 120, '#3a8a8a', '#ffffff', 'bold 70px sans-serif')), 1.2, 2.4, -2.99, KO, { cast: false });
  add(new THREE.BoxGeometry(1.6, 0.05, 0.8), white, 1.4, 0.76, -2.2, KO); add(new THREE.BoxGeometry(1.5, 0.72, 0.7), toon({ color: '#9ac8c4' }), 1.4, 0.36, -2.2, KO);
  add(new THREE.BoxGeometry(0.6, 0.4, 0.04), dark, 1.6, 1.0, -2.45, KO);
  add(new THREE.BoxGeometry(0.7, 0.5, 0.7), toon({ color: '#3a8a8a' }), -2.2, 0.25, -1.0, KO); add(new THREE.BoxGeometry(0.7, 0.8, 0.12), toon({ color: '#3a8a8a' }), -2.2, 0.8, -1.35, KO);
  K.plant(3.0, -2.6, 1.3, KO);
  const cL = [L('#ffffff', 4, 12, KL[0], 2.6, 0), L('#e8fff8', 2, 8, KL[0] - 1, 1.8, -2)];
  const Z = { kamar: kL, klinik: cL };
  return { state(S) { const z = S.zone || 'kamar'; for (const k in Z) Z[k].forEach((l) => (l.visible = k === z)); } };
}
