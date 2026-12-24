// Bersin Kena Matahari (Brainova × Arka, tayang 25 Des 2026). Membungkus world_arka.js (markas dll.) + 1 zona baru (ilustratif):
//  JL (1740,0,0)  TROTOAR KOTA SIANG TERIK: trotoar keramik (atas y=0.12, x -9..9, z -3..2.2), jalan aspal z 2.4..9 (y=0),
//                 gedung ruko krem 3 lantai (fasad z=-3.2) dengan selasar/kanopi teduh (atap y=3.0, z -3.2..-0.9, tiang di z=-1.0 x=±2.4,±6.6),
//                 bangku + pot tanaman di selasar, tiang lampu, pohon peneduh di x=7.5, ruko tetangga di x=±13, gedung tinggi jauh di belakang.
//                 Arka melangkah dari bawah kanopi (z≈-2) ke trotoar terik (z≈0.6). Matahari tinggi dari depan-kanan, bayangan kanopi jatuh ke selasar.
// Tanpa tulisan merek/logo. Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const JL = [1740, 0, 0];
export { MK, LB, GP, RF, PT, DS };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B = baseArka(api);
  const col = (c) => toon({ color: c });
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const lights = [];
  const J = new THREE.Group(); J.position.set(...JL); scene.add(J);
  // ground: road (y=0) + curb + sidewalk box (top 0.12)
  flat(60, 16, toon({ map: K.tx(K.asphalt(31), 12, 3), color: '#8a8c94' }), 0, 0, 9.5, J);
  for (let i = -14; i <= 14; i++) { const m = flat(1.4, 0.14, col('#f4f4ee'), i * 2.6, 0.012, 5.6, J); m.material.polygonOffset = true; m.material.polygonOffsetFactor = -2; }
  wb(60, 0.16, 0.25, 0, 0.08, 2.3, col('#c8c6c0'), J);
  const walkTex = K.tiles('#d8d2c4', '#cfc8b8', 8, 32);
  add(new THREE.BoxGeometry(60, 0.12, 5.4), toon({ map: K.tx(walkTex, 24, 2.2) }), 0, 0.06, -0.5, J);
  // shophouse row (facade z=-3.2)
  const cream = toon({ map: K.tx(K.wall('#efe2c4', '#d8c8a4', 33, 20), 4, 2) });
  const winT = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#efe2c4'; g.fillRect(0, 0, 256, 256);
    for (const x of [28, 148]) { g.fillStyle = '#5a6a7a'; g.fillRect(x, 50, 80, 120); g.fillStyle = '#9ac4dc'; g.fillRect(x + 6, 56, 68, 108); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 10, 60, 18, 100);
      g.fillStyle = '#8a6a4a'; g.fillRect(x - 6, 172, 92, 10); } return c; })();
  wb(18.4, 9.0, 0.3, 0, 4.5, -3.35, cream, J);
  const upW = toon({ map: K.tx(winT, 1, 1) });
  for (const x of [-7.5, -2.5, 2.5, 7.5]) for (const y of [4.6, 7.2]) add(new THREE.PlaneGeometry(4.2, 2.4), upW, x, y, -3.18, J, { cast: false });
  // ground-floor shop fronts (folding doors / glass), no text
  for (const [x, c] of [[-6.6, '#6a8a9a'], [-2.2, '#8a9aa4'], [2.2, '#6a7a8a'], [6.6, '#7a8a96']]) {
    add(new THREE.BoxGeometry(3.6, 2.5, 0.06), col(c), x, 1.37, -3.17, J);
    for (let k = -3; k <= 3; k++) add(new THREE.BoxGeometry(0.03, 2.5, 0.04), col('#4a5560'), x + k * 0.5, 1.37, -3.13, J); }
  // canopy / arcade roof + columns + fascia band
  wb(18.4, 0.22, 2.5, 0, 3.0, -2.05, col('#b8a890'), J);
  wb(18.4, 0.5, 0.12, 0, 3.0, -0.82, col('#c86a3a'), J);
  for (const x of [-6.6, -2.4, 2.4, 6.6]) wb(0.3, 2.9, 0.3, x, 1.55, -1.0, col('#e6dcc4'), J);
  // bench + planters under the arcade
  add(new THREE.BoxGeometry(1.6, 0.08, 0.45), col('#8a5a3a'), -4.4, 0.55, -2.6, J); for (const dx of [-0.7, 0.7]) add(new THREE.BoxGeometry(0.06, 0.43, 0.4), col('#3a3e48'), -4.4 + dx, 0.33, -2.6, J);
  K.plant(-1.4, -2.7, 1.1, J); K.plant(1.3, -2.7, 1.0, J); K.plant(4.6, -2.7, 1.1, J);
  // street lamp + shade tree on the sidewalk edge
  const lp = K.lamp(-5.2, 1.7, 4.6, 1, J); lp.light.intensity = 0;
  const trunk = add(new THREE.CylinderGeometry(0.16, 0.22, 3.2, 12), col('#6a4a30'), 7.6, 1.7, 1.4, J);
  for (const [x, y, z, r, c] of [[7.6, 4.0, 1.4, 1.5, '#4a8a3a'], [6.8, 3.6, 1.2, 1.0, '#3f7a33'], [8.4, 3.7, 1.6, 1.1, '#56963f']]) add(new THREE.SphereGeometry(r, 14, 12), col(c), x, y, z, J);
  // neighbour shophouses + distant towers (behind the row)
  for (const [x, c, h] of [[-13.5, '#c8d8e0', 10], [13.5, '#e8c8b0', 8.5], [-20, '#d8c8a8', 7], [20, '#b8c8d0', 9.5]]) { wb(8.6, h, 6, x, h / 2, -5.5, toon({ map: K.tx(K.wall(c, c, 34, 12), 3, 2) }), J);
    for (const y of [4.6, 7.2]) if (y < h - 1) add(new THREE.PlaneGeometry(5, 2.2), upW, x, y, -2.48, J, { cast: false }); }
  const towerT = (() => { const [c, g] = cv(128, 256), r = P.rng(35); g.fillStyle = '#b8c8d8'; g.fillRect(0, 0, 128, 256); for (let y = 6; y < 250; y += 14) for (let x = 6; x < 124; x += 12) { g.fillStyle = r() < 0.5 ? '#8aa8c4' : '#a8c0d4'; g.fillRect(x, y, 8, 9); } return c; })();
  for (const [x, z, w, h] of [[-26, -40, 12, 38], [-8, -55, 14, 52], [12, -48, 12, 44], [30, -60, 16, 58], [-40, -70, 18, 46]]) add(new THREE.BoxGeometry(w, h, w), toon({ map: K.tx(towerT, 2, Math.round(h / 12)) }), x, h / 2, z, J);
  // across the street (behind camera, seen in reverse angles): low wall + trees
  wb(60, 0.8, 0.3, 0, 0.4, 16.5, col('#c8c0b0'), J);
  for (let i = -5; i <= 5; i++) add(new THREE.SphereGeometry(1.4, 12, 10), col(i % 2 ? '#4a8a3a' : '#3f7a33'), i * 5, 2.6, 18, J);
  const fill = new THREE.PointLight('#fff2d8', 1.2, 10, 1.4); fill.position.set(0, 2.6, -1.8); J.add(fill); lights.push([fill, 1.2]);
  return { ...B,
    state(S, f, Lt) { B.state(S, f, Lt);
      const z = S.zone || 'markas'; J.visible = z === 'jalan';
      for (const [l, i] of lights) { l.visible = J.visible; l.intensity = J.visible ? i : 0; }
    } };
}
