// Danau Kelimutu (Brainova × Arka, tayang 21 Des 2026). Membungkus world_arka.js (markas dll.) + 1 zona baru (ilustratif, bukan peta presisi):
//  KM (960,0,0)  PUNCAK KELIMUTU pagi berkabut. Pagar pandang (dek batu) di origin zona: lantai dek y=0, x -3.5..3.5, z -2..3, pagar kayu di z=-1.95.
//                Tanah puncak y=GY=-6 (ShapeGeometry dengan 3 lubang kawah), dinding kawah = kerucut terpotong (GY .. GY-4.2),
//                3 danau kawah bersebelahan (permukaan y=LAKE_Y=-9.6, jauh di bawah dek → tidak berbagi ketinggian):
//                LAKES[0] (-4,-22) r 9, LAKES[1] (8,-44) r 9 (kembar, dipisah punggung batu sempit), LAKES[2] (-8,-78) r 11.
//                state lakes = [warna0, warna1, warna2] (hex), mist 0..1 (kabut pagi).
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const KM = [960, 0, 0];
export const LAKES = [[-4, -22, 9], [8, -44, 9], [-8, -78, 11]];
export const GY = -6, LAKE_Y = -9.6;
export { MK, LB, GP, RF, PT, DS };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B0 = baseArka(api);
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const col = (c) => toon({ color: c });
  const lights = [];
  const L = (par, c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); par.add(l); lights.push([l, i]); return l; };
  const Z = new THREE.Group(); Z.position.set(...KM); scene.add(Z);
  // summit ground with three crater holes
  const sh = new THREE.Shape(); sh.moveTo(-700, -700); sh.lineTo(700, -700); sh.lineTo(700, 700); sh.lineTo(-700, 700); sh.lineTo(-700, -700);
  for (const [x, z, r] of LAKES) { const h = new THREE.Path(); h.absarc(x, -z, r + 3, 0, Math.PI * 2, true); sh.holes.push(h); }
  const ground = add(new THREE.ShapeGeometry(sh, 48), toon({ map: K.tx(P.grass(61), 1, 1), color: '#b8a878' }), 0, GY, 0, Z, { cast: false }); ground.rotation.x = -Math.PI / 2;
  // ShapeGeometry UVs = world units; scale texture
  if (ground.material.map) { ground.material.map.repeat.set(0.08, 0.08); }
  // crater walls (truncated cones, open), rock texture; lakes
  const rock = toon({ map: K.tx(P.stone(62, 30, 8, 46), 6, 2), color: '#9a8a7a', side: THREE.DoubleSide });
  const lakeM = [];
  LAKES.forEach(([x, z, r], i) => { add(new THREE.CylinderGeometry(r + 3, r, 4.2, 40, 1, true), rock, x, GY - 2.1, z, Z);
    const m = toon({ color: '#3fc8c0' }); lakeM.push(m); const d = add(new THREE.CircleGeometry(r + 0.4, 40), m, x, LAKE_Y, z, Z, { cast: false }); d.rotation.x = -Math.PI / 2;
    // pale shore ring just above the water
    const ring = add(new THREE.RingGeometry(r - 0.2, r + 0.5, 40), col('#d8ccb0'), x, LAKE_Y + 0.12, z, Z, { cast: false }); ring.rotation.x = -Math.PI / 2; });
  // viewpoint deck (stone) + wooden railing + steps down the back
  wb(7, 6, 5, 0, -3, 0.5, toon({ map: K.tx(P.stone(63, 30, 8, 46), 3, 2), color: '#c8c0b0' }), Z);
  const wood = col('#7a5232');
  for (let i = 0; i <= 8; i++) add(new THREE.BoxGeometry(0.08, 1.0, 0.08), wood, -3.2 + i * 0.8, 0.5, -1.95, Z);
  for (const y of [0.55, 0.95]) add(new THREE.BoxGeometry(6.6, 0.06, 0.06), wood, 0, y, -1.95, Z);
  for (const s of [-1, 1]) { for (let i = 0; i <= 5; i++) add(new THREE.BoxGeometry(0.08, 1.0, 0.08), wood, s * 3.3, 0.5, -1.95 + i * 0.8, Z); for (const y of [0.55, 0.95]) add(new THREE.BoxGeometry(0.06, 0.06, 4.1), wood, s * 3.3, y, 0.1, Z); }
  // generic info board (no text/logo): plain panel on posts, right side of the deck
  add(new THREE.BoxGeometry(0.06, 1.2, 0.06), wood, 2.4, 0.6, 2.2, Z); add(new THREE.BoxGeometry(0.06, 1.2, 0.06), wood, 3.0, 0.6, 2.2, Z); add(new THREE.BoxGeometry(0.8, 0.5, 0.04), col('#5a7a4a'), 2.7, 1.1, 2.2, Z);
  // shrubs + casuarina-like trees on the summit (kept away from crater holes)
  const rr = P.rng(91); const dark = col('#4a6a3a'), mid = col('#6a8a4a');
  for (let i = 0; i < 70; i++) { const x = -60 + rr() * 120, z = 6 - rr() * 110; if (LAKES.some(([a, b, r]) => Math.hypot(x - a, z - b) < r + 5)) continue; if (Math.abs(x) < 5 && z > -4) continue;
    const s = 0.6 + rr() * 1.2; const b = add(new THREE.SphereGeometry(s, 8, 6), rr() < 0.5 ? dark : mid, x, GY + s * 0.4, z, Z); b.scale.set(1, 0.6, 1); }
  for (let i = 0; i < 18; i++) { const x = (rr() < 0.5 ? -1 : 1) * (14 + rr() * 30), z = 4 - rr() * 100; if (LAKES.some(([a, b, r]) => Math.hypot(x - a, z - b) < r + 6)) continue;
    const h = 4 + rr() * 3; add(new THREE.CylinderGeometry(0.12, 0.18, h * 0.4, 6), col('#5a4030'), x, GY + h * 0.2, z, Z); add(new THREE.ConeGeometry(1.2, h, 8), dark, x, GY + h * 0.4 + h * 0.5, z, Z); }
  // far ridges + mountains
  if (0) for (const [x, z, r, h] of [[-70, -170, 45, 13], [50, -185, 55, 15], [-150, -120, 40, 11], [140, -140, 40, 10]]) add(new THREE.ConeGeometry(r, h, 12), col('#8aa0a0'), x, h / 2 + GY - 1, z, Z);
  // morning mist billboards (no ink)
  const mistC = (() => { const [c, g] = cv(256, 128); const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 128); return c; })();
  const mists = []; for (const [x, y, z, w, o] of [[-30, 2, -100, 120, 0.8], [30, 4, -130, 140, 0.8], [0, -5, -200, 700, 0.9], [0, -4, -260, 900, 1]]) {
    const m = add(new THREE.PlaneGeometry(w, 10), new THREE.MeshBasicMaterial({ map: K.tx(mistC), transparent: true, depthWrite: false, opacity: o }), x, y, z, Z, { cast: false, recv: false }); m.userData.ndSkip = true; m.userData.o = o; mists.push(m); }
  L(Z, '#fff4e0', 1.2, 14, 0, 3, 3);
  return { ...B0,
    state(S, f) {
      const z = S.zone || 'markas';
      B0.state(S, f);
      Z.visible = z === 'kawah';
      for (const [l, i] of lights) { l.visible = Z.visible; l.intensity = Z.visible ? i : 0; }
      if (Z.visible) { const c = S.lakes || ['#3fc8c0', '#2f6a3a', '#3a2a22']; lakeM.forEach((m, i) => m.color.set(c[i]));
        const mi = S.mist ?? 1; mists.forEach((m) => { m.material.opacity = m.userData.o * mi; m.visible = mi > 0.01; }); }
    } };
}
