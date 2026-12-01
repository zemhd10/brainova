// Sinyal Wow! (2 Des 2026): teleskop radio Big Ear, Ohio, malam (origin) + ruang kontrol 1977 (x=-220) + luar angkasa / Sagitarius (x=400).
import { makeKit } from './wkit.js';
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(77);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const skip = (m) => { m.userData.ndSkip = true; m.castShadow = false; m.receiveShadow = false; return m; };
  const panel = (base, line, n = 8) => { const [c, g] = cv(256, 256); g.fillStyle = base; g.fillRect(0, 0, 256, 256); const s = 256 / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = `rgba(255,255,255,${((i * 7 + j * 3) % 5) * 0.025})`; g.fillRect(i * s, j * s, s, s); }
    g.strokeStyle = line; g.lineWidth = 3; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, 256); g.moveTo(0, i * s); g.lineTo(256, i * s); g.stroke(); } return c; };
  // ---------- BIG EAR FIELD (origin) ----------
  const F = new THREE.Group(); W.add(F);
  flat(300, 300, toon({ map: K.tx(P.grass(7), 60, 60), color: '#7f9a78' }), 0, -0.08, 0, F);
  const metal = toon({ map: K.tx(panel('#aab4c2', '#6c7686', 8), 9, 18) });
  flat(36, 72, metal, 0, 0, -5, F); // aluminium ground plane (z -41..31)
  // flat tilting reflector (north end) — leans back
  const flatR = new THREE.Group(); flatR.position.set(0, 0, 36); F.add(flatR);
  const fr = add(new THREE.BoxGeometry(36, 15, 0.3), toon({ map: K.tx(panel('#b9c3d0', '#5f6878', 10), 6, 3) }), 0, 7.6, 0, flatR); fr.rotation.x = 0.32;
  const steel = toon({ color: '#5a6272' });
  for (let i = -3; i <= 3; i++) { const s = add(new THREE.BoxGeometry(0.3, 9, 0.3), steel, i * 5.8, 4.5, 3.4, flatR); s.rotation.x = -0.42; add(new THREE.BoxGeometry(0.4, 1.2, 0.4), steel, i * 5.8, 0.6, -1.2, flatR); }
  add(new THREE.BoxGeometry(37, 0.35, 0.35), steel, 0, 0.9, -1.2, flatR);
  // fixed parabolic reflector (south end), concave towards +z
  const par = add(new THREE.CylinderGeometry(70, 70, 18, 28, 1, true, Math.PI - 0.27, 0.54), toon({ map: K.tx(panel('#c2ccd8', '#66707f', 10), 8, 3), side: THREE.DoubleSide }), 0, 9, 28, F);
  for (let i = -4; i <= 4; i++) { const a = Math.PI + i * 0.064; const s = add(new THREE.BoxGeometry(0.3, 18, 0.3), steel, Math.sin(a) * 70.6, 9, 28 + Math.cos(a) * 70.6, F); s.rotation.y = a; }
  // feed horns on a rail car in the middle
  add(new THREE.BoxGeometry(3, 1.4, 2), toon({ color: '#d8d0b8' }), 0, 0.7, -14, F);
  add(new THREE.BoxGeometry(1.2, 1.0, 1.4), toon({ color: '#c0503a' }), -0.8, 1.9, -14, F); add(new THREE.BoxGeometry(1.2, 1.0, 1.4), toon({ color: '#c0503a' }), 0.8, 1.9, -14, F);
  for (const x of [-1.6, 1.6]) add(new THREE.BoxGeometry(0.15, 0.08, 40), steel, x, 0.06, -14, F, { cast: false });
  // fence
  const post = toon({ color: '#3a3f4a' });
  for (let z = -40; z <= 34; z += 3) for (const x of [-19.5, 19.5]) add(new THREE.BoxGeometry(0.1, 1.4, 0.1), post, x, 0.7, z, F);
  for (const x of [-19.5, 19.5]) { add(new THREE.BoxGeometry(0.05, 0.05, 74), post, x, 1.3, -3, F, { cast: false }); add(new THREE.BoxGeometry(0.05, 0.05, 74), post, x, 0.7, -3, F, { cast: false }); }
  // small control building (west side) with lit window + sign
  add(tbox(6, 3, 5, 2), toon({ map: K.tx(K.wall('#e6dccb', '#8a8070', 9, 40), 2, 1) }), -26, 1.5, 6, F);
  add(new THREE.BoxGeometry(6.6, 0.3, 5.6), toon({ color: '#5a4a40' }), -26, 3.15, 6, F);
  add(new THREE.BoxGeometry(0.06, 1.0, 1.6), glow('#ffd98a'), -22.97, 1.7, 5.2, F, { cast: false });
  add(new THREE.PlaneGeometry(3.4, 0.6), K.textMat('BIG EAR', 512, 96, '#1f2a4a', '#ffe9a0', 'bold 70px sans-serif'), -22.96, 2.6, 6.6, F, { cast: false }).rotation.y = Math.PI / 2;
  const bLight = new THREE.PointLight('#ffd890', 10, 14, 1.6); bLight.position.set(-22, 2.2, 5.2); scene.add(bLight);
  K.lamp(-21, 14, 4.2, 1, F);
  // tree line silhouettes
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, r = 85 + R() * 25, s = 2 + R() * 2.5; add(new THREE.ConeGeometry(2.4 * s / 2, 6 * s / 2, 7), toon({ color: i % 2 ? '#1f3328' : '#263d30' }), Math.cos(a) * r, 1.5 * s, Math.sin(a) * r, F, { cast: false }); }
  // radio waves coming down from the sky (state.waves)
  const waveMat = new THREE.MeshBasicMaterial({ color: '#7ff0ff', transparent: true, opacity: 0.8, fog: false, depthWrite: false });
  const waves = []; for (let i = 0; i < 4; i++) { const m = skip(add(new THREE.TorusGeometry(1, 0.05, 6, 48), waveMat.clone(), 0, 30, 6, F, { cast: false })); m.rotation.x = Math.PI / 2; waves.push(m); }
  // ---------- CONTROL ROOM 1977 (x=-220) ----------
  const C = new THREE.Group(); C.position.set(-220, 0, 0); W.add(C);
  flat(7, 7, toon({ map: K.tx(K.tiles('#c9c2ae', '#b9b29c', 6, 4), 3, 3) }), 0, 0, -0.5, C);
  const cw = toon({ map: K.tx(K.wall('#d9d2bd', '#7a6e5a', 14, 50), 1, 1) });
  add(tbox(7, 3, 0.15, 2), cw, 0, 1.5, -4.0, C); add(tbox(0.15, 3, 7, 2), cw, -3.5, 1.5, -0.5, C); add(tbox(0.15, 3, 7, 2), cw, 3.5, 1.5, -0.5, C);
  const ceilC = add(new THREE.PlaneGeometry(7, 7), toon({ color: '#ece6d6' }), 0, 3, -0.5, C, { cast: false }); ceilC.rotation.x = Math.PI / 2;
  // computer cabinets with tape reels (left/back)
  const reelC = (() => { const [c, g] = cv(256, 512); g.fillStyle = '#d8d4c8'; g.fillRect(0, 0, 256, 512); g.fillStyle = '#2a2a30'; g.fillRect(20, 20, 216, 300);
    for (const y of [95, 245]) { g.fillStyle = '#9aa0aa'; g.beginPath(); g.arc(128, y, 62, 0, 7); g.fill(); g.fillStyle = '#3a2a22'; g.beginPath(); g.arc(128, y, 44, 0, 7); g.fill(); g.fillStyle = '#ddd'; g.beginPath(); g.arc(128, y, 12, 0, 7); g.fill(); }
    for (let i = 0; i < 6; i++) { g.fillStyle = ['#e0362f', '#ffd23a', '#2fbf5a'][i % 3]; g.beginPath(); g.arc(50 + i * 31, 380, 9, 0, 7); g.fill(); } return c; })();
  const reelM = toon({ map: K.tx(reelC, 1, 1) }); const cab = toon({ color: '#d8d4c8' });
  for (let i = 0; i < 3; i++) { add(new THREE.BoxGeometry(0.9, 1.9, 0.7), cab, -2.6 + i * 1.0, 0.95, -3.55, C); add(new THREE.PlaneGeometry(0.86, 1.72), reelM, -2.6 + i * 1.0, 0.98, -3.19, C, { cast: false }); }
  // desk + line printer with continuous paper
  add(new THREE.BoxGeometry(2.4, 0.08, 1.0), toon({ color: '#8a6040' }), 1.4, 0.78, -2.9, C); for (const x of [0.3, 2.5]) add(new THREE.BoxGeometry(0.08, 0.76, 0.9), toon({ color: '#6a4830' }), x, 0.38, -2.9, C);
  add(new THREE.BoxGeometry(1.2, 0.5, 0.7), toon({ color: '#c8c2b0' }), 1.7, 1.07, -3.0, C);
  add(new THREE.BoxGeometry(1.0, 0.06, 0.2), toon({ color: '#2a2a30' }), 1.7, 1.33, -2.8, C);
  const paperC = (() => { const [c, g] = cv(256, 512); for (let y = 0; y < 512; y += 32) { g.fillStyle = (y / 32) % 2 ? '#f6f6ee' : '#d6ecd2'; g.fillRect(0, y, 256, 32); }
    g.fillStyle = '#556'; g.font = '18px monospace'; for (let y = 20; y < 512; y += 16) g.fillText('1 1 2 1 1 3 1 1 2 1 1', 14, y); return c; })();
  const paper = add(new THREE.PlaneGeometry(0.9, 1.0), toon({ map: K.tx(paperC, 1, 1), side: THREE.DoubleSide }), 1.7, 1.3, -2.45, C, { cast: false }); paper.rotation.x = -1.0;
  add(new THREE.BoxGeometry(0.9, 0.25, 0.6), toon({ map: K.tx(paperC, 1, 0.3) }), 0.5, 0.95, -2.9, C); // paper stack
  // window (night)
  add(new THREE.BoxGeometry(0.08, 1.0, 1.6), toon({ color: '#f0ece0' }), 3.42, 1.7, -1.5, C, { cast: false });
  add(new THREE.BoxGeometry(0.09, 0.86, 1.46), glow('#1a2350'), 3.41, 1.7, -1.5, C, { cast: false });
  add(new THREE.SphereGeometry(0.12, 10, 8), glow('#fff2d0'), 0, 2.85, -1, C, { cast: false });
  const cLight = new THREE.PointLight('#fff0d0', 7, 10, 1.3); cLight.position.set(-220, 2.6, -1); scene.add(cLight);
  // ---------- SPACE (x=400) ----------
  const S = new THREE.Group(); S.position.set(400, 0, 0); W.add(S);
  const starC = (() => { const [c, g] = cv(2048, 1024); const r = P.rng(9); g.fillStyle = '#04030f'; g.fillRect(0, 0, 2048, 1024);
    for (let i = 0; i < 9; i++) { const gr = g.createRadialGradient(r() * 2048, r() * 1024, 0, 0, 0, 1); }
    for (let i = 0; i < 6; i++) { const x = r() * 2048, y = 300 + r() * 400, rad = 150 + r() * 250; const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, ['rgba(120,60,160,.35)', 'rgba(40,80,170,.35)'][i % 2]); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024); }
    for (let i = 0; i < 2600; i++) { const b = r(); g.fillStyle = `rgba(255,255,255,${0.3 + b * 0.7})`; const s = b > 0.97 ? 3 : b > 0.85 ? 2 : 1.2; g.fillRect(r() * 2048, r() * 1024, s, s); } return c; })();
  const starTex = K.tx(starC, 1, 1); starTex.wrapS = starTex.wrapT = THREE.ClampToEdgeWrapping;
  skip(add(new THREE.SphereGeometry(250, 32, 16), new THREE.MeshBasicMaterial({ map: starTex, side: THREE.BackSide, fog: false, depthWrite: false }), 0, 0, 0, S, { cast: false })).renderOrder = -1;
  // Sagittarius "teapot" asterism at z=-40
  const sgr = [[-6, -2], [-3, -4], [0, -3.5], [2, -1], [0, 1.5], [-3, 1], [-5, 3], [4, 2.5], [6, 0.5], [3.5, -3.5]];
  const sgrL = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [5, 6], [4, 6], [3, 8], [8, 7], [7, 4], [2, 9], [9, 8]];
  const starM = new THREE.MeshBasicMaterial({ color: '#fff6d8', fog: false });
  const lineM = new THREE.MeshBasicMaterial({ color: '#7fb8ff', transparent: true, opacity: 0.55, fog: false, depthWrite: false });
  const SG = new THREE.Group(); SG.position.set(0, 4, -40); S.add(SG); const lines = [];
  sgr.forEach(([x, y], i) => skip(add(new THREE.SphereGeometry(i % 3 ? 0.28 : 0.38, 10, 8), starM, x, y, 0, SG, { cast: false })));
  sgrL.forEach(([a, b]) => { const A = new THREE.Vector3(...sgr[a], 0), B = new THREE.Vector3(...sgr[b], 0), L = A.distanceTo(B);
    const m = skip(add(new THREE.CylinderGeometry(0.05, 0.05, L, 5), lineM, (A.x + B.x) / 2, (A.y + B.y) / 2, 0, SG, { cast: false })); m.rotation.z = Math.atan2(B.y - A.y, B.x - A.x) - Math.PI / 2; lines.push(m); });
  // hydrogen cloud (state.cloud 0..1) near the teapot spout
  const cloud = []; const cr = P.rng(5);
  for (let i = 0; i < 14; i++) { const m = skip(add(new THREE.SphereGeometry(1.6 + cr() * 2.2, 16, 12), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ff6fb0' : '#ff9a7a', transparent: true, opacity: 0.0, fog: false, depthWrite: false, blending: THREE.AdditiveBlending }), 7 + (cr() - 0.5) * 5, 5 + (cr() - 0.5) * 4, -38 + (cr() - 0.5) * 3, S, { cast: false })); cloud.push(m); }
  // a far planet sending a "hello" (state.hello)
  const planet = add(new THREE.SphereGeometry(2.2, 28, 18), toon({ color: '#4fa8c8' }), -9, 6, -30, S, { cast: false });
  const ring = add(new THREE.TorusGeometry(3.4, 0.16, 6, 48), toon({ color: '#e8c87a' }), -9, 6, -30, S, { cast: false }); ring.rotation.x = 1.2;
  const helloM = new THREE.MeshBasicMaterial({ color: '#9fffd0', transparent: true, opacity: 0.7, fog: false, depthWrite: false });
  const hello = []; for (let i = 0; i < 4; i++) { const m = skip(add(new THREE.TorusGeometry(1, 0.06, 6, 48), helloM.clone(), -9, 6, -30, S, { cast: false })); m.rotation.y = 0.9; hello.push(m); }
  const sLight = new THREE.PointLight('#ffffff', 4, 80, 1.0); sLight.position.set(410, 15, -10); scene.add(sLight);
  return {
    state(St, f) {
      waves.forEach((m, i) => { const on = !!St.waves; m.visible = on; if (!on) return; const ph = ((f / 75) + i / 4) % 1; m.position.y = 26 - ph * 24; const s = 1.6 + ph * 4.5; m.scale.set(s, s, s); m.material.opacity = 0.75 * Math.min(1, ph * 4) * (1 - ph * 0.6); });
      const c = St.cloud ?? 0; cloud.forEach((m, i) => { m.material.opacity = 0.075 * c * (0.85 + 0.15 * Math.sin(f / 40 + i)); m.visible = c > 0.01; });
      hello.forEach((m, i) => { const on = !!St.hello; m.visible = on; if (!on) return; const ph = ((f / 60) + i / 4) % 1; const s = 2.4 + ph * 3.2; m.scale.set(s, s, s); m.position.x = -9 + ph * 6; m.material.opacity = 0.7 * (1 - ph); });
      lineM.opacity = 0.55 * (St.sgrLines ?? 1);
    },
  };
}
