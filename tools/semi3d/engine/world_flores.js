// Homo floresiensis / Liang Bua (Brainova × Arka, tayang 19 Des 2026). Membungkus world_arka.js (markas dll.) + 2 zona baru:
//  LU (660,0,0)  LUAR GUA (ilustratif): lembah hijau, tebing kapur krem-abu (muka tebing z=-7) dengan mulut gua lebar gelap
//                (lebar ±10 m, tinggi ±5 m, pusat x=0), pepohonan tropis, bukit. Arka berjalan dari z≈3 ke arah -z.
//  GU (720,0,0)  DALAM GUA: lantai tanah, dinding batu kapur melengkung (setengah lingkaran r≈6 di belakang, z<0), langit-langit batu
//                + stalaktit, cahaya siang dari mulut gua di +z. Kotak galian di PIT=(0,0,-1.2) 2.0×1.6 m: dasar tanah gelap,
//                tali grid putih di atas patok (y 0.32), timbunan tanah, ember, ayakan, lampu kerja kuning.
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const LU = [660, 0, 0], GU = [720, 0, 0], PIT = [0, 0, -1.2];
export { MK, LB, GP, RF, PT, DS };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B = baseArka(api);
  const col = (c) => toon({ color: c });
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const rockTex = (seed, base = '#cfc4ad', dark = '#8a7e68') => { const [c, g] = cv(512, 512), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 260; i++) { g.fillStyle = r() < 0.6 ? `rgba(110,98,78,${0.08 + r() * 0.12})` : `rgba(255,250,235,${0.08 + r() * 0.12})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 10 + r() * 50, 4 + r() * 16, r() * 3, 0, 7); g.fill(); }
    g.strokeStyle = dark; g.globalAlpha = 0.35; g.lineWidth = 3; for (let i = 0; i < 26; i++) { g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += r() * 60 - 30; y += r() * 30; g.lineTo(x, y); } g.stroke(); }
    g.globalAlpha = 1; return c; };
  const rockM = toon({ map: K.tx(rockTex(81), 3, 2) }), rockM2 = toon({ map: K.tx(rockTex(82, '#bfb39a'), 2, 2) });
  const lump = (r, x, y, z, sx, sy, sz, par, m = rockM) => { const o = add(new THREE.DodecahedronGeometry(r, 1), m, x, y, z, par); o.scale.set(sx, sy, sz); return o; };
  // ===================== LUAR GUA =====================
  const O = new THREE.Group(); O.position.set(...LU); scene.add(O);
  flat(90, 70, toon({ map: K.tx(P.grass(83), 14, 10), color: '#b8d890' }), 0, -0.02, 0, O);
  const path = flat(2.2, 12, toon({ map: K.tx(P.dirt(84), 1, 5) }), 0, 0.02, -1, O); path.material.polygonOffset = true; path.material.polygonOffsetFactor = -2;
  // cliff face (z = -7) with a wide dark cave mouth
  add(new THREE.BoxGeometry(40, 14, 6), rockM, 0, 7, -10, O);
  const mouth = add(new THREE.CircleGeometry(1, 40, 0, Math.PI), new THREE.MeshBasicMaterial({ color: '#1e1812' }), 0, 0.0, -6.97, O, { cast: false, recv: false }); mouth.scale.set(5.2, 4.6, 1);
  const inner = add(new THREE.CircleGeometry(1, 40, 0, Math.PI), new THREE.MeshBasicMaterial({ color: '#3a2e22' }), 0, 0.0, -6.95, O, { cast: false, recv: false }); inner.scale.set(4.2, 3.2, 1); inner.position.y = 0.01;
  for (const [x, y, z, r, sx, sy] of [[-5.6, 1.2, -6.6, 1.6, 1.2, 1.0], [5.8, 1.0, -6.5, 1.5, 1.3, 0.9], [-3, 5.4, -6.7, 1.4, 2.4, 0.6], [3.4, 5.2, -6.6, 1.3, 2.2, 0.7], [0, 5.6, -6.8, 1.2, 2.0, 0.5],
    [-9, 3, -6.6, 2.2, 1.2, 1.6], [9.5, 3.5, -6.6, 2.4, 1.2, 1.7], [-14, 2, -6.4, 2.6, 1.3, 1.2], [14, 2.2, -6.4, 2.6, 1.2, 1.3]]) lump(r, x, y, z, sx, sy, 0.7, O, rockM2);
  // vines / hanging greenery on top of the cliff
  for (let i = 0; i < 16; i++) add(new THREE.SphereGeometry(1.2 + (i % 3) * 0.4, 10, 8), col(i % 2 ? '#3f8a3a' : '#4f9a42'), -18 + i * 2.4, 13.6 + (i % 2) * 0.6, -7.5, O);
  // tropical trees
  const R = P.rng(85);
  for (let i = 0; i < 22; i++) { const s = i % 2 ? 1 : -1; const x = s * (3.2 + R() * 14), z = -5 + R() * 14; if (Math.abs(x) < 2.6) continue;
    const h = 2.6 + R() * 2.2; add(new THREE.CylinderGeometry(0.14, 0.22, h, 7), col('#6a4a2e'), x, h / 2, z, O);
    add(new THREE.SphereGeometry(1.0 + R() * 0.7, 10, 8), col(['#3f8a3a', '#4f9a42', '#2f7a3a'][i % 3]), x, h + 0.6, z, O); }
  for (let i = 0; i < 18; i++) { const s = i % 2 ? 1 : -1; add(new THREE.SphereGeometry(0.5 + R() * 0.4, 10, 8), col('#4a9a46'), s * (1.8 + R() * 4), 0.3, -4 + R() * 9, O); }
  for (const [x, z, r, h] of [[-40, -60, 26, 24], [20, -70, 30, 30], [60, -50, 22, 18], [-70, -30, 20, 14]]) add(new THREE.ConeGeometry(r, h, 10), col('#6a9a7a'), x, h / 2 - 1, z, O);
  { const l = new THREE.PointLight('#fff4dc', 1.0, 30, 1.2); l.position.set(0, 6, 6); O.add(l); }
  // ===================== DALAM GUA =====================
  const G = new THREE.Group(); G.position.set(...GU); scene.add(G);
  const soil = toon({ map: K.tx(P.dirt(86), 4, 4), color: '#c8a882' });
  flat(16, 14, soil, 0, 0, 0, G);
  // curved back wall: ring of big rock lumps (half circle behind, z<0) + ceiling slabs
  for (let i = 0; i <= 12; i++) { const a = Math.PI + i * Math.PI / 12; const x = Math.cos(a) * 6.4, z = Math.sin(a) * 5.2 - 0.5;
    lump(1.9, x, 1.6, z, 1.1, 1.6, 1.0, G, i % 2 ? rockM : rockM2); lump(1.7, x * 0.92, 4.0, z * 0.92, 1.2, 0.9, 1.0, G, rockM2); }
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) lump(1.8, s * 6.6, 1.8, 0.8 + i * 1.8, 1.0, 1.7, 1.0, G, i % 2 ? rockM2 : rockM);
  const ceil = add(new THREE.BoxGeometry(16, 1.2, 12), rockM2, 0, 6.2, -0.5, G);
  for (let i = 0; i < 24; i++) { const x = -5 + R() * 10, z = -4.5 + R() * 6, h = 0.4 + R() * 1.0; const st = add(new THREE.ConeGeometry(0.12 + R() * 0.15, h, 7), col('#d8ccb4'), x, 5.6 - h / 2, z, G); st.rotation.x = Math.PI; }
  // excavation pit
  const [px, , pz] = PIT;
  const pitM = toon({ map: K.tx(P.dirt(87), 1, 1), color: '#7a5a3e' });
  const pb = flat(2.0, 1.6, pitM, px, 0.03, pz, G); pb.material.polygonOffset = true; pb.material.polygonOffsetFactor = -3;
  for (const [w, d, x, z] of [[2.2, 0.12, 0, -0.86], [2.2, 0.12, 0, 0.86], [0.12, 1.84, -1.06, 0], [0.12, 1.84, 1.06, 0]]) add(new THREE.BoxGeometry(w, 0.1, d), col('#a8845e'), px + x, 0.05, pz + z, G);
  for (const [x, z] of [[-1.06, -0.86], [1.06, -0.86], [-1.06, 0.86], [1.06, 0.86], [0, -0.86], [0, 0.86], [-1.06, 0], [1.06, 0]]) add(new THREE.CylinderGeometry(0.025, 0.025, 0.42, 6), col('#8a6a4a'), px + x, 0.21, pz + z, G);
  const strM = col('#f6f2e8');
  for (const z of [-0.86, 0, 0.86]) add(new THREE.BoxGeometry(2.12, 0.012, 0.012), strM, px, 0.38, pz + z, G);
  for (const x of [-1.06, 0, 1.06]) add(new THREE.BoxGeometry(0.012, 0.012, 1.72), strM, px + x, 0.38, pz, G);
  for (const [x, z, r] of [[-2.0, -1.8, 0.5], [2.1, -1.5, 0.45], [-2.3, -0.2, 0.35]]) { const m = add(new THREE.SphereGeometry(r, 12, 8), soil, px + x, 0, pz + z, G); m.scale.y = 0.5; }
  add(new THREE.CylinderGeometry(0.16, 0.13, 0.3, 12), col('#e0703a'), px + 1.7, 0.15, pz + 0.3, G); add(new THREE.CylinderGeometry(0.16, 0.13, 0.3, 12), col('#3a8ad0'), px + 1.95, 0.15, pz + 0.05, G);
  add(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 16), col('#9a8a6a'), px - 1.7, 0.2, pz + 0.5, G);
  // work lamp on tripod
  for (const a of [0, 2.1, 4.2]) { const m = add(new THREE.CylinderGeometry(0.015, 0.015, 1.6, 6), col('#2a2a30'), px + 2.2 + Math.cos(a) * 0.18, 0.8, pz - 1.4 + Math.sin(a) * 0.18, G); m.rotation.z = Math.cos(a) * 0.12; m.rotation.x = Math.sin(a) * 0.12; }
  add(new THREE.BoxGeometry(0.3, 0.22, 0.14), col('#f2b530'), px + 2.2, 1.62, pz - 1.4, G);
  add(new THREE.PlaneGeometry(0.24, 0.16), new THREE.MeshBasicMaterial({ color: '#fff6c8' }), px + 2.2, 1.62, pz - 1.32, G, { cast: false, recv: false });
  { const l = new THREE.PointLight('#ffd890', 7, 7, 1.4); l.position.set(px + 2.0, 1.6, pz - 1.0); G.add(l);
    const d = new THREE.PointLight('#e8f0ff', 3, 14, 1.2); d.position.set(0, 3, 5); G.add(d);
    const b = new THREE.PointLight('#ffc880', 2.5, 8, 1.4); b.position.set(-2, 2.5, -2); G.add(b); }
  return {
    state(S, f) {
      const z = S.zone || 'markas';
      B.state(S, f);
      O.visible = z === 'luar'; G.visible = z === 'gua';
    },
  };
}
