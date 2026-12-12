// Fakta "Cukur Bulu" (13 Des 2026). KAMAR MANDI pagi at origin: floor x -2..2, z -2..2.2, ceiling 2.6; back wall z=-2 white tiles with a mint band,
//   sink counter at (0, 0.85, -1.72) x -0.65..0.65, mirror above it (x -0.5..0.5, y 1.15..1.95), shelf with shaving foam can + cup, towel rail on the
//   right wall, small window top-left (daylight). TERAS at TR=(60,0,0): sunny terrace, wooden floor z<1, grass yard, low fence z=5, potted plants, sky.
// state: { zone: 'bath'|'teras' }
import { makeKit } from './wkit.js';
export const TR = [60, 0, 0];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const wb = (w, h, d, x, y, z, m, par = W) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const L = (col, i, d, x, y, z) => { const l = new THREE.PointLight(col, i, d, 1.4); l.position.set(x, y, z); scene.add(l); return l; };
  const white = toon({ color: '#f8f8f6' }), chrome = toon({ color: '#c8d0d8' });
  // ---------- BATH ----------
  const B = new THREE.Group(); W.add(B);
  flat(4, 4.2, toon({ map: K.tx(K.tiles('#e4e8ec', '#d4dae0', 8, 71), 2, 2) }), 0, 0, 0.1, B);
  const tileW = (() => { const [c, g] = cv(256, 256); g.drawImage(K.tiles('#fafbfa', '#f0f4f2', 8, 72), 0, 0); g.fillStyle = '#5ac8b0'; g.fillRect(0, 140, 256, 18); return c; })();
  const twM = toon({ map: K.tx(tileW, 2, 1) });
  wb(4.2, 2.6, 0.12, 0, 1.3, -2.06, twM, B); wb(0.12, 2.6, 4.2, -2.06, 1.3, 0.1, twM, B); wb(0.12, 2.6, 4.2, 2.06, 1.3, 0.1, twM, B);
  add(new THREE.PlaneGeometry(4.2, 4.2), toon({ color: '#f6f8f8' }), 0, 2.6, 0.1, B, { cast: false }).rotation.x = Math.PI / 2;
  // vanity + basin + tap
  add(new THREE.BoxGeometry(1.3, 0.82, 0.55), toon({ color: '#6a8aa0' }), 0, 0.41, -1.75, B); add(new THREE.BoxGeometry(1.36, 0.05, 0.6), white, 0, 0.845, -1.74, B);
  add(new THREE.CylinderGeometry(0.24, 0.18, 0.1, 20), white, 0, 0.9, -1.72, B); add(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 20), toon({ color: '#cfe4ee' }), 0, 0.946, -1.72, B, { cast: false });
  add(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 8), chrome, 0, 1.0, -1.96, B); const sp = add(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 8), chrome, 0, 1.1, -1.9, B); sp.rotation.x = Math.PI / 2;
  // mirror
  add(new THREE.BoxGeometry(1.08, 0.88, 0.04), toon({ color: '#d8dce0' }), 0, 1.55, -1.99, B);
  const [mc, mg] = cv(128, 128); const gr = mg.createLinearGradient(0, 0, 128, 128); gr.addColorStop(0, '#e8f6fa'); gr.addColorStop(1, '#a8c8d4'); mg.fillStyle = gr; mg.fillRect(0, 0, 128, 128);
  mg.strokeStyle = 'rgba(255,255,255,0.7)'; mg.lineWidth = 7; for (const o of [30, 56]) { mg.beginPath(); mg.moveTo(o, 0); mg.lineTo(o - 30, 60); mg.stroke(); }
  add(new THREE.PlaneGeometry(1.0, 0.8), toon({ map: K.tx(mc) }), 0, 1.55, -1.965, B, { cast: false });
  // shelf: foam can + cup
  add(new THREE.BoxGeometry(0.7, 0.03, 0.14), white, 0.95, 1.2, -1.93, B);
  add(new THREE.CylinderGeometry(0.045, 0.045, 0.2, 12), toon({ color: '#3a7ad8' }), 0.8, 1.32, -1.93, B); add(new THREE.CylinderGeometry(0.02, 0.03, 0.04, 8), white, 0.8, 1.44, -1.93, B);
  add(new THREE.CylinderGeometry(0.05, 0.04, 0.12, 12), toon({ color: '#f0c040' }), 1.05, 1.28, -1.93, B);
  // towel rail + towel (right wall), bath mat, small window
  add(new THREE.CylinderGeometry(0.015, 0.015, 0.7, 8), chrome, 2.0, 1.3, -0.6, B).rotation.x = Math.PI / 2; add(new THREE.BoxGeometry(0.05, 0.7, 0.55), toon({ color: '#f08a6a' }), 1.99, 1.0, -0.6, B);
  const mat = flat(0.9, 0.55, toon({ color: '#5ac8b0' }), 0, 0.03, -1.05, B); mat.material.polygonOffset = true; mat.material.polygonOffsetFactor = -2;
  add(new THREE.PlaneGeometry(0.7, 0.5), new THREE.MeshBasicMaterial({ color: '#d8f0ff' }), -1.0, 2.1, -1.995, B, { cast: false, recv: false });
  add(new THREE.BoxGeometry(0.06, 0.4, 0.15), toon({ color: '#3a7ad8' }), -1.6, 1.0, -1.95, B); // poster-free accent
  const bathL = L('#fffaf2', 5, 8, 0, 2.3, -0.2), bathL2 = L('#e8f6ff', 1.5, 6, 0, 1.6, 1.6);
  // ---------- TERAS ----------
  const T = new THREE.Group(); T.position.set(...TR); W.add(T);
  flat(8, 3, toon({ map: K.tx(P.planks(5), 4, 2) }), 0, 0.0, -1.5, T);
  flat(30, 14, toon({ map: K.tx(P.grass(6), 8, 4) }), 0, -0.05, 7, T);
  wb(8, 3, 0.2, 0, 1.5, -3.0, toon({ map: K.tx(K.wall('#f4e4c4', '#c89a6a', 73, 40), 3, 1) }), T);
  add(new THREE.BoxGeometry(8, 0.12, 2.6), toon({ color: '#a84a3a' }), 0, 3.0, -1.7, T);
  for (const x of [-3.8, 3.8]) add(new THREE.BoxGeometry(0.14, 3, 0.14), toon({ color: '#8a5a3a' }), x, 1.5, -0.3, T);
  for (let i = -12; i <= 12; i++) add(new THREE.BoxGeometry(0.08, 0.9, 0.08), white, i * 0.6, 0.45, 5.0, T); add(new THREE.BoxGeometry(15, 0.06, 0.06), white, 0, 0.8, 5.0, T);
  K.plant(-2.6, -0.4, 1.2, T); K.plant(2.8, -0.5, 1.4, T);
  for (const [x, z, r] of [[-8, 12, 2.4], [7, 14, 3], [0, 18, 2.6]]) { add(new THREE.CylinderGeometry(0.2, 0.28, 2.4, 8), toon({ color: '#7a5a3a' }), x, 1.2, z, T); add(new THREE.SphereGeometry(r, 12, 10), toon({ color: '#4f9a4a' }), x, 2.4 + r * 0.6, z, T); }
  const tL = L('#fff4dc', 0, 20, TR[0], 3, 3);
  return { state(S, f) { const z = S.zone || 'bath'; bathL.visible = bathL2.visible = z === 'bath'; tL.visible = z === 'teras'; tL.intensity = z === 'teras' ? 1.0 : 0; } };
}
