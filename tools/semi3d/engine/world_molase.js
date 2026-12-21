// Banjir Tetes Tebu Boston 1919 (Brainova × Arka, tayang 22 Des 2026). Membungkus world_arka.js (markas dll.) + 2 zona baru (ilustratif, bukan peta presisi):
//  DP (1080,0,0)  DAPUR MODERN siang: lantai keramik y=0 (x -3..3, z -2.5..3), dinding belakang z=-2.5 keramik mint, meja dapur di sepanjang dinding belakang
//                 (atas y=0.905, z -2.45..-1.85), jendela kanan, kulkas kiri, rak toples. Toples madu polos (tanpa merek) di meja.
//                 state shadow {x, a} = bayangan gelombang cokelat di dinding atas meja (x lokal -4..4).
//  BS (1140,0,0)  BOSTON 1919 (pelabuhan, generik): jalan batu sepanjang z (x -4..4, z 14..-36), trotoar 0,15 m, deretan bangunan bata kiri-kanan,
//                 rel kereta layang generik (dek y 5,6 di x 1,9..4,1), halaman pelabuhan z<-36, TANGKI baja cokelat (20 sisi, r 11, tinggi 15) di TANK.
//                 state burst 0..1 (panel depan tangki terbuka + paku keling berhamburan), wave {z, h} (gelombang tetes tebu, depan di z lokal, tinggi h m),
//                 flood (tinggi genangan cokelat, m; 0 = tidak ada), crates ikut terseret gelombang.
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const DP = [1080, 0, 0], BS = [1140, 0, 0];
export const TANK = [-2, 0, -50], TANK_R = 11, TANK_H = 15;
export { MK, LB, GP, RF, PT, DS };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B0 = baseArka(api);
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const col = (c) => toon({ color: c });
  const zl = { dapur: [], boston: [] };
  const L = (zone, par, c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); par.add(l); zl[zone].push([l, i]); return l; };
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  // ======================= DAPUR =======================
  const KD = new THREE.Group(); KD.position.set(...DP); scene.add(KD);
  flat(6.4, 5.8, toon({ map: K.tx(K.tiles('#e8e0d4', '#ded4c6', 6, 81), 3, 3) }), 0, 0, 0.3, KD);
  const mint = toon({ map: K.tx(K.tiles('#d8f0e8', '#cce8de', 8, 82), 3, 1.5) });
  wb(6.4, 3.0, 0.14, 0, 1.5, -2.57, mint, KD); const sideW = toon({ map: K.tx(K.wall('#f4efe4', '#d8f0e8', 83, 20), 3, 1) });
  wb(0.14, 3.0, 5.8, -3.2, 1.5, 0.3, sideW, KD); wb(0.14, 3.0, 5.8, 3.2, 1.5, 0.3, sideW, KD);
  add(new THREE.PlaneGeometry(6.4, 5.8), col('#fbf8f2'), 0, 3.0, 0.3, KD, { cast: false }).rotation.x = Math.PI / 2;
  // counter
  wb(4.6, 0.86, 0.6, 0.2, 0.43, -2.17, col('#f4f1ea'), KD); wb(4.7, 0.05, 0.66, 0.2, 0.885, -2.17, col('#c8a878'), KD);
  for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(0.02, 0.7, 0.02), col('#a8a49a'), -2.0 + i * 0.75, 0.44, -1.86, KD, { cast: false });
  add(new THREE.BoxGeometry(0.6, 0.04, 0.4), col('#b8c0c8'), 1.2, 0.912, -2.2, KD); // sink
  add(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 8), col('#c8ccd2'), 1.2, 1.05, -2.42, KD);
  // honey jar on the counter (plain, no brand)
  add(new THREE.CylinderGeometry(0.09, 0.09, 0.2, 18), toon({ color: '#e8a020', emissive: '#6a3a00', emissiveIntensity: 0.3 }), -0.9, 1.01, -2.1, KD);
  add(new THREE.CylinderGeometry(0.095, 0.095, 0.05, 18), col('#c84a2a'), -0.9, 1.13, -2.1, KD);
  add(new THREE.CylinderGeometry(0.12, 0.1, 0.05, 18), col('#ffffff'), -0.4, 0.935, -2.15, KD); // small plate
  // window (daylight) right
  add(new THREE.BoxGeometry(1.3, 1.0, 0.06), col('#ffffff'), 1.6, 1.85, -2.48, KD);
  const winC = (() => { const [c, g] = cv(256, 200); const gr = g.createLinearGradient(0, 0, 0, 200); gr.addColorStop(0, '#7ab8f0'); gr.addColorStop(1, '#d8ecff'); g.fillStyle = gr; g.fillRect(0, 0, 256, 200);
    g.fillStyle = '#ffffff'; for (const [x, y, r] of [[60, 60, 26], [86, 52, 30], [112, 64, 22], [190, 120, 18], [210, 112, 22]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.fillStyle = '#7ab060'; g.fillRect(0, 170, 256, 30); g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 200); g.stroke(); return c; })();
  add(new THREE.PlaneGeometry(1.18, 0.88), new THREE.MeshBasicMaterial({ map: K.tx(winC) }), 1.6, 1.85, -2.44, KD, { cast: false, recv: false });
  // shelf with jars (left)
  wb(1.4, 0.04, 0.25, -1.4, 1.75, -2.4, col('#c8a878'), KD);
  for (let i = 0; i < 4; i++) add(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 14), col(['#e8a020', '#d84a3a', '#8ac850', '#f2d06a'][i]), -1.9 + i * 0.33, 1.85, -2.4, KD);
  // fridge left
  wb(0.8, 1.9, 0.7, -2.65, 0.95, -2.1, col('#e8ecf0'), KD); add(new THREE.BoxGeometry(0.04, 0.5, 0.04), col('#9aa2b2'), -2.35, 1.25, -1.73, KD);
  K.plant(2.7, -2.2, 0.9, KD);
  // wave shadow on the wall above the counter (no ink)
  const shC = (() => { const [c, g] = cv(512, 256); g.fillStyle = 'rgba(60,30,10,1)'; g.beginPath(); g.moveTo(0, 256); g.lineTo(0, 120);
    g.bezierCurveTo(120, 100, 260, 60, 360, 40); g.bezierCurveTo(430, 26, 480, 50, 470, 100); g.bezierCurveTo(462, 130, 430, 120, 440, 150); g.lineTo(512, 256); g.closePath(); g.fill(); return c; })();
  const shM = new THREE.MeshBasicMaterial({ map: K.tx(shC), transparent: true, opacity: 0, depthWrite: false });
  const shadow = add(new THREE.PlaneGeometry(4.2, 2.0), shM, 0, 1.95, -2.43, KD, { cast: false, recv: false }); shadow.userData.ndSkip = true;
  L('dapur', KD, '#fff4e0', 3.5, 9, 0.5, 2.6, 0.5); L('dapur', KD, '#e8f4ff', 2, 6, 1.6, 1.9, -1.5);
  // ======================= BOSTON 1919 =======================
  const BG = new THREE.Group(); BG.position.set(...BS); scene.add(BG);
  const cob = (() => { const [c, g] = cv(256, 256), r = P.rng(84); g.fillStyle = '#6a6460'; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 16) for (let x = (y / 16) % 2 ? -12 : 0; x < 256; x += 24) { g.fillStyle = `hsl(25,${8 + r() * 8}%,${44 + r() * 14}%)`; g.beginPath(); g.roundRect(x + 2, y + 2, 20, 12, 4); g.fill(); } return c; })();
  flat(8, 84, toon({ map: K.tx(cob, 4, 42) }), 0, 0, -5, BG);
  const yard = flat(90, 60, toon({ map: K.tx(P.dirt(85), 12, 8), color: '#9a8a78' }), 0, -0.04, -66, BG);
  const sw = col('#a8a098');
  for (const s of [-1, 1]) wb(2.2, 0.15, 66, s * 5.1, 0.075, -3, sw, BG);
  // brick buildings with windows
  const brickWin = (seed, base) => { const c = K.bricks(base, seed); const g = c.getContext('2d');
    for (let y = 30; y < 256; y += 85) for (let x = 20; x < 256; x += 64) { g.fillStyle = '#e8e0d0'; g.fillRect(x - 3, y - 3, 34, 50); g.fillStyle = '#2a3040'; g.fillRect(x, y, 28, 44); g.fillStyle = '#e8e0d0'; g.fillRect(x + 12, y, 3, 44); } return c; };
  const rB = P.rng(86);
  for (const s of [-1, 1]) { let z = 30; let i = 0; while (z > -20) { const len = 7 + rB() * 5, h = 8 + rB() * 6, d = 8;
      const m = toon({ map: K.tx(brickWin(87 + i * 3 + (s > 0 ? 50 : 0), ['#a65a42', '#8a4a38', '#b86a4a', '#7a4434'][i % 4]), len / 4, h / 4) });
      wb(d, h, len, s * (6.2 + d / 2), h / 2, z - len / 2, m, BG); add(new THREE.BoxGeometry(d + 0.3, 0.3, len + 0.2), col('#5a3a2a'), s * (6.2 + d / 2), h + 0.15, z - len / 2, BG);
      z -= len + 0.3; i++; } }
  // elevated railway (generic): deck + rails + columns
  const steel = col('#3a3e44');
  wb(2.2, 0.5, 52, 5.0, 5.8, 5, steel, BG); for (const x of [4.4, 5.6]) add(new THREE.BoxGeometry(0.08, 0.12, 52), col('#6a6e74'), x, 6.1, 5, BG);
  for (let z = 28; z > -22; z -= 7) add(new THREE.BoxGeometry(0.25, 5.6, 0.25), steel, 5.6, 2.8, z, BG);
  // harbour: water edge far right + piers
  const sea = add(new THREE.PlaneGeometry(80, 60), col('#4a6a80'), 45, -0.6, -66, BG, { cast: false }); sea.rotation.x = -Math.PI / 2;
  // far buildings + smokestacks behind the tank
  for (let i = 0; i < 10; i++) { const x = -40 + i * 9 + rB() * 3, h = 8 + rB() * 10; wb(7, h, 7, x, h / 2, -95 - rB() * 10, col(['#8a5a48', '#7a6a60', '#9a6a52'][i % 3]), BG); }
  for (const [x, z] of [[18, -90], [26, -92]]) add(new THREE.CylinderGeometry(0.8, 1, 22, 10), col('#5a4a44'), x, 11, z, BG);
  // ---- molasses tank: 20 flat panels on pivots (front 5 open on burst) ----
  const NP = 20, dA = Math.PI * 2 / NP, chord = 2 * TANK_R * Math.sin(dA / 2) + 0.06;
  const tankC = (() => { const [c, g] = cv(128, 512); g.fillStyle = '#8a5a3a'; g.fillRect(0, 0, 128, 512); g.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < 512; y += 64) g.fillRect(0, y, 128, 4);
    g.fillStyle = '#3a2416'; for (let y = 8; y < 512; y += 64) for (let x = 6; x < 128; x += 14) { g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(30,14,4,.5)'; for (let i = 0; i < 4; i++) g.fillRect(20 + i * 26, 300 + i * 30, 4, 200); return c; })();
  const tankM = toon({ map: K.tx(tankC, 1, 1) });
  const panels = [];
  for (let i = 0; i < NP; i++) { const th = i * dA; const piv = new THREE.Group(); piv.position.set(TANK[0] + Math.sin(th) * TANK_R, 0, TANK[2] + Math.cos(th) * TANK_R); piv.rotation.order = 'YXZ'; piv.rotation.y = th; BG.add(piv);
    add(new THREE.BoxGeometry(chord, TANK_H, 0.2), tankM, 0, TANK_H / 2, 0, piv);
    const front = Math.abs(((th + Math.PI) % (Math.PI * 2)) - Math.PI) < dA * 2.6; panels.push({ piv, th, front, v: 0.8 + ((i * 37) % 10) / 20 }); }
  const roof = add(new THREE.ConeGeometry(TANK_R + 0.4, 3, NP), col('#4a3020'), TANK[0], TANK_H + 1.5, TANK[2], BG); roof.rotation.y = dA / 2;
  const molM = toon({ color: '#4a220c' });
  const core = add(new THREE.CylinderGeometry(TANK_R - 0.4, TANK_R - 0.4, TANK_H - 0.4, NP), molM, TANK[0], (TANK_H - 0.4) / 2, TANK[2], BG);
  // rivets (fly out on burst)
  const rivG = new THREE.SphereGeometry(0.12, 6, 5), rivM = col('#2a2420'), rivets = []; const rR = P.rng(88);
  for (let i = 0; i < 50; i++) { const m = add(rivG, rivM, 0, 0, 0, BG, { cast: false }); rivets.push({ m, th: (rR() - 0.5) * dA * 4, y: 1 + rR() * 12, vx: (rR() - 0.5) * 14, vy: 3 + rR() * 8, vz: 8 + rR() * 14 }); }
  // ---- molasses wave: extruded profile along x (street width + sidewalks) ----
  const H0 = 4.5; const sh = new THREE.Shape(); sh.moveTo(-60, 0); sh.lineTo(-60, 3.0); sh.bezierCurveTo(-30, 3.2, -10, 3.6, -3.5, 4.2); sh.bezierCurveTo(-1.5, 4.6, 0.2, 4.6, 0.9, 3.9);
  sh.bezierCurveTo(1.3, 3.4, 0.9, 2.9, 0.5, 3.0); sh.bezierCurveTo(1.4, 2.0, 1.9, 0.9, 2.3, 0); sh.closePath();
  const wG = new THREE.ExtrudeGeometry(sh, { depth: 12.4, bevelEnabled: false, curveSegments: 10 }); wG.rotateY(-Math.PI / 2); wG.translate(6.2, 0, 0);
  const waveM = toon({ color: '#6e3612' });
  const wave = new THREE.Group(); BG.add(wave); add(wG, waveM, 0, 0, 0, wave);
  // flood (aftermath) plane
  const floodM = toon({ color: '#5a2a0e' }); const flood = flat(12.4, 70, floodM, 0, 0.3, -3, BG);
  // crates + cart
  const crateM = toon({ map: K.tx(P.planks(89), 1, 1), color: '#c8a070' });
  const crates = []; for (const [x, z, s] of [[-2.5, 6, 0.8], [-1.8, 6.4, 0.6], [2.6, 1, 0.9], [-3.0, -6, 0.7], [1.0, -14, 0.8], [-2.2, -20, 0.9]]) { const m = add(new THREE.BoxGeometry(s, s, s), crateM, x, s / 2, z, BG); crates.push({ m, x, z, s }); }
  const cart = new THREE.Group(); BG.add(cart); add(new THREE.BoxGeometry(1.4, 0.5, 2.2), col('#8a5a32'), 0, 0.85, 0, cart); for (const [x, z] of [[-0.75, 0.7], [0.75, 0.7], [-0.75, -0.7], [0.75, -0.7]]) { const w = add(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 14), col('#4a3020'), x, 0.42, z, cart); w.rotation.z = Math.PI / 2; }
  add(new THREE.BoxGeometry(0.08, 0.08, 1.6), col('#6a4a2a'), 0.4, 0.75, 1.8, cart);
  const cartBase = [-1.2, -3];
  L('boston', BG, '#fff0dc', 1.0, 20, 0, 6, 8);
  return { ...B0,
    state(S, f) {
      const z = S.zone || 'markas';
      B0.state(S, f);
      KD.visible = z === 'dapur'; BG.visible = z === 'boston';
      for (const [zn, arr] of Object.entries(zl)) for (const [l, i] of arr) { const on = zn === z; l.visible = on; l.intensity = on ? i : 0; }
      if (KD.visible) { const s = S.shadow || { x: -6, a: 0 }; shadow.position.x = s.x; shM.opacity = 0.8 * (s.a ?? 0); shadow.visible = (s.a ?? 0) > 0.01; }
      if (BG.visible) {
        const b = S.burst ?? 0;
        panels.forEach((p) => { p.piv.rotation.x = p.front ? Math.min(1.45, b * 1.6 * p.v) : 0; });
        core.visible = b > 0.001;
        rivets.forEach((r) => { const on = b > 0.001 && b < 0.999; r.m.visible = on; if (!on) return; const t = b * 2.2;
          const x0 = TANK[0] + Math.sin(r.th) * (TANK_R + 0.2), z0 = TANK[2] + Math.cos(r.th) * (TANK_R + 0.2);
          r.m.position.set(x0 + r.vx * t, Math.max(0.1, r.y + r.vy * t - 4.9 * t * t), z0 + r.vz * t); });
        const w = S.wave || { z: -80, h: 0 }; wave.visible = w.h > 0.05; wave.position.set(0, 0, w.z); wave.scale.set(1, Math.max(0.01, w.h / H0), 1);
        const fl = S.flood ?? 0; flood.visible = fl > 0.01; flood.position.y = Math.max(0.2, fl);
        const carry = (bx, bz, m, s) => { m.visible = true; const hit = w.h > 0.05 && w.z > bz - 1; if (hit) { const nz = Math.max(bz, w.z - 1.2); m.position.set(bx, Math.min(w.h * 0.85, (nz - bz) * 0.5 + s / 2), nz); m.rotation.set((nz - bz) * 0.15, 0, (nz - bz) * 0.1); }
          else if (fl > 0.01) { m.visible = bz < 0; m.position.set(bx, fl - s * 0.2, bz); m.rotation.set(0.2, 0.4, 0.1); } else { m.position.set(bx, s / 2, bz); m.rotation.set(0, 0, 0); } };
        crates.forEach((c) => carry(c.x, c.z, c.m, c.s)); carry(cartBase[0], cartBase[1], cart, 0); if (fl > 0.01) cart.visible = false; if (!(w.h > 0.05 && w.z > cartBase[1] - 1) && !(fl > 0.01)) cart.position.y = 0;
      }
    } };
}
