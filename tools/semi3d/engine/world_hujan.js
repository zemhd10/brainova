// Fakta "Bau Hujan Itu Bukan Bau Air" (9 Des 2026).
// Origin: teras rumah (floor top y=0.3, z -3..0) + halaman tanah kering (dirt patch z 0..7, y=0.04), rain streaks (state rain 0..1).
//   Bima stands on the terrace edge at (0, 0.3, -0.6).
// MAC=(60,0,0): dunia makro tanah: butir tanah raksasa, benang Streptomyces hijau-toska dengan rantai spora, partikel aroma (state aroma 0..1),
//   tetes hujan raksasa jatuh di DROP=(60, y, 1.5) (state drop {y, splash 0..1, bub 0..1}).
// LAB=(120,0,0): lab 1964: meja kayu (top y=0.95, z -1.2), labu kaca berisi tanah, papan tulis "1964", jendela.
// KAN=(180,0,0): Kannauj senja: tungku bata + 4 periuk tembaga (deg), pipa bambu ke wadah penampung di kolam air, tumpukan cakram tanah liat. state steam 0..1.
import { makeKit } from './wkit.js';
export const MAC = [60, 0, 0], LAB = [120, 0, 0], KAN = [180, 0, 0], DROP = [60, 0, 1.5];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(17);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  // ---------- TERAS + HALAMAN (origin) ----------
  flat(40, 40, toon({ map: K.tx(P.grass(6), 12, 12), color: '#8aa070' }), 0, 0, 0);
  const dirtM = toon({ map: K.tx(P.dirt(7), 3, 3), color: '#c8a070' });
  flat(9, 7, dirtM, 0, 0.04, 3.5);
  add(tbox(10, 0.3, 3, 2), toon({ map: K.tx(K.tiles('#c87a5a', '#b86a4a', 8, 3), 4, 1.2) }), 0, 0.15, -1.5);
  add(tbox(10, 3.4, 0.2, 2), toon({ map: K.tx(K.wall('#f2e6c8', '#a8784a', 5, 40), 3, 1) }), 0, 2.0, -3.1);
  add(new THREE.BoxGeometry(1.1, 2.1, 0.06), toon({ color: '#7a4a2a' }), -2.2, 1.35, -2.98);
  add(new THREE.BoxGeometry(1.6, 1.1, 0.06), toon({ color: '#3a5a7a', emissive: '#1a2a3a' }), 1.8, 1.8, -2.98);
  for (const x of [1.0, 1.8, 2.6]) add(new THREE.BoxGeometry(0.06, 1.1, 0.08), toon({ color: '#f4f0e4' }), x, 1.8, -2.96);
  add(new THREE.BoxGeometry(10.6, 0.15, 3.6), toon({ color: '#8a3a2a' }), 0, 3.7, -1.4).rotation.x = 0.12;   // roof edge
  for (const x of [-4.6, 4.6]) add(new THREE.CylinderGeometry(0.1, 0.1, 3.4, 10), toon({ color: '#f2ead8' }), x, 1.95, -0.2);
  K.plant(-3.6, -0.6, 1.2); K.plant(3.4, -0.6, 1.0);
  for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(0.12, 1.0, 0.06), toon({ color: '#e8e0cc' }), -5 + i * 1.25, 0.5, 7.2); add(new THREE.BoxGeometry(10.5, 0.08, 0.06), toon({ color: '#e8e0cc' }), 0, 0.8, 7.2);
  for (let i = 0; i < 7; i++) { const x = -14 + i * 4.6; add(new THREE.CylinderGeometry(0.2, 0.25, 3, 7), toon({ color: '#5a4030' }), x, 1.5, 12 + (i % 2) * 2); add(new THREE.SphereGeometry(2, 10, 8), toon({ color: '#4a7a46' }), x, 3.6, 12 + (i % 2) * 2); }
  for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(5, 4 + R() * 3, 5), toon({ color: '#c8b8a0' }), -15 + i * 6, 2.5, 20, W, { cast: false });
  // rain streaks (instanced, no ink)
  const NR = 700, rainM = new THREE.MeshBasicMaterial({ color: '#eef6ff', transparent: true, opacity: 0.75, depthWrite: false });
  const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.009, 0.4, 0.009), rainM, NR); rain.userData.ndSkip = true; rain.castShadow = false; rain.frustumCulled = false; scene.add(rain);
  const rp = []; for (let i = 0; i < NR; i++) { const u = R(); rp.push([(R() - 0.5) * 11, R() * 8, 0.15 + u * 1.35, R(), u]); };
  const dm = new THREE.Object3D();
  // ---------- MAKRO TANAH (x=60) ----------
  const mac = new THREE.Group(); mac.position.set(...MAC); W.add(mac);
  flat(60, 60, toon({ map: K.tx(P.dirt(11), 6, 6), color: '#8a5a3a' }), 0, 0, 0, mac);
  const grainCols = ['#9a6a42', '#7a5236', '#b07a4a', '#6a4630', '#a8784e'];
  const grains = [];
  for (let i = 0; i < 46; i++) { const a = R() * Math.PI * 2, r = 1.2 + R() * 11, s = 0.25 + R() * 0.9; const x = Math.cos(a) * r, z = Math.sin(a) * r - 1;
    if (Math.abs(x) < 0.9 && Math.abs(z - 1.5) < 0.9) continue;
    const m = add(new THREE.IcosahedronGeometry(s, 1), toon({ color: grainCols[i % 5] }), x, s * 0.55, z, mac); m.rotation.set(R() * 3, R() * 3, R() * 3); m.scale.y = 0.75; grains.push(m); }
  // Streptomyces filaments: branching tubes + spore chains
  const fil = toon({ color: '#5cc8a8' }), spore = toon({ color: '#e8d870' });
  const filament = (pts, r = 0.035) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))); add(new THREE.TubeGeometry(c, 24, r, 6, false), fil, 0, 0, 0, mac);
    const e = pts[pts.length - 1]; for (let k = 0; k < 5; k++) add(new THREE.SphereGeometry(0.05, 8, 6), spore, e[0], e[1] + 0.07 + k * 0.09, e[2], mac); };
  for (let i = 0; i < 14; i++) { const x0 = -3 + R() * 6, z0 = -3 + R() * 4.5; let p = [x0, 0.02, z0]; const pts = [p];
    for (let k = 0; k < 4; k++) { p = [p[0] + (R() - 0.5) * 0.8, 0.05 + k * 0.12 + R() * 0.15, p[2] + (R() - 0.5) * 0.8]; pts.push(p); }
    filament(pts); if (i % 2 === 0) { const b = pts[2]; filament([b, [b[0] + 0.3, b[1] + 0.25, b[2] + 0.1], [b[0] + 0.5, b[1] + 0.5, b[2] - 0.1]], 0.028); } }
  // aroma particles (rising, purple-pink)
  const NA = 60, aroM = new THREE.MeshBasicMaterial({ color: '#d8a8ff', transparent: true, opacity: 0.7, depthWrite: false });
  const aro = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 8, 6), aroM, NA); aro.userData.ndSkip = true; aro.castShadow = false; aro.frustumCulled = false; scene.add(aro);
  const ap = []; for (let i = 0; i < NA; i++) ap.push([MAC[0] - 2.5 + R() * 5, R(), -3 + R() * 3.4, R()]);
  // big raindrop + splash + bubbles
  const waterM = toon({ color: '#9ad8ff', transparent: true, opacity: 0.75 });
  const drop = add(new THREE.SphereGeometry(0.55, 20, 16), waterM, DROP[0], 5, DROP[2], W, { cast: false }); drop.scale.y = 1.15;
  const ring = add(new THREE.TorusGeometry(1, 0.08, 8, 32), waterM, DROP[0], 0.08, DROP[2], W, { cast: false }); ring.rotation.x = Math.PI / 2;
  const puddle = add(new THREE.CircleGeometry(1, 28), toon({ color: '#5a3a26', transparent: true, opacity: 0.8 }), DROP[0], 0.045, DROP[2], W, { cast: false }); puddle.rotation.x = -Math.PI / 2;
  const NB = 26, bubM = new THREE.MeshBasicMaterial({ color: '#e8d0ff', transparent: true, opacity: 0.8, depthWrite: false });
  const bub = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 8, 6), bubM, NB); bub.userData.ndSkip = true; bub.castShadow = false; bub.frustumCulled = false; scene.add(bub);
  const bp = []; for (let i = 0; i < NB; i++) { const a = R() * Math.PI * 2, r = 0.2 + R() * 0.9; bp.push([Math.cos(a) * r, Math.sin(a) * r, 0.6 + R() * 0.8, R()]); }
  // ---------- LAB 1964 (x=120) ----------
  const lab = new THREE.Group(); lab.position.set(...LAB); W.add(lab);
  flat(8, 7, toon({ map: K.tx(P.planks(31), 3, 3), color: '#a87a52' }), 0, 0, 0, lab);
  const lw = toon({ map: K.tx(K.wall('#e8dcc0', '#7a8a6a', 9, 40), 2, 1) });
  add(tbox(8, 3.2, 0.1, 2), lw, 0, 1.6, -3.5, lab); add(tbox(0.1, 3.2, 7, 2), lw, -4, 1.6, 0, lab); add(tbox(0.1, 3.2, 7, 2), lw, 4, 1.6, 0, lab);
  add(new THREE.BoxGeometry(3.4, 0.08, 1.0), toon({ color: '#6a4a2a' }), 0, 0.95, -1.2, lab);
  for (const x of [-1.6, 1.6]) for (const z of [-1.6, -0.8]) add(new THREE.BoxGeometry(0.08, 0.95, 0.08), toon({ color: '#5a3a1e' }), x, 0.47, z, lab);
  const glassM = new THREE.MeshBasicMaterial({ color: '#cfe8f0', transparent: true, opacity: 0.45, depthWrite: false });
  for (const [x, h, c] of [[-1.1, 0.34, '#8a5a3a'], [-0.5, 0.26, '#6a4a2e'], [0.6, 0.4, '#a8784e'], [1.2, 0.3, '#7a5236']]) {
    const fl = add(new THREE.CylinderGeometry(0.06, 0.16, h, 14), glassM, x, 0.99 + h / 2, -1.25, lab, { cast: false }); fl.userData.ndSkip = true;
    add(new THREE.CylinderGeometry(0.1, 0.15, h * 0.4, 14), toon({ color: c }), x, 0.99 + h * 0.2, -1.25, lab); }
  add(new THREE.BoxGeometry(2.2, 1.2, 0.05), toon({ color: '#2a3a2e' }), -1.2, 2.0, -3.43, lab);
  add(new THREE.PlaneGeometry(2.0, 1.0), decal(K.textMat('1964', 500, 250, '#2a3a2e', '#f2f2e8', 'bold 150px serif')), -1.2, 2.0, -3.4, lab, { cast: false });
  add(new THREE.BoxGeometry(1.4, 1.0, 0.05), new THREE.MeshBasicMaterial({ color: '#cfe0f0' }), 2.0, 1.9, -3.43, lab, { cast: false });
  const labL = new THREE.PointLight('#ffe8c0', 7, 9, 1.3); labL.position.set(LAB[0], 2.7, 0); scene.add(labL);
  // ---------- KANNAUJ (x=180) ----------
  const kan = new THREE.Group(); kan.position.set(...KAN); W.add(kan);
  flat(60, 60, toon({ map: K.tx(P.dirt(23), 10, 10), color: '#b88a5a' }), 0, 0, 0, kan);
  const brick = toon({ map: K.tx(K.bricks('#a8583a', 4), 2, 1) }), copper = toon({ color: '#c87a3a' }), copperD = toon({ color: '#9a5a2a' }), bamboo = toon({ color: '#c8b06a' });
  add(tbox(6, 0.9, 1.6, 2), brick, 0, 0.45, -1.6, kan);
  const pots = [-2.1, -0.7, 0.7, 2.1];
  for (const x of pots) { const p = add(new THREE.SphereGeometry(0.62, 16, 12), copper, x, 1.2, -1.6, kan); p.scale.y = 0.85; add(new THREE.CylinderGeometry(0.3, 0.42, 0.18, 14), copperD, x, 1.72, -1.6, kan);
    add(new THREE.SphereGeometry(0.22, 10, 8), toon({ color: '#8a5a3a' }), x, 0.42, -0.78, kan, { cast: false });   // fire mouth
    const pipe = add(new THREE.CylinderGeometry(0.05, 0.05, 2.0, 8), bamboo, x + 0.1, 1.55, -0.6, kan); pipe.rotation.x = 1.1; }
  const fireM = glow('#ff8a2a'); const fires = pots.map((x) => add(new THREE.SphereGeometry(0.16, 10, 8), fireM, x, 0.36, -0.75, kan, { cast: false }));
  add(new THREE.BoxGeometry(6.4, 0.5, 1.2), toon({ color: '#5a8a9a' }), 0, 0.25, 0.9, kan);   // water trough
  for (const x of pots) { const b = add(new THREE.SphereGeometry(0.34, 14, 10), copperD, x + 0.1, 0.62, 0.9, kan); b.scale.y = 1.2; }
  for (let i = 0; i < 9; i++) add(new THREE.CylinderGeometry(0.4, 0.4, 0.07, 14), toon({ color: '#a86a3e' }), 3.8 + (i % 3) * 0.1, 0.04 + i * 0.075, -0.6 + (i % 2) * 0.05, kan);   // clay discs
  for (let i = 0; i < 6; i++) { const t = add(new THREE.CylinderGeometry(0.18, 0.26, 4, 7), toon({ color: '#5a4030' }), -10 + i * 4, 2, -9 - (i % 2) * 3, kan); add(new THREE.SphereGeometry(1.8, 10, 8), toon({ color: '#5a7a3a' }), t.position.x, 4.4, t.position.z, kan); }
  const fireL = new THREE.PointLight('#ff9a40', 6, 8, 1.4); fireL.position.set(KAN[0], 0.8, 0.2); scene.add(fireL);
  // steam puffs above the pots (cards-free spheres)
  const NS = 20, stM = new THREE.MeshBasicMaterial({ color: '#f4efe8', transparent: true, opacity: 0.5, depthWrite: false });
  const steam = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 8, 6), stM, NS); steam.userData.ndSkip = true; steam.castShadow = false; steam.frustumCulled = false; scene.add(steam);
  return {
    state(S, f) {
      const t = f / 30;
      // rain
      const rn = S.rain ?? 0; rain.visible = rn > 0.01; rainM.opacity = 0.75 * rn;
      if (rain.visible) { const cx = S.rainAt ? S.rainAt[0] : 0, cz = S.rainAt ? S.rainAt[1] : 0;
        for (let i = 0; i < NR; i++) { const p = rp[i]; let y = (p[1] - t * (7 + p[3] * 2)) % 8; if (y < 0) y += 8; const zz = S.rainBand ? S.rainBand[0] + p[4] * (S.rainBand[1] - S.rainBand[0]) : p[2]; dm.position.set(cx + p[0], y, cz + zz); dm.rotation.set(0, 0, 0.05); dm.updateMatrix(); rain.setMatrixAt(i, dm.matrix); }
        rain.instanceMatrix.needsUpdate = true; }
      // aroma
      const ar = S.aroma ?? 0; aro.visible = ar > 0.01; aroM.opacity = 0.7 * ar;
      if (aro.visible) { for (let i = 0; i < NA; i++) { const p = ap[i]; const y = ((p[1] + t * 0.18 * (0.6 + p[3])) % 1) * 3.2; dm.position.set(p[0] + Math.sin(t * 0.8 + i) * 0.15, 0.1 + y, p[2] + Math.cos(t * 0.6 + i) * 0.15); const s = 1 - y / 3.6; dm.scale.set(s, s, s); dm.rotation.set(0, 0, 0); dm.updateMatrix(); aro.setMatrixAt(i, dm.matrix); }
        aro.instanceMatrix.needsUpdate = true; dm.scale.set(1, 1, 1); }
      // drop
      const D = S.drop || {}; drop.visible = D.y !== undefined && D.y > 0.2; if (drop.visible) drop.position.y = D.y;
      const sp = D.splash ?? 0; ring.visible = sp > 0.01 && sp < 0.99; ring.scale.set(0.3 + sp * 1.6, 0.3 + sp * 1.6, 1); waterM.opacity = 0.75; puddle.visible = sp > 0.01; puddle.scale.set(0.4 + Math.min(1, sp * 2) * 0.8, 0.4 + Math.min(1, sp * 2) * 0.8, 1);
      const bb = D.bub ?? 0; bub.visible = bb > 0.01;
      if (bub.visible) { for (let i = 0; i < NB; i++) { const p = bp[i]; const k = Math.max(0, Math.min(1, bb * 1.3 - p[3] * 0.3)); dm.position.set(DROP[0] + p[0] * (1 + k), 0.1 + k * p[2] * 2.0, DROP[2] + p[1] * (1 + k)); dm.updateMatrix(); bub.setMatrixAt(i, dm.matrix); }
        bub.instanceMatrix.needsUpdate = true; }
      // kannauj steam + fire flicker (slow)
      const st = S.steam ?? 0; steam.visible = st > 0.01;
      if (steam.visible) { for (let i = 0; i < NS; i++) { const px = pots[i % 4], ph = ((t * 0.25 + i * 0.137) % 1); dm.position.set(KAN[0] + px + Math.sin(t + i) * 0.1, 1.85 + ph * 1.6, -1.6); const s = 0.35 + ph * 0.8; dm.scale.set(s, s, s); dm.updateMatrix(); steam.setMatrixAt(i, dm.matrix); }
        steam.instanceMatrix.needsUpdate = true; dm.scale.set(1, 1, 1); stM.opacity = 0.35 * st; }
      fires.forEach((m, i) => { const s = 1 + 0.12 * Math.sin(t * 2.2 + i * 1.7); m.scale.set(s, s, s); });
    },
  };
}
