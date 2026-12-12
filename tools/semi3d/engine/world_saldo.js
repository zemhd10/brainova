// Series "Saldo Bohong" (LOCKED for part 1-2, 13 Des 2026). Palet teal-emas; apartemen studio kota + kamar mandi Nenek + kamar rawat RS.
// STUDIO at origin: floor x -3..3, z -2.5..2.5, ceiling y=2.7. Back wall z=-2.5 has a BIG window (x -1.5..1.5, y 0.7..2.35) showing a high-rise city
//   (night: deep blue towers + lit windows; day: pale morning sky). Bed along the LEFT wall (x -2.95..-1.55, z -1.9..0.3, mattress top y≈0.52, teal quilt),
//   night stand NS=(-2.3,0,-2.2), gold floor lamp at (-1.25,0,-2.2). Desk on the RIGHT wall DK=(2.55,0,-0.9) (top y 0.75, laptop + mug),
//   clothes rail at RL=(1.9,0,-2.15) with Arum's SAGE office shirt hanging (state shirt 0/1). Teal rug centre. Front wall z=2.5 (behind cameras) has the door.
// BATH (Nenek's bathroom) at BT=(60,0,0): floor x -1.6..1.6, z -1.6..1.6, white tiles + green band, tiled bak mandi back-left, gayung tipped on the floor
//   (state gayung 0 upright on the bak edge / 1 fallen), Nenek's reading glasses on the floor (state glasses 0/1), water puddle (state wet 0..1), sandals.
// RS (kamar rawat) at RS=(-60,0,0): floor x -2.6..2.6, z -2.2..2.4, pale mint walls, hospital bed along x against the back wall (head LEFT at x=-1.05,
//   bed x -1.1..1.1, z -1.55..-0.55, mattress top y=0.72), pale green curtain on a rail at the left (x=-2.2) and right-front (x=2.0, z 0.2..2.2),
//   heart monitor on a stand at MON=(-1.55,0,-1.6) (screen faces +z/+x, state ecg {ph, bpm, alarm}), IV pole at (-1.45,0,-0.3), chair CH=(1.85,0,-0.55),
//   window (night) on the back wall right x 1.4..2.4. Door at the right wall x=2.6, z 1.3 (Ibu enters from there).
// state: { zone:'studio'|'bath'|'rs', night 0..1 (studio window + lamp), lamp 0..1, shirt 0/1, gayung 0/1, glasses 0/1, wet 0..1, ecg {ph,bpm} }
import { makeKit } from './wkit.js';
export const NS = [-2.3, 0, -2.2], DK = [2.55, 0, -0.9], RL = [1.9, 0, -2.15], BT = [60, 0, 0], RS = [-60, 0, 0], MON = [-1.55, 0, -1.6], CH = [1.85, 0, -0.55];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(1313);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const wb = (w, h, d, x, y, z, m, par = W) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const L = (col, i, d, x, y, z) => { const l = new THREE.PointLight(col, i, d, 1.4); l.position.set(x, y, z); scene.add(l); return l; };
  const white = toon({ color: '#f4f2ec' }), wood = toon({ color: '#8a5e3c' }), woodL = toon({ color: '#c49a68' }), teal = toon({ color: '#16a096' }), tealD = toon({ color: '#0e6e68' }), gold = toon({ color: '#e8b43a' }), dark = toon({ color: '#24262e' });
  // ================= STUDIO =================
  const ST = new THREE.Group(); W.add(ST);
  flat(6, 5, toon({ map: K.tx(P.planks ? P.planks(7) : K.tiles('#c8a078', '#bc9670', 8, 7), 3, 2.5), color: '#e0c4a0' }), 0, 0, 0, ST);
  add(new THREE.PlaneGeometry(6, 5), toon({ color: '#eef2f0' }), 0, 2.7, 0, ST, { cast: false }).rotation.x = Math.PI / 2;
  const wM = toon({ map: K.tx(K.wall('#d4e4e0', '#7fb0aa', 21, 30), 3, 1) });
  wb(0.1, 2.7, 5, -3.05, 1.35, 0, wM, ST); wb(0.1, 2.7, 5, 3.05, 1.35, 0, wM, ST); wb(6.2, 2.7, 0.1, 0, 1.35, 2.55, wM, ST);
  wb(1.55, 2.7, 0.1, -2.27, 1.35, -2.55, wM, ST); wb(1.55, 2.7, 0.1, 2.27, 1.35, -2.55, wM, ST); wb(3.0, 0.7, 0.1, 0, 0.35, -2.55, wM, ST); wb(3.0, 0.35, 0.1, 0, 2.525, -2.55, wM, ST);
  const [cc, cg] = cv(512, 300); const cT = K.tx(cc); cT.wrapS = cT.wrapT = THREE.ClampToEdgeWrapping;
  add(new THREE.PlaneGeometry(3.0, 1.65), new THREE.MeshBasicMaterial({ map: cT }), 0, 1.525, -2.66, ST, { cast: false, recv: false });
  const towers = []; for (let i = 0; i < 11; i++) towers.push([i * 48 - 10 + R() * 14, 60 + R() * 150, 34 + R() * 20, R()]);
  let cityK = -1; const drawCity = (n) => { const k = Math.round(n * 10) / 10; if (k === cityK) return; cityK = k;
    const gr = cg.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, k > 0.5 ? '#0a1236' : '#9cc8ee'); gr.addColorStop(1, k > 0.5 ? '#26407a' : '#f6e6c8'); cg.fillStyle = gr; cg.fillRect(0, 0, 512, 300);
    if (k > 0.5) { cg.fillStyle = '#ffffff'; for (let i = 0; i < 30; i++) cg.fillRect((i * 97) % 512, (i * 31) % 90, 2, 2); }
    towers.forEach(([x, top, w, r], i) => { cg.fillStyle = k > 0.5 ? (i % 2 ? '#152452' : '#1c2e62') : (i % 2 ? '#a8bcd0' : '#bccada'); cg.fillRect(x, top, w, 300 - top);
      cg.fillStyle = k > 0.5 ? '#ffd27a' : '#e8f2fa'; for (let yy = top + 10; yy < 290; yy += 16) for (let xx = x + 5; xx < x + w - 6; xx += 10) if (((xx * 7 + yy * 13 + i) % 5) < (k > 0.5 ? 2 : 1)) cg.fillRect(xx, yy, 5, 7); });
    cT.needsUpdate = true; };
  for (const x of [-1.5, 0, 1.5]) add(new THREE.BoxGeometry(0.07, 1.72, 0.1), dark, x, 1.525, -2.5, ST); for (const y of [0.7, 2.35]) add(new THREE.BoxGeometry(3.07, 0.07, 0.12), dark, 0, y, -2.5, ST);
  add(new THREE.BoxGeometry(3.1, 0.05, 0.22), white, 0, 0.68, -2.42, ST);
  // sheer curtains (teal-gold stripes)
  const curt = (() => { const [c, g] = cv(128, 128); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#2ab0a4' : '#1c968c'; g.fillRect(i * 16, 0, 16, 128); } g.fillStyle = '#e8b43a'; g.fillRect(0, 110, 128, 8); return c; })();
  for (const x of [-1.75, 1.75]) add(new THREE.BoxGeometry(0.45, 1.9, 0.05), toon({ map: K.tx(curt, 2, 1) }), x, 1.5, -2.42, ST);
  // bed (left wall)
  const BD = new THREE.Group(); BD.position.set(-2.25, 0, -0.8); ST.add(BD);
  add(new THREE.BoxGeometry(1.4, 0.3, 2.2), wood, 0, 0.15, 0, BD); add(new THREE.BoxGeometry(1.36, 0.18, 2.16), toon({ color: '#f2f0ea' }), 0, 0.39, 0, BD);
  add(new THREE.BoxGeometry(1.44, 1.0, 0.1), wood, 0, 0.5, -1.12, BD);
  for (const x of [-0.32, 0.32]) add(new THREE.BoxGeometry(0.52, 0.12, 0.34), toon({ color: '#ffffff' }), x, 0.53, -0.82, BD);
  const quilt = (() => { const [c, g] = cv(128, 128); g.fillStyle = '#18a096'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#f2c04a'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(16 + i * 32, 16 + j * 32, 5, 0, 7); g.fill(); } return c; })();
  add(new THREE.BoxGeometry(1.4, 0.06, 1.3), toon({ map: K.tx(quilt, 2, 2) }), 0, 0.51, 0.38, BD);
  // night stand + gold lamp
  add(new THREE.BoxGeometry(0.45, 0.55, 0.42), woodL, NS[0] + 0.85, 0.275, NS[2] + 0.1, ST);
  const lampG = new THREE.Group(); lampG.position.set(-1.2, 0, -2.15); ST.add(lampG);
  add(new THREE.CylinderGeometry(0.14, 0.16, 0.04, 16), gold, 0, 0.02, 0, lampG); add(new THREE.CylinderGeometry(0.018, 0.018, 1.45, 8), gold, 0, 0.74, 0, lampG);
  const shadeM = glow('#ffe2a0'); add(new THREE.CylinderGeometry(0.16, 0.24, 0.28, 18, 1, true), shadeM, 0, 1.5, 0, lampG, { cast: false });
  // desk (right wall) + laptop + mug + chair
  add(new THREE.BoxGeometry(0.62, 0.04, 1.3), woodL, DK[0], 0.75, DK[2], ST); for (const dz of [-0.6, 0.6]) add(new THREE.BoxGeometry(0.58, 0.73, 0.04), wood, DK[0], 0.365, DK[2] + dz, ST);
  const lapG = toon({ color: '#c8ccd4' }); add(new THREE.BoxGeometry(0.29, 0.02, 0.4), lapG, DK[0] + 0.02, 0.78, DK[2] - 0.15, ST);
  const lid = add(new THREE.BoxGeometry(0.015, 0.27, 0.4), lapG, DK[0] + 0.17, 0.91, DK[2] - 0.15, ST); lid.rotation.z = -0.25;
  add(new THREE.CylinderGeometry(0.05, 0.045, 0.11, 14), teal, DK[0] - 0.05, 0.825, DK[2] + 0.35, ST);
  add(new THREE.BoxGeometry(0.42, 0.05, 0.42), teal, DK[0] - 0.55, 0.46, DK[2], ST); add(new THREE.BoxGeometry(0.05, 0.45, 0.42), teal, DK[0] - 0.78, 0.7, DK[2], ST);
  for (const [a, b] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) add(new THREE.BoxGeometry(0.03, 0.45, 0.03), dark, DK[0] - 0.55 + a, 0.225, DK[2] + b, ST);
  // clothes rail + sage shirt on hanger
  add(new THREE.CylinderGeometry(0.02, 0.02, 1.7, 8), dark, RL[0] - 0.45, 0.85, RL[2], ST); add(new THREE.CylinderGeometry(0.02, 0.02, 1.7, 8), dark, RL[0] + 0.45, 0.85, RL[2], ST);
  const bar = add(new THREE.CylinderGeometry(0.018, 0.018, 0.95, 8), dark, RL[0], 1.68, RL[2], ST); bar.rotation.z = Math.PI / 2;
  const SH = new THREE.Group(); SH.position.set(RL[0] - 0.05, 0, RL[2] + 0.05); ST.add(SH); const sage = toon({ color: '#9cb59a' });
  add(new THREE.BoxGeometry(0.46, 0.62, 0.05), sage, 0, 1.33, 0, SH); for (const s of [-1, 1]) { const sl = add(new THREE.BoxGeometry(0.12, 0.42, 0.05), sage, s * 0.27, 1.4, 0, SH); sl.rotation.z = s * 0.18; }
  add(new THREE.BoxGeometry(0.18, 0.06, 0.055), toon({ color: '#b9cdb7' }), 0, 1.62, 0.002, SH);
  for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(0.3, 0.55, 0.06), toon({ color: ['#e8e2d6', '#5a6a8a', '#e8b43a'][i] }), RL[0] + 0.15 + i * 0.1, 1.36, RL[2] - 0.06 - i * 0.03, ST);
  // rug + plant + wall art
  flat(1.7, 1.2, decal(toon({ map: K.tx(K.tiles('#16a096', '#1fb4a8', 4, 22), 1, 1) })), 0.2, 0.02, 0.4, ST);
  K.plant(2.6, 1.9, 1.2, ST);
  const art = add(new THREE.PlaneGeometry(0.7, 0.5), decal(toon({ map: K.tx((() => { const [c, g] = cv(140, 100); g.fillStyle = '#f4ead4'; g.fillRect(0, 0, 140, 100); g.fillStyle = '#16a096'; g.beginPath(); g.arc(50, 60, 26, 0, 7); g.fill(); g.fillStyle = '#e8b43a'; g.beginPath(); g.arc(90, 44, 18, 0, 7); g.fill(); return c; })()) })), -2.995, 1.55, -0.8, ST, { cast: false }); art.rotation.y = Math.PI / 2;
  const lampL = L('#ffd690', 5, 8, -1.2, 1.6, -1.9), winL = L('#7fa0ff', 2.0, 7, 0, 1.6, -1.9), fillL = L('#ffe8c8', 1.2, 9, 0.5, 2.2, 1.6);
  // ================= BATH (Nenek) =================
  const BA = new THREE.Group(); BA.position.set(...BT); W.add(BA);
  flat(3.4, 3.4, toon({ map: K.tx(K.tiles('#f2f4f0', '#cfe6d2', 8, 31), 2, 2) }), 0, 0, 0, BA);
  const tileW = (() => { const [c, g] = cv(256, 256); const t = K.tiles('#f6f8f4', '#eef2ec', 8, 32); g.drawImage(t, 0, 0); g.fillStyle = '#3f9a63'; g.fillRect(0, 150, 256, 22); g.fillStyle = '#62b884'; g.fillRect(0, 176, 256, 8); return c; })();
  const twM = toon({ map: K.tx(tileW, 2, 1) });
  wb(3.4, 2.6, 0.12, 0, 1.3, -1.7, twM, BA); wb(0.12, 2.6, 3.4, -1.7, 1.3, 0, twM, BA); wb(0.12, 2.6, 3.4, 1.7, 1.3, 0, twM, BA);
  add(new THREE.PlaneGeometry(3.4, 3.4), toon({ color: '#f2f4f0' }), 0, 2.6, 0, BA, { cast: false }).rotation.x = Math.PI / 2;
  const bakM = toon({ map: K.tx(K.tiles('#e8f2ea', '#b8dcc0', 6, 33), 1, 1) });
  add(new THREE.BoxGeometry(1.1, 0.85, 0.75), bakM, -1.05, 0.425, -1.25, BA); add(new THREE.BoxGeometry(0.98, 0.04, 0.63), toon({ color: '#8fd3ea' }), -1.05, 0.79, -1.25, BA, { cast: false });
  add(new THREE.CylinderGeometry(0.03, 0.03, 0.25, 8), toon({ color: '#c0c6ce' }), -1.05, 1.15, -1.62, BA);
  const GY = new THREE.Group(); BA.add(GY); const gyM = toon({ color: '#2fa0d8' });
  add(new THREE.CylinderGeometry(0.11, 0.09, 0.14, 16, 1, true), toon({ color: '#2fa0d8', side: THREE.DoubleSide }), 0, 0.07, 0, GY); add(new THREE.CylinderGeometry(0.09, 0.09, 0.012, 16), gyM, 0, 0.006, 0, GY);
  const hdl = add(new THREE.BoxGeometry(0.3, 0.03, 0.04), gyM, 0.24, 0.1, 0, GY);
  const puddle = flat(1.3, 0.9, decal(toon({ color: '#a8dcf0', transparent: true, opacity: 0.7, depthWrite: false })), 0.25, 0.025, 0.25, BA); puddle.userData.ndSkip = true;
  const GL = new THREE.Group(); GL.position.set(0.55, 0.03, 0.55); GL.rotation.y = 0.5; BA.add(GL); const glM = toon({ color: '#5a3a22' });
  for (const s of [-1, 1]) { const r = add(new THREE.TorusGeometry(0.045, 0.009, 6, 16), glM, s * 0.055, 0.0, 0, GL); r.rotation.x = Math.PI / 2; }
  add(new THREE.BoxGeometry(0.03, 0.01, 0.01), glM, 0, 0, 0, GL); add(new THREE.TorusGeometry(0.16, 0.004, 4, 24, Math.PI), toon({ color: '#c8a040' }), 0, 0, 0.0, GL).rotation.x = Math.PI / 2;
  for (const [x, z, r] of [[0.95, 1.1, 0.3], [1.15, 1.0, -0.2]]) { const sd = add(new THREE.BoxGeometry(0.12, 0.02, 0.27), toon({ color: '#3f9a63' }), x, 0.035, z, BA); sd.rotation.y = r; }
  add(new THREE.BoxGeometry(0.05, 0.75, 0.5), toon({ color: '#c86a8a' }), 1.62, 1.3, -0.6, BA); // towel
  const bathL = L('#fffaf0', 0, 7, BT[0], 2.3, 0.3);
  // ================= RS (kamar rawat) =================
  const RR = new THREE.Group(); RR.position.set(...RS); W.add(RR);
  flat(5.2, 4.6, toon({ map: K.tx(K.tiles('#dfe8e4', '#d2ddd8', 8, 41), 3, 3) }), 0, 0, 0.1, RR);
  const rwM = toon({ map: K.tx(K.wall('#e4f0ec', '#9cc4b8', 42, 26), 3, 1) });
  wb(5.4, 2.8, 0.12, 0, 1.4, -2.2, rwM, RR); wb(0.12, 2.8, 4.6, -2.65, 1.4, 0.1, rwM, RR); wb(0.12, 2.8, 1.2, 2.65, 1.4, -1.6, rwM, RR); wb(0.12, 2.8, 1.6, 2.65, 1.4, 1.6, rwM, RR); wb(0.12, 0.6, 1.0, 2.65, 2.5, 0.5, rwM, RR);
  add(new THREE.PlaneGeometry(5.4, 4.8), toon({ color: '#f4f8f6' }), 0, 2.8, 0.1, RR, { cast: false }).rotation.x = Math.PI / 2;
  for (const x of [-1.2, 1.2]) add(new THREE.BoxGeometry(1.0, 0.04, 0.3), glow('#f2fbff'), x, 2.77, -0.4, RR, { cast: false });
  // door (right wall, opening z 0..1.0) - frame + open leaf
  add(new THREE.BoxGeometry(0.16, 2.2, 0.08), white, 2.62, 1.1, 0.0, RR); add(new THREE.BoxGeometry(0.16, 2.2, 0.08), white, 2.62, 1.1, 1.0, RR); add(new THREE.BoxGeometry(0.16, 0.08, 1.08), white, 2.62, 2.2, 0.5, RR);
  const door = add(new THREE.BoxGeometry(0.06, 2.1, 0.95), toon({ color: '#c8a878' }), 2.9, 1.05, 0.5, RR); door.position.set(2.62 + 0.45, 1.05, 0.98); door.rotation.y = Math.PI / 2;
  // night window back-right
  const [rc, rg] = cv(200, 160); { const gr = rg.createLinearGradient(0, 0, 0, 160); gr.addColorStop(0, '#0a1236'); gr.addColorStop(1, '#2a3e6e'); rg.fillStyle = gr; rg.fillRect(0, 0, 200, 160); rg.fillStyle = '#1a2650'; for (let i = 0; i < 6; i++) rg.fillRect(i * 34, 70 + (i % 3) * 18, 28, 90); rg.fillStyle = '#ffd27a'; for (let i = 0; i < 26; i++) rg.fillRect((i * 53) % 196, 90 + (i * 29) % 60, 4, 5); }
  add(new THREE.PlaneGeometry(1.0, 0.8), new THREE.MeshBasicMaterial({ map: K.tx(rc) }), 1.85, 1.6, -2.13, RR, { cast: false, recv: false });
  add(new THREE.BoxGeometry(1.1, 0.06, 0.1), white, 1.85, 2.03, -2.1, RR); add(new THREE.BoxGeometry(1.1, 0.06, 0.1), white, 1.85, 1.17, -2.1, RR); add(new THREE.BoxGeometry(0.06, 0.9, 0.1), white, 1.85, 1.6, -2.1, RR);
  // hospital bed (head left)
  const HB = new THREE.Group(); HB.position.set(0, 0, -1.05); RR.add(HB); const metal = toon({ color: '#c8ced6' });
  add(new THREE.BoxGeometry(2.2, 0.12, 1.0), metal, 0, 0.5, 0, HB); add(new THREE.BoxGeometry(2.14, 0.16, 0.94), toon({ color: '#f6f8fa' }), 0, 0.64, 0, HB);
  for (const [x, z] of [[-1.0, -0.42], [1.0, -0.42], [-1.0, 0.42], [1.0, 0.42]]) add(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 8), metal, x, 0.25, z, HB);
  add(new THREE.BoxGeometry(0.06, 0.62, 1.0), toon({ color: '#9ab8c8' }), -1.12, 0.9, 0, HB); add(new THREE.BoxGeometry(0.06, 0.42, 1.0), toon({ color: '#9ab8c8' }), 1.12, 0.8, 0, HB);
  add(new THREE.BoxGeometry(1.4, 0.05, 0.04), metal, 0.1, 0.86, 0.5, HB); // side rail (front, low)
  // curtains (pale green)
  const crt = (() => { const [c, g] = cv(128, 128); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#cfe8d2' : '#bcdcc0'; g.fillRect(i * 16, 0, 16, 128); } return c; })();
  const crM = toon({ map: K.tx(crt, 3, 1) });
  add(new THREE.BoxGeometry(0.05, 2.2, 1.9), crM, -2.25, 1.25, 0.4, RR); add(new THREE.BoxGeometry(0.05, 2.2, 1.4), crM, 2.1, 1.25, 1.75, RR);
  // heart monitor on stand
  const MO = new THREE.Group(); MO.position.set(MON[0], 0, MON[2]); MO.rotation.y = 0.55; RR.add(MO);
  add(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 8), metal, 0, 0.7, 0, MO); add(new THREE.CylinderGeometry(0.22, 0.24, 0.04, 12), metal, 0, 0.02, 0, MO);
  add(new THREE.BoxGeometry(0.52, 0.4, 0.14), toon({ color: '#3a3e48' }), 0, 1.55, 0, MO);
  const [ec, eg] = cv(256, 192); const eT = K.tx(ec); eT.wrapS = eT.wrapT = THREE.ClampToEdgeWrapping;
  add(new THREE.PlaneGeometry(0.46, 0.34), new THREE.MeshBasicMaterial({ map: eT, toneMapped: false }), 0, 1.55, 0.072, MO, { cast: false, recv: false });
  let eK = ''; const drawEcg = (E) => { const ph = Math.round((E.ph || 0) * 30) / 30, key = ph + '|' + (E.bpm || 0) + '|' + (E.alarm || 0); if (key === eK) return; eK = key;
    eg.fillStyle = '#081410'; eg.fillRect(0, 0, 256, 192); eg.strokeStyle = 'rgba(60,140,100,0.3)'; eg.lineWidth = 1; for (let x = 0; x < 256; x += 32) { eg.beginPath(); eg.moveTo(x, 0); eg.lineTo(x, 192); eg.stroke(); }
    eg.strokeStyle = E.alarm ? '#ff6a5a' : '#4dff9a'; eg.lineWidth = 4; eg.beginPath();
    for (let x = 0; x <= 200; x += 2) { const u = ((x / 200) * 3 + ph * (E.bpm || 70) / 60) % 1; const y = 100 - (u > 0.42 && u < 0.46 ? 60 : u > 0.46 && u < 0.5 ? -30 : u > 0.6 && u < 0.7 ? 10 * Math.sin((u - 0.6) * 31.4) : 0); if (x === 0) eg.moveTo(x + 8, y); else eg.lineTo(x + 8, y); } eg.stroke();
    eg.fillStyle = E.alarm ? '#ff6a5a' : '#4dff9a'; eg.font = 'bold 44px sans-serif'; eg.textAlign = 'right'; eg.fillText(String(E.bpm || 72), 250, 60); eg.font = 'bold 20px sans-serif'; eg.fillText('HR', 250, 86);
    eg.fillStyle = '#5ad0ff'; eg.font = 'bold 30px sans-serif'; eg.fillText('98', 250, 170); eT.needsUpdate = true; };
  // IV pole + bag, small table, chair
  add(new THREE.CylinderGeometry(0.02, 0.02, 1.9, 8), metal, -1.45, 0.95, -0.25, RR); add(new THREE.BoxGeometry(0.18, 0.26, 0.05), toon({ color: '#e8f6ff', transparent: true, opacity: 0.85 }), -1.45, 1.75, -0.2, RR);
  add(new THREE.BoxGeometry(0.5, 0.7, 0.45), toon({ color: '#e8e4dc' }), 1.6, 0.35, -1.6, RR); add(new THREE.CylinderGeometry(0.045, 0.04, 0.16, 12), toon({ color: '#f4f4f4' }), 1.5, 0.78, -1.55, RR);
  const chM = toon({ color: '#16a096' }); add(new THREE.BoxGeometry(0.46, 0.06, 0.46), chM, CH[0], 0.46, CH[2], RR); add(new THREE.BoxGeometry(0.46, 0.5, 0.06), chM, CH[0], 0.74, CH[2] + 0.22, RR);
  for (const [a, b] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) add(new THREE.BoxGeometry(0.03, 0.45, 0.03), metal, CH[0] + a, 0.225, CH[2] + b, RR);
  const rsL = L('#f4fbff', 0, 8, RS[0], 2.4, 0.0), rsL2 = L('#c8ffe0', 0, 3, RS[0] + MON[0], 1.6, MON[2] + 0.4), rsL3 = L('#ffe8c8', 0, 6, RS[0] + 1.5, 1.6, 1.6);
  const Z = { studio: [lampL, winL, fillL], bath: [bathL], rs: [rsL, rsL2, rsL3] };
  return {
    state(S, f) {
      const zone = S.zone || 'studio'; for (const k in Z) Z[k].forEach((l) => (l.visible = k === zone));
      const nt = S.night ?? 1; drawCity(nt); winL.intensity = nt > 0.5 ? 2.0 : 3.0; winL.color.set(nt > 0.5 ? '#7fa0ff' : '#fff4e0');
      const lp = S.lamp ?? nt; lampL.intensity = 5 * lp; shadeM.color.set(lp > 0.5 ? '#ffe2a0' : '#b8a888'); fillL.intensity = nt > 0.5 ? 0.9 : 1.6;
      SH.visible = S.shirt !== 0;
      bathL.intensity = zone === 'bath' ? 4.5 : 0;
      const gy = S.gayung ?? 1; if (gy > 0.5) { GY.rotation.order = 'YXZ'; GY.position.set(-0.15, 0.11, 0.15); GY.rotation.set(Math.PI / 2, 0.6, 0); } else { GY.position.set(-0.7, 0.81, -0.95); GY.rotation.set(0, 0.4, 0); }
      GL.visible = !!(S.glasses ?? 1); puddle.visible = (S.wet ?? 1) > 0.01; puddle.material.opacity = 0.7 * (S.wet ?? 1);
      if (zone === 'rs') { rsL.intensity = 4.2; rsL2.intensity = 1.2; rsL3.intensity = 1.0; drawEcg(S.ecg || { ph: f / 30, bpm: 72 }); }
    },
  };
}
