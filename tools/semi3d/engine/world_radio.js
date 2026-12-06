// The Buzzer (7 Des 2026): dark listening room at origin (desk top y=0.78, shortwave radio at RADIO facing +z),
// snowy forest with antenna masts at x=200 (masts around (200,0,-20)).
// state: { freq (kHz shown on dial), needle jitter 0..1, lamp 0..1, pulse 0..1 (speaker glow), snow }
import { makeKit } from './wkit.js';
export const RADIO = [0, 0.97, -1.2];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(19);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  // ---------- ROOM ----------
  flat(8, 8, toon({ map: K.tx(P.planks(4), 3, 3), color: '#7a5a42' }), 0, 0, 0);
  const wallM = toon({ map: K.tx(K.wall('#4a5468', '#3a3a48', 3, 50), 3, 1) });
  add(new THREE.BoxGeometry(8, 3.2, 0.1), wallM, 0, 1.6, -2.0); add(new THREE.BoxGeometry(0.1, 3.2, 8), wallM, -3.0, 1.6, 2.0); add(new THREE.BoxGeometry(0.1, 3.2, 8), wallM, 3.0, 1.6, 2.0);
  // window with night sky (back wall, right)
  add(new THREE.BoxGeometry(1.3, 1.1, 0.04), toon({ color: '#d8d0c0' }), 1.7, 1.9, -1.94, W, { cast: false });
  const winM = new THREE.MeshBasicMaterial({ map: P.tex((() => { const [c, g] = cv(256, 220); const gr = g.createLinearGradient(0, 0, 0, 220); gr.addColorStop(0, '#060a20'); gr.addColorStop(1, '#1e2a58'); g.fillStyle = gr; g.fillRect(0, 0, 256, 220);
    const r = P.rng(5); for (let i = 0; i < 40; i++) { g.fillStyle = '#ffffff'; g.fillRect(r() * 256, r() * 150, 2, 2); } g.fillStyle = '#0a0e1e'; for (let i = 0; i < 8; i++) { const h = 30 + r() * 60; g.fillRect(i * 34, 220 - h, 28, h); } g.fillStyle = '#ffd890'; for (let i = 0; i < 14; i++) g.fillRect(r() * 256, 160 + r() * 50, 4, 5);
    g.fillStyle = '#d8d0c0'; g.fillRect(124, 0, 8, 220); g.fillRect(0, 106, 256, 8); return c; })()) });
  add(new THREE.PlaneGeometry(1.2, 1.0), winM, 1.7, 1.9, -1.91, W, { cast: false });
  // shelf with books, a poster-map on the left wall
  add(new THREE.BoxGeometry(1.4, 0.05, 0.3), toon({ color: '#6a4a32' }), -1.6, 2.1, -1.82);
  for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(0.09, 0.28 + R() * 0.08, 0.22), toon({ color: ['#a83a32', '#3a6aa8', '#e8c040', '#4a8a4a'][i % 4] }), -2.2 + i * 0.12, 2.27, -1.82);
  add(new THREE.BoxGeometry(0.03, 0.9, 1.3), K.textMat('PETA\nFREKUENSI', 256, 200, '#e8dcc0', '#5a4a3a', 'bold 34px sans-serif'), -2.94, 1.8, -0.4, W, { cast: false }).rotation.y = 0;
  // desk
  const woodM = toon({ map: K.tx(P.planks(7), 1, 1), color: '#8a6040' });
  add(new THREE.BoxGeometry(2.0, 0.06, 0.8), woodM, 0, 0.75, -1.4);
  for (const x of [-0.92, 0.92]) for (const z of [-1.72, -1.08]) add(new THREE.BoxGeometry(0.06, 0.75, 0.06), woodM, x, 0.375, z);
  // chair for the listener (seat top y=0.55)
  add(new THREE.BoxGeometry(0.5, 0.06, 0.45), woodM, 0.55, 0.52, -0.5); for (const x of [0.33, 0.77]) for (const z of [-0.7, -0.3]) add(new THREE.BoxGeometry(0.04, 0.5, 0.04), woodM, x, 0.25, z);
  // radio
  const RG = new THREE.Group(); RG.position.set(...RADIO); W.add(RG);
  const caseM = toon({ color: '#5a3e2a' });
  add(new THREE.BoxGeometry(0.78, 0.4, 0.32), caseM, 0, 0, 0, RG);
  const dialC = cv(512, 160); const dialT = P.tex(dialC[0]); dialT.wrapS = dialT.wrapT = THREE.ClampToEdgeWrapping;
  const dialM = new THREE.MeshBasicMaterial({ map: dialT });
  add(new THREE.PlaneGeometry(0.44, 0.14), dialM, 0.12, 0.07, 0.161, RG, { cast: false });
  const grillC = (() => { const [c, g] = cv(128, 128); g.fillStyle = '#3a2a1e'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#c8b090'; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { g.beginPath(); g.arc(8 + i * 14, 8 + j * 14, 4, 0, 7); g.fill(); } return c; })();
  const grill = add(new THREE.CircleGeometry(0.11, 24), toon({ map: K.tx(grillC, 1, 1), emissive: '#000000' }), -0.24, 0.02, 0.162, RG, { cast: false });
  for (const [x, y] of [[0.0, -0.1], [0.24, -0.1]]) { const k = add(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 16), toon({ color: '#d8c8a8' }), x, y, 0.175, RG); k.rotation.x = Math.PI / 2; }
  const lampM = glow('#ff3a2a'); const lamp = add(new THREE.SphereGeometry(0.014, 8, 6), lampM, 0.33, 0.07, 0.165, RG, { cast: false });
  const ant = add(new THREE.CylinderGeometry(0.006, 0.008, 0.9, 6), toon({ color: '#c8ccd4' }), 0.3, 0.6, -0.05, RG); ant.rotation.z = -0.35;
  const dialL = new THREE.PointLight('#ffb860', 2.5, 4, 1.5); dialL.position.set(0.1, 1.1, -0.7); scene.add(dialL);
  // desk props: mug, notebook, headphones
  add(new THREE.CylinderGeometry(0.045, 0.04, 0.1, 12), toon({ color: '#e8e4dc' }), -0.62, 0.83, -1.15);
  add(new THREE.BoxGeometry(0.28, 0.02, 0.2), toon({ color: '#e8dcb0' }), 0.6, 0.79, -1.1).rotation.y = 0.2;
  const moon = new THREE.PointLight('#8aa0ff', 3, 6, 1.5); moon.position.set(1.7, 1.9, -1.3); scene.add(moon);
  // ---------- SNOWY FOREST + ANTENNA MASTS (x=200) ----------
  const F = new THREE.Group(); F.position.set(200, 0, 0); W.add(F);
  flat(300, 300, toon({ color: '#e8eef6' }), 0, 0, 0, F);   // x 50..350: must not reach the room floor at origin (z-fight)
  const pine = (x, z, s = 1) => { add(new THREE.CylinderGeometry(0.12 * s, 0.18 * s, 1.2 * s, 6), toon({ color: '#4a3424' }), x, 0.6 * s, z, F);
    for (let k = 0; k < 3; k++) { add(new THREE.ConeGeometry((1.6 - k * 0.4) * s, 1.8 * s, 8), toon({ color: '#1e4a3a' }), x, (1.6 + k * 1.1) * s, z, F); add(new THREE.ConeGeometry((1.0 - k * 0.25) * s, 0.7 * s, 8), toon({ color: '#f4f8fc' }), x, (2.2 + k * 1.1) * s, z, F); } };
  for (let i = 0; i < 70; i++) { const x = (R() - 0.5) * 120, z = -10 - R() * 90; if (Math.abs(x) < 9 && z > -40) continue; pine(x, z, 0.9 + R() * 0.8); }
  for (let i = 0; i < 16; i++) pine(-30 + i * 4 + R() * 2, 8 + R() * 6, 0.8 + R() * 0.5);
  const steel = toon({ color: '#c84a3a' }), steel2 = toon({ color: '#e8e8e8' });
  const mast = (x, z, h) => { const G = new THREE.Group(); G.position.set(x, 0, z); F.add(G); const w = 0.9;
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(new THREE.CylinderGeometry(0.05, 0.05, h, 5), steel2, a * w / 2, h / 2, b * w / 2, G);
    for (let y = 2; y < h; y += 2) { const c = add(new THREE.BoxGeometry(w, 0.05, 0.05), (y / 2) % 2 ? steel : steel2, 0, y, w / 2, G); add(new THREE.BoxGeometry(w, 0.05, 0.05), (y / 2) % 2 ? steel : steel2, 0, y, -w / 2, G); add(new THREE.BoxGeometry(0.05, 0.05, w), (y / 2) % 2 ? steel : steel2, w / 2, y, 0, G); add(new THREE.BoxGeometry(0.05, 0.05, w), (y / 2) % 2 ? steel : steel2, -w / 2, y, 0, G); }
    const top = add(new THREE.SphereGeometry(0.18, 8, 6), glow('#ff3020'), 0, h + 0.2, 0, G, { cast: false }); return top; };
  const tops = [mast(-6, -22, 30), mast(6, -26, 34), mast(0, -34, 28)];
  // wire between masts
  for (const [a, b] of [[[-6, 30, -22], [6, 34, -26]], [[6, 34, -26], [0, 28, -34]]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const m = add(new THREE.CylinderGeometry(0.02, 0.02, L, 4), toon({ color: '#2a2a30' }), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, F, { cast: false });
    m.lookAt(new THREE.Vector3(200 + b[0], b[1], b[2])); m.rotateX(Math.PI / 2); }
  // concrete station building with a lit window
  add(tbox(8, 3.2, 5, 2), toon({ color: '#9a9a90' }), 0, 1.6, -12, F); add(new THREE.BoxGeometry(8.4, 0.5, 5.4), toon({ color: '#f4f8fc' }), 0, 3.4, -12, F);
  add(new THREE.BoxGeometry(1.0, 0.7, 0.05), glow('#ffd890'), -2, 1.8, -9.47, F, { cast: false }); add(new THREE.BoxGeometry(0.9, 2, 0.05), toon({ color: '#3a3a40' }), 2, 1.0, -9.47, F, { cast: false });
  const fence = toon({ color: '#5a5a60' }); for (let i = 0; i < 24; i++) add(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 5), fence, -12 + i, 0.8, -5, F);
  add(new THREE.BoxGeometry(24, 0.04, 0.04), fence, 0, 1.4, -5, F, { cast: false }); add(new THREE.BoxGeometry(24, 0.04, 0.04), fence, 0, 0.7, -5, F, { cast: false });
  // snowflakes (cards would be heavy; small spheres drifting)
  const flakes = []; for (let i = 0; i < 60; i++) { const m = add(new THREE.SphereGeometry(0.05, 5, 4), glow('#ffffff'), 0, 0, 0, F, { cast: false }); m.userData.ndSkip = true; m.userData.p = [(R() - 0.5) * 16, R() * 10, -2 - R() * 14, R()]; flakes.push(m); }
  let lastDial = '';
  const drawDial = (freq, jit) => { const [c, g] = dialC; const key = freq.toFixed(1) + '|' + jit.toFixed(2); if (key === lastDial) return; lastDial = key;
    g.fillStyle = '#f4d890'; g.fillRect(0, 0, 512, 160); g.strokeStyle = '#3a2a1a'; g.fillStyle = '#3a2a1a'; g.lineWidth = 3; g.font = 'bold 26px sans-serif'; g.textAlign = 'center';
    for (let k = 3000; k <= 6000; k += 100) { const x = 30 + (k - 3000) / 3000 * 452; g.beginPath(); g.moveTo(x, 20); g.lineTo(x, k % 500 === 0 ? 60 : 42); g.stroke(); if (k % 500 === 0) g.fillText(String(k / 1000).replace('.', ','), x, 92); }
    g.font = 'bold 22px sans-serif'; g.fillText('kHz ×1000', 256, 140);
    const x = 30 + (freq - 3000) / 3000 * 452 + jit * 6; g.strokeStyle = '#d8241e'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, 8); g.lineTo(x, 152); g.stroke(); dialT.needsUpdate = true; };
  return {
    state(S, f) {
      drawDial(S.freq ?? 4625, S.needle ? Math.sin(f * 0.21) * S.needle : 0);
      const l = S.lamp ?? 1; lamp.visible = l > 0.5; dialL.intensity = 2.5 * (S.dialOn ?? 1);
      const pu = S.pulse || 0; grill.material.emissive.set(pu > 0.05 ? `rgb(${Math.round(120 * pu)},${Math.round(60 * pu)},${Math.round(20 * pu)})` : '#000000');
      tops.forEach((t, i) => (t.visible = ((f / 45 + i * 0.3) % 1) < 0.6));
      flakes.forEach((m) => { const p = m.userData.p; const y = ((p[1] - f * 0.03 * (0.6 + p[3])) % 10 + 10) % 10; m.position.set(p[0] + Math.sin(f / 50 + p[3] * 6) * 0.4, y, p[2]); });
    },
  };
}
