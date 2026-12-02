// Series "Magnet Kamar Tujuh" (LOCKED for part 1-2, 3 Des 2026).
// Ruang tamu kos at origin (x -3..3, z -2.5..2.5, pale green walls, neon): PAPAN PENGHUNI on the back wall (z=-2.5, centre x 0, y 1.45),
//   rows 1..10 at rowY(r), "PULANG" area at rowY(11.5); wall clock (1.15, 2.45); sofa (0, 0, 1.3) facing the board; Bu Ningsih's desk with drawer (-2.55, z -1.0).
//   front door opening x 1.6..2.5 on z=2.5 -> terrace (z 2.5..4.5) -> gang (z 4.5..12).
// Lorong lantai 2 at x 6..16 (doors 6,7,8 at x 8, 10.5, 13 on wall z=-1.25), stairs at x 15..17.
// Terminal bus (subuh) around x=40; Ibu's kampung kitchen + yard around x=-40.
// state: { sekar r, tari r, door8 0..1, drawer 0..1, book, clockH, neon 0..1, bus {x, on}, dawn }
import { makeKit } from './wkit.js';
export const BZ = -2.5, rowY = (r) => 1.95 - 0.075 * (r - 0.5), MX = 0.15;
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(57);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const greenW = toon({ map: K.tx(K.wall('#cfe6cf', '#9ac0a0', 3, 46), 2, 1) }), creamW = toon({ map: K.tx(K.wall('#efe4cc', '#c8b48a', 5, 30), 3, 2) });
  const tileM = toon({ map: K.tx(K.tiles('#e8e4dc', '#d8d2c6', 8, 4), 3, 2.5) });
  const wood = toon({ color: '#7a5034' }), woodD = toon({ color: '#5a3a24' }), white = toon({ color: '#f4f4f0' });
  // ---------- RUANG TAMU ----------
  flat(6, 5, tileM, 0, 0, 0);
  const wb = (w, h, d, x, y, z, m = greenW) => add(tbox(w, h, d, 2), m, x, y, z);
  wb(6, 2.8, 0.1, 0, 1.4, BZ - 0.05); wb(0.1, 2.8, 5, -3.05, 1.4, 0); wb(0.1, 2.8, 5, 3.05, 1.4, 0);
  wb(4.6, 2.8, 0.08, -0.7, 1.4, 2.46); wb(0.5, 2.8, 0.08, 2.75, 1.4, 2.46); wb(0.9, 0.6, 0.08, 2.05, 2.5, 2.46);
  add(new THREE.PlaneGeometry(6, 5), white, 0, 2.8, 0, W, { cast: false }).rotation.x = Math.PI / 2;
  const neonTubes = []; for (const x of [-1.2, 1.2]) { neonTubes.push(add(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8), glow('#f6fbff'), x, 2.74, 0, W, { cast: false })); neonTubes[neonTubes.length - 1].rotation.z = Math.PI / 2; }
  const neonL = [new THREE.PointLight('#f2f8ff', 6, 9, 1.2), new THREE.PointLight('#f2f8ff', 6, 9, 1.2)]; neonL[0].position.set(-1.2, 2.5, -0.5); neonL[1].position.set(1.2, 2.5, 0.5); neonL.forEach((l) => scene.add(l));
  add(new THREE.BoxGeometry(6, 0.12, 0.02), toon({ color: '#9ac0a0' }), 0, 0.06, BZ + 0.01, W, { cast: false });
  // board
  const boardC = (() => { const [c, g] = cv(1024, 952); g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, 1024, 952);
    const Y = (y) => (2.1 - y) / 1.3 * 952; g.strokeStyle = '#2a3a8a'; g.lineWidth = 4;
    g.fillStyle = '#2a3a8a'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PENGHUNI', 512, Y(2.025));
    for (let k = 0; k <= 10; k++) { g.beginPath(); g.moveTo(40, Y(1.95 - 0.075 * k)); g.lineTo(984, Y(1.95 - 0.075 * k)); g.stroke(); }
    g.font = 'bold 44px sans-serif'; for (let r = 1; r <= 10; r++) g.fillText('KAMAR ' + r, 200, Y(rowY(r)));
    g.beginPath(); g.moveTo(370, Y(1.95)); g.lineTo(370, Y(1.2)); g.stroke();
    g.fillStyle = '#fde3e0'; g.fillRect(40, Y(1.2) + 10, 944, Y(0.84) - Y(1.2) - 10); g.strokeStyle = '#c0302a'; g.lineWidth = 6; g.strokeRect(40, Y(1.2) + 10, 944, Y(0.84) - Y(1.2) - 10);
    g.fillStyle = '#c0302a'; g.font = 'bold 64px sans-serif'; g.fillText('PULANG', 200, Y(1.125)); return c; })();
  const bt = K.tx(boardC); bt.wrapS = bt.wrapT = THREE.ClampToEdgeWrapping;
  add(new THREE.BoxGeometry(1.48, 1.38, 0.04), toon({ color: '#9aa0a8' }), 0, 1.45, BZ + 0.02, W);
  add(new THREE.PlaneGeometry(1.4, 1.3), toon({ map: bt }), 0, 1.45, BZ + 0.045, W, { cast: false });
  const rule = add(new THREE.PlaneGeometry(0.34, 0.24), decal(K.textMat('ATURAN:\nMAGNET YANG TURUN\nJANGAN DINAIKKAN\nLAGI!', 340, 240, '#fff7c8', '#2a2030', 'bold 30px sans-serif')), 0.48, 1.86, BZ + 0.06, W, { cast: false }); rule.rotation.z = -0.05;
  const magnet = (name, col, fg = '#1e1e28') => { const t = K.tx(K.textCanvas(name, 256, 90, col, fg, 'bold 56px sans-serif')); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    const side = toon({ color: col }); const m = add(new THREE.BoxGeometry(0.22, 0.062, 0.024), [side, side, side, side, toon({ map: t }), side], MX, 1, BZ + 0.062, W); return m; };
  const others = [[1, 'DINA', '#ff9ec4'], [2, 'RINI', '#7ab8ff'], [3, 'MAYA', '#ffb04a'], [4, 'IIS', '#c49aff'], [5, 'WATI', '#ff6a5a'], [6, 'FITRI', '#6ae0e8'], [10, 'LALA', '#a0d0ff']];
  others.forEach(([r, n, c]) => { const m = magnet(n, c); m.position.y = rowY(r); m.position.x = MX + (R() - 0.5) * 0.04; });
  const mSekar = magnet('SEKAR', '#ffe14a'), mTari = magnet('TARI', '#7fe0a0'); mSekar.position.z = BZ + 0.092; mTari.position.z = BZ + 0.092;
  // clock
  const clockC = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#2a2030'; g.stroke();
    g.fillStyle = '#2a2030'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillRect(128 + Math.sin(a) * 96 - 4, 128 - Math.cos(a) * 96 - 4, 8, 8); } return c; })();
  const clk = add(new THREE.CircleGeometry(0.2, 24), toon({ map: K.tx(clockC) }), 1.15, 2.42, BZ + 0.03, W, { cast: false });
  const hand = (len, w) => { const p = new THREE.Group(); p.position.set(1.15, 2.42, BZ + 0.05); W.add(p); add(new THREE.BoxGeometry(w, len, 0.008), toon({ color: '#2a2030' }), 0, len / 2 - 0.02, 0, p, { cast: false }); return p; };
  const hH = hand(0.11, 0.022), hM = hand(0.16, 0.014);
  // sofa
  const sofaM = toon({ color: '#4a6a8a' }), sofaD = toon({ color: '#3a5674' });
  add(new THREE.BoxGeometry(1.9, 0.42, 0.8), sofaM, 0, 0.21, 1.35); add(new THREE.BoxGeometry(1.9, 0.5, 0.2), sofaD, 0, 0.67, 1.7);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.2, 0.62, 0.8), sofaD, s * 1.0, 0.31, 1.35);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.42, 0.1, 0.38), toon({ color: '#e8c86a' }), s * 0.55, 0.47, 1.55);
  add(new THREE.BoxGeometry(0.9, 0.35, 0.5), wood, 0.0, 0.18, 0.2);   // coffee table
  add(new THREE.CylinderGeometry(0.06, 0.05, 0.1, 10), white, 0.2, 0.4, 0.2);
  // desk with drawer (Bu Ningsih)
  add(new THREE.BoxGeometry(0.62, 0.78, 1.3), wood, -2.65, 0.39, -1.0);
  add(new THREE.BoxGeometry(0.7, 0.05, 1.4), woodD, -2.62, 0.8, -1.0);
  const drawer = add(new THREE.BoxGeometry(0.5, 0.16, 0.6), toon({ color: '#8a6040' }), -2.58, 0.62, -1.0); add(new THREE.SphereGeometry(0.025, 6, 5), toon({ color: '#d8b040' }), 0.26, 0, 0, drawer);
  const book = add(new THREE.BoxGeometry(0.22, 0.05, 0.3), toon({ color: '#6a4224' }), -2.5, 0.85, -0.85);
  add(new THREE.BoxGeometry(0.12, 0.25, 0.12), toon({ color: '#c8a070' }), -2.55, 0.95, -1.5);
  // plant + calendar
  K.plant(-2.6, 2.0, 1.4); add(new THREE.PlaneGeometry(0.4, 0.55), decal(K.textMat('DES\n2026', 200, 275, '#ffffff', '#c0302a', 'bold 60px sans-serif')), -3.0, 1.6, 0.4, W, { cast: false }).rotation.y = Math.PI / 2;
  // ---------- FRONT / TERRACE / GANG ----------
  const fac = (w, h, x, y) => add(tbox(w, h, 0.08, 2), creamW, x, y, 2.56);
  fac(7.6, 6, -2.2, 3); fac(3.5, 6, 4.25, 3); fac(0.9, 3.8, 2.05, 4.1);
  for (const x of [-4, -1.6, 0.8, 3.6]) { add(new THREE.BoxGeometry(1.0, 0.9, 0.06), toon({ color: '#3a4458' }), x, 4.3, 2.62, W, { cast: false }); add(new THREE.BoxGeometry(1.15, 0.08, 0.14), white, x, 3.8, 2.64); }
  add(new THREE.BoxGeometry(13, 0.2, 2.4), toon({ color: '#8a5a4a' }), 0, 6.1, 3.2);
  add(new THREE.PlaneGeometry(1.6, 0.4), decal(K.textMat('KOS PUTRI', 400, 100, '#2a5a8a', '#ffffff', 'bold 64px sans-serif')), 0.4, 2.9, 2.61, W, { cast: false });
  const door = new THREE.Group(); door.position.set(2.5, 0, 2.5); W.add(door); add(new THREE.BoxGeometry(0.85, 2.15, 0.05), woodD, -0.43, 1.08, 0, door); door.rotation.y = -1.45;
  flat(12, 2.0, tileM, 0, 0, 3.5);
  flat(26, 7.5, toon({ map: K.tx(K.asphalt(5), 6, 2) }), 5, 0, 8.25);
  add(tbox(26, 2.4, 0.3, 2), toon({ map: K.tx(K.bricks('#b86a4a', 3), 8, 1) }), 5, 1.2, 12);
  for (let i = 0; i < 4; i++) add(tbox(4, 5 + R() * 3, 3, 2), toon({ color: ['#c8b8a0', '#a8b8c8', '#d0b8b0', '#b8c8a8'][i] }), -6 + i * 5, 3, 15);
  K.plant(1.0, 3.1, 1); K.plant(-0.8, 3.1, 0.9);
  const gangLamp = K.lamp(5.5, 11.5, 4.0, -1);
  // ---------- LORONG (lantai 2) ----------
  const L0 = new THREE.Group(); W.add(L0);
  flat(10, 2.5, toon({ map: K.tx(K.tiles('#d8d0c4', '#c8bfb2', 8, 6), 5, 1.25) }), 11, 0, 0, L0);
  add(tbox(10, 2.7, 0.1, 2), greenW, 11, 1.35, -1.3, L0); add(tbox(10, 2.7, 0.1, 2), greenW, 11, 1.35, 1.3, L0); add(tbox(0.1, 2.7, 2.6, 2), greenW, 6.0, 1.35, 0, L0);
  add(new THREE.PlaneGeometry(10, 2.6), white, 11, 2.7, 0, L0, { cast: false }).rotation.x = Math.PI / 2;
  for (const x of [8.5, 12.5]) { const t = add(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8), glow('#f6fbff'), x, 2.65, 0, L0, { cast: false }); t.rotation.z = Math.PI / 2; neonTubes.push(t); }
  const lorL = new THREE.PointLight('#f2f8ff', 5, 8, 1.2); lorL.position.set(10.5, 2.4, 0.2); scene.add(lorL);
  const doors = {};
  [[6, 8], [7, 10.5], [8, 13]].forEach(([n, x]) => {
    add(new THREE.BoxGeometry(1.0, 2.2, 0.06), white, x, 1.1, -1.23, L0);
    add(new THREE.BoxGeometry(0.86, 2.05, 0.02), toon({ color: '#1e1a20' }), x, 1.03, -1.2, L0, { cast: false });
    const g = new THREE.Group(); g.position.set(x - 0.43, 0, -1.17); L0.add(g);
    add(new THREE.BoxGeometry(0.86, 2.05, 0.05), toon({ color: '#b88a5a' }), 0.43, 1.03, 0, g); add(new THREE.SphereGeometry(0.03, 6, 5), toon({ color: '#d8b040' }), 0.78, 1.0, 0.04, g);
    add(new THREE.PlaneGeometry(0.24, 0.16), decal(K.textMat(String(n), 120, 80, '#f4f4f0', '#2a2030', 'bold 60px sans-serif')), 0.43, 1.75, 0.032, g, { cast: false });
    if (n === 7) { const fc = (() => { const [c, gg] = cv(128, 128); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; gg.fillStyle = '#ff8ab0'; gg.beginPath(); gg.ellipse(64 + Math.cos(a) * 30, 64 + Math.sin(a) * 30, 24, 16, a, 0, 7); gg.fill(); } gg.fillStyle = '#ffd23a'; gg.beginPath(); gg.arc(64, 64, 20, 0, 7); gg.fill(); return c; })();
      add(new THREE.PlaneGeometry(0.22, 0.22), decal(toon({ map: K.tx(fc), transparent: true, alphaTest: 0.3 })), 0.43, 1.42, 0.032, g, { cast: false }); }
    doors[n] = g; });
  add(new THREE.BoxGeometry(1.2, 0.9, 0.06), toon({ color: '#2a3048' }), 10.5, 1.6, 1.24, L0, { cast: false });
  for (let i = 0; i < 8; i++) add(new THREE.BoxGeometry(0.3, 0.18 * (i + 1), 1.1), toon({ color: '#c8bfb2' }), 15.0 + i * 0.3, 0.09 * (i + 1), 0.6, L0);
  add(new THREE.BoxGeometry(0.05, 0.05, 3), wood, 15.5, 1.1, -0.0, L0).rotation.z = 0.55;
  // ---------- TERMINAL BUS (x≈40) ----------
  const T0 = new THREE.Group(); W.add(T0);
  flat(40, 30, toon({ map: K.tx(K.asphalt(9), 10, 8) }), 40, 0, 0, T0);
  for (let i = -3; i <= 3; i++) add(new THREE.BoxGeometry(0.15, 0.02, 3), toon({ color: '#f2f2ea' }), 40 + i * 3.5, 0.02, 2, T0, { cast: false });
  add(new THREE.BoxGeometry(30, 0.25, 4), toon({ color: '#b8b0a4' }), 40, 0.125, -3.5, T0);     // platform top 0.25
  add(new THREE.BoxGeometry(30, 0.2, 5), toon({ color: '#8a3a2a' }), 40, 4.0, -3.6, T0);
  for (let i = -4; i <= 4; i++) add(new THREE.CylinderGeometry(0.1, 0.1, 3.8, 8), toon({ color: '#5a6070' }), 40 + i * 3.5, 2.0, -1.7, T0);
  const loket = new THREE.Group(); loket.position.set(37, 0.25, -4.6); T0.add(loket);
  add(tbox(2.4, 2.4, 1.6, 2), toon({ color: '#3a6ab0' }), 0, 1.2, 0, loket); add(new THREE.BoxGeometry(1.2, 0.7, 0.05), toon({ color: '#ffe9b0', emissive: '#6a5020' }), 0, 1.4, 0.81, loket, { cast: false });
  add(new THREE.PlaneGeometry(1.6, 0.4), decal(K.textMat('LOKET', 400, 100, '#ffd23a', '#1e1e28', 'bold 70px sans-serif')), 0, 2.15, 0.82, loket, { cast: false });
  add(new THREE.PlaneGeometry(3.2, 0.5), decal(K.textMat('TERMINAL ANTARKOTA', 640, 100, '#1e3a6a', '#ffffff', 'bold 60px sans-serif')), 42, 3.6, -1.05, T0, { cast: false });
  for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(1.6, 0.12, 0.45), toon({ color: '#5a8ab0' }), 41 + i * 2.2, 0.7, -4.2, T0);
  for (let i = 0; i < 8; i++) add(tbox(5, 8 + R() * 10, 5, 3), toon({ color: ['#7a8aa8', '#8a90a8', '#6a7898'][i % 3] }), 22 + i * 6, 6, -16 - R() * 6, T0, { cast: false });
  const bus = new THREE.Group(); T0.add(bus);
  add(tbox(9, 2.6, 2.4, 2), toon({ color: '#f2f2ee' }), 0, 1.75, 0, bus); add(new THREE.BoxGeometry(9.02, 0.5, 2.42), toon({ color: '#d8402a' }), 0, 1.1, 0, bus);
  add(new THREE.BoxGeometry(8.0, 0.8, 2.44), toon({ color: '#2a3448' }), -0.3, 2.35, 0, bus, { cast: false });
  for (const x of [-3, 3]) for (const z of [-1.2, 1.2]) add(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 14), toon({ color: '#1e1e22' }), x, 0.45, z, bus).rotation.x = Math.PI / 2;
  const headL = []; for (const z of [-0.8, 0.8]) headL.push(add(new THREE.BoxGeometry(0.04, 0.2, 0.35), glow('#fff4c8'), 4.52, 1.0, z, bus, { cast: false }));
  const busL = new THREE.PointLight('#ffd890', 0, 10, 1.4); busL.position.set(5.5, 1.2, 0); bus.add(busL);
  // ---------- KAMPUNG: Ibu's kitchen + yard (x≈-40) ----------
  const V0 = new THREE.Group(); V0.position.set(-40, 0, 0); W.add(V0);
  flat(36, 30, toon({ map: K.tx(P.dirt(13), 8, 7), color: '#c8b090' }), 0, 0, 0, V0);
  const kp = toon({ map: K.tx(P.planks(11), 2, 1), color: '#a8805a' });
  add(tbox(4, 2.6, 0.1, 1.5), kp, 0, 1.3, -2.0, V0); add(tbox(0.1, 2.6, 4, 1.5), kp, -2.0, 1.3, 0, V0); add(tbox(0.1, 2.6, 4, 1.5), kp, 2.0, 1.3, 0, V0);
  for (const s of [-1, 1]) { const r = add(new THREE.BoxGeometry(4.6, 0.12, 2.6), toon({ map: K.tx(P.roof(9), 2, 1), color: '#8a7a7a' }), 0, 3.0, s * 1.05, V0); r.rotation.x = s * 0.45; }
  add(new THREE.BoxGeometry(1.4, 0.7, 0.7), toon({ color: '#a8603a' }), -0.9, 0.35, -1.55, V0);    // tungku
  for (const x of [-1.25, -0.6]) add(new THREE.CylinderGeometry(0.18, 0.15, 0.2, 12), toon({ color: '#3a3a40' }), x, 0.8, -1.55, V0);
  add(new THREE.BoxGeometry(1.2, 0.05, 0.3), wood, 1.0, 1.6, -1.8, V0); for (let i = 0; i < 4; i++) add(new THREE.CylinderGeometry(0.06, 0.06, 0.16, 8), toon({ color: ['#e8e8e0', '#c84a3a', '#4a8ac8', '#e8c84a'][i] }), 0.6 + i * 0.25, 1.71, -1.8, V0);
  add(new THREE.BoxGeometry(0.8, 0.6, 0.06), toon({ color: '#cfe8ff', emissive: '#4a6a8a' }), 1.0, 1.7, -1.96, V0, { cast: false });
  const kitL = new THREE.PointLight('#ffd8a0', 3, 7, 1.4); kitL.position.set(-40, 2.2, 0.5); scene.add(kitL);
  const yard = new THREE.Group(); yard.position.set(8, 0, -2); V0.add(yard);
  add(tbox(5, 2.6, 3, 2), toon({ map: K.tx(P.planks(19), 2, 1), color: '#c8a070' }), 0, 1.3, -1.5, yard);
  for (const s of [-1, 1]) { const r = add(new THREE.BoxGeometry(5.6, 0.12, 2.0), toon({ map: K.tx(P.roof(9), 2, 1), color: '#9a6a5a' }), 0, 2.95, -1.5 + s * 0.8, yard); r.rotation.x = s * 0.5; }
  add(new THREE.BoxGeometry(0.9, 1.9, 0.05), woodD, 0.8, 0.95, 0.02, yard, { cast: false });
  for (let i = 0; i < 5; i++) { const x = -6 + i * 3.4 + R(), z = -8 - R() * 3; add(new THREE.CylinderGeometry(0.1, 0.14, 2.6, 7), toon({ color: '#7a8a4a' }), x, 1.3, z, V0); for (let k = 0; k < 4; k++) { const l = add(new THREE.ConeGeometry(0.3, 1.8, 4), toon({ color: '#5a9a3a' }), x + Math.cos(k * 1.6) * 0.6, 2.7, z + Math.sin(k * 1.6) * 0.6, V0); l.rotation.z = Math.cos(k * 1.6) * 1.0; l.rotation.x = -Math.sin(k * 1.6) * 1.0; l.scale.set(1, 1, 0.3); } }
  for (let i = 0; i < 6; i++) { const h = 14 + R() * 10; add(new THREE.ConeGeometry(18, h, 7), toon({ color: '#4f7a44' }), -40 + i * 16 - 40, h / 2, -50, W, { cast: false }); }
  return {
    state(S, f) {
      mSekar.position.y = rowY(S.sekar ?? 7); mTari.position.y = rowY(S.tari ?? 8);
      mSekar.position.x = MX + (S.sekarDX || 0);
      doors[8].rotation.y = (S.door8 || 0) * 1.4; doors[7].rotation.y = (S.door7 || 0) * 1.4;
      drawer.position.x = -2.58 + (S.drawer || 0) * 0.32; book.visible = !!S.book;
      const h = S.clockH ?? 21.5; hH.rotation.z = -(h % 12) / 12 * Math.PI * 2; hM.rotation.z = -((h % 1)) * Math.PI * 2;
      const n = S.neon ?? 1; neonTubes.forEach((t) => (t.material.color.set(n > 0.5 ? '#f6fbff' : '#8a9aa8'))); neonL.forEach((l) => (l.intensity = 6 * n)); lorL.intensity = 5 * n;
      gangLamp.light.intensity = S.night ? 9 : 0; gangLamp.head.material.color.set(S.night ? '#ffe7a8' : '#c8c0a8');
      const B = S.bus || { x: 43, on: 0 }; bus.position.set(B.x, 0, 3.0); headL.forEach((m) => m.material.color.set(B.on ? '#fff4c8' : '#8a8a80')); busL.intensity = B.on ? 6 : 0;
    },
  };
}
