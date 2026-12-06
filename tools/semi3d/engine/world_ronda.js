// Series "Buku Ronda" (LOCKED for part 1-2, 7 Des 2026). Desa malam:
// pos ronda bambu at origin (bale top y=0.55, x -1.3..1.3, z -0.9..0.9, faces +z; seng roof y≈2.45; bulb at (0,2.05,0.1);
// kentongan hangs on the front-right post (1.2, 1.55, 0.95)); dirt road along x at z 2..4.6 (y=0.02);
// sawah south of the road z 5.5..60 (water y=0.03, padi rows), mist planes, bamboo clumps; rumah keluarga Arka at HOUSE (teras neon).
// state: { bulb 0..1, torch:{from:[x,y,z], to:[x,y,z], on}, kent (swing 0..1), sandals 0|1|2, mud, neon 0..1, mist 0..1, book 0..1 }
import { makeKit } from './wkit.js';
export const HOUSE = [-12, 0, -3.5];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(71);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  // ground: grass behind (z<2), road, sawah water
  flat(200, 60, toon({ map: K.tx(P.grass(12), 50, 15), color: '#7a8a7a' }), 0, 0, -28);
  flat(200, 2.6, toon({ map: K.tx(P.dirt(8), 60, 1), color: '#b8a890' }), 0, 0.04, 3.3);
  flat(200, 1.0, toon({ map: K.tx(P.grass(5), 60, 1), color: '#6a7a6a' }), 0, 0.02, 5.1);
  const sawahM = toon({ color: '#1e2c3a' });
  flat(200, 80, sawahM, 0, -0.06, 45.6);
  // padi rows (long boxes with stripe texture) + pematang
  const padiC = (() => { const [c, g] = cv(256, 64), r = P.rng(4); g.fillStyle = '#3f6a3a'; g.fillRect(0, 0, 256, 64);
    for (let i = 0; i < 90; i++) { g.strokeStyle = ['#5a8a44', '#2f5530', '#6a9a4e'][i % 3]; g.lineWidth = 3; const x = r() * 256; g.beginPath(); g.moveTo(x, 64); g.lineTo(x + (r() - 0.5) * 18, 0); g.stroke(); } return c; })();
  const padiM = toon({ map: K.tx(padiC, 30, 1) });
  for (let i = 0; i < 26; i++) add(new THREE.BoxGeometry(160, 0.32 + R() * 0.06, 0.32), padiM, 0, 0.1, 6.4 + i * 0.75, W, { cast: false });
  const pem = toon({ color: '#5a4e3e' });
  add(new THREE.BoxGeometry(0.7, 0.16, 60), pem, -3.5, 0.02, 35, W, { cast: false });   // pematang going into the field (x=-3.5)
  add(new THREE.BoxGeometry(160, 0.16, 0.6), pem, 0, 0.02, 26, W, { cast: false });
  // far tree line + hills
  for (let i = 0; i < 14; i++) { const h = 9 + R() * 7; add(new THREE.ConeGeometry(9 + R() * 6, h, 7), toon({ color: ['#1f2e2c', '#25352f', '#1a2828'][i % 3] }), -90 + i * 14, h / 2 - 0.5, 70 + R() * 8, W, { cast: false }); }
  for (let i = 0; i < 12; i++) { const h = 7 + R() * 5; add(new THREE.ConeGeometry(14 + R() * 6, h, 7), toon({ color: '#1e2a2a' }), -80 + i * 15, h / 2 - 0.5, -55 - R() * 10, W, { cast: false }); }
  // bamboo clumps
  const bam = toon({ color: '#6a8a4a' }), bamD = toon({ color: '#4a6a3a' }), leafM = toon({ color: '#2f4f2e' }), leafM2 = toon({ color: '#3f6a3a' });
  const clumps = [];
  const clump = (x, z, s = 1) => { const G = new THREE.Group(); G.position.set(x, 0, z); W.add(G); clumps.push(G);
    for (let k = 0; k < 7; k++) { const a = R() * 6.28, rr = R() * 0.6, h = (6 + R() * 3) * s; const st = add(new THREE.CylinderGeometry(0.06 * s, 0.08 * s, h, 6), k % 2 ? bam : bamD, Math.cos(a) * rr, h / 2, Math.sin(a) * rr, G); st.rotation.z = (R() - 0.5) * 0.35; st.rotation.x = (R() - 0.5) * 0.35; }
    for (let k = 0; k < 6; k++) { const l = add(new THREE.SphereGeometry(1.4 * s, 9, 7), k % 2 ? leafM : leafM2, (R() - 0.5) * 2.4 * s, (5 + R() * 3) * s, (R() - 0.5) * 2.4 * s, G); l.scale.y = 0.6; } };
  clump(-5.5, -2.5, 1); clump(5.2, -2.2, 0.9); clump(9, 6.5, 1.1); clump(-9, 7.5, 1); clump(15, 9, 1.2); clump(-17, 11, 1.1); clump(3, 30, 1.3); clump(-14, 28, 1.2);
  // ---------- POS RONDA ----------
  const PR = new THREE.Group(); W.add(PR);
  const bambooM = toon({ color: '#c8a85e' }), bambooD = toon({ color: '#9a7e42' });
  for (const x of [-1.25, 1.25]) for (const z of [-0.85, 0.95]) add(new THREE.CylinderGeometry(0.07, 0.08, 2.5, 8), bambooM, x, 1.25, z, PR);
  // bale (slatted floor)
  for (let i = 0; i < 12; i++) add(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 6), i % 2 ? bambooM : bambooD, 0, 0.5, -0.82 + i * 0.15, PR).rotation.z = Math.PI / 2;
  for (const z of [-0.85, 0.85]) add(new THREE.CylinderGeometry(0.06, 0.06, 2.7, 6), bambooD, 0, 0.42, z, PR).rotation.z = Math.PI / 2;
  // back wall (woven bamboo) + half side walls
  const anyam = (() => { const [c, g] = cv(128, 128); g.fillStyle = '#b8984e'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#a8883e' : '#c8a85e'; g.fillRect(i * 16 + 1, j * 16 + 1, 14, 14); } return c; })();
  const anyM = toon({ map: K.tx(anyam, 3, 2) });
  add(new THREE.BoxGeometry(2.5, 1.5, 0.05), anyM, 0, 1.3, -0.88, PR);
  for (const x of [-1.27, 1.27]) add(new THREE.BoxGeometry(0.05, 0.7, 1.7), anyM, x, 0.95, 0.05, PR);
  // seng roof (corrugated)
  const sengC = (() => { const [c, g] = cv(256, 64); for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#8a8e94' : '#a8acb2'; g.fillRect(i * 16, 0, 16, 64); } g.fillStyle = 'rgba(120,70,40,.35)'; g.fillRect(0, 40, 256, 24); return c; })();
  const roof = add(new THREE.BoxGeometry(3.2, 0.06, 2.6), toon({ map: K.tx(sengC, 3, 1) }), 0, 2.55, 0.1, PR); roof.rotation.x = -0.12;
  // bulb on a wire
  add(new THREE.CylinderGeometry(0.005, 0.005, 0.45, 4), toon({ color: '#111' }), 0, 2.3, 0.15, PR, { cast: false });
  const bulbM = glow('#ffdc80'); const bulb = add(new THREE.SphereGeometry(0.06, 10, 8), bulbM, 0, 2.05, 0.15, PR, { cast: false });
  const bulbL = new THREE.PointLight('#ffc860', 6, 9, 1.5); bulbL.position.set(0, 1.95, 0.4); scene.add(bulbL);
  // kentongan (hollow bamboo log with slit) on the front-right post
  const kent = new THREE.Group(); kent.position.set(1.2, 2.05, 1.05); PR.add(kent);
  add(new THREE.CylinderGeometry(0.005, 0.005, 0.25, 4), toon({ color: '#222' }), 0, -0.12, 0, kent, { cast: false });
  add(new THREE.CylinderGeometry(0.11, 0.11, 0.75, 10), toon({ color: '#9a6a3a' }), 0, -0.62, 0, kent);
  add(new THREE.BoxGeometry(0.03, 0.5, 0.06), toon({ color: '#2a1a10' }), 0, -0.62, 0.1, kent, { cast: false });
  // buku ronda on the bale + a glass + thermos
  const book = new THREE.Group(); book.position.set(-0.35, 0.57, 0.3); PR.add(book);
  const batik = (() => { const [c, g] = cv(128, 128), r = P.rng(9); g.fillStyle = '#7a5a3a'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#c8a070'; g.lineWidth = 3; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(16 + i * 32, 16 + j * 32, 10, 0, 7); g.stroke(); g.beginPath(); g.arc(16 + i * 32, 16 + j * 32, 3, 0, 7); g.stroke(); } return c; })();
  const bookC = add(new THREE.BoxGeometry(0.3, 0.03, 0.22), toon({ map: K.tx(batik, 1, 1) }), 0, 0, 0, book);
  const bookO = add(new THREE.BoxGeometry(0.58, 0.02, 0.22), toon({ color: '#efe6cc' }), 0, 0, 0, book);
  add(new THREE.CylinderGeometry(0.035, 0.03, 0.1, 10), toon({ color: '#d8e0e0', transparent: true, opacity: 0.8 }), 0.5, 0.6, 0.45, PR, { cast: false });
  add(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 10), toon({ color: '#c83a32' }), 0.85, 0.68, -0.4, PR);
  // signboard "POS RONDA"
  add(new THREE.BoxGeometry(1.1, 0.26, 0.03), K.textMat('POS RONDA', 512, 120, '#e8e0c8', '#3a2a1a', 'bold 80px sans-serif'), 0, 2.3, 1.0, PR, { cast: false });
  // electric pole + wire
  add(new THREE.CylinderGeometry(0.08, 0.1, 6, 8), toon({ color: '#6a6a70' }), 2.6, 3, -0.6);
  // ---------- RUMAH KELUARGA ARKA ----------
  const HG = new THREE.Group(); HG.position.set(...HOUSE); W.add(HG);
  add(tbox(6, 2.8, 4, 2), toon({ map: K.tx(P.planks(3), 1, 1), color: '#a8805a' }), 0, 1.4, -1.0, HG);
  for (const s of [-1, 1]) { const r = add(new THREE.BoxGeometry(6.8, 0.14, 2.9), toon({ map: K.tx(P.roof(9), 3, 1), color: '#8a6a5a' }), 0, 3.2, -1.0 + s * 1.15, HG); r.rotation.x = s * 0.5; }
  add(tbox(6, 0.25, 1.8, 2), toon({ map: K.tx(P.planks(6), 1, 1), color: '#b89068' }), 0, 0.125, 1.9, HG);
  add(new THREE.BoxGeometry(6.2, 0.1, 2.0), toon({ map: K.tx(P.roof(9), 3, 1), color: '#8a6a5a' }), 0, 2.6, 1.9, HG);
  for (const x of [-2.9, 2.9]) add(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 8), toon({ color: '#5a4030' }), x, 1.4, 2.75, HG);
  add(new THREE.BoxGeometry(0.95, 2.0, 0.06), toon({ color: '#4a3020' }), -0.8, 1.0, 1.02, HG, { cast: false });
  add(new THREE.BoxGeometry(1.0, 0.8, 0.06), toon({ color: '#ffe8b0', emissive: '#6a4a10' }), 1.4, 1.5, 1.02, HG, { cast: false });
  const neonM = glow('#f4fbff'); const neon = add(new THREE.BoxGeometry(0.7, 0.05, 0.05), neonM, 0, 2.45, 1.4, HG, { cast: false });
  const neonL = new THREE.PointLight('#e8f4ff', 5, 10, 1.4); neonL.position.set(HOUSE[0], 2.2, HOUSE[2] + 2.4); scene.add(neonL);
  // a couple of other village houses in the dark
  for (const [x, z, c] of [[-22, -4, '#8a7058'], [12, -6, '#907860'], [22, -5, '#806850']]) { const G = new THREE.Group(); G.position.set(x, 0, z); W.add(G);
    add(tbox(5, 2.6, 4, 2), toon({ map: K.tx(P.planks(R() * 99 | 0), 1, 1), color: c }), 0, 1.3, 0, G);
    for (const s of [-1, 1]) { const r = add(new THREE.BoxGeometry(5.6, 0.12, 2.8), toon({ map: K.tx(P.roof(9), 3, 1), color: '#7a6a5a' }), 0, 3.0, s * 1.1, G); r.rotation.x = s * 0.5; }
    add(new THREE.BoxGeometry(0.7, 0.6, 0.05), glow('#ffd890'), 1.2, 1.4, 2.03, G, { cast: false }); }
  // ---------- sandals (two pairs) ----------
  const sandal = (col, strap) => { const G = new THREE.Group(); for (const s of [-1, 1]) { const f = add(new THREE.BoxGeometry(0.1, 0.02, 0.26), toon({ color: col }), s * 0.07, 0.01, 0, G, { cast: false });
      const st = add(new THREE.TorusGeometry(0.045, 0.012, 5, 10, Math.PI), toon({ color: strap }), s * 0.07, 0.02, -0.02, G, { cast: false }); st.rotation.x = 0; } return G; };
  const sA = sandal('#2f6fd0', '#1e4fa0'), sB = sandal('#2f6fd0', '#1e4fa0'); W.add(sA); W.add(sB);
  const mud = []; for (let i = 0; i < 6; i++) { const m = add(new THREE.SphereGeometry(0.03 + R() * 0.02, 6, 5), toon({ color: '#4a3a26' }), (R() - 0.5) * 0.24, 0.025, (R() - 0.5) * 0.24, sB, { cast: false }); m.scale.y = 0.4; mud.push(m); }
  // ---------- torch beam ----------
  const spot = new THREE.SpotLight('#f4f8ff', 0, 18, 0.22, 0.4, 1.2); scene.add(spot); scene.add(spot.target);
  const coneG = new THREE.ConeGeometry(0.55, 4, 20, 1, true); coneG.translate(0, -2, 0); coneG.rotateX(-Math.PI / 2);
  const coneM = new THREE.MeshBasicMaterial({ color: '#e8f0ff', transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
  const cone = new THREE.Mesh(coneG, coneM); cone.userData.ndSkip = true; cone.renderOrder = 5; scene.add(cone);
  const torchHead = add(new THREE.SphereGeometry(0.035, 8, 6), glow('#ffffff'), 0, 0, 0, scene, { cast: false }); torchHead.userData.ndSkip = true;
  // ---------- mist planes ----------
  const mistC = (() => { const [c, g] = cv(256, 128); const gr = g.createRadialGradient(128, 64, 4, 128, 64, 128); gr.addColorStop(0, 'rgba(200,210,230,.55)'); gr.addColorStop(1, 'rgba(200,210,230,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 128); return c; })();
  const mistM = new THREE.MeshBasicMaterial({ map: P.tex(mistC), transparent: true, depthWrite: false, opacity: 0.4, fog: true, side: THREE.DoubleSide });
  const mists = []; for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.2), mistM); m.position.set(-24 + i * 6, 0.7, 8 + (i % 3) * 7); m.userData.ndSkip = true; m.renderOrder = 3; scene.add(m); mists.push(m); }
  const v3 = new THREE.Vector3();
  return {
    state(S, f) {
      const b = S.bulb ?? 1; const fl = b * (0.92 + 0.08 * Math.sin(f * 0.13) * Math.sin(f * 0.051));
      bulbL.intensity = 6 * fl; bulb.visible = b > 0.05;
      const T = S.torch; spot.intensity = T && T.on !== false ? (T.i ?? 16) : 0; cone.visible = torchHead.visible = !!(T && T.on !== false && T.cone !== false);
      if (T) { spot.position.set(...T.from); spot.target.position.set(...T.to); spot.target.updateMatrixWorld();
        cone.position.set(...T.from); v3.set(...T.to); cone.lookAt(v3); torchHead.position.set(...T.from);
        const d = Math.hypot(T.to[0] - T.from[0], T.to[1] - T.from[1], T.to[2] - T.from[2]); cone.scale.set(d / 4, d / 4, d / 4); }
      const k = S.kent || 0; kent.rotation.z = Math.sin(k * Math.PI * 6) * 0.25 * (1 - k); kent.rotation.x = Math.sin(k * Math.PI * 4 + 1) * 0.12 * (1 - k);
      const sp = S.sandals || 0; sA.visible = sp >= 1; sB.visible = sp >= 2;
      if (S.sandalA) sA.position.set(...S.sandalA); if (S.sandalB) sB.position.set(...S.sandalB);
      mud.forEach((m) => (m.visible = true));
      const n = S.neon ?? 1; neonL.intensity = 5 * n; neon.visible = n > 0.05;
      const mi = S.mist ?? 1; mists.forEach((m, i) => { m.visible = mi > 0.02; m.material.opacity = 0.4 * mi; m.position.x = -24 + i * 6 + Math.sin(f / 240 + i) * 1.5; });
      const bo = S.book ?? 0; bookC.visible = bo < 0.5; bookO.visible = bo >= 0.5;
      clumps.forEach((c, i) => { c.rotation.z = Math.sin(f / 70 + i) * 0.02; });
    },
  };
}
