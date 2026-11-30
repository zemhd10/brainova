// Perang Emu 1932: ladang gandum Australia Barat (origin) + kamp tentara (x=60).
import { makeKit } from './wkit.js';
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(41);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const wheatC = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#d9b45a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 900; i++) { g.strokeStyle = `hsla(${38 + R() * 12},${55 + R() * 20}%,${48 + R() * 25}%,.8)`; g.lineWidth = 2; const x = R() * 256, y = R() * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + R() * 4 - 2, y - 8 - R() * 8); g.stroke(); } return c; })();
  const dirtC = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#b8824e'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 500; i++) { g.fillStyle = `hsla(${22 + R() * 14},40%,${40 + R() * 25}%,.5)`; g.beginPath(); g.ellipse(R() * 256, R() * 256, 2 + R() * 6, 1 + R() * 4, R() * 3, 0, 7); g.fill(); } return c; })();
  // ---------- FIELD (origin) ----------
  flat(400, 400, toon({ map: K.tx(dirtC, 80, 80) }), 0, 0, 0);
  flat(60, 30, toon({ map: K.tx(wheatC, 14, 7) }), 0, 0.05, -20);
  // wheat clumps (instanced cones) on the field
  const clump = new THREE.InstancedMesh(new THREE.ConeGeometry(0.16, 0.75, 5), toon({ color: '#e0b955' }), 900); const m4 = new THREE.Matrix4();
  for (let i = 0; i < 900; i++) { const x = (R() - 0.5) * 58, z = -6 - R() * 28; m4.makeScale(1, 0.7 + R() * 0.6, 1); m4.setPosition(x, 0.32, z); clump.setMatrixAt(i, m4); } clump.castShadow = true; clump.receiveShadow = true; W.add(clump);
  const eaten = []; // eaten patch (flattened stubble) revealed by state
  const patch = flat(10, 5, toon({ map: K.tx(dirtC, 3, 2), color: '#c8a070' }), 1, 0.1, -9);
  // fence along z=-4.5
  const post = toon({ color: '#7a5a3a' }), wire = toon({ color: '#5a5a60' });
  const fence = new THREE.Group(); W.add(fence); const broken = new THREE.Group(); W.add(broken); const intact = new THREE.Group(); W.add(intact);
  for (let i = -12; i <= 12; i++) { const brk = i >= 0 && i <= 2; const p = add(new THREE.CylinderGeometry(0.05, 0.06, 1.2, 6), post, i * 1.6, 0.6, -4.5, brk ? broken : fence); if (brk) { p.userData.tilt = (i - 1) * 0.5 + 0.3; } }
  for (const y of [0.45, 0.8, 1.1]) { add(new THREE.CylinderGeometry(0.01, 0.01, 16.5, 4), wire, -10.9, y, -4.5, fence, { cast: false }).rotation.z = Math.PI / 2; add(new THREE.CylinderGeometry(0.01, 0.01, 15.5, 4), wire, 11.6, y, -4.5, fence, { cast: false }).rotation.z = Math.PI / 2;
    add(new THREE.CylinderGeometry(0.01, 0.01, 3.2, 4), wire, 1.6, y, -4.5, intact, { cast: false }).rotation.z = Math.PI / 2; }
  // farmhouse with corrugated roof + water tank + windmill
  const fh = new THREE.Group(); fh.position.set(-9, 0, -20); W.add(fh);
  add(tbox(6, 2.8, 4.5, 2), toon({ map: K.tx(P.planks(5), 2, 1), color: '#f0dcc0' }), 0, 1.4, 0, fh);
  const roofM = toon({ color: '#9aa2aa' }); const r1 = add(new THREE.BoxGeometry(6.6, 0.08, 2.8), roofM, 0, 3.25, 1.05, fh); r1.rotation.x = 0.38; const r2 = add(new THREE.BoxGeometry(6.6, 0.08, 2.8), roofM, 0, 3.25, -1.05, fh); r2.rotation.x = -0.38;
  add(new THREE.BoxGeometry(0.9, 1.9, 0.06), toon({ color: '#6a4a2a' }), 0.8, 0.95, 2.26, fh); add(new THREE.BoxGeometry(1.0, 0.8, 0.06), toon({ color: '#2a3148' }), -1.6, 1.6, 2.26, fh);
  add(new THREE.CylinderGeometry(0.9, 0.9, 1.6, 16), toon({ color: '#aab2ba' }), 4.0, 0.8, 0.5, fh);
  const wm = new THREE.Group(); wm.position.set(7, 0, -16); W.add(wm); const steel = toon({ color: '#8a9098' });
  for (let i = 0; i < 4; i++) { const l = add(new THREE.CylinderGeometry(0.04, 0.06, 7.2, 5), steel, Math.cos(i * Math.PI / 2 + 0.78) * 0.6, 3.5, Math.sin(i * Math.PI / 2 + 0.78) * 0.6, wm); l.rotation.set(Math.sin(i * Math.PI / 2 + 0.78) * 0.08, 0, -Math.cos(i * Math.PI / 2 + 0.78) * 0.08); }
  const rotor = new THREE.Group(); rotor.position.set(0, 7.1, 0.35); wm.add(rotor);
  for (let i = 0; i < 12; i++) { const b = add(new THREE.BoxGeometry(0.22, 1.2, 0.03), toon({ color: '#d9dde2' }), 0, 0.85, 0, rotor); const piv = new THREE.Group(); piv.rotation.z = i * Math.PI / 6; piv.add(b); rotor.add(piv); }
  add(new THREE.BoxGeometry(0.1, 0.5, 1.4), steel, 0, 7.1, -0.5, wm);
  // gum trees + hills
  const trunk = toon({ color: '#d8ccb8' }), leaf = toon({ color: '#7a9a6a' }), leaf2 = toon({ color: '#5f8458' });
  for (const [x, z, s] of [[-18, -10, 1.5], [16, -8, 1.3], [-24, -26, 1.8], [22, -28, 1.6], [-4, -34, 1.4], [12, -40, 1.7], [-14, 4, 1.2], [18, 6, 1.4]]) {
    add(new THREE.CylinderGeometry(0.15 * s, 0.25 * s, 4 * s, 7), trunk, x, 2 * s, z); for (let k = 0; k < 3; k++) { const c = add(new THREE.SphereGeometry(1.3 * s, 12, 8), k % 2 ? leaf : leaf2, x + (k - 1) * 0.9 * s, 4.2 * s + (k % 2) * 0.5 * s, z + (k - 1) * 0.3); c.scale.y = 0.6; } }
  for (let i = 0; i < 12; i++) { const s = add(new THREE.SphereGeometry(30 + R() * 25, 16, 10), toon({ color: i % 2 ? '#c09a6a' : '#a88a6a' }), -260 + i * 48, -14, -150 - R() * 60, W, { cast: false }); s.scale.y = 0.45; }
  // ---------- CAMP (x=60) ----------
  const C = new THREE.Group(); C.position.set(60, 0, 0); W.add(C);
  for (const [x, z, r] of [[-3.5, -6, 0.4], [3.2, -7, -0.3], [0, -10, 0.1]]) { const t = add(new THREE.ConeGeometry(1.8, 2.2, 4), toon({ color: '#a89a6a' }), x, 1.1, z, C); t.rotation.y = Math.PI / 4 + r; }
  // truck (1930s)
  const tr = new THREE.Group(); tr.position.set(4.2, 0, -2.5); tr.rotation.y = -0.5; C.add(tr); const olive = toon({ color: '#5e6a3a' }), blk = toon({ color: '#222226' });
  add(new THREE.BoxGeometry(1.6, 1.2, 1.4), olive, 0, 1.0, 1.0, tr); add(new THREE.BoxGeometry(1.8, 0.9, 2.6), toon({ color: '#7a6a42' }), 0, 0.95, -1.2, tr); add(new THREE.BoxGeometry(1.0, 0.5, 0.06), toon({ color: '#9ac0d8' }), 0, 1.35, 1.71, tr, { cast: false });
  for (const [x, z] of [[-0.85, 1.0], [0.85, 1.0], [-0.95, -1.6], [0.95, -1.6]]) { const w = add(new THREE.CylinderGeometry(0.38, 0.38, 0.22, 14), blk, x, 0.38, z, tr); w.rotation.z = Math.PI / 2; }
  // ammo crates (10,000 rounds)
  const crates = new THREE.Group(); crates.position.set(-2.4, 0, -1.6); C.add(crates); const crM = toon({ map: K.tx(P.planks(8), 1, 1), color: '#c8a070' });
  for (let i = 0; i < 10; i++) { const cr = add(new THREE.BoxGeometry(0.6, 0.32, 0.4), crM, (i % 3) * 0.64 - 0.64, 0.16 + Math.floor(i / 3) * 0.33, (i % 2) * 0.05, crates); cr.rotation.y = (R() - 0.5) * 0.1; }
  // two Lewis guns on bipods, aimed at -z
  const guns = [];
  const lewis = (x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); C.add(g); const gm = toon({ color: '#3a3c40' }), wd = toon({ color: '#7a5434' });
    const body = new THREE.Group(); body.position.set(0, 0.42, 0); g.add(body);
    const sh = add(new THREE.CylinderGeometry(0.07, 0.07, 0.75, 12), gm, 0, 0, -0.35, body); sh.rotation.x = Math.PI / 2;
    const bar = add(new THREE.CylinderGeometry(0.025, 0.025, 0.35, 8), gm, 0, 0, -0.88, body); bar.rotation.x = Math.PI / 2;
    add(new THREE.BoxGeometry(0.09, 0.12, 0.4), gm, 0, -0.01, 0.2, body);
    add(new THREE.CylinderGeometry(0.17, 0.17, 0.06, 18), gm, 0, 0.1, 0.12, body);
    add(new THREE.CylinderGeometry(0.04, 0.04, 0.07, 8), toon({ color: '#8a8e94' }), 0, 0.12, 0.12, body);
    const st = add(new THREE.BoxGeometry(0.07, 0.13, 0.42), wd, 0, -0.03, 0.6, body); st.rotation.x = -0.12;
    for (const s of [-1, 1]) { const l = add(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 5), gm, s * 0.12, 0.2, -0.55, g); l.rotation.z = s * 0.35; }
    const smoke = add(new THREE.SphereGeometry(0.12, 10, 8), toon({ color: '#dcdcdc', transparent: true, opacity: 0.0 }), 0, 0.55, 0.12, g, { cast: false });
    guns.push({ g, body, smoke }); return g; };
  lewis(-0.6, 0.6); lewis(0.8, 0.6);
  flat(30, 30, toon({ map: K.tx(dirtC, 8, 8), color: '#d8b080' }), 0, 0.06, -2, C);
  // the paddock seen from the camp (far wheat strip)
  flat(80, 20, toon({ map: K.tx(wheatC, 20, 5) }), 0, 0.06, -28, C);
  return {
    state(S, f) {
      rotor.rotation.z = -f * 0.02;
      patch.visible = (S.eaten ?? 0) > 0.5;
      const b = S.fence ?? 0; intact.visible = b < 0.5; broken.children.forEach((p) => { p.rotation.z = p.userData.tilt * b; p.position.y = 0.6 - 0.15 * b; });
      guns.forEach((G, i) => { const jam = i === 0 ? (S.jam ?? 0) : 0; G.smoke.visible = jam > 0.02; G.smoke.material.opacity = 0.75 * jam; G.smoke.scale.setScalar(1 + 1.5 * jam + 0.2 * Math.sin(f * 0.1)); G.smoke.position.y = 0.55 + 0.25 * jam; G.body.rotation.x = (S.gunTilt ?? 0); });
    },
  };
}
