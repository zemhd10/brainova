// Danau Natron: red-pink soda lake, salt crust shore, Ol Doinyo Lengai-like volcano, acacias, dead perch branch.
import { makeKit } from './wkit.js';
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, waterMat, waterU, flatNd } = api; const K = makeKit(api);
  waterU.scale.value.set(0.18, 0.18);
  const lake = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), waterMat); lake.rotation.x = -Math.PI / 2; lake.userData.nd = flatNd; lake.receiveShadow = false; scene.add(lake);
  const R = P.rng(21);
  const sandC = (() => { const [c, g] = api.cv(256, 256); g.fillStyle = '#d9b48a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 400; i++) { g.fillStyle = `hsla(${25 + R() * 15},40%,${55 + R() * 25}%,.5)`; g.beginPath(); g.ellipse(R() * 256, R() * 256, 2 + R() * 8, 1 + R() * 5, R() * 3, 0, 7); g.fill(); } return c; })();
  const shore = add(new THREE.PlaneGeometry(400, 200), toon({ map: K.tx(sandC, 60, 30) }), 0, 0.03, 100, scene, { cast: false }); shore.rotation.x = -Math.PI / 2;
  const salt = toon({ color: '#f6f2ea' }), salt2 = toon({ color: '#ece0d4' });
  for (let i = 0; i < 70; i++) { const r = 0.6 + R() * 2.6; const d = add(new THREE.CircleGeometry(r, 9), i % 3 ? salt : salt2, (R() - 0.5) * 60, 0.07, -1 - R() * 22, scene, { cast: false }); d.rotation.x = -Math.PI / 2; d.rotation.z = R() * 6; d.scale.y = 0.6 + R() * 0.6; }
  // far shore + volcano
  const hill = toon({ color: '#b07a5a' }), hillFar = toon({ color: '#9c8aa0' });
  add(new THREE.ConeGeometry(110, 70, 48), toon({ color: '#6f6a78' }), 90, 30, -460, scene, { cast: false });
  add(new THREE.ConeGeometry(22, 14, 48), toon({ color: '#f2efe8' }), 90, 61, -460, scene, { cast: false });
  for (let i = 0; i < 12; i++) { const s = add(new THREE.SphereGeometry(30 + R() * 30, 16, 10), i % 2 ? hill : hillFar, -300 + i * 55, -12, -260 - R() * 80, scene, { cast: false }); s.scale.y = 0.5; }
  // acacias on the near shore
  const trunk = toon({ color: '#5a3e2a' }), leaf = toon({ color: '#6f8a3a' });
  for (const [x, z, s] of [[-9, 9, 1.2], [12, 14, 1.0], [-22, 20, 1.4], [25, 26, 1.3], [-4, 30, 1.1]]) { add(new THREE.CylinderGeometry(0.12 * s, 0.2 * s, 3.2 * s, 7), trunk, x, 1.6 * s, z); const c = add(new THREE.SphereGeometry(2.2 * s, 14, 8), leaf, x, 3.4 * s, z); c.scale.y = 0.3; }
  // dead perch branch near the water
  const perch = new THREE.Group(); perch.position.set(0, 0, 1.2); scene.add(perch);
  const bm = toon({ color: '#d8d0c4' });
  add(new THREE.CylinderGeometry(0.035, 0.07, 0.95, 7), bm, -0.12, 0.47, -0.04, perch);
  const tw = add(new THREE.CylinderGeometry(0.025, 0.03, 0.6, 6), bm, 0.05, 0.95, -0.03, perch); tw.rotation.z = Math.PI / 2 - 0.08;
  const b3 = add(new THREE.CylinderGeometry(0.02, 0.03, 0.4, 6), bm, -0.3, 1.05, -0.05, perch); b3.rotation.z = 0.9;
  for (let i = 0; i < 8; i++) add(new THREE.DodecahedronGeometry(0.15 + R() * 0.25), toon({ color: '#9a8a80' }), (R() - 0.5) * 6, 0.08, 1 + R() * 3);
  // tripod camera (3D, generic)
  const tri = new THREE.Group(); tri.position.set(1.8, 0, 3.4); scene.add(tri); const blk = toon({ color: '#2a2a30' });
  for (let i = 0; i < 3; i++) { const l = add(new THREE.CylinderGeometry(0.015, 0.02, 1.25, 5), blk, Math.cos(i * 2.1) * 0.18, 0.58, Math.sin(i * 2.1) * 0.18, tri); l.rotation.set(Math.sin(i * 2.1) * 0.28, 0, -Math.cos(i * 2.1) * 0.28); }
  add(new THREE.BoxGeometry(0.22, 0.15, 0.12), blk, 0, 1.25, 0, tri); const lens = add(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 12), toon({ color: '#3a3a44' }), -0.12, 1.25, -0.08, tri); lens.rotation.x = Math.PI / 2; lens.rotation.z = 0.6;
  tri.rotation.y = 0.6;
  const flashL = add(new THREE.SphereGeometry(0.05, 8, 6), glow('#ffffff'), 0, 1.36, 0, tri, { cast: false });
  return { state(S, f) { tri.visible = !!S.tripod; flashL.visible = !!S.flash; } };
}
