// Petir di Tempat yang Sama (Brainova × Arka, tayang 24 Des 2026). Membungkus world_arka.js (markas dll.) + 2 zona baru (ilustratif):
//  RM (1500,0,0)  RUMAH MALAM HUJAN: rumah perkotaan modern satu lantai (dinding krem z=-3.1, atap datar abu, teras keramik y=0.15
//                 x -3.5..3.5 z -3.1..-0.9, tiang teras x=±3.2 z=-0.95, lampu dinding hangat dekat pintu), halaman rumput, pohon di TREE
//                 dengan bekas gosong di batang menghadap +z, pagar z=5.2, jalan z≈7.5, rumah tetangga di seberang. Arka berteduh di teras.
//                 state rain 0..1 (instanced, tanpa tinta, rainBand [z0,z1] lokal), bolt {a, v, x, y0, y1, z} = kilat (billboard) di langit.
//  NY (1560,0,0)  KOTA BADAI MALAM (generik): dak gedung beton (lantai y=0, x -5..5, z -4..5, parapet z=-2.6), kota di bawah (dasar y=-40),
//                 gedung pencakar langit art-deco berundak generik (tanpa tulisan/logo) di TOWER, puncak menara di TIP. Awan badai billboard.
//                 state bolt {a, v} = kilat ke TIP (v = varian bentuk), glowTip 0..1 (titik puncak berpendar).
// Kilat = satu denyut (muncul cepat, pudar ±10 frame), tidak berkedip bolak-balik. Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const RM = [1500, 0, 0], NY = [1560, 0, 0];
export const TREE = [0.6, 0, 0.4];
export const TOWER = [14, -40, -190], TIP = [14, 101, -190];
export { MK, LB, GP, RF, PT, DS };
/** jagged lightning path (deterministic): returns [[x,y],...] in unit space x -0.5..0.5, y 0 (top) .. 1 (bottom) */
export function boltPath(seed, n = 7, spread = 0.18) { let s = seed * 9301 + 49297; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  let pts = [[0, 0], [0, 1]];
  for (let it = 0; it < n; it++) { const np = []; for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1]; np.push(pts[i]); np.push([(ax + bx) / 2 + (r() - 0.5) * spread * (by - ay) * 2.2, (ay + by) / 2]); } np.push(pts[pts.length - 1]); pts = np; }
  return { pts, r }; }
export function drawBolt(g, x0, y0, w, h, seed, core = '#ffffff', glowC = 'rgba(150,190,255,', branches = 3) {
  const { pts, r } = boltPath(seed); const P = (p) => [x0 + p[0] * w, y0 + p[1] * h];
  const stroke = (ps, lw, col) => { g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); ps.forEach((p, i) => { const [x, y] = P(p); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); };
  const brs = []; for (let b = 0; b < branches; b++) { const i0 = Math.floor((0.15 + r() * 0.5) * pts.length); const dir = r() < 0.5 ? -1 : 1; let [x, y] = pts[i0]; const br = [[x, y]];
    for (let k = 0; k < 10; k++) { x += dir * (0.01 + r() * 0.03); y += 0.015 + r() * 0.025; br.push([x + (r() - 0.5) * 0.02, y]); } brs.push(br); }
  for (const [lw, a] of [[w * 0.09, 0.12], [w * 0.05, 0.22], [w * 0.025, 0.45]]) { stroke(pts, lw, glowC + a + ')'); brs.forEach((b) => stroke(b, lw * 0.5, glowC + a * 0.8 + ')')); }
  stroke(pts, Math.max(3, w * 0.011), core); brs.forEach((b) => stroke(b, Math.max(2, w * 0.006), core)); }
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B = baseArka(api);
  const col = (c) => toon({ color: c });
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const lights = { rumah: [], kota: [] };
  const L = (zone, par, c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); par.add(l); lights[zone].push([l, i]); return l; };
  const boltTex = []; for (let v = 0; v < 5; v++) { const [c, g] = cv(256, 1024); drawBolt(g, 128, 0, 220, 1024, 11 + v * 7); const t = K.tx(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; boltTex.push(t); }
  const mkBolt = (par) => { const m = new THREE.MeshBasicMaterial({ map: boltTex[0], transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, toneMapped: false });
    const me = add(new THREE.PlaneGeometry(1, 1), m, 0, 0, 0, par, { cast: false, recv: false }); me.userData.ndSkip = true; me.renderOrder = 5; return me; };
  const winTex = (seed, base = '#1a2240', lit = 0.4) => { const [c, g] = cv(128, 256), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 128, 256); for (let y = 8; y < 250; y += 16) for (let x = 6; x < 124; x += 14) if (r() < lit) { g.fillStyle = r() < 0.8 ? '#ffd86a' : '#bfe3ff'; g.fillRect(x, y, 7, 9); } return c; };
  // ======================= RUMAH MALAM HUJAN =======================
  const R = new THREE.Group(); R.position.set(...RM); scene.add(R);
  flat(26, 14, toon({ map: K.tx(P.grass(71), 8, 5), color: '#7a9a70' }), 0, -0.02, 2.5, R);
  const road = flat(30, 4, toon({ map: K.tx(K.asphalt(72), 8, 1), color: '#5a5e6a' }), 0, 0.02, 7.6, R); road.material.polygonOffset = true; road.material.polygonOffsetFactor = -2;
  const walk = flat(30, 0.9, col('#8a8a90'), 0, 0.05, 5.65, R); walk.material.polygonOffset = true; walk.material.polygonOffsetFactor = -3;
  const path = flat(1.1, 4.0, col('#9a948a'), 0.8 - 2.6, 0.05, 1.1, R); path.material.polygonOffset = true; path.material.polygonOffsetFactor = -3;
  // house
  const cream = toon({ map: K.tx(K.wall('#e6d6b6', '#b8a888', 91, 26), 3, 1) });
  wb(7.4, 3.0, 0.2, 0, 1.5, -3.1, cream, R); wb(0.2, 3.0, 3.0, -3.7, 1.5, -4.5, cream, R); wb(0.2, 3.0, 3.0, 3.7, 1.5, -4.5, cream, R);
  wb(7.8, 0.22, 3.4, 0, 3.1, -2.35, col('#4a4e58'), R); wb(7.8, 0.4, 0.12, 0, 3.4, -0.7, col('#5a5e68'), R);
  wb(7.4, 0.15, 2.2, 0, 0.075, -2.0, toon({ map: K.tx(K.tiles('#c8b8a0', '#bcac94', 8, 92), 4, 2) }), R);
  for (const x of [-3.2, 3.2]) add(new THREE.BoxGeometry(0.16, 2.85, 0.16), col('#3a3e48'), x, 1.57, -0.98, R);
  add(new THREE.BoxGeometry(0.95, 2.1, 0.06), col('#6a4428'), 0.8, 1.2, -2.98, R); add(new THREE.SphereGeometry(0.03, 8, 6), col('#d8c070'), 1.1, 1.2, -2.94, R);
  add(new THREE.BoxGeometry(1.6, 1.1, 0.06), col('#3a3e48'), -1.7, 1.55, -2.99, R);
  add(new THREE.PlaneGeometry(1.45, 0.95), new THREE.MeshBasicMaterial({ color: '#ffd58a' }), -1.7, 1.55, -2.955, R, { cast: false, recv: false });
  add(new THREE.BoxGeometry(0.04, 0.95, 0.03), col('#3a3e48'), -1.7, 1.55, -2.94, R);
  add(new THREE.BoxGeometry(0.16, 0.22, 0.1), col('#2a2a30'), 1.65, 2.15, -2.95, R); add(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff0c0' }), 1.65, 2.1, -2.88, R, { cast: false });
  K.plant(-3.0, -1.4, 0.9, R); K.plant(2.6, -1.4, 0.8, R);
  // tree with burn scar facing +z
  const bark = (() => { const [c, g] = cv(256, 512), r = P.rng(73); g.fillStyle = '#6a4a30'; g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(40,25,15,${0.25 + r() * 0.3})`; g.lineWidth = 2 + r() * 3; const x = r() * 256; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= 512; y += 32) g.lineTo(x + Math.sin(y * 0.03 + i) * 4, y); g.stroke(); }
    // scar: centred at u=0.75 (faces +z after mesh rotation), jagged charred strip from top to near ground
    const cx = 192; g.beginPath(); g.moveTo(cx - 6, 0); for (let y = 0; y <= 470; y += 18) g.lineTo(cx - 7 - r() * 9 - (y > 300 ? (y - 300) * 0.04 : 0), y); for (let y = 470; y >= 0; y -= 18) g.lineTo(cx + 7 + r() * 9, y); g.closePath();
    g.fillStyle = '#1c1410'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#c8a070'; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.10)'; for (let i = 0; i < 26; i++) g.fillRect(cx - 10 + r() * 20, r() * 460, 3, 10); return c; })();
  const TR = new THREE.Group(); TR.position.set(...TREE); R.add(TR);
  const trunk = add(new THREE.CylinderGeometry(0.14, 0.2, 2.5, 16), toon({ map: K.tx(bark) }), 0, 1.25, 0, TR); trunk.rotation.y = 1.37;
  for (const [x, y, z, r, c] of [[0.2, 3.3, -0.2, 1.1, '#3f7a3a'], [-0.5, 3.0, 0.0, 0.75, '#4a8a42'], [0.9, 3.0, -0.3, 0.8, '#37703a'], [0.2, 3.95, -0.3, 0.8, '#4a8a42']]) add(new THREE.SphereGeometry(r, 14, 12), col(c), x, y, z, TR);
  const br1 = add(new THREE.CylinderGeometry(0.05, 0.08, 0.9, 8), toon({ color: '#5a3e28' }), 0.32, 2.3, 0, TR); br1.rotation.z = -0.8;
  // fence + street lamp + houses across the street
  for (let i = -12; i <= 12; i++) add(new THREE.BoxGeometry(0.07, 0.9, 0.07), col('#d8d8dc'), i * 1.0, 0.45, 5.2, R);
  for (const y of [0.35, 0.75]) add(new THREE.BoxGeometry(25, 0.05, 0.05), col('#e4e4e8'), 0, y, 5.2, R);
  const lp = K.lamp(-4.2, 5.75, 4.2, 1, R); lp.light.intensity = 0; lights.rumah.push([lp.light, 7]);
  for (const [x, w, h, c, s] of [[-9, 6, 3.2, '#8a7a6a', 81], [-2, 6, 3.4, '#6a7a8a', 82], [5, 6, 3.0, '#8a6a5a', 83], [12, 6, 3.6, '#7a8a7a', 84]]) {
    wb(w, h, 4, x, h / 2, 12.5, col(c), R); wb(w + 0.4, 0.2, 4.4, x, h + 0.1, 12.5, col('#3a3e48'), R);
    for (const k of [-1, 1]) add(new THREE.PlaneGeometry(0.9, 0.7), new THREE.MeshBasicMaterial({ color: s % 2 ? '#ffd58a' : '#bfdfff' }), x + k * 1.5, 1.6, 10.48, R, { cast: false, recv: false }).rotation.y = Math.PI; }
  for (const [x, w, h, s] of [[-9, 5, 3.2, 85], [9, 5, 3.6, 86]]) { wb(w, h, 6, x, h / 2, -4.5, col('#9a8e7e'), R); add(new THREE.PlaneGeometry(1, 0.8), new THREE.MeshBasicMaterial({ color: '#ffd58a' }), x + (x < 0 ? 1 : -1), 1.6, -1.49, R, { cast: false, recv: false }); }
  L('rumah', R, '#ffd8a0', 3.2, 6, 1.65, 2.0, -2.4); L('rumah', R, '#8aa0d8', 1.6, 14, 0, 4, 4);
  // rain (instanced, no ink), local coords
  const NR = 1100, rainM = new THREE.MeshBasicMaterial({ color: '#c8d8f0', transparent: true, opacity: 0.55, depthWrite: false });
  const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.008, 0.36, 0.008), rainM, NR); rain.userData.ndSkip = true; rain.castShadow = false; rain.frustumCulled = false; R.add(rain);
  const rp = []; { const r = P.rng(77); for (let i = 0; i < NR; i++) rp.push([r() - 0.5, r() * 10, r(), r()]); } const dm = new THREE.Object3D();
  const boltR = mkBolt(R);
  // ======================= KOTA BADAI =======================
  const N = new THREE.Group(); N.position.set(...NY); scene.add(N);
  flat(10, 9, toon({ map: K.tx(K.tiles('#6e727c', '#666a74', 6, 93), 3, 3) }), 0, 0, 0.5, N);
  wb(10, 1.0, 0.2, 0, 0.5, -2.6, col('#7a7e88'), N); wb(0.2, 1.0, 7, -5, 0.5, 0.9, col('#7a7e88'), N); wb(0.2, 1.0, 7, 5, 0.5, 0.9, col('#7a7e88'), N);
  add(new THREE.CylinderGeometry(0.65, 0.65, 1.5, 20), col('#4a7ab8'), -3.6, 1.35, -1.6, N); for (const [x, z] of [[-4, -2], [-3.2, -2], [-4, -1.2], [-3.2, -1.2]]) add(new THREE.BoxGeometry(0.08, 0.6, 0.08), col('#3a3e48'), x, 0.3, z, N);
  add(new THREE.BoxGeometry(1.1, 0.8, 0.8), col('#9aa0aa'), 3.4, 0.4, 1.4, N);
  // ground far below + city blocks
  flat(700, 600, col('#141a2c'), 0, -40, -200, N);
  const rC = P.rng(17); const tw = TOWER;
  for (let i = 0; i < 70; i++) { const x = -140 + rC() * 280, z = -40 - rC() * 230; if (Math.abs(x - tw[0]) < 26 && Math.abs(z - tw[2]) < 26) continue; if (z > -60 && Math.abs(x) < 30) continue;
    const w = 10 + rC() * 14, d = 10 + rC() * 14, h = 25 + rC() * 45 + (z < -150 ? 15 : 0);
    add(new THREE.BoxGeometry(w, h, d), toon({ map: K.tx(winTex(200 + i), 1, Math.round(h / 20)), emissive: '#1a2448', emissiveIntensity: 0.25 }), x, -40 + h / 2, z, N); }
  // art-deco stepped tower (generic, no text): base, setbacks, upper shaft, crown, spire + mast
  const stoneM = (s, ry) => toon({ map: K.tx(winTex(s, '#8a8e9a', 0.35), 2, ry), emissive: '#2a3050', emissiveIntensity: 0.25 });
  const T = new THREE.Group(); T.position.set(...TOWER); N.add(T);
  add(new THREE.BoxGeometry(34, 26, 30), stoneM(301, 2), 0, 13, 0, T);
  add(new THREE.BoxGeometry(26, 22, 23), stoneM(302, 2), 0, 37, 0, T);
  add(new THREE.BoxGeometry(18, 52, 15), stoneM(303, 5), 0, 74, 0, T);
  add(new THREE.BoxGeometry(14, 10, 12), stoneM(304, 1), 0, 105, 0, T);
  add(new THREE.BoxGeometry(10, 8, 9), toon({ color: '#9aa0ae', emissive: '#3a4060', emissiveIntensity: 0.3 }), 0, 114, 0, T);
  add(new THREE.CylinderGeometry(2.4, 3.6, 8, 8), toon({ color: '#a8aebc', emissive: '#3a4060', emissiveIntensity: 0.3 }), 0, 122, 0, T);
  add(new THREE.CylinderGeometry(0.9, 1.6, 9, 8), toon({ color: '#b8bec8' }), 0, 130.5, 0, T);
  add(new THREE.CylinderGeometry(0.25, 0.6, 6, 6), toon({ color: '#c8ccd4' }), 0, 138, 0, T);
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; add(new THREE.BoxGeometry(1.2, 20, 1.2), toon({ color: '#b0b6c2' }), Math.cos(a) * 7.2, 92, Math.sin(a) * 6.2, T); }
  const tipGlow = add(new THREE.SphereGeometry(1.4, 12, 10), new THREE.MeshBasicMaterial({ color: '#dfe8ff', transparent: true, opacity: 0, fog: false }), 0, 141, 0, T, { cast: false, recv: false }); tipGlow.userData.ndSkip = true;
  // storm clouds (billboards, tinted by flash)
  const cloudC = (() => { const [c, g] = cv(512, 256), r = P.rng(41); for (let i = 0; i < 40; i++) { const x = 40 + r() * 432, y = 80 + r() * 120, rr = 30 + r() * 60; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); } return c; })();
  const cloudM = new THREE.MeshBasicMaterial({ map: K.tx(cloudC), transparent: true, depthWrite: false, fog: false, color: '#3a3e5a' });
  const clouds = []; for (const [x, y, z, w] of [[-60, 128, -300, 260], [70, 138, -320, 280], [10, 150, -290, 240], [-130, 122, -280, 200], [150, 130, -300, 220], [20, 118, -270, 170]]) { const m = add(new THREE.PlaneGeometry(w, w * 0.5), cloudM, x, y, z, N, { cast: false, recv: false }); m.userData.ndSkip = true; clouds.push(m); }
  const boltN = mkBolt(N);
  L('kota', N, '#8aa0e0', 3, 14, 0, 3, 3); L('kota', N, '#ffd890', 1.2, 6, 3.4, 2, 1.0);
  const bolts = [[boltR, R], [boltN, N]];
  const base = new THREE.Color('#3a3e5a'), lit = new THREE.Color('#c8d0f0'), tmp = new THREE.Color();
  return { ...B,
    state(S, f, Lt) { B.state(S, f, Lt);
      const z = S.zone || 'markas';
      R.visible = z === 'rumah'; N.visible = z === 'kota';
      for (const n of ['rumah', 'kota']) for (const [l, i] of lights[n]) { const on = n === z; l.visible = on; l.intensity = on ? i : 0; }
      const bo = S.bolt || { a: 0 };
      boltR.visible = false; boltN.visible = false;
      if (R.visible) { const rn = S.rain ?? 1; rain.visible = rn > 0.01; rainM.opacity = 0.55 * rn;
        if (rain.visible) { const band = S.rainBand || [-0.6, 4.4], t = f / 30;
          for (let i = 0; i < NR; i++) { const p = rp[i]; let y = (p[1] - t * (9 + p[3] * 3)) % 10; if (y < 0) y += 10; dm.position.set(p[0] * 16, y - 0.5, band[0] + p[2] * (band[1] - band[0])); dm.rotation.set(0, 0, 0.08); dm.updateMatrix(); rain.setMatrixAt(i, dm.matrix); }
          rain.instanceMatrix.needsUpdate = true; }
        if (bo.a > 0.01) { boltR.visible = true; boltR.material.map = boltTex[(bo.v || 0) % 5]; boltR.material.opacity = bo.a; const h = (bo.y0 ?? 60) - (bo.y1 ?? 10); boltR.scale.set(h * 0.25, h, 1); boltR.position.set(bo.x ?? 10, ((bo.y0 ?? 60) + (bo.y1 ?? 10)) / 2, bo.z ?? -90); } }
      if (N.visible) { const fl = Math.max(bo.a || 0, S.flashSky || 0); tmp.copy(base).lerp(lit, fl * 0.7); cloudM.color.copy(tmp);
        tipGlow.material.opacity = Math.min(1, (S.glowTip ?? 0) * 0.9);
        if (bo.a > 0.01) { boltN.visible = true; boltN.material.map = boltTex[(bo.v || 0) % 5]; boltN.material.opacity = bo.a; const y1 = TIP[1] - 1, y0 = TIP[1] + 135; const h = y0 - y1;
          boltN.scale.set(h * 0.25, h, 1); boltN.position.set(TOWER[0] + (bo.dx || 0), (y0 + y1) / 2, TOWER[2]); } }
    } };
}
