// Paus 52 Hertz (3 Des 2026, fakta). Deep ocean at origin (seabed y=0, 160x160, kelp, rocks, light shafts, marine snow),
// the "52 Hz" whale (group, length ~12 m, head +x) + two other whales (blue, fin), sound rings from the mouth,
// US Navy hydrophone on the seabed at HYD; 1989 listening room at x=200; Watkins' lab (Woods Hole) at x=240.
// state: { whale:[x,y,z,ry], whaleTint, rings 0..1 (on) , ringsBack, others, hydBlink, roomLamp }
import { makeKit } from './wkit.js';
export const HYD = [25, 0, 4];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(52);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const soft = (col, op) => { const m = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false }); return m; };
  // ---------- SEABED ----------
  const sandC = (() => { const [c, g] = cv(256, 256), r = P.rng(4); g.fillStyle = '#c8b890'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,250,230' : '60,50,40'},${0.06 + r() * 0.1})`; g.fillRect(r() * 256, r() * 256, 3, 3); }
    for (let i = 0; i < 12; i++) { g.strokeStyle = 'rgba(90,80,60,.18)'; g.lineWidth = 4; g.beginPath(); const y = r() * 256; g.moveTo(0, y); g.bezierCurveTo(80, y + 14, 170, y - 14, 256, y); g.stroke(); } return c; })();
  flat(160, 160, toon({ map: K.tx(sandC, 30, 30) }), 0, 0, 0);
  for (let i = 0; i < 40; i++) { const s = 0.4 + R() * 2.2; const m = add(new THREE.DodecahedronGeometry(s, 0), toon({ color: ['#5a6a70', '#6a7478', '#4a585e'][i % 3] }), (R() - 0.5) * 120, s * 0.3, (R() - 0.5) * 120); m.rotation.set(R() * 3, R() * 3, R() * 3); m.scale.y = 0.6; }
  const kelp = []; for (let i = 0; i < 46; i++) { const x = (R() - 0.5) * 90, z = -10 - R() * 50, h = 3 + R() * 6; const g = new THREE.Group(); g.position.set(x, 0, z); W.add(g);
    for (let k = 0; k < 4; k++) { const seg = add(new THREE.BoxGeometry(0.25, h / 4, 0.05), toon({ color: k % 2 ? '#3f7a4a' : '#4a8a52' }), 0, h / 8 + k * h / 4, 0, g, { cast: false }); seg.userData.k = k; }
    g.userData.ph = R() * 6; kelp.push(g); }
  const shafts = []; for (let i = 0; i < 6; i++) { const m = add(new THREE.ConeGeometry(3 + R() * 2, 60, 12, 1, true), soft('#bfe6ff', 0.06), -30 + i * 12 + R() * 4, 30, -20 + R() * 30, W, { cast: false }); m.rotation.z = 0.15; m.userData.ndSkip = true; shafts.push(m); }
  const snow = []; for (let i = 0; i < 120; i++) { const m = add(new THREE.SphereGeometry(0.03 + R() * 0.04, 5, 4), soft('#e8f4ff', 0.6), (R() - 0.5) * 40, R() * 16, (R() - 0.5) * 40, W, { cast: false }); m.userData.ndSkip = true; m.userData.p = [m.position.x, m.position.y, m.position.z, R()]; snow.push(m); }
  // ---------- WHALES ----------
  const gradTex = (top, bot) => { const [c, g] = cv(16, 256); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(0.55, top); gr.addColorStop(0.75, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 16, 256);
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; for (let y = 200; y < 256; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(16, y); g.stroke(); } const t = K.tx(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
  const whale = (top, bot, len = 1) => { const G = new THREE.Group(); W.add(G); const skin = toon({ map: gradTex(top, bot) }), fin = toon({ color: top });
    const body = add(new THREE.SphereGeometry(1, 28, 18), skin, 0, 0, 0, G); body.scale.set(6 * len, 1.25, 1.4);
    const tailP = new THREE.Group(); tailP.position.set(-4.6 * len, 0, 0); G.add(tailP);
    const stock = add(new THREE.CylinderGeometry(0.75, 0.25, 4.2 * len, 14), fin, -2.0 * len, 0, 0, tailP); stock.rotation.z = Math.PI / 2; stock.scale.z = 0.8;
    const fl = new THREE.Group(); fl.position.set(-4.1 * len, 0, 0); tailP.add(fl);
    for (const s of [-1, 1]) { const f = add(new THREE.SphereGeometry(1, 16, 10), fin, -0.3, 0, s * 1.2, fl); f.scale.set(0.75, 0.1, 1.5); f.rotation.y = s * 0.45; }
    for (const s of [-1, 1]) { const p = add(new THREE.SphereGeometry(1, 14, 8), fin, 2.4 * len, -0.75, s * 1.35, G); p.scale.set(1.3, 0.09, 0.45); p.rotation.set(s * 0.5, s * 0.6, -0.3); }
    const dor = add(new THREE.ConeGeometry(0.3, 0.7, 8), fin, -3.0 * len, 1.05, 0, G); dor.rotation.z = 0.8; dor.scale.z = 0.3;
    for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.11, 10, 8), toon({ color: '#141418' }), 4.7 * len, -0.15, s * 0.98, G, { cast: false });
    const mouth = add(new THREE.BoxGeometry(3.0 * len, 0.05, 2.5), toon({ color: '#2a3040' }), 4.3 * len, -0.35, 0, G, { cast: false }); mouth.scale.z = 1.0;
    G.userData = { tailP, fl, skin, fin, len }; return G; };
  const wh = whale('#222c38', '#d8dcd8', 1.0);
  const blue = whale('#5a7ab0', '#a8bcd8', 1.35), finw = whale('#5a5f6a', '#e8e8e4', 1.1);
  // sound rings
  const rings = []; for (let i = 0; i < 5; i++) { const m = add(new THREE.TorusGeometry(1, 0.06, 6, 40), soft('#d8f2ff', 0.8), 0, 0, 0, W, { cast: false }); m.userData.ndSkip = true; rings.push(m); }
  // ---------- HYDROPHONE ----------
  const H = new THREE.Group(); H.position.set(...HYD); W.add(H);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const l = add(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 6), toon({ color: '#6a6a70' }), Math.cos(a) * 0.45, 0.6, Math.sin(a) * 0.45, H); l.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35); }
  add(new THREE.CylinderGeometry(0.28, 0.28, 0.9, 16), toon({ color: '#f2c23a' }), 0, 1.55, 0, H); add(new THREE.SphereGeometry(0.28, 16, 10), toon({ color: '#f2c23a' }), 0, 2.0, 0, H);
  add(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16), toon({ color: '#2a2a30' }), 0, 1.15, 0, H);
  const blink = add(new THREE.SphereGeometry(0.07, 8, 6), glow('#ff4a3a'), 0, 2.3, 0, H, { cast: false });
  const cable = add(new THREE.CylinderGeometry(0.04, 0.04, 40, 6), toon({ color: '#2a2a30' }), -20, 0.05, 0, H, { cast: false }); cable.rotation.z = Math.PI / 2;
  add(new THREE.PlaneGeometry(0.5, 0.18), K.textMat('U.S. NAVY', 250, 90, '#f2c23a', '#1e1e28', 'bold 44px sans-serif'), 0, 1.6, 0.285, H, { cast: false });
  // ---------- 1989 LISTENING ROOM (x=200) ----------
  const L = new THREE.Group(); L.position.set(200, 0, 0); W.add(L);
  flat(8, 6, toon({ map: K.tx(K.tiles('#4a5048', '#3e443c', 8, 3), 2, 1.5) }), 0, 0, 0, L);
  const wallM = toon({ map: K.tx(K.wall('#7a8a7a', '#4a5a4a', 2, 40), 2, 1) });
  add(tbox(8, 3, 0.1, 2), wallM, 0, 1.5, -3, L); add(tbox(0.1, 3, 6, 2), wallM, -4, 1.5, 0, L); add(tbox(0.1, 3, 6, 2), wallM, 4, 1.5, 0, L);
  add(new THREE.PlaneGeometry(8, 6), toon({ color: '#5a6058' }), 0, 3, 0, L, { cast: false }).rotation.x = Math.PI / 2;
  const crtC = (k) => { const [c, g] = cv(256, 192); g.fillStyle = '#0a2a14'; g.fillRect(0, 0, 256, 192); g.strokeStyle = '#3aff7a'; g.lineWidth = 4; g.beginPath(); for (let x = 0; x < 256; x++) { const y = 96 + Math.sin(x * 0.12 + k) * 30 * Math.sin(x * 0.02 + k * 0.3); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    g.strokeStyle = 'rgba(58,255,122,.25)'; g.lineWidth = 1; for (let i = 0; i < 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 192); g.stroke(); } return c; };
  const crtT = [K.tx(crtC(0)), K.tx(crtC(2)), K.tx(crtC(4))]; const crtM = new THREE.MeshBasicMaterial({ map: crtT[0] });
  for (let i = 0; i < 3; i++) { const x = -1.6 + i * 1.6; add(new THREE.BoxGeometry(1.4, 0.9, 0.9), toon({ color: '#8a8a80' }), x, 0.45, -2.4, L); add(new THREE.BoxGeometry(1.0, 0.8, 0.7), toon({ color: '#6a6a62' }), x, 1.3, -2.55, L);
    add(new THREE.PlaneGeometry(0.75, 0.56), crtM, x, 1.32, -2.195, L, { cast: false });
    for (let k = 0; k < 4; k++) add(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 8), toon({ color: ['#ff4a3a', '#ffd23a', '#3aff7a', '#ffffff'][k] }), x - 0.45 + k * 0.3, 0.92, -2.1, L, { cast: false }).rotation.x = Math.PI / 2; }
  for (const x of [-3.2, 3.2]) { add(new THREE.BoxGeometry(0.6, 1.8, 0.5), toon({ color: '#9a9a90' }), x, 0.9, -2.6, L); for (const y of [1.3, 0.7]) add(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 16), toon({ color: '#2a2a30' }), x, y, -2.33, L).rotation.x = Math.PI / 2; }
  add(new THREE.PlaneGeometry(1.2, 0.5), K.textMat('SOSUS', 300, 125, '#2a3a5a', '#ffffff', 'bold 80px sans-serif'), 2.4, 2.4, -2.94, L, { cast: false });
  const chair = new THREE.Group(); chair.position.set(0, 0, -1.3); L.add(chair); add(new THREE.BoxGeometry(0.55, 0.06, 0.5), toon({ color: '#3a3a40' }), 0, 0.5, 0, chair); add(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 6), toon({ color: '#5a5a60' }), 0, 0.25, 0, chair);
  add(new THREE.BoxGeometry(0.55, 0.55, 0.06), toon({ color: '#3a3a40' }), 0, 0.8, 0.24, chair);
  const roomL = new THREE.PointLight('#ffe0b0', 5, 9, 1.3); roomL.position.set(200, 2.6, 0.5); scene.add(roomL);
  // ---------- WATKINS' LAB (x=240) ----------
  const B = new THREE.Group(); B.position.set(240, 0, 0); W.add(B);
  flat(8, 6, toon({ map: K.tx(P.planks(6), 2, 2), color: '#c8a87a' }), 0, 0, 0, B);
  const labW = toon({ map: K.tx(K.wall('#ece2cc', '#b8a888', 7, 30), 2, 1) });
  add(tbox(8, 3, 0.1, 2), labW, 0, 1.5, -3, B); add(tbox(0.1, 3, 6, 2), labW, -4, 1.5, 0, B); add(tbox(0.1, 3, 6, 2), labW, 4, 1.5, 0, B);
  add(new THREE.PlaneGeometry(8, 6), toon({ color: '#f2ece0' }), 0, 3, 0, B, { cast: false }).rotation.x = Math.PI / 2;
  const mapC = (() => { const [c, g] = cv(1024, 640), r = P.rng(9); g.fillStyle = '#7ab8d8'; g.fillRect(0, 0, 1024, 640);
    g.fillStyle = '#d8c89a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(230, 0); g.bezierCurveTo(260, 120, 180, 260, 120, 420); g.lineTo(0, 470); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(1024, 0); g.lineTo(760, 0); g.bezierCurveTo(800, 140, 860, 300, 900, 640); g.lineTo(1024, 640); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(90,90,100,.6)'; g.lineWidth = 8; g.setLineDash([18, 14]); for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(780 - i * 30, 80 + i * 40); g.bezierCurveTo(700 - i * 20, 260, 720, 420, 760 + i * 20, 600); g.stroke(); } g.setLineDash([]);
    g.strokeStyle = '#d82a2a'; g.lineWidth = 10; g.beginPath(); let x = 420, y = 120; g.moveTo(x, y); for (let i = 0; i < 12; i++) { x += (r() - 0.45) * 160; y += 30 + r() * 20; g.lineTo(Math.max(300, Math.min(700, x)), y); } g.stroke();
    g.fillStyle = '#1e1e28'; g.font = 'bold 40px sans-serif'; g.fillText('PASIFIK UTARA', 380, 70); return c; })();
  add(new THREE.PlaneGeometry(2.4, 1.5), toon({ map: K.tx(mapC) }), 0.4, 1.7, -2.94, B, { cast: false });
  add(new THREE.BoxGeometry(2.0, 0.08, 0.9), toon({ color: '#8a6040' }), -1.6, 0.78, -2.4, B); for (const x of [-2.5, -0.7]) add(new THREE.BoxGeometry(0.06, 0.78, 0.8), toon({ color: '#6a4830' }), x, 0.39, -2.4, B);
  add(new THREE.BoxGeometry(0.6, 0.45, 0.5), toon({ color: '#d8d2c0' }), -1.9, 1.05, -2.5, B); add(new THREE.PlaneGeometry(0.45, 0.32), new THREE.MeshBasicMaterial({ map: crtT[1] }), -1.9, 1.07, -2.245, B, { cast: false });
  for (let i = 0; i < 5; i++) add(new THREE.BoxGeometry(0.3, 0.01, 0.4), toon({ color: '#ffffff' }), -1.1 + R() * 0.2, 0.83 + i * 0.012, -2.3 + R() * 0.1, B, { cast: false }).rotation.y = R() - 0.5;
  add(new THREE.BoxGeometry(1.2, 1.0, 0.06), toon({ color: '#cfe8ff', emissive: '#4a6a8a' }), 3.96, 1.7, -0.8, B, { cast: false }).rotation.y = -Math.PI / 2;
  add(new THREE.PlaneGeometry(1.2, 0.4), K.textMat('WOODS HOLE', 360, 120, '#2a4a6a', '#ffffff', 'bold 60px sans-serif'), -2.6, 2.45, -2.94, B, { cast: false });
  const labL = new THREE.PointLight('#fff4e0', 5, 9, 1.3); labL.position.set(240, 2.6, 0.5); scene.add(labL);
  const posW = (G, p) => { if (!p) { G.visible = false; return; } G.visible = true; G.position.set(p[0], p[1], p[2]); G.rotation.set(0, p[3] || 0, 0); };
  return {
    state(S, f) {
      posW(wh, S.whale); posW(blue, S.blue); posW(finw, S.fin);
      [wh, blue, finw].forEach((G, i) => { if (!G.visible) return; const ph = f / 90 + i; G.userData.tailP.rotation.z = 0.12 * Math.sin(ph * Math.PI * 2); G.userData.fl.rotation.z = 0.18 * Math.sin(ph * Math.PI * 2 - 0.8); G.rotation.z = 0.03 * Math.sin(ph * Math.PI * 2 + 1.5); G.position.y += 0.15 * Math.sin(ph * Math.PI * 2 * 0.5); });
      const dark = !!S.silhouette; wh.userData.skin.color.set(dark ? '#303844' : '#ffffff'); wh.userData.fin.color.set(dark ? '#0c1018' : '#222c38');
      const on = S.rings ?? 0; rings.forEach((m, i) => { const ph = ((f / 80) + i / rings.length) % 1; m.visible = on > 0.01 && !!S.whale;
        if (m.visible) { const yaw = S.whale[3] || 0, d = 6.4 + ph * 9; m.position.set(S.whale[0] + Math.cos(yaw) * d, S.whale[1] - 0.2, S.whale[2] - Math.sin(yaw) * d); m.rotation.set(0, yaw + Math.PI / 2, 0); const r = 0.6 + ph * 3.2; m.scale.set(r, r, r); m.material.opacity = 0.75 * (1 - ph) * on; } });
      kelp.forEach((g) => { g.rotation.z = 0.08 * Math.sin(f / 45 + g.userData.ph); });
      snow.forEach((m) => { const p = m.userData.p; m.position.set(p[0] + Math.sin(f / 60 + p[3] * 9) * 0.3, ((p[1] - f * 0.01) % 16 + 16) % 16, p[2]); });
      blink.visible = ((f / 30) % 2) < 1.2 || !!S.blinkOn; crtM.map = crtT[Math.floor(f / 20) % 3];
    },
  };
}
