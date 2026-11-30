// Jari keriput: kamar mandi dengan bathtub (origin) + lab riset (x=60).
import { makeKit } from './wkit.js';
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(51);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  // ---------- BATHROOM (origin) ----------
  const B = new THREE.Group(); W.add(B);
  flat(5, 5, toon({ map: K.tx(K.tiles('#e8eef2', '#d4dee6', 8, 2), 2, 2) }), 0, 0, -0.5, B);
  const tw = toon({ map: K.tx(K.tiles('#bfe3ea', '#a9d4de', 6, 3), 2, 1.2) });
  add(tbox(5, 2.8, 0.15, 2), tw, 0, 1.4, -3.0, B); add(tbox(0.15, 2.8, 5, 2), tw, -2.5, 1.4, -0.5, B); add(tbox(0.15, 2.8, 5, 2), tw, 2.5, 1.4, -0.5, B);
  const ceil = add(new THREE.PlaneGeometry(5, 5), toon({ color: '#f4f6f8' }), 0, 2.8, -0.5, B, { cast: false }); ceil.rotation.x = Math.PI / 2;
  // bathtub (front wall hides the bather's lower body)
  const tub = new THREE.Group(); tub.position.set(0, 0, -1.9); B.add(tub); const white = toon({ color: '#fbfbfd' });
  add(new THREE.BoxGeometry(2.2, 0.62, 0.12), white, 0, 0.31, 0.6, tub); add(new THREE.BoxGeometry(2.2, 0.62, 0.12), white, 0, 0.31, -0.6, tub);
  add(new THREE.BoxGeometry(0.12, 0.62, 1.32), white, -1.1, 0.31, 0, tub); add(new THREE.BoxGeometry(0.12, 0.62, 1.32), white, 1.1, 0.31, 0, tub);
  for (const [x, z] of [[-1.0, 0.55], [1.0, 0.55]]) add(new THREE.SphereGeometry(0.06, 8, 6), toon({ color: '#d9b24a' }), x, 0.04, z, tub);
  const water = add(new THREE.BoxGeometry(2.08, 0.04, 1.08), toon({ color: '#8fd3ea', transparent: true, opacity: 0.85 }), 0, 0.5, 0, tub, { cast: false });
  for (let i = 0; i < 14; i++) add(new THREE.SphereGeometry(0.06 + R() * 0.07, 10, 8), toon({ color: '#ffffff' }), (R() - 0.5) * 1.9, 0.53, (R() - 0.5) * 0.9, tub, { cast: false });
  // rubber duck, tap, towel, mirror
  const duck = new THREE.Group(); duck.position.set(0.55, 0.56, 0.2); tub.add(duck); add(new THREE.SphereGeometry(0.1, 12, 8), toon({ color: '#ffd23a' }), 0, 0.06, 0, duck); add(new THREE.SphereGeometry(0.065, 12, 8), toon({ color: '#ffd23a' }), 0.06, 0.17, 0, duck); add(new THREE.ConeGeometry(0.03, 0.07, 6), toon({ color: '#ff8a2a' }), 0.13, 0.17, 0, duck).rotation.z = -Math.PI / 2;
  add(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 8), toon({ color: '#c0c6ce' }), -0.9, 0.85, -0.45, tub); const tap = add(new THREE.CylinderGeometry(0.025, 0.025, 0.25, 8), toon({ color: '#c0c6ce' }), -0.9, 0.98, -0.34, tub); tap.rotation.x = Math.PI / 2;
  add(new THREE.BoxGeometry(0.06, 0.9, 0.6), toon({ color: '#f08a7a' }), 2.4, 1.3, -1.0, B);
  add(new THREE.BoxGeometry(0.9, 0.7, 0.04), toon({ color: '#cfe8f4' }), 1.4, 1.75, -2.9, B, { cast: false });
  add(new THREE.BoxGeometry(0.4, 0.06, 0.18), white, -1.5, 1.2, -2.85, B); add(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 8), toon({ color: '#5ab0d8' }), -1.6, 1.31, -2.85, B); add(new THREE.CylinderGeometry(0.04, 0.04, 0.2, 8), toon({ color: '#e07ab0' }), -1.4, 1.33, -2.85, B);
  const bl = new THREE.PointLight('#fff8ee', 5, 8, 1.3); bl.position.set(0, 2.5, -0.6); scene.add(bl);
  // ---------- LAB (x=60) ----------
  const L = new THREE.Group(); L.position.set(60, 0, 0); W.add(L);
  flat(8, 7, toon({ map: K.tx(K.tiles('#e2e6ea', '#cfd6de', 8, 6), 3, 3) }), 0, 0, -1, L);
  const lw = toon({ map: K.tx(K.wall('#e8f0ee', '#9ab0b0', 14, 50), 2, 1) });
  add(tbox(8, 3, 0.15, 2), lw, 0, 1.5, -4.0, L); add(tbox(0.15, 3, 7, 2), lw, -4, 1.5, -1, L); add(tbox(0.15, 3, 7, 2), lw, 4, 1.5, -1, L);
  const lc = add(new THREE.PlaneGeometry(8, 7), toon({ color: '#f4f6f8' }), 0, 3, -1, L, { cast: false }); lc.rotation.x = Math.PI / 2;
  // whiteboard
  add(new THREE.BoxGeometry(2.6, 1.4, 0.05), toon({ color: '#9aa2aa' }), -1.2, 1.7, -3.9, L); add(new THREE.BoxGeometry(2.45, 1.26, 0.06), toon({ color: '#ffffff' }), -1.2, 1.7, -3.88, L, { cast: false });
  const bt = add(new THREE.PlaneGeometry(2.3, 0.4), K.textMat('JARI + AIR = ?', 1024, 180, '#ffffff', '#2a4a8a', 'bold 120px sans-serif'), -1.2, 2.1, -3.84, L, { cast: false });
  // bench with microscope, flasks, two bowls of marbles
  add(new THREE.BoxGeometry(3.2, 0.9, 0.9), toon({ color: '#d9dde2' }), 1.4, 0.45, -2.8, L); add(new THREE.BoxGeometry(3.3, 0.06, 1.0), toon({ color: '#3a4250' }), 1.4, 0.93, -2.8, L);
  const ms = new THREE.Group(); ms.position.set(2.4, 0.96, -2.9); L.add(ms); const mg = toon({ color: '#eef0f3' }), mk = toon({ color: '#2a2a32' });
  add(new THREE.BoxGeometry(0.3, 0.05, 0.3), mk, 0, 0.02, 0, ms); add(new THREE.BoxGeometry(0.06, 0.45, 0.08), mg, 0, 0.25, -0.1, ms); const tube = add(new THREE.CylinderGeometry(0.04, 0.05, 0.3, 10), mk, 0, 0.45, 0.0, ms); tube.rotation.x = 0.5;
  for (const [x, c] of [[0.6, '#7ad0a0'], [0.85, '#e0a0d0'], [1.05, '#a0c0f0']]) { add(new THREE.CylinderGeometry(0.06, 0.1, 0.22, 10), toon({ color: c, transparent: true, opacity: 0.85 }), x, 1.07, -3.0, L); }
  // marble table (centre)
  add(new THREE.BoxGeometry(1.6, 0.06, 0.8), toon({ map: K.tx(P.planks(4), 1, 1) }), 0, 0.8, 0.3, L); for (const [x, z] of [[-0.7, 0.0], [0.7, 0.0], [-0.7, 0.6], [0.7, 0.6]]) add(new THREE.CylinderGeometry(0.03, 0.03, 0.8, 6), toon({ color: '#5a5a62' }), x, 0.4, z, L);
  const bowl = (x, col) => { const b = add(new THREE.SphereGeometry(0.2, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon({ color: col, side: THREE.DoubleSide }), x, 1.03, 0.3, L); return b; };
  bowl(-0.45, '#8fd3ea'); bowl(0.45, '#f2e2c8');
  const mcol = ['#e0362f', '#2f7de0', '#2fbf5a', '#ffd23a', '#a050e0'];
  const marbles = []; for (let i = 0; i < 10; i++) marbles.push(add(new THREE.SphereGeometry(0.035, 10, 8), toon({ color: mcol[i % 5] }), -0.45 + (R() - 0.5) * 0.18, 0.93, 0.3 + (R() - 0.5) * 0.18, L, { cast: false }));
  const ll = new THREE.PointLight('#f4f8ff', 5, 10, 1.3); ll.position.set(60, 2.7, -0.5); scene.add(ll);
  for (const x of [-1.5, 1.5]) add(new THREE.BoxGeometry(1.2, 0.04, 0.25), glow('#f6f9ff'), x, 2.97, -0.8, L, { cast: false });
  return {
    state(S, f) {
      duck.position.y = 0.56 + 0.012 * Math.sin(f * 0.08); duck.rotation.z = 0.06 * Math.sin(f * 0.06);
      const moved = Math.floor((S.marbles ?? 0) * 10);
      marbles.forEach((m, i) => { m.position.x = (i < moved ? 0.45 : -0.45) + ((i * 37) % 9 - 4) * 0.02; });
    },
  };
}
