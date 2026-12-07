// Series "Mesin Nomor Empat" (LOCKED for part 1-2, 8 Des 2026). Laundry koin 24 jam di ruko, malam, lampu kuning hangat, dinding hijau mint.
// Room at origin: floor x -4..4, z -3..3, ceiling y=2.9.
//   back wall z=-3: six front-load washers numbered 1..6 at x = MXs[n] = -2.0 + (n-1)*0.8, body 0.7w x 0.9h x 0.62d (front face z=-2.38),
//     round glass door centre y=0.5 (front at z≈-2.35), green timer display above door at y=0.82. Machine 4 (x=0.4) is the hero:
//     dynamic timer, rotating drum with yellow jacket + green flannel shirt, yellow sticker on the door, door hinge on its left.
//   folding table (meja lipat) at TB=(2.6, 0, 0.2) (top y=0.85). coin changer + price board on the left wall (x=-4).
//   front wall z=3: glass shopfront, glass door x 2.0..2.9 with a bell above (2.45, 2.25, 2.95); blue plastic chair at CH=(1.25, 0, 2.45) (always empty).
//   outside z 3..12: wet street, street lamp, ruko facades.  Bus stop (halte) at HL=(40, 0, 0): seng roof, bench, white lamp, route board, wet sidewalk.
// state: { timer:'35:00', spin 0..1 (drum speed), jacket 0..1 (0 = mustard, 1 = white), flan 0..1 (0 = green, 1 = grey), door4 0..1, bell 0..1,
//          drumClothes 0/1, basket 0/1 (flannel in basket on table), stop 0/1 (stop button lit) }
import { makeKit } from './wkit.js';
export const MXS = (n) => -2.0 + (n - 1) * 0.8, TB = [2.6, 0, 0.2], CH = [1.25, 0, 2.45], HL = [40, 0, 0], DZ = -2.33;
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(44);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const mintW = toon({ map: K.tx(K.wall('#bfe8d4', '#7cc0a4', 6, 50), 2, 1) });
  const tileM = toon({ map: K.tx(K.tiles('#e8dcc4', '#d4c4a4', 8, 7), 4, 3) });
  const white = toon({ color: '#f6f4ee' }), steel = toon({ color: '#b0b4ba' }), dark = toon({ color: '#24262c' });
  // ---------- ROOM ----------
  flat(8, 6, tileM, 0, 0, 0);
  const wb = (w, h, d, x, y, z, m = mintW) => add(tbox(w, h, d, 2), m, x, y, z);
  wb(8, 2.9, 0.1, 0, 1.45, -3.05); wb(0.1, 2.9, 6, -4.05, 1.45, 0); wb(0.1, 2.9, 6, 4.05, 1.45, 0);
  add(new THREE.PlaneGeometry(8, 6), toon({ color: '#f4ecd8' }), 0, 2.9, 0, W, { cast: false }).rotation.x = Math.PI / 2;
  const lampsM = []; for (const [x, z] of [[-2, -1.2], [2, -1.2], [-2, 1.4], [2, 1.4]]) { const b = add(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 16), glow('#fff2c0'), x, 2.86, z, W, { cast: false }); lampsM.push(b); }
  const lights = [[-1.6, 2.5, -1.0], [1.6, 2.5, -1.0], [0, 2.5, 1.5]].map(([x, y, z]) => { const l = new THREE.PointLight('#ffdc9a', 7, 10, 1.2); l.position.set(x, y, z); scene.add(l); return l; });
  // front: glass shopfront + door
  const glass = new THREE.MeshBasicMaterial({ color: '#9ab8c8', transparent: true, opacity: 0.22, depthWrite: false });
  const gl = add(new THREE.BoxGeometry(5.9, 2.4, 0.03), glass, -1.05, 1.3, 3.0, W, { cast: false }); gl.userData.ndSkip = true;
  wb(8, 0.5, 0.1, 0, 2.65, 3.05); wb(0.9, 0.12, 0.1, 3.5, 0.06, 3.05); wb(0.25, 2.4, 0.1, 3.6, 1.2, 3.05);
  for (const x of [-4, -2, 0, 1.95, 2.95]) add(new THREE.BoxGeometry(0.06, 2.4, 0.06), steel, x, 1.2, 3.0);
  add(new THREE.PlaneGeometry(2.6, 0.38), decal(K.textMat('LAUNDRY KOIN 24 JAM', 780, 114, null, '#ffffff', 'bold 70px sans-serif')), -1.5, 2.0, 3.02, W, { cast: false }).rotation.y = Math.PI;
  const door = new THREE.Group(); door.position.set(2.0, 0, 3.0); W.add(door);
  const dg = add(new THREE.BoxGeometry(0.9, 2.3, 0.03), glass, 0.45, 1.17, 0, door, { cast: false }); dg.userData.ndSkip = true;
  add(new THREE.BoxGeometry(0.9, 0.06, 0.05), steel, 0.45, 0.03, 0, door); add(new THREE.BoxGeometry(0.9, 0.06, 0.05), steel, 0.45, 2.3, 0, door); add(new THREE.BoxGeometry(0.06, 2.3, 0.05), steel, 0.87, 1.15, 0, door);
  add(new THREE.BoxGeometry(0.03, 0.4, 0.05), toon({ color: '#d8b040' }), 0.78, 1.05, -0.04, door);
  const bell = new THREE.Group(); bell.position.set(2.45, 2.42, 2.9); W.add(bell);
  add(new THREE.CylinderGeometry(0.004, 0.004, 0.12, 4), dark, 0, -0.06, 0, bell, { cast: false });
  add(new THREE.ConeGeometry(0.06, 0.08, 12, 1, true), toon({ color: '#e0b040', side: THREE.DoubleSide }), 0, -0.15, 0, bell, { cast: false });
  // washers
  const washer = (n) => { const G = new THREE.Group(); G.position.set(MXS(n), 0, -2.69); W.add(G);
    add(new THREE.BoxGeometry(0.7, 0.92, 0.62), white, 0, 0.46, 0, G); add(new THREE.BoxGeometry(0.7, 0.06, 0.62), toon({ color: '#d8dce0' }), 0, 0.95, 0, G);
    add(new THREE.BoxGeometry(0.56, 0.1, 0.02), dark, 0, 0.84, 0.315, G, { cast: false });
    add(new THREE.PlaneGeometry(0.14, 0.14), decal(K.textMat(String(n), 128, 128, '#2a6ac0', '#ffffff', 'bold 96px sans-serif')), 0.24, 0.84, 0.327, G, { cast: false });
    add(new THREE.TorusGeometry(0.22, 0.035, 8, 28), steel, 0, 0.45, 0.33, G);
    return G; };
  const drumTex = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#3a4048'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#5a6068'; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(R() * 256, R() * 256, 5, 0, 7); g.fill(); } return K.tx(c); })();
  const others = []; [1, 2, 3, 5, 6].forEach((n) => { const G = washer(n); add(new THREE.CircleGeometry(0.2, 24), toon({ map: drumTex, color: '#8a98a8' }), 0, 0.45, 0.322, G, { cast: false });
    add(new THREE.PlaneGeometry(0.2, 0.07), decal(K.textMat('--:--', 200, 70, '#0a1a10', '#2a5a3a', 'bold 56px monospace', true)), -0.08, 0.84, 0.327, G, { cast: false }); others.push(G); });
  const M4 = washer(4);
  const [tC, tG] = cv(256, 90); const tT = K.tx(tC); tT.wrapS = tT.wrapT = THREE.ClampToEdgeWrapping; let tKey = '';
  const drawTimer = (s) => { if (s === tKey) return; tKey = s; tG.fillStyle = '#04120a'; tG.fillRect(0, 0, 256, 90); tG.font = 'bold 74px monospace'; tG.textAlign = 'center'; tG.textBaseline = 'middle'; tG.shadowColor = '#3aff7a'; tG.shadowBlur = 14; tG.fillStyle = '#5aff8a'; tG.fillText(s, 128, 48); tG.shadowBlur = 0; tT.needsUpdate = true; };
  drawTimer('35:00');
  add(new THREE.PlaneGeometry(0.26, 0.09), new THREE.MeshBasicMaterial({ map: tT, toneMapped: false }), -0.07, 0.84, 0.327, M4, { cast: false });
  const stopB = add(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 12), glow('#c0302a'), -0.29, 0.84, 0.33, M4, { cast: false }); stopB.rotation.x = Math.PI / 2;
  // drum interior (rotating clothes)
  add(new THREE.CircleGeometry(0.205, 24), toon({ color: '#2e343c' }), 0, 0.45, 0.30, M4, { cast: false });
  const drum = new THREE.Group(); drum.position.set(0, 0.45, 0.305); M4.add(drum);
  const jackM = toon({ color: '#d8a531' }), flanM = toon({ map: K.tx((() => { const [c, g] = cv(64, 64); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 64); g.fillStyle = 'rgba(0,0,0,.45)'; for (let i = 0; i < 64; i += 16) { g.fillRect(i, 0, 6, 64); g.fillRect(0, i, 64, 6); } return c; })()) });
  const blob = (m, a, r, s) => { const b = add(new THREE.CircleGeometry(s, 10), m, Math.cos(a) * r, Math.sin(a) * r, 0.003, drum, { cast: false }); b.scale.set(1.4, 0.8, 1); b.rotation.z = a; return b; };
  const jk = [blob(jackM, 0.3, 0.1, 0.075), blob(jackM, 2.4, 0.08, 0.06)], fl = [blob(flanM, 1.3, 0.11, 0.07), blob(flanM, 4.2, 0.09, 0.06)];
  const wht = toon({ color: '#e8e8ec' }); blob(wht, 3.3, 0.12, 0.05); blob(toon({ color: '#5a7ab0' }), 5.2, 0.1, 0.05);
  // door of machine 4 (hinge left)
  const d4 = new THREE.Group(); d4.position.set(MXS(4) - 0.25, 0.45, -2.69 + 0.34); W.add(d4);
  const glassD = new THREE.MeshBasicMaterial({ color: '#a8c8e0', transparent: true, opacity: 0.28, depthWrite: false });
  add(new THREE.CircleGeometry(0.2, 24), glassD, 0.25, 0, 0.0, d4, { cast: false }).userData.ndSkip = true;
  add(new THREE.TorusGeometry(0.21, 0.03, 8, 28), toon({ color: '#e8eaee' }), 0.25, 0, 0.0, d4);
  const stk = add(new THREE.PlaneGeometry(0.13, 0.11), decal(K.textMat('JANGAN\nDIBUKA!', 260, 220, '#ffe14a', '#2a2030', 'bold 54px sans-serif')), 0.38, 0.12, 0.015, d4, { cast: false }); stk.rotation.z = -0.12;
  // folding table + basket
  add(new THREE.BoxGeometry(1.4, 0.05, 0.8), toon({ color: '#e8e4dc' }), TB[0], 0.85, TB[2]);
  for (const sx of [-0.62, 0.62]) for (const sz of [-0.33, 0.33]) add(new THREE.BoxGeometry(0.04, 0.84, 0.04), steel, TB[0] + sx, 0.42, TB[2] + sz);
  const basket = new THREE.Group(); basket.position.set(TB[0] - 0.3, 0.875, TB[2]); W.add(basket);
  add(new THREE.CylinderGeometry(0.22, 0.18, 0.2, 14, 1, true), toon({ color: '#3a8ad0', side: THREE.DoubleSide }), 0, 0.1, 0, basket);
  const flanB = add(new THREE.SphereGeometry(0.17, 12, 8), flanM.clone(), 0, 0.14, 0, basket); flanB.scale.set(1, 0.45, 1);
  // tote + folded clothes
  add(new THREE.BoxGeometry(0.3, 0.06, 0.25), toon({ color: '#f0a0a8' }), TB[0] + 0.3, 0.905, TB[2] - 0.1); add(new THREE.BoxGeometry(0.3, 0.05, 0.25), toon({ color: '#a0c8f0' }), TB[0] + 0.3, 0.96, TB[2] - 0.1);
  // left wall: coin changer + price board
  add(new THREE.BoxGeometry(0.45, 1.5, 0.5), toon({ color: '#3a6ab0' }), -3.72, 0.75, -1.8);
  add(new THREE.PlaneGeometry(0.3, 0.2), decal(K.textMat('KOIN', 200, 120, '#ffd23a', '#1e1e28', 'bold 64px sans-serif')), -3.48, 1.25, -1.8, W, { cast: false }).rotation.y = Math.PI / 2;
  add(new THREE.PlaneGeometry(1.1, 0.8), decal(K.textMat('TARIF\nCUCI  Rp10.000\nKERING Rp10.000', 440, 320, '#ffffff', '#2a5a8a', 'bold 44px sans-serif')), -3.99, 1.75, -0.2, W, { cast: false }).rotation.y = Math.PI / 2;
  add(new THREE.PlaneGeometry(0.5, 0.36), decal(K.textMat('BUKA\n24 JAM', 250, 180, '#ffe14a', '#c0302a', 'bold 54px sans-serif')), -3.99, 1.6, 1.4, W, { cast: false }).rotation.y = Math.PI / 2;
  // dryers stacked on the right wall (x=4)
  for (const z of [-2.0, -1.2]) for (const y of [0.45, 1.35]) { add(new THREE.BoxGeometry(0.62, 0.86, 0.7), toon({ color: '#e4e6ea' }), 3.68, y, z); const c = add(new THREE.CircleGeometry(0.22, 20), toon({ color: '#5a6470' }), 3.36, y, z, W, { cast: false }); c.rotation.y = -Math.PI / 2; }
  // blue plastic chair (always empty)
  const chM = toon({ color: '#2f86d8' });
  add(new THREE.BoxGeometry(0.45, 0.05, 0.42), chM, CH[0], 0.44, CH[2]); add(new THREE.BoxGeometry(0.45, 0.42, 0.04), chM, CH[0], 0.68, CH[2] + 0.2).rotation.x = -0.12;
  for (const sx of [-0.19, 0.19]) for (const sz of [-0.17, 0.17]) add(new THREE.CylinderGeometry(0.015, 0.015, 0.44, 6), steel, CH[0] + sx, 0.22, CH[2] + sz);
  K.plant(-3.5, 2.5, 1.2);
  // ---------- OUTSIDE (z 3..12) ----------
  flat(14, 1.6, toon({ map: K.tx(K.tiles('#8a8478', '#7a7468', 8, 9), 6, 1) }), 0, 0.02, 3.85);
  const wet = toon({ map: K.tx(K.asphalt(8), 5, 3), color: '#7a8496' }); flat(30, 8, wet, 0, 0, 8.6);
  for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(1.6, 0.012, 0.15), toon({ color: '#d8d8c8' }), -10 + i * 4, 0.012, 8.6, W, { cast: false });
  for (let i = 0; i < 7; i++) add(tbox(4, 6 + R() * 4, 3, 2), toon({ color: ['#c8a8a0', '#a8b0c0', '#c0b8a0', '#98a8a0'][i % 4] }), -12 + i * 4, 3.5, 14.5, W, { cast: false });
  const stl = K.lamp(-1.5, 4.8, 4.2, 1);
  // ---------- HALTE (x≈40) ----------
  const H0 = new THREE.Group(); H0.position.set(...HL); W.add(H0);
  flat(30, 3.2, toon({ map: K.tx(K.tiles('#9a9488', '#8a8478', 8, 12), 12, 1.3) }), 0, 0.12, -0.6, H0);
  add(new THREE.BoxGeometry(30, 0.12, 0.2), toon({ color: '#c8c4b8' }), 0, 0.06, 1.0, H0);
  flat(40, 14, wet, 0, 0, 8.0, H0);
  add(new THREE.BoxGeometry(4.2, 0.08, 1.8), toon({ color: '#a8b0b8' }), 0, 2.6, -0.8, H0);
  for (const x of [-1.9, 1.9]) add(new THREE.CylinderGeometry(0.05, 0.05, 2.5, 8), toon({ color: '#3a4a6a' }), x, 1.37, -0.1, H0);
  add(new THREE.BoxGeometry(4.0, 2.2, 0.04), new THREE.MeshBasicMaterial({ color: '#b8d0e0', transparent: true, opacity: 0.25, depthWrite: false }), 0, 1.4, -1.65, H0, { cast: false }).userData.ndSkip = true;
  add(new THREE.BoxGeometry(2.4, 0.06, 0.4), toon({ color: '#5a6a8a' }), 0, 0.58, -1.3, H0); for (const x of [-1, 1]) add(new THREE.BoxGeometry(0.05, 0.46, 0.05), steel, x, 0.35, -1.3, H0);
  add(new THREE.PlaneGeometry(0.9, 0.6), decal(K.textMat('HALTE\nJL. MERDEKA', 300, 200, '#1e3a6a', '#ffffff', 'bold 44px sans-serif')), 1.4, 1.9, -1.62, H0, { cast: false });
  add(new THREE.BoxGeometry(0.9, 0.05, 0.5), glow('#f4f8ff'), 0, 2.53, -0.8, H0, { cast: false });
  const hlL = new THREE.PointLight('#eef4ff', 8, 8, 1.3); hlL.position.set(40, 2.4, -0.4); scene.add(hlL);
  for (let i = 0; i < 6; i++) add(tbox(5, 7 + R() * 6, 4, 2), toon({ color: ['#8a90a8', '#9a8a88', '#8a9a90'][i % 3] }), -14 + i * 6, 4, -5.5, H0, { cast: false });
  K.lamp(-6, 1.3, 4.2, 1, H0);
  return {
    state(S, f) {
      drawTimer(S.timer ?? '35:00');
      const sp = S.spin ?? 1; drum.rotation.z = -f * 0.12 * sp; drum.visible = S.drumClothes ?? 1;
      const j = S.jacket ?? 0; jackM.color.set('#d8a531').lerp(new THREE.Color('#f2f2ee'), j);
      const fg = S.flan ?? 0; flanM.color.set('#3f7a4e').lerp(new THREE.Color('#b4b4ba'), fg); flanB.material.color.copy(flanM.color);
      d4.rotation.y = -(S.door4 || 0) * 1.6; basket.visible = !!S.basket;
      const b = S.bell || 0; bell.rotation.z = b * 0.3 * Math.sin(f * 0.17); door.rotation.y = -(S.shopDoor || 0) * 1.2;
      stopB.material.color.set(S.stop ? '#ff5a4a' : '#c0302a');
    },
  };
}
