// Tambora → Frankenstein (Brainova × Arka, tayang 17 Des 2026). Membungkus world_arka.js (markas, desa dll.) + 2 zona baru:
//  VL (360,0,0)  GUNUNG TAMBORA 1815 (ilustratif): laut biru y=0 (radius 140), pulau y 0.05, gunung kerucut puncak ±10 m, kawah menyala,
//                kolom abu dari bola-bola abu toon (state erupt 0..1), aliran lava tipis (glow). Kamera jauh (25–40 m) dari +z.
//  JN (420,0,0)  DANAU JENEWA 1816 malam hujan: halaman rumput z<3 (y 0.05), danau z>3 (y 0), rumah besar 2 lantai (dinding depan z=-1,
//                jendela kuning menyala; jendela bawah kanan di x 0.9..1.7), pegunungan gelap di -z. state rain 0..1 (hujan instanced, tanpa tinta).
//  Desa (DS, dari world_arka) + salju: state snow 0..1 = lapisan salju putih (y 0.07) + butiran salju turun.
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const VL = [360, 0, 0], JN = [420, 0, 0];
export { MK, LB, GP, RF, PT, DS };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const B = baseArka(api);
  const col = (c) => toon({ color: c });
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  // ===================== VOLCANO =====================
  const V = new THREE.Group(); V.position.set(...VL); scene.add(V);
  const sea = new THREE.Mesh(new THREE.CircleGeometry(140, 48), col('#2f7fb8')); sea.rotation.x = -Math.PI / 2; sea.receiveShadow = true; V.add(sea);
  const island = add(new THREE.CylinderGeometry(26, 32, 0.6, 40), toon({ map: K.tx(P.grass(71), 10, 2), color: '#a8c070' }), 0, -0.25, -6, V); // top y=0.05
  const beach = add(new THREE.CylinderGeometry(32.5, 33, 0.3, 40), col('#e8d8a8'), 0, -0.12, -6, V); // ring under island edge (top y=0.03)
  const rockM = toon({ map: K.tx(P.dirt(72), 6, 3), color: '#8a7a6a' });
  add(new THREE.CylinderGeometry(3.2, 18, 10, 28, 1, true), rockM, 0, 5.05, -12, V);
  add(new THREE.CylinderGeometry(3.25, 3.25, 0.4, 28, 1, true), col('#5a4a40'), 0, 10.2, -12, V);
  const crater = add(new THREE.CircleGeometry(3.15, 28), glow('#ff7a2a'), 0, 10.25, -12, V, { cast: false }); crater.rotation.x = -Math.PI / 2;
  // green foothills + trees
  for (const [x, z, r] of [[-14, -2, 4], [13, -4, 5], [-8, 6, 3], [10, 7, 3.5], [-20, -12, 5]]) add(new THREE.SphereGeometry(r, 16, 10), col('#7aa85a'), x, -r * 0.45, z, V);
  for (let i = 0; i < 18; i++) { const a = i * 2.39, d = 12 + (i * 7 % 9); const x = Math.cos(a) * d, z = -6 + Math.sin(a) * d * 0.8; if (z < -10 && Math.abs(x) < 10) continue;
    add(new THREE.CylinderGeometry(0.15, 0.22, 1.4, 6), col('#6a4a2e'), x, 0.75, z, V); add(new THREE.SphereGeometry(0.9 + (i % 3) * 0.2, 10, 8), col(i % 2 ? '#3f8a3a' : '#4f9a42'), x, 1.9, z, V); }
  // lava streaks down the flank toward camera
  const lavaM = glow('#ff6a1a'); const lavas = [];
  for (const [ang, len] of [[0.15, 7], [-0.35, 6], [0.55, 5]]) { const g = new THREE.Group(); g.position.set(0, 10, -12); g.rotation.y = ang; V.add(g);
    const m = add(new THREE.BoxGeometry(0.35, 0.12, 1), lavaM, 0, 0, 0, g, { cast: false }); m.userData.ndSkip = true; lavas.push({ g, m, len }); }
  // ash column: toon spheres
  const ashM = [col('#7a7478'), col('#8e888a'), col('#5e585c')]; const ash = []; const R = P.rng(17);
  for (let i = 0; i < 46; i++) { const m = add(new THREE.SphereGeometry(1, 14, 10), ashM[i % 3], 0, 0, 0, V, { cast: false }); m.userData.p = [R(), R() * 2 - 1, R() * 2 - 1, R()]; ash.push(m); }
  const vLight = new THREE.PointLight('#ff8a4a', 0, 40, 1.4); vLight.position.set(VL[0], 13, VL[2] - 12); scene.add(vLight);
  // distant islands
  for (const [x, z, r] of [[-70, -60, 10], [60, -70, 14], [90, -30, 8]]) add(new THREE.SphereGeometry(r, 14, 8), col('#5a8a6a'), x, -r * 0.6, z, V);
  // ===================== JENEWA =====================
  const J = new THREE.Group(); J.position.set(...JN); scene.add(J);
  flat(60, 33, toon({ map: K.tx(P.grass(81), 10, 6), color: '#5a7a5a' }), 0, 0.05, -13.5, J);
  const lake = flat(300, 150, col('#1e3a5a'), 0, 0, 78, J);
  const plaster = toon({ map: K.tx(K.wall('#e8dcc4', '#c8b898', 82, 26), 3, 2) });
  add(tbox(8, 5.2, 5, 2), plaster, -0.5, 2.6, -3.5, J); // front face z=-1
  const roof = new THREE.Mesh(new THREE.ConeGeometry(6.2, 2.4, 4, 1), col('#5a4a5a')); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.66); roof.position.set(-0.5, 6.4, -3.5); roof.castShadow = true; J.add(roof);
  add(new THREE.BoxGeometry(8.3, 0.18, 5.3), col('#b8a888'), -0.5, 2.6, -3.5, J); // floor band
  for (const x of [-3.6, 2.6]) add(new THREE.BoxGeometry(0.5, 1.6, 0.5), col('#8a7a7a'), x, 6.6, -3.5, J); // chimneys
  const winM = new THREE.MeshBasicMaterial({ color: '#ffd27a' }); const winD = col('#3a4258');
  const wins = []; const winPos = [[-3.3, 1.5], [-1.9, 1.5], [1.3, 1.5], [-3.3, 3.8], [-1.9, 3.8], [-0.5, 3.8], [1.3, 3.8], [2.6, 3.8]];
  winPos.forEach(([x, y], i) => { add(new THREE.BoxGeometry(0.95, 1.35, 0.06), col('#6a5a4a'), x, y, -0.98, J);
    const w = add(new THREE.PlaneGeometry(0.8, 1.2), i === 5 ? winD : winM, x, y, -0.94, J, { cast: false, recv: false });
    add(new THREE.BoxGeometry(0.06, 1.2, 0.03), col('#5a4a3a'), x, y, -0.92, J); add(new THREE.BoxGeometry(0.8, 0.06, 0.03), col('#5a4a3a'), x, y + 0.1, -0.92, J); wins.push(w); });
  add(new THREE.BoxGeometry(1.2, 2.2, 0.08), col('#4a3020'), -0.5, 1.1, -0.97, J); // door
  for (const x of [-1.3, 0.3]) add(new THREE.CylinderGeometry(0.12, 0.12, 2.6, 10), col('#efe6d4'), x, 1.3, -0.4, J);
  add(new THREE.BoxGeometry(2.2, 0.15, 1.3), col('#d8ccb4'), -0.5, 2.65, -0.45, J);
  // window glow on the lawn
  const wl = new THREE.PointLight('#ffc870', 4, 6, 1.6); wl.position.set(1.3, 1.5, 0.2); J.add(wl);
  const wl2 = new THREE.PointLight('#ffc870', 3, 7, 1.6); wl2.position.set(-2.6, 1.6, 0.3); J.add(wl2);
  const jl = new THREE.PointLight('#8aa0d8', 3, 20, 1.2); jl.position.set(2, 5, 6); J.add(jl);
  // bushes, fence, dark mountains, trees
  for (const [x, z] of [[-4.8, -0.6], [3.6, -0.7], [5.5, -2], [-6.5, -2.5]]) add(new THREE.SphereGeometry(0.7, 12, 8), col('#2f4a3a'), x, 0.4, z, J);
  for (const [x, z, r, h] of [[-40, -70, 30, 34], [10, -90, 40, 44], [50, -60, 26, 28], [-80, -40, 24, 22]]) add(new THREE.ConeGeometry(r, h, 10), col('#2a3448'), x, h / 2 - 1, z, J);
  for (const [x, z] of [[-8, -6], [7, -7], [-11, -2], [10, -3]]) { add(new THREE.CylinderGeometry(0.2, 0.3, 2.6, 8), col('#3a2a20'), x, 1.3, z, J); add(new THREE.ConeGeometry(1.4, 4, 9), col('#22382c'), x, 4, z, J); }
  // lit window reflections on the lake
  // (lake reflections removed: read as odd strips at 9:16)
  // rain (instanced, no ink) — world coords, band set per shot
  const NR = 900, rainM = new THREE.MeshBasicMaterial({ color: '#c8d8f0', transparent: true, opacity: 0.55, depthWrite: false });
  const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.008, 0.35, 0.008), rainM, NR); rain.userData.ndSkip = true; rain.castShadow = false; rain.frustumCulled = false; scene.add(rain);
  const RR = P.rng(23); const rp = []; for (let i = 0; i < NR; i++) rp.push([RR() - 0.5, RR() * 8, RR(), RR()]);
  // snow (desa): overlay + flakes
  const snowL = flat(80, 50, toon({ color: '#f4f8fc' }), DS[0], 0.07, DS[2], scene);
  const snowM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9, depthWrite: false });
  const NS = 500, snow = new THREE.InstancedMesh(new THREE.SphereGeometry(0.025, 6, 4), snowM, NS); snow.userData.ndSkip = true; snow.castShadow = false; snow.frustumCulled = false; scene.add(snow);
  const sp = []; for (let i = 0; i < NS; i++) sp.push([RR() - 0.5, RR() * 6, RR(), RR()]);
  const roofSnow = []; for (const [x, z, w, d, h] of [[-4.5, -4.5, 3.2, 2.6, 2.4], [4.2, -5.5, 3.6, 3, 2.6], [-12, -7, 5, 4, 3.4], [12, -8, 4, 3, 3]]) {
    const m = add(new THREE.BoxGeometry(w * 1.15, 0.12, d + 0.4), col('#f4f8fc'), DS[0] + x, h + w * 0.3, DS[2] + z, scene); roofSnow.push(m); }
  const dm = new THREE.Object3D();
  return {
    state(S, f) {
      const z = S.zone || 'markas';
      B.state(S, f);
      V.visible = z === 'volcano'; J.visible = z === 'jenewa'; vLight.visible = V.visible;
      // volcano
      if (V.visible) { const e = S.erupt ?? 0; vLight.intensity = 40 * e;
        crater.material.color.set(e > 0.05 ? '#ff7a2a' : '#5a4a40');
        lavas.forEach((l, i) => { const k = Math.max(0, Math.min(1, e * 1.6 - i * 0.15)); l.m.visible = k > 0.02; const L = Math.max(0.01, l.len * k), a = 0.594; l.m.scale.z = L; l.m.rotation.x = a; l.m.position.set(0, -(L / 2) * Math.sin(a) + 0.12, 3.2 + (L / 2) * Math.cos(a) + 0.08); });
        ash.forEach((m, i) => { const p = m.userData.p; const t = ((p[0] + f * 0.0028) % 1); const h = 10.5 + t * 26 * e; const spread = 1.5 + t * t * 14;
          m.visible = e > 0.02 && t * 26 * e > 0.3; const r = (1.4 + t * 4.5 + p[3]) * Math.min(1, e * 1.5);
          m.position.set(p[1] * spread, h, -12 + p[2] * spread * 0.6); m.scale.setScalar(Math.max(0.01, r)); }); }
      // jenewa
      const rn = (z === 'jenewa' || z === 'desa') ? (S.rain ?? 0) : 0; rain.visible = rn > 0.01; rainM.opacity = 0.55 * rn;
      if (rain.visible) { const c = S.rainAt || [JN[0], 2]; const band = S.rainBand || [0, 6]; const t = f / 30;
        for (let i = 0; i < NR; i++) { const p = rp[i]; let y = (p[1] - t * (8 + p[3] * 2)) % 8; if (y < 0) y += 8; dm.position.set(c[0] + p[0] * (S.rainW || 12), y, c[1] + band[0] + p[2] * (band[1] - band[0])); dm.rotation.set(0, 0, 0.08); dm.updateMatrix(); rain.setMatrixAt(i, dm.matrix); }
        rain.instanceMatrix.needsUpdate = true; }
      // snow in desa
      const sn = z === 'desa' ? (S.snow ?? 0) : 0; snowL.visible = sn > 0.01; roofSnow.forEach((m) => (m.visible = sn > 0.01)); snow.visible = sn > 0.01;
      if (snow.visible) { const c = S.snowAt || [DS[0], 0]; const band = S.snowBand || [-3, 3]; const t = f / 30;
        for (let i = 0; i < NS; i++) { const p = sp[i]; let y = (p[1] - t * (0.6 + p[3] * 0.4)) % 6; if (y < 0) y += 6; dm.position.set(c[0] + p[0] * 10 + Math.sin(t * 0.8 + i) * 0.15, y, c[1] + band[0] + p[2] * (band[1] - band[0])); dm.rotation.set(0, 0, 0); dm.updateMatrix(); snow.setMatrixAt(i, dm.matrix); }
        snow.instanceMatrix.needsUpdate = true; }
    },
  };
}
