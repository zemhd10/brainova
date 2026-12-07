// Upsweep (8 Des 2026, fakta): reuses world_paus.js (deep sea at origin, hydrophone at HYD, listening room at x=200)
// + an underwater volcano at VOL=(-34, 0, -30) with a bubble column, and a NOAA sign in the listening room.
// state: paus state (whale null) + { bubbles 0..1, glow 0..1 }
import { buildWorld as basePaus, HYD } from './world_paus.js';
import { makeKit } from './wkit.js';
export const VOL = [-34, 0, -30];
export { HYD };
export function buildWorld(api) {
  const { THREE, scene, add, toon, glow, P } = api; const K = makeKit(api);
  const B = basePaus(api);
  const G = new THREE.Group(); G.position.set(...VOL); scene.add(G);
  const rock = toon({ map: K.tx(P.dirt ? P.dirt(31) : K.asphalt(31), 4, 2), color: '#4a4a56' });
  add(new THREE.CylinderGeometry(3.5, 16, 11, 18, 1, true), rock, 0, 5.0, 0, G);
  add(new THREE.CylinderGeometry(9, 22, 4, 18, 1, true), toon({ color: '#3a3a46' }), 0, 1.4, 0, G);
  const crater = add(new THREE.CircleGeometry(3.4, 18), glow('#ff8a3a'), 0, 10.4, 0, G, { cast: false }); crater.rotation.x = -Math.PI / 2;
  const vL = new THREE.PointLight('#ff8a4a', 30, 30, 1.4); vL.position.set(VOL[0], 13, VOL[2]); scene.add(vL);
  const bubM = new THREE.MeshBasicMaterial({ color: '#dff4ff', transparent: true, opacity: 0.55, depthWrite: false });
  const bubs = []; const R = P.rng(9); for (let i = 0; i < 40; i++) { const m = add(new THREE.SphereGeometry(0.25 + R() * 0.45, 8, 6), bubM, 0, 0, 0, G, { cast: false }); m.userData.ndSkip = true; m.userData.p = [R() * 4 - 2, R() * 30, R() * 4 - 2, R()]; bubs.push(m); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(new THREE.DodecahedronGeometry(2 + R() * 2), toon({ color: '#3e3e4a' }), Math.cos(a) * 20, 0.5, Math.sin(a) * 20, G); }
  const sign = add(new THREE.PlaneGeometry(1.2, 0.5), K.textMat('NOAA', 300, 125, '#1e4a8a', '#ffffff', 'bold 84px sans-serif'), 198.6, 2.4, -2.94, scene, { cast: false });
  sign.material.polygonOffset = true; sign.material.polygonOffsetFactor = -2;
  return {
    state(S, f) {
      B.state({ whale: null, ...S }, f);
      const b = S.bubbles ?? 1; bubs.forEach((m) => { const p = m.userData.p; m.visible = b > 0.01; m.position.set(p[0] + Math.sin(f / 50 + p[3] * 9) * 0.6, 10.5 + ((p[1] + f * 0.06) % 30), p[2]); });
      vL.intensity = 30 * (S.glow ?? 1);
    },
  };
}
