// Berat Awan (Brainova × Arka, tayang 22 Des 2026). Membungkus world_arka.js (markas dll.) + 1 zona baru (ilustratif):
//  AW (1020,0,0)  ATAP RUMAH SIANG: dak beton y=0 (x -4..4, z -3..3), parapet rendah 0,5 m, tandon air kiri, pot tanaman, jemuran.
//                 Atap-atap rumah perkotaan generik di bawah (tanah y=GYA=-6, rumah 2 lantai, genteng oranye) sampai z=-160,
//                 awan kumulus besar dari bola toon di CLOUD (lokal), awan kecil jauh, bukit biru.
//                 state: cube {s, a} = kubus kuning transparan (sisi s meter) berpusat di CLOUD (s kecil = kubus mini di depan awan),
//                        rain 0..1 (hujan instanced tanpa tinta, rainBand [z0,z1] lokal), cloudCol (hex, default putih), drift (geser awan pelan, m).
// Hanya zona aktif yang visible (state.zone). Tanah zona dibatasi 320 m supaya tidak menembus zona lain.
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const AW = [1020, 0, 0];
export const CLOUD = [0, 34, -92];
export const GYA = -6;
export { MK, LB, GP, RF, PT, DS };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B0 = baseArka(api);
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const col = (c) => toon({ color: c });
  const lights = [];
  const L = (par, c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); par.add(l); lights.push([l, i]); return l; };
  const Z = new THREE.Group(); Z.position.set(...AW); scene.add(Z);
  const flat = (w, d, mat, x, y, z) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, Z, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  // ---- rooftop (dak beton) ----
  flat(8.4, 6.4, toon({ map: K.tx(K.tiles('#b8b4aa', '#aeaaa0', 6, 71), 3, 3) }), 0, 0, 0);
  wb(8.6, 6, 6.6, 0, -3.05, 0, toon({ map: K.tx(P.plaster(72, 40), 3, 2), color: '#f0e4cc' }), Z); // building under the roof
  const par = col('#d8d0c0');
  wb(8.4, 0.5, 0.18, 0, 0.25, -3.2, par, Z); wb(0.18, 0.5, 6.4, -4.2, 0.25, 0, par, Z); wb(0.18, 0.5, 6.4, 4.2, 0.25, 0, par, Z);
  add(new THREE.CylinderGeometry(0.55, 0.55, 1.2, 20), col('#3a8ad0'), -3.1, 1.25, -2.1, Z);
  for (const [x, z] of [[-3.45, -2.45], [-2.75, -2.45], [-3.45, -1.75], [-2.75, -1.75]]) add(new THREE.BoxGeometry(0.07, 0.65, 0.07), col('#5a5e68'), x, 0.33, z, Z);
  K.plant(3.4, -2.5, 1.3, Z); K.plant(-3.5, 1.6, 1.1, Z);
  // clothesline with two cloths (right side)
  for (const x of [1.6, 3.8]) add(new THREE.CylinderGeometry(0.03, 0.03, 1.7, 8), col('#7a7e88'), x, 0.85, -2.6, Z);
  add(new THREE.BoxGeometry(2.2, 0.015, 0.015), col('#e8e8e8'), 2.7, 1.62, -2.6, Z);
  for (const [x, c] of [[2.2, '#e0703a'], [3.2, '#5aa0d8']]) add(new THREE.BoxGeometry(0.5, 0.6, 0.02), col(c), x, 1.3, -2.6, Z);
  // ---- city below: houses with orange roofs ----
  const ground = flat(320, 320, toon({ map: K.tx(P.grass(73), 40, 40), color: '#b8c890' }), 0, GYA, -100);
  const roadM = toon({ map: K.tx(K.asphalt(74), 1, 30) });
  for (const x of [-22, 18]) { const r = add(new THREE.PlaneGeometry(7, 300), roadM, x, GYA + 0.05, -100, Z, { cast: false }); r.rotation.x = -Math.PI / 2; }
  const wallCols = ['#f4e6c8', '#e8f0e0', '#f6d8c8', '#e0e8f4', '#fff0d0', '#f0dcd0'], roofCols = ['#d2582e', '#c04a2a', '#b85a3a', '#d8743a', '#8a4a3a'];
  const rr = P.rng(75);
  const winT = (() => { const [c, g] = cv(128, 128); g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, 128, 128); return c; })();
  const house = (x, z, w, h, d, wc, rc) => { wb(w, h, d, x, GYA + h / 2, z, col(wc), Z);
    const sh = new THREE.Shape(); sh.moveTo(-w / 2 - 0.4, 0); sh.lineTo(w / 2 + 0.4, 0); sh.lineTo(0, w * 0.3); sh.closePath();
    const rg = new THREE.ExtrudeGeometry(sh, { depth: d + 0.5, bevelEnabled: false }); rg.translate(0, 0, -(d + 0.5) / 2);
    const rf = add(rg, col(rc), x, GYA + h + 0.02, z, Z);
    for (const k of [-1, 1]) add(new THREE.BoxGeometry(w * 0.2, h * 0.18, 0.05), col('#5a7a9a'), x + k * w * 0.25, GYA + h * 0.7, z + d / 2 + 0.03, Z, { cast: false }); };
  for (let gz = 0; gz < 14; gz++) for (let gx = -8; gx <= 8; gx++) {
    const x = gx * 9.5 + (rr() - 0.5) * 3, z = -10 - gz * 11 + (rr() - 0.5) * 3;
    if (Math.abs(x + 22) < 6 || Math.abs(x - 18) < 6) continue; if (Math.abs(x) < 7 && z > -12) continue; if (rr() < 0.12) continue;
    const w = 6 + rr() * 2.5, h = 5 + rr() * 2.2, d = 6 + rr() * 3;
    house(x, z, w, h, d, wallCols[(rr() * wallCols.length) | 0], roofCols[(rr() * roofCols.length) | 0]); }
  for (let i = 0; i < 40; i++) { const x = -80 + rr() * 160, z = -14 - rr() * 140; if (Math.abs(x) < 8 && z > -16) continue; const r = 1.6 + rr() * 1.6;
    add(new THREE.CylinderGeometry(0.2, 0.3, 2, 6), col('#6a4a2e'), x, GYA + 1, z, Z); add(new THREE.SphereGeometry(r, 10, 8), col(rr() < 0.5 ? '#4f8f3a' : '#3f7a33'), x, GYA + 2 + r * 0.7, z, Z); }
  // far hills (behind houses, below the cloud)
  for (const [x, z, r, h] of [[-90, -230, 70, 26], [40, -250, 90, 32], [140, -210, 60, 20], [-170, -190, 60, 18]]) add(new THREE.ConeGeometry(r, h, 12), col('#8aa8b8'), x, GYA + h / 2 - 2, z, Z, { cast: false });
  // ---- cumulus cloud (toon spheres, flat-ish base) ----
  const cloudM = toon({ color: '#ffffff', emissive: '#aab8cc', emissiveIntensity: 0.4 }), cloudShade = toon({ color: '#eef3fa', emissive: '#aab8cc', emissiveIntensity: 0.4 });
  const cloud = new THREE.Group(); cloud.position.set(...CLOUD); Z.add(cloud);
  const blobs = [[0, 0, 0, 11], [-10, -2, 2, 8.5], [10, -2.5, 1, 9], [-5, 7, -1, 8], [5, 8, 0, 8.5], [0, 13, -2, 7], [-16, -5, 0, 6], [17, -5, -1, 6.2], [-8, 2, 6, 6.5], [8, 1, 6, 6.8], [0, -4, 7, 7], [-12, 4, -6, 7], [12, 5, -6, 7], [-3, 16, -4, 5], [6, 15, 1, 4.6]];
  blobs.forEach(([x, y, z, r], i) => { const m = add(new THREE.SphereGeometry(r, 22, 16), i % 4 === 3 ? cloudShade : cloudM, x, y, z, cloud, { cast: false }); });
  // flat base disk (slightly grey) so the bottom reads flat
  for (const [x, z, r] of [[-11, 2, 8], [0, 3, 10], [11, 2, 8], [-5, -4, 8], [6, -4, 8]]) add(new THREE.SphereGeometry(r, 20, 12), cloudShade, x, -5, z, cloud, { cast: false }).scale.set(1, 0.45, 1);
  const cloudMats = [cloudM, cloudShade];
  // small far clouds
  const smallC = []; for (const [x, y, z, s] of [[-85, 52, -200, 0.5], [80, 58, -220, 0.55], [-140, 46, -160, 0.4], [150, 50, -170, 0.4]]) { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); Z.add(g);
    for (const [bx, by, bz, r] of blobs.slice(0, 8)) add(new THREE.SphereGeometry(r, 14, 10), cloudM, bx, by, bz, g, { cast: false }); smallC.push(g); }
  // ---- cube (transparent yellow faces + beams), centred on the cloud ----
  const cube = new THREE.Group(); Z.add(cube);
  const cubeFace = new THREE.MeshBasicMaterial({ color: '#ffe46a', transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide });
  const cf = add(new THREE.BoxGeometry(1, 1, 1), cubeFace, 0, 0, 0, cube, { cast: false, recv: false }); cf.userData.ndSkip = true; cf.renderOrder = 5;
  const beamM = new THREE.MeshBasicMaterial({ color: '#ffd21a' });
  const beams = []; for (const ax of [0, 1, 2]) for (const a of [-0.5, 0.5]) for (const b of [-0.5, 0.5]) { const m = add(new THREE.BoxGeometry(1, 1, 1), beamM, 0, 0, 0, cube, { cast: false, recv: false }); m.userData.ndSkip = true; beams.push([m, ax, a, b]); }
  // ---- rain (instanced, no ink), local coords ----
  const NR = 1100, rainM = new THREE.MeshBasicMaterial({ color: '#d8e4f4', transparent: true, opacity: 0.6, depthWrite: false });
  const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.01, 0.4, 0.01), rainM, NR); rain.userData.ndSkip = true; rain.castShadow = false; rain.frustumCulled = false; Z.add(rain);
  const rR = P.rng(76), rp = []; for (let i = 0; i < NR; i++) rp.push([rR() - 0.5, rR() * 10, rR(), rR()]); const dm = new THREE.Object3D();
  L(Z, '#fff8e8', 1.0, 12, 0, 3, 3);
  return { ...B0,
    state(S, f) {
      const z = S.zone || 'markas';
      B0.state(S, f);
      Z.visible = z === 'langit';
      for (const [l, i] of lights) { l.visible = Z.visible; l.intensity = Z.visible ? i : 0; }
      if (!Z.visible) { rain.visible = false; return; }
      const cc = S.cloudCol || '#ffffff'; cloudM.color.set(cc); cloudM.emissiveIntensity = cloudShade.emissiveIntensity = S.cloudCol ? 0.08 : 0.4; cloudShade.color.set(S.cloudCol2 || '#eef3fa');
      cloud.position.set(CLOUD[0] + (S.drift ?? 0) + Math.sin(f * 0.002) * 0.6, CLOUD[1], CLOUD[2]);
      smallC.forEach((g, i) => { g.position.x += 0; });
      const cu = S.cube; cube.visible = !!(cu && cu.a > 0.01);
      if (cube.visible) { const s = cu.s, c = cu.at || [cloud.position.x, CLOUD[1] + 3, CLOUD[2]]; cube.position.set(...c); cubeFace.opacity = 0.2 * cu.a; cf.scale.set(s, s, s);
        const th = Math.max(0.02, s * 0.012);
        beams.forEach(([m, ax, a, b]) => { m.visible = cu.a > 0.3; const p = [0, 0, 0]; const o = [a * s, b * s]; if (ax === 0) { m.scale.set(s + th, th, th); m.position.set(0, o[0], o[1]); } else if (ax === 1) { m.scale.set(th, s + th, th); m.position.set(o[0], 0, o[1]); } else { m.scale.set(th, th, s + th); m.position.set(o[0], o[1], 0); } }); }
      const rn = S.rain ?? 0; rain.visible = rn > 0.01; rainM.opacity = 0.6 * rn;
      if (rain.visible) { const band = S.rainBand || [-6, -1.5], t = f / 30;
        for (let i = 0; i < NR; i++) { const p = rp[i]; let y = (p[1] - t * (9 + p[3] * 3)) % 10; if (y < 0) y += 10; dm.position.set(p[0] * 14, y - 1, band[0] + p[2] * (band[1] - band[0])); dm.rotation.set(0, 0, 0.06); dm.updateMatrix(); rain.setMatrixAt(i, dm.matrix); }
        rain.instanceMatrix.needsUpdate = true; }
    } };
}
