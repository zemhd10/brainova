// Getaran Hantu / phantom vibration (Brainova × Arka, tayang 19 Des 2026). Membungkus world_arka.js (markas dll.) + 2 zona baru:
//  RS (540,0,0)  LORONG RUMAH SAKIT generik: lantai vinil krem x -1.6..1.6 sepanjang z +3..-14, dinding hijau mint + pegangan tangan,
//                pintu kamar biru muda berjendela kecil di kedua sisi, lampu plafon panel, papan tanda salib hijau polos (bukan logo).
//                Staf berdiri di tengah lorong (x -0.6..0.6), kamera dari +z.
//  KL (600,0,0)  RUANG KULIAH generik: lantai berundak naik ke -z (tingkat 0.25 m tiap 1.2 m), meja panjang kayu per baris, papan tulis
//                putih + layar proyektor di dinding depan z=+4.5 (kamera biasanya dari depan menghadap -z ke arah mahasiswa).
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const RS = [540, 0, 0], KL = [600, 0, 0];
export { MK, LB, GP, RF, PT, DS };
export const KL_ROW = (i) => ({ z: -0.6 - i * 1.2, y: i * 0.25 }); // row i: desk front edge z, floor height y
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B = baseArka(api);
  const col = (c) => toon({ color: c });
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  // ===================== RUMAH SAKIT =====================
  const R = new THREE.Group(); R.position.set(...RS); scene.add(R);
  flat(3.4, 18, toon({ map: K.tx(K.tiles('#efe6d4', '#e6dcc8', 4, 61), 2, 10) }), 0, 0, -5.5, R);
  const wallM = toon({ map: K.tx(K.wall('#d8f0e4', '#8cc8b0', 62, 70), 6, 1) });
  for (const s of [-1, 1]) { add(tbox(0.14, 3, 18, 2), wallM, s * 1.77, 1.5, -5.5, R);
    add(new THREE.BoxGeometry(0.06, 0.06, 18), col('#c8ccd2'), s * 1.66, 0.95, -5.5, R); // handrail
    for (let i = 0; i < 4; i++) { const z = 1.2 - i * 4.0; // doors
      add(new THREE.BoxGeometry(0.06, 2.1, 1.1), col('#9cc8e8'), s * 1.69, 1.05, z, R);
      add(new THREE.BoxGeometry(0.07, 0.4, 0.3), col('#d8eef8'), s * 1.68, 1.55, z + 0.25, R);
      add(new THREE.BoxGeometry(0.07, 0.05, 0.16), col('#c8ccd2'), s * 1.67, 1.0, z - 0.4, R); } }
  add(new THREE.PlaneGeometry(3.4, 18), col('#f4f6f6'), 0, 3, -5.5, R, { cast: false }).rotation.x = Math.PI / 2;
  for (let i = 0; i < 5; i++) add(new THREE.BoxGeometry(1.0, 0.03, 0.5), new THREE.MeshBasicMaterial({ color: '#ffffff' }), 0, 2.98, 1.5 - i * 3.4, R, { cast: false });
  add(new THREE.BoxGeometry(3.4, 3, 0.14), wallM, 0, 1.5, -14.5, R); // end wall
  // generic green cross sign (plain shape, no logo/text) on the end wall
  add(new THREE.BoxGeometry(0.7, 0.22, 0.04), col('#2fbf5a'), 0, 2.2, -14.4, R); add(new THREE.BoxGeometry(0.22, 0.7, 0.04), col('#2fbf5a'), 0, 2.2, -14.4, R);
  // bench + plant + trolley
  add(new THREE.BoxGeometry(0.4, 0.06, 1.4), col('#5a8ac0'), -1.45, 0.45, -3.2, R); add(new THREE.BoxGeometry(0.08, 0.45, 1.3), col('#3a4a5a'), -1.45, 0.22, -3.2, R);
  K.plant(1.4, -6.5, 1.2, R);
  for (const [x, i, d] of [[0, 3.5, 1.5], [0, 2.2, -2.0], [0, 2.4, -5.5], [0, 2.2, -9]]) { const l = new THREE.PointLight('#ffffff', i, 7, 1.4); l.position.set(x, 2.7, d); R.add(l); }
  // ===================== RUANG KULIAH =====================
  const C = new THREE.Group(); C.position.set(...KL); scene.add(C);
  const carpet = toon({ map: K.tx(K.tiles('#5a6a8a', '#56658a', 6, 63), 4, 4) });
  flat(10, 3, carpet, 0, 0, 2.6, C); // front floor (z 1.1..4.1)
  const wood = toon({ map: K.tx(P.planks(64), 2, 1) });
  for (let i = 0; i < 6; i++) { const { z, y } = KL_ROW(i);
    if (i) add(new THREE.BoxGeometry(10, y, 1.2), carpet, 0, y / 2, z - 0.1, C); // riser
    else flat(10, 1.2, carpet, 0, 0, z - 0.1, C);
    add(new THREE.BoxGeometry(8.6, 0.05, 0.45), wood, 0, y + 0.74, z + 0.1, C); // desk top
    add(new THREE.BoxGeometry(8.6, 0.72, 0.04), col('#7a5a3a'), 0, y + 0.37, z + 0.32, C); // desk modesty panel
    for (let k = -3; k <= 3; k++) add(new THREE.BoxGeometry(0.42, 0.06, 0.4), col('#2f4a7a'), k * 1.2, y + 0.45, z - 0.25, C); } // seats
  add(new THREE.BoxGeometry(10, 4.5, 0.14), toon({ map: K.tx(K.wall('#e8e2d6', '#b8a890', 65, 50), 4, 1) }), 0, 2.25, -7.0, C);
  for (const s of [-1, 1]) add(tbox(0.14, 4.5, 11.5, 2), toon({ map: K.tx(K.wall('#ece6da', '#b8a890', 66, 50), 4, 1) }), s * 5, 2.25, -1.4, C);
  add(new THREE.BoxGeometry(10, 4.5, 0.14), toon({ map: K.tx(K.wall('#e8e2d6', '#b8a890', 67, 50), 4, 1) }), 0, 2.25, 4.2, C);
  add(new THREE.BoxGeometry(3.2, 1.3, 0.04), col('#fbfbfb'), -1.3, 1.7, 4.1, C); add(new THREE.BoxGeometry(3.3, 0.06, 0.1), col('#9aa0aa'), -1.3, 1.02, 4.08, C);
  add(new THREE.BoxGeometry(2.0, 1.3, 0.03), col('#2a3a5a'), 2.2, 2.2, 4.1, C);
  add(new THREE.PlaneGeometry(10, 11.5), col('#f2efe8'), 0, 4.5, -1.4, C, { cast: false }).rotation.x = Math.PI / 2;
  for (const [z, i] of [[2.5, 3], [-1.5, 3.5], [-5, 3]]) { const l = new THREE.PointLight('#fff4e0', i, 9, 1.3); l.position.set(0, 3.8, z); C.add(l); }
  // windows on the left wall (daylight)
  for (let i = 0; i < 3; i++) { const w = add(new THREE.PlaneGeometry(1.6, 1.3), new THREE.MeshBasicMaterial({ color: '#cfe8ff' }), -4.92, 2.4, 1.5 - i * 3, C, { cast: false, recv: false }); w.rotation.y = Math.PI / 2; }
  return {
    state(S, f) {
      const z = S.zone || 'markas';
      B.state(S, f);
      R.visible = z === 'rs'; C.visible = z === 'kelas';
    },
  };
}
