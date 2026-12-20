// Wajah di Kamera Depan (Brainova × Arka, tayang 21 Des 2026). Membungkus world_arka.js (markas dll.) + 1 zona baru:
//  BT (900,0,0)  KAMAR MANDI generik pagi (tata letak sama dengan world_cukur.js): lantai x -2..2, z -2..2.2, plafon 2.6,
//                dinding belakang z=-2 keramik putih + pita mint, wastafel (0, 0.85, -1.72) x -0.65..0.65,
//                CERMIN di atasnya: bidang x -0.5..0.5, y 1.15..1.95, muka cermin di z = MIRROR_Z (lokal zona).
//                Pantulan tokoh = kartu tokoh flip + face [0,0,0] di z = MIRROR_Z + 0.03 (lihat story 2026-12-21/p01).
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const BT = [900, 0, 0];
export const MIRROR_Z = -1.965;
export { MK, LB, GP, RF, PT, DS };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B0 = baseArka(api);
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const lights = [];
  const L = (par, c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); par.add(l); lights.push([l, i]); return l; };
  const white = toon({ color: '#f8f8f6' }), chrome = toon({ color: '#c8d0d8' });
  const B = new THREE.Group(); B.position.set(...BT); scene.add(B);
  flat(4, 4.2, toon({ map: K.tx(K.tiles('#e4e8ec', '#d4dae0', 8, 71), 2, 2) }), 0, 0, 0.1, B);
  const tileW = (() => { const [c, g] = cv(256, 256); g.drawImage(K.tiles('#fafbfa', '#f0f4f2', 8, 72), 0, 0); g.fillStyle = '#5ac8b0'; g.fillRect(0, 140, 256, 18); return c; })();
  const twM = toon({ map: K.tx(tileW, 2, 1) });
  wb(4.2, 2.6, 0.12, 0, 1.3, -2.06, twM, B); wb(0.12, 2.6, 4.2, -2.06, 1.3, 0.1, twM, B); wb(0.12, 2.6, 4.2, 2.06, 1.3, 0.1, twM, B);
  add(new THREE.PlaneGeometry(4.2, 4.2), toon({ color: '#f6f8f8' }), 0, 2.6, 0.1, B, { cast: false }).rotation.x = Math.PI / 2;
  // vanity + basin + tap
  add(new THREE.BoxGeometry(1.3, 0.82, 0.55), toon({ color: '#6a8aa0' }), 0, 0.41, -1.75, B); add(new THREE.BoxGeometry(1.36, 0.05, 0.6), white, 0, 0.845, -1.74, B);
  add(new THREE.CylinderGeometry(0.24, 0.18, 0.1, 20), white, 0, 0.92, -1.72, B); add(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 20), toon({ color: '#cfe4ee' }), 0, 0.972, -1.72, B, { cast: false });
  add(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 8), chrome, 0, 1.0, -1.96, B); const sp = add(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 8), chrome, 0, 1.1, -1.9, B); sp.rotation.x = Math.PI / 2;
  // mirror: frame box (front face at -1.98), glass plane 1.5 cm in front of the frame
  add(new THREE.BoxGeometry(1.08, 0.88, 0.04), toon({ color: '#d8dce0' }), 0, 1.55, -2.0, B); // front face at -1.98
  const [mc, mg] = cv(128, 128); const gr = mg.createLinearGradient(0, 0, 128, 128); gr.addColorStop(0, '#e8f6fa'); gr.addColorStop(1, '#a8c8d4'); mg.fillStyle = gr; mg.fillRect(0, 0, 128, 128);
  mg.strokeStyle = 'rgba(255,255,255,0.7)'; mg.lineWidth = 7; for (const o of [30, 56]) { mg.beginPath(); mg.moveTo(o, 0); mg.lineTo(o - 30, 60); mg.stroke(); }
  add(new THREE.PlaneGeometry(1.0, 0.8), new THREE.MeshBasicMaterial({ map: K.tx(mc) }), 0, 1.55, MIRROR_Z, B, { cast: false, recv: false });
  // shelf: generic bottle + cup (no labels)
  add(new THREE.BoxGeometry(0.7, 0.03, 0.14), white, 0.95, 1.2, -1.93, B);
  add(new THREE.CylinderGeometry(0.045, 0.045, 0.2, 12), toon({ color: '#3a7ad8' }), 0.8, 1.32, -1.93, B); add(new THREE.CylinderGeometry(0.02, 0.03, 0.04, 8), white, 0.8, 1.44, -1.93, B);
  add(new THREE.CylinderGeometry(0.05, 0.04, 0.12, 12), toon({ color: '#f0c040' }), 1.05, 1.28, -1.93, B);
  add(new THREE.CylinderGeometry(0.008, 0.008, 0.18, 6), toon({ color: '#2bb3a3' }), 1.05, 1.39, -1.93, B).rotation.z = 0.2;
  // towel rail + towel (right wall), bath mat, small window
  add(new THREE.CylinderGeometry(0.015, 0.015, 0.7, 8), chrome, 2.0, 1.3, -0.6, B).rotation.x = Math.PI / 2; add(new THREE.BoxGeometry(0.05, 0.7, 0.55), toon({ color: '#f08a6a' }), 1.99, 1.0, -0.6, B);
  const mat = flat(0.9, 0.55, toon({ color: '#5ac8b0' }), 0, 0.03, -1.05, B); mat.material.polygonOffset = true; mat.material.polygonOffsetFactor = -2;
  add(new THREE.PlaneGeometry(0.7, 0.5), new THREE.MeshBasicMaterial({ color: '#d8f0ff' }), -1.0, 2.1, -1.995, B, { cast: false, recv: false });
  K.plant(-1.7, -1.7, 0.9, B);
  L(B, '#fffaf2', 5, 8, 0, 2.3, -0.2); L(B, '#e8f6ff', 1.5, 6, 0, 1.6, 1.6);
  return { ...B0,
    state(S, f) {
      const z = S.zone || 'markas';
      B0.state(S, f);
      B.visible = z === 'bath';
      for (const [l, i] of lights) { l.visible = B.visible; l.intensity = B.visible ? i : 0; }
    } };
}
