// Series "Bayanganku Telat" (LOCKED for ep 1-3): teras rumah Laras (origin), kampus (x=60), dapur (x=120), gang malam (x=180).
import { makeKit } from './wkit.js';
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(31);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const frame = toon({ color: '#f4f1ea' }), wood = toon({ color: '#7a5434' }), dark = toon({ color: '#28304a' });
  // ---------- TERRACE (origin) ----------
  const T = new THREE.Group(); W.add(T);
  add(tbox(9, 3.4, 0.3, 2), toon({ map: K.tx(K.wall('#f1e2c2', '#a88f6a', 3, 46), 1, 1) }), 0, 1.7, -2.15, T);
  add(new THREE.BoxGeometry(9.6, 0.22, 3.2), toon({ color: '#8a4a3a' }), 0, 3.45, -0.9, T); // terrace roof
  for (const x of [-3.8, 3.8]) add(new THREE.CylinderGeometry(0.09, 0.09, 3.3, 10), frame, x, 1.65, 0.5, T);
  flat(9, 4.2, toon({ map: K.tx(K.tiles('#c9b9a0', '#bba98e', 8, 4), 4, 2) }), 0, 0, 0.0, T);
  add(new THREE.BoxGeometry(9, 0.16, 0.3), toon({ color: '#9a8a74' }), 0, 0.08, 2.1, T);
  flat(40, 30, toon({ map: K.tx(P.grass(6), 12, 9) }), 0, -0.06, 17, T);
  // door + window
  add(new THREE.BoxGeometry(1.1, 2.2, 0.08), frame, -2.4, 1.1, -1.98, T, { cast: false });
  add(new THREE.BoxGeometry(0.95, 2.08, 0.1), wood, -2.4, 1.04, -1.96, T, { cast: false });
  add(new THREE.SphereGeometry(0.04, 8, 6), toon({ color: '#d9b24a' }), -2.05, 1.05, -1.89, T);
  add(new THREE.BoxGeometry(1.3, 1.1, 0.08), frame, 2.7, 1.6, -1.98, T, { cast: false });
  add(new THREE.BoxGeometry(1.14, 0.94, 0.1), toon({ map: K.tx(K.curtainCanvas('#f6d98a'), 1, 1), emissive: '#4a3410' }), 2.7, 1.6, -1.96, T, { cast: false });
  // wall lamp (the "lampu teras")
  add(new THREE.BoxGeometry(0.16, 0.26, 0.14), toon({ color: '#3a3a40' }), -1.0, 2.55, -1.95, T);
  const tLampHead = add(new THREE.SphereGeometry(0.12, 12, 8), glow('#ffe39a'), -1.0, 2.42, -1.82, T, { cast: false });
  const tLight = new THREE.PointLight('#ffd27a', 6, 9, 1.5); tLight.position.set(-1.0, 2.35, -1.5); scene.add(tLight);
  K.plant(-3.3, -1.6, 1.3, T); K.plant(3.6, -1.6, 1.1, T); K.plant(-0.2, 1.7, 0.8, T);
  add(new THREE.BoxGeometry(1.4, 0.45, 0.5), wood, 3.0, 0.42, -1.6, T); // bench
  add(new THREE.BoxGeometry(1.4, 0.06, 0.55), toon({ color: '#9a6a40' }), 3.0, 0.66, -1.6, T);
  // mini tripod + phone (records the dance)
  const trip = new THREE.Group(); trip.position.set(0.9, 0, 1.55); T.add(trip); const blk = toon({ color: '#24242c' });
  for (let i = 0; i < 3; i++) { const l = add(new THREE.CylinderGeometry(0.012, 0.016, 0.62, 5), blk, Math.cos(i * 2.1) * 0.09, 0.29, Math.sin(i * 2.1) * 0.09, trip); l.rotation.set(Math.sin(i * 2.1) * 0.3, 0, -Math.cos(i * 2.1) * 0.3); }
  add(new THREE.BoxGeometry(0.09, 0.17, 0.015), blk, 0, 0.68, 0, trip);
  const recDot = add(new THREE.SphereGeometry(0.012, 6, 4), glow('#ff3030'), 0.03, 0.75, -0.012, trip, { cast: false });
  // fence + far houses (night silhouettes)
  for (let i = -8; i <= 8; i++) add(new THREE.BoxGeometry(0.08, 1.0, 0.08), frame, i * 0.6, 0.5, 4.2, T);
  add(new THREE.BoxGeometry(10, 0.06, 0.06), frame, 0, 0.85, 4.2, T); add(new THREE.BoxGeometry(10, 0.06, 0.06), frame, 0, 0.4, 4.2, T);
  for (let i = 0; i < 8; i++) { const h = 3 + R() * 2; add(new THREE.BoxGeometry(5, h, 4), toon({ color: ['#5a6a8a', '#6a5a7a', '#4a5a6a'][i % 3] }), -14 + i * 4.5, h / 2, -8 - R() * 3, T); }
  // ---------- CAMPUS (x=60) ----------
  const C = new THREE.Group(); C.position.set(60, 0, 0); W.add(C);
  flat(100, 120, toon({ map: K.tx(P.grass(4), 25, 30) }), 0, 0, -10, C);
  flat(2.4, 34, toon({ map: K.tx(K.tiles('#d8d2c6', '#cdc6b8', 4, 9), 1, 14) }), 0, 0.10, -10, C); // path gate -> field
  const field = flat(22, 16, toon({ color: '#6fae4e' }), 0, 0.05, 4, C); // brighter football field
  for (const z of [-4, 12]) add(new THREE.BoxGeometry(22, 0.02, 0.1), toon({ color: '#ffffff' }), 0, 0.035, z, C, { cast: false });
  const circ = add(new THREE.TorusGeometry(2.4, 0.05, 4, 40), toon({ color: '#ffffff' }), 0, 0.08, 4, C, { cast: false }); circ.rotation.x = Math.PI / 2;
  // gate
  for (const x of [-2.2, 2.2]) add(tbox(0.7, 3.4, 0.7, 2), toon({ map: K.tx(K.bricks('#8a3a32', 4), 1, 2) }), x, 1.7, -26, C);
  add(new THREE.BoxGeometry(5.4, 0.7, 0.5), toon({ color: '#2f3f6a' }), 0, 3.6, -26, C);
  const gsign = add(new THREE.PlaneGeometry(4.6, 0.55), K.textMat('KAMPUS NUSANTARA', 1024, 128, '#2f3f6a', '#ffe9a0', 'bold 92px sans-serif'), 0, 3.6, -25.74, C, { cast: false });
  // the stone she trips on
  add(new THREE.DodecahedronGeometry(0.16), toon({ color: '#8a8a90' }), 0.35, 0.18, -14, C);
  // trees + benches + buildings
  const trunk = toon({ color: '#6a4a32' }), leaf = toon({ color: '#3f8a3a' }), leaf2 = toon({ color: '#5aa047' });
  for (const [x, z, s] of [[-4, -6, 1.2], [4.2, -9, 1.0], [-5, -18, 1.3], [5, -20, 1.1], [-12, 8, 1.4], [12, 6, 1.2], [-3.2, 2.5, 1.0]]) { add(new THREE.CylinderGeometry(0.14 * s, 0.2 * s, 2.6 * s, 8), trunk, x, 1.3 * s, z, C); add(new THREE.SphereGeometry(1.3 * s, 14, 10), (x + z) % 2 ? leaf : leaf2, x, 3.0 * s, z, C); }
  add(new THREE.BoxGeometry(1.6, 0.08, 0.5), wood, -2.0, 0.48, 2.6, C); add(new THREE.BoxGeometry(1.5, 0.45, 0.08), wood, -2.0, 0.24, 2.6, C); // bench (Haikal)
  add(new THREE.BoxGeometry(1.6, 0.5, 0.06), wood, -2.0, 0.78, 2.37, C);
  for (let i = 0; i < 4; i++) { const h = 6 + R() * 4; add(tbox(9, h, 6, 2), toon({ map: K.tx(K.wall(['#e9e1cf', '#dfe7ef', '#efe0d0'][i % 3], '#8a8f9a', 20 + i, 60), 3, 2) }), -18 + i * 12, h / 2, -40 - R() * 6, C); }
  // ---------- KITCHEN (x=120) ----------
  const D = new THREE.Group(); D.position.set(120, 0, 0); W.add(D);
  flat(5, 5, toon({ map: K.tx(K.tiles('#e8e2d6', '#cfc6b4', 6, 8), 2, 2) }), 0, 0, -0.5, D);
  const kw = toon({ map: K.tx(K.wall('#cfe3d6', '#7fa090', 12, 60), 1, 1) });
  add(tbox(0.15, 2.8, 5, 2), kw, -2.5, 1.4, -0.5, D); add(tbox(0.15, 2.8, 5, 2), kw, 2.5, 1.4, -0.5, D);
  // back wall with doorway at x=+1.3
  add(tbox(3.1, 2.8, 0.15, 2), kw, -0.95, 1.4, -3.0, D); add(tbox(0.6, 2.8, 0.15, 2), kw, 2.2, 1.4, -3.0, D); add(tbox(1.3, 0.6, 0.15, 2), kw, 1.25, 2.5, -3.0, D);
  add(new THREE.BoxGeometry(1.3, 2.2, 0.06), toon({ color: '#3a3226' }), 1.25, 1.1, -3.6, D, { cast: false }); // dim hallway behind
  add(tbox(5, 2.8, 0.15, 2), kw, 0, 1.4, -3.75, D);
  const ceilK = add(new THREE.PlaneGeometry(5, 5), toon({ color: '#f2efe8' }), 0, 2.8, -0.5, D, { cast: false }); ceilK.rotation.x = Math.PI / 2;
  // counter + stove along the back wall (left of the doorway)
  add(new THREE.BoxGeometry(2.6, 0.9, 0.7), toon({ color: '#a8754a' }), -1.1, 0.45, -2.55, D);
  add(new THREE.BoxGeometry(2.7, 0.06, 0.75), toon({ color: '#ece8e0' }), -1.1, 0.93, -2.55, D);
  add(new THREE.BoxGeometry(0.7, 0.1, 0.5), toon({ color: '#2c2c32' }), -0.6, 1.01, -2.55, D);
  const wok = add(new THREE.SphereGeometry(0.22, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon({ color: '#333' }), -0.6, 1.27, -2.55, D);
  const steam = []; for (let i = 0; i < 0; i++) steam.push(add(new THREE.SphereGeometry(0.07 + i * 0.02, 8, 6), toon({ color: '#ffffff', transparent: true, opacity: 0.6 }), -0.6, 1.4 + i * 0.18, -2.55, D, { cast: false }));
  add(new THREE.BoxGeometry(0.4, 0.6, 1.0), toon({ color: '#d9d4c8' }), -2.3, 1.9, -1.4, D); // cabinet
  add(new THREE.CylinderGeometry(0.15, 0.15, 0.3, 12), toon({ color: '#c0503a' }), -1.8, 1.11, -2.55, D); // rice pot
  add(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 20), wood, -1.8, 0.75, 0.9, D); add(new THREE.CylinderGeometry(0.05, 0.08, 0.75, 8), wood, -1.8, 0.37, 0.9, D); // table
  add(new THREE.CylinderGeometry(0.16, 0.12, 0.1, 14), toon({ color: '#ffffff' }), -1.9, 0.82, 0.95, D);
  const kwin = add(new THREE.PlaneGeometry(0.9, 0.7), toon({ map: K.tx(K.curtainCanvas('#f3c58a'), 1, 1), emissive: '#5a4020' }), -1.2, 1.85, -2.91, D, { cast: false });
  const kLight = new THREE.PointLight('#fff0d0', 6, 9, 1.3); kLight.position.set(120, 2.5, -0.8); scene.add(kLight);
  add(new THREE.SphereGeometry(0.1, 10, 8), glow('#fff6dc'), 0, 2.65, -0.8, D, { cast: false });
  // ---------- ALLEY (x=180) ----------
  const G = new THREE.Group(); G.position.set(180, 0, 0); W.add(G);
  flat(3.2, 60, toon({ map: K.tx(K.asphalt(9), 2, 30) }), 0, 0, -10, G);
  const wallCols = ['#9cb7c7', '#e5d6b8', '#d9aaa0', '#bccc98', '#cfc8e0'];
  for (const s of [-1, 1]) { let z = 18, i = s > 0 ? 1 : 3; while (z > -40) { const len = 4 + R() * 3, h = 2.4 + R() * 1.2; add(tbox(0.4, h, len, 2), toon({ map: K.tx(K.wall(wallCols[(i++) % 5], '#6b6f7a', i), 1, 1) }), s * 1.8, h / 2, z - len / 2, G);
    if (R() < 0.5) { const wz = z - len * 0.5; add(new THREE.BoxGeometry(0.06, 0.8, 0.85), frame, s * 1.59, 1.5, wz, G, { cast: false }); add(new THREE.BoxGeometry(0.07, 0.66, 0.71), dark, s * 1.585, 1.5, wz, G, { cast: false }); }
    if (R() < 0.35) K.plant(s * 1.35, z - len * 0.3, 0.9, G); z -= len; } }
  for (let k = 0; k < 6; k++) { const wire = add(new THREE.CylinderGeometry(0.012, 0.012, 3.8, 4), toon({ color: '#1f2230' }), 0, 3.4 + (k % 2) * 0.2, 8 - k * 8, G, { cast: false }); wire.rotation.z = Math.PI / 2; }
  const gl = K.lamp(181.5, -6, 4.0, -1); // the single street lamp (light at x≈180.8, z=-6)
  for (let k = 0; k < 12; k++) for (const s of [-1, 1]) { const r = add(new THREE.ConeGeometry(2.6, 1.4, 4), toon({ color: k % 2 ? '#6a3a3a' : '#3a4a6a' }), s * (4 + R() * 2), 3.4 + R(), 14 - k * 5, G, { cast: false }); r.rotation.y = Math.PI / 4; }
  return {
    state(S, f) {
      recDot.visible = !!S.rec && (Math.floor(f / 15) % 2 === 0); trip.visible = S.tripod !== false;
      tLight.intensity = 6 * (S.tLamp ?? 1);
      steam.forEach((m, i) => { const ph = ((f / 40) + i / 3) % 1; m.position.y = 1.35 + ph * 0.6; m.position.x = -0.6 + Math.sin(ph * 6 + i) * 0.04; m.material.opacity = 0.55 * (1 - ph); });
      gl.light.intensity = 9 * (S.gLamp ?? 1);
    },
  };
}
