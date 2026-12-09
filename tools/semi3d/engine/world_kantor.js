// Series "Jangan Matikan Komputer Anda" (LOCKED for part 1-2, 10 Des 2026). Kantor open-space lantai 9, malam, layar biru dingin.
// OFFICE at origin: floor x -6..6, z -5..5, ceiling y=3. Back wall z=-5 = big window band (city lights, ground at y=-30).
//   Desks in 3 rows z = ROWS[r] (-2.8, -0.4, 2.0), columns x = COLS[c] (-4.2, -1.4, 1.4, 4.2); monitors face +z (screen centre y=1.06, z = row-0.2).
//   Gendis' desk GD = (1.4, 0, -0.4): warm desk lamp, coffee cup, power strip + plugs on the floor at (1.65, 0, -0.55).
//   Left wall x=-6: wall clock (23:00) at (-5.97, 2.2, -1). Front wall z=5 with opening x 2.75..5.25 to the corridor.
// CORRIDOR along +z: x 2.75..5.25, z 5..25, ceiling 2.8. Stair door "TANGGA DARURAT" on west wall at z=9 (faces +x),
//   lift on east wall at z=12.5 (button panel z=13.35), evacuation map on west wall z=15.5 (y 1.5), EXIT door on end wall z=25 + green sign.
// LOBBY at LB=(-60,0,0): marble security desk (front face z=-0.65, top y=1.05), Pak Harun stands behind at z≈-1.6; back wall z=-4 sign; glass front z=5.
// KOS (Gendis' room) at KS=(60,0,0): 3.6x3.6, low folding table + laptop at (60, 0, -0.9), mattress on the right.
// state: { zone:'office'|'lobby'|'kos', scr:{mode,pct,ang,snooze,hl,cur,press}, stair 0..1 (1 = wall), liftBtn 0..1 (1 = gone),
//          exits 3..1 (evac map), exitGlow 0..1, exitDoor 0..1 (1 = wall), neon 0..1 (office ceiling lights), corrNeon 0..1, lamp 0/1 (desk lamp),
//          lobbyLit 0..1, laptop 0..1 (hover on Nanti) }
import { makeKit } from './wkit.js';
import { drawScreen, evacMap, clockFace } from './props_kompu.js';
export const ROWS = [-2.8, -0.4, 2.0], COLS = [-4.2, -1.4, 1.4, 4.2], GD = [1.4, 0, -0.4], LB = [-60, 0, 0], KS = [60, 0, 0], CX = 4.0;
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(910);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const fadeM = (m) => { decal(m); m.transparent = true; m.depthWrite = false; return m; };
  const wallM = toon({ map: K.tx(K.wall('#c8d0dc', '#8a94a6', 21, 30), 3, 1) });
  const carpet = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#5a6070'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${R() > 0.5 ? 255 : 0},${R() > 0.5 ? 255 : 0},255,${R() * 0.06})`; g.fillRect(R() * 256, R() * 256, 2, 2); } g.strokeStyle = 'rgba(20,24,34,.35)'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.moveTo(0, i * 64); g.lineTo(256, i * 64); g.stroke(); } return c; })();
  const white = toon({ color: '#eef0f4' }), dark = toon({ color: '#20222a' }), steel = toon({ color: '#9aa2ae' });
  const wb = (w, h, d, x, y, z, m = wallM, par = W) => add(tbox(w, h, d, 2), m, x, y, z, par);
  // ---------- SCREEN TEXTURE (shared by every monitor) ----------
  const [sC, sG] = cv(1024, 640); const sT = K.tx(sC); sT.wrapS = sT.wrapT = THREE.ClampToEdgeWrapping; sT.colorSpace = THREE.SRGBColorSpace; let sKey = '';
  const scrMat = new THREE.MeshBasicMaterial({ map: sT, toneMapped: false });
  const drawS = (S) => { const k = JSON.stringify(S); if (k === sKey) return; sKey = k; sG.setTransform(1, 0, 0, 1, 0, 0); drawScreen(sG, 1024, 640, S); sT.needsUpdate = true; };
  drawS({ mode: 'warn', pct: 1, ang: 0 });
  // ---------- OFFICE ----------
  const O = new THREE.Group(); W.add(O);
  flat(12, 10, toon({ map: K.tx(carpet, 6, 5) }), 0, 0, 0, O);
  add(new THREE.PlaneGeometry(12, 10), toon({ color: '#d8dce4' }), 0, 3, 0, O, { cast: false }).rotation.x = Math.PI / 2;
  wb(0.1, 3, 10, -6.05, 1.5, 0, wallM, O); wb(0.1, 3, 10, 6.05, 1.5, 0, wallM, O);
  wb(8.75, 3, 0.1, -1.625, 1.5, 5.05, wallM, O); wb(0.75, 3, 0.1, 5.625, 1.5, 5.05, wallM, O); wb(2.5, 0.6, 0.1, CX, 2.7, 5.05, wallM, O);
  // window wall: sill + header + mullions, glass band
  wb(12, 0.85, 0.12, 0, 0.425, -5.05, wallM, O); wb(12, 0.25, 0.12, 0, 2.875, -5.05, wallM, O);
  for (let x = -6; x <= 6; x += 2) add(new THREE.BoxGeometry(0.08, 1.9, 0.1), dark, x, 1.8, -5.02, O);
  const glass = new THREE.MeshBasicMaterial({ color: '#7a9ac8', transparent: true, opacity: 0.12, depthWrite: false });
  add(new THREE.PlaneGeometry(12, 1.9), glass, 0, 1.8, -5.0, O, { cast: false }).userData.ndSkip = true;
  // city outside (ground far below at y=-30)
  const winTex = (seed, lit) => { const [c, g] = cv(128, 256), r = P.rng(seed); g.fillStyle = '#1a2036'; g.fillRect(0, 0, 128, 256);
    for (let y = 8; y < 256; y += 16) for (let x = 6; x < 128; x += 14) { g.fillStyle = r() < lit ? (r() < 0.7 ? '#ffd88a' : '#bfe0ff') : '#28304a'; g.fillRect(x, y, 8, 9); } return c; };
  const bm = [0, 1, 2, 3].map((i) => new THREE.MeshBasicMaterial({ map: K.tx(winTex(30 + i, 0.32), 2, 3) }));
  for (let i = 0; i < 22; i++) { const x = -60 + i * 5.6 + R() * 2, z = -16 - R() * 40, h = 20 + R() * 45, w = 4 + R() * 4;
    if (Math.abs(x) > 44) continue; const b = add(new THREE.BoxGeometry(w, h, w), bm[i % 4], x, -30 + h / 2, z, W, { cast: false, recv: false }); b.userData.ndSkip = true; }
  flat(120, 80, new THREE.MeshBasicMaterial({ color: '#0c1020' }), 0, -30, -50).userData.ndSkip = true;
  // ceiling neon panels (office)
  const neonM = glow('#dfe8ff'), neonOff = toon({ color: '#b8bec8' }); const neons = [];
  for (const x of [-3, 0, 3]) for (const z of [-2.8, -0.4, 2.0]) neons.push(add(new THREE.BoxGeometry(1.2, 0.04, 0.5), neonOff, x, 2.97, z, O, { cast: false }));
  // desks
  const chairM = toon({ color: '#2a2c34' }), partM = toon({ color: '#6a7a92' }), deskM = toon({ color: '#f2f2ee' });
  for (const z of ROWS) for (const x of COLS) {
    add(new THREE.BoxGeometry(1.3, 0.04, 0.75), deskM, x, 0.74, z, O);
    for (const sx of [-0.6, 0.6]) add(new THREE.BoxGeometry(0.04, 0.72, 0.7), steel, x + sx, 0.36, z, O);
    add(new THREE.BoxGeometry(1.32, 1.12, 0.05), partM, x, 0.56, z - 0.42, O);
    add(new THREE.BoxGeometry(0.06, 0.2, 0.06), dark, x, 0.86, z - 0.2, O);
    add(new THREE.BoxGeometry(0.66, 0.41, 0.035), dark, x, 1.06, z - 0.2, O);
    add(new THREE.PlaneGeometry(0.6, 0.355), scrMat, x, 1.06, z - 0.2 + 0.0185, O, { cast: false });
    add(new THREE.BoxGeometry(0.42, 0.02, 0.14), toon({ color: '#3a3e48' }), x, 0.77, z + 0.1, O, { cast: false });
    const cz = z + 0.62; add(new THREE.BoxGeometry(0.5, 0.07, 0.48), chairM, x, 0.48, cz, O); add(new THREE.BoxGeometry(0.48, 0.55, 0.05), chairM, x, 0.82, cz + 0.24, O).rotation.x = 0.1;
    add(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 6), steel, x, 0.24, cz, O); add(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 10), dark, x, 0.03, cz, O, { cast: false });
  }
  // Gendis' desk extras: lamp, cup, power strip with plugs
  const [gx, , gz] = GD;
  add(new THREE.CylinderGeometry(0.08, 0.1, 0.03, 12), dark, gx + 0.48, 0.775, gz - 0.15, O); add(new THREE.CylinderGeometry(0.012, 0.012, 0.38, 6), dark, gx + 0.48, 0.96, gz - 0.15, O);
  const lampHead = add(new THREE.ConeGeometry(0.09, 0.12, 14, 1, true), toon({ color: '#e8b040', side: THREE.DoubleSide }), gx + 0.42, 1.14, gz - 0.12, O, { cast: false }); lampHead.rotation.z = 0.6;
  const bulb = add(new THREE.SphereGeometry(0.035, 10, 8), glow('#fff2c8'), gx + 0.40, 1.1, gz - 0.11, O, { cast: false });
  add(new THREE.CylinderGeometry(0.04, 0.035, 0.11, 12), toon({ color: '#f4efe4' }), gx - 0.42, 0.815, gz + 0.12, O);
  add(new THREE.BoxGeometry(0.4, 0.05, 0.1), white, gx + 0.25, 0.025, gz - 0.25, O);
  for (let i = 0; i < 3; i++) { add(new THREE.BoxGeometry(0.06, 0.06, 0.06), dark, gx + 0.12 + i * 0.12, 0.07, gz - 0.25, O); add(new THREE.CylinderGeometry(0.008, 0.008, 0.8, 4), dark, gx + 0.12 + i * 0.12, 0.42, gz - 0.33, O, { cast: false }); }
  // wall clock + plant + printer + whiteboard
  const [cC, cG] = cv(256, 256); clockFace(cG, 256, 256, 23, 0); const clk = add(new THREE.CircleGeometry(0.32, 28), decal(toon({ map: K.tx(cC) })), -5.99, 2.2, -1, O, { cast: false }); clk.rotation.y = Math.PI / 2;
  K.plant(-5.4, 4.3, 1.4, O); K.plant(5.4, -4.4, 1.4, O);
  add(new THREE.BoxGeometry(0.7, 0.9, 0.6), toon({ color: '#d8dce2' }), -5.4, 0.45, 2.6, O);
  add(new THREE.PlaneGeometry(2.4, 1.1), decal(toon({ color: '#f8f8f6' })), -5.99, 1.6, 1.8, O, { cast: false }).rotation.y = Math.PI / 2;
  // office lights (blue screen glow + desk lamp + ceiling fill)
  const L = (col, i, d, x, y, z) => { const l = new THREE.PointLight(col, i, d, 1.3); l.position.set(x, y, z); scene.add(l); return l; };
  const offL = [L('#5a9cff', 5, 9, -2.8, 1.4, 0.4), L('#5a9cff', 5, 9, 2.8, 1.4, -1.6)];
  const lampL = L('#ffcf88', 4, 4.5, gx + 0.3, 1.25, gz + 0.15);
  const ceilL = L('#eef3ff', 0, 14, 0, 2.6, 0);
  // ---------- CORRIDOR ----------
  const CO = new THREE.Group(); W.add(CO);
  const vinyl = toon({ map: K.tx(K.tiles('#a8aeb8', '#9aa0aa', 4, 77), 1.25, 10) });
  flat(2.5, 20, vinyl, CX, 0, 15, CO);
  add(new THREE.PlaneGeometry(2.5, 20), toon({ color: '#c8ccd4' }), CX, 2.8, 15, CO, { cast: false }).rotation.x = Math.PI / 2;
  wb(0.1, 2.8, 20, 2.7, 1.4, 15, wallM, CO); wb(0.1, 2.8, 20, 5.3, 1.4, 15, wallM, CO); wb(2.5, 2.8, 0.1, CX, 1.4, 25.05, wallM, CO);
  add(new THREE.BoxGeometry(2.5, 0.2, 0.1), wallM, CX, 2.9, 5.05, CO);
  const corrNeons = []; for (let z = 7; z < 25; z += 2.5) corrNeons.push(add(new THREE.BoxGeometry(0.18, 0.04, 1.2), neonOff, CX, 2.77, z, CO, { cast: false }));
  // stair door (west wall, faces +x)
  const doorTex = (label, col) => { const [c, g] = cv(256, 512); g.fillStyle = col; g.fillRect(0, 0, 256, 512); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 502);
    g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(30, 40, 196, 180); g.fillStyle = '#c8ccd2'; g.fillRect(190, 250, 46, 16); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(30, 300, 196, 4);
    if (label) { g.fillStyle = '#18a84a'; g.fillRect(40, 70, 176, 70); g.fillStyle = '#fff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText(label, 128, 116); } return c; };
  const stairM = fadeM(toon({ map: K.tx(doorTex('DARURAT', '#b8603a')) }));
  const stairD = add(new THREE.PlaneGeometry(1.0, 2.1), stairM, 2.757, 1.05, 9, CO, { cast: false }); stairD.rotation.y = Math.PI / 2;
  const stairSM = fadeM(K.textMat('TANGGA DARURAT', 512, 96, '#18a84a', '#ffffff', 'bold 52px sans-serif'));
  const stairS = add(new THREE.PlaneGeometry(1.1, 0.2), stairSM, 2.757, 2.3, 9, CO, { cast: false }); stairS.rotation.y = Math.PI / 2;
  // lift (east wall, faces -x)
  const liftM = toon({ map: K.tx((() => { const [c, g] = cv(256, 512); g.fillStyle = '#b8c0cc'; g.fillRect(0, 0, 256, 512); g.fillStyle = 'rgba(255,255,255,.25)'; for (let x = 0; x < 256; x += 22) g.fillRect(x, 0, 6, 512); g.fillStyle = '#4a5260'; g.fillRect(124, 0, 8, 512); return c; })()) });
  const liftD = add(new THREE.PlaneGeometry(1.2, 2.15), decal(liftM), 5.243, 1.075, 12.5, CO, { cast: false }); liftD.rotation.y = -Math.PI / 2;
  add(new THREE.BoxGeometry(0.06, 2.3, 0.08), steel, 5.22, 1.15, 11.86, CO); add(new THREE.BoxGeometry(0.06, 2.3, 0.08), steel, 5.22, 1.15, 13.14, CO); add(new THREE.BoxGeometry(0.06, 0.1, 1.36), steel, 5.22, 2.27, 12.5, CO);
  const btnM = fadeM(toon({ map: K.tx((() => { const [c, g] = cv(128, 256); g.fillStyle = '#c8ced8'; g.fillRect(0, 0, 128, 256); g.strokeStyle = '#6a7280'; g.lineWidth = 6; g.strokeRect(3, 3, 122, 250);
    for (const [y, t] of [[80, '▲'], [170, '▼']]) { g.fillStyle = '#2a2e38'; g.beginPath(); g.arc(64, y, 34, 0, 7); g.fill(); g.fillStyle = '#ffd86a'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText(t, 64, y + 14); } return c; })()) }));
  const btn = add(new THREE.PlaneGeometry(0.16, 0.32), btnM, 5.243, 1.2, 13.42, CO, { cast: false }); btn.rotation.y = -Math.PI / 2;
  const liftNum = add(new THREE.PlaneGeometry(0.3, 0.14), decal(K.textMat('9', 128, 64, '#101418', '#ff6a3a', 'bold 48px monospace', true)), 5.243, 2.45, 12.5, CO, { cast: false }); liftNum.rotation.y = -Math.PI / 2;
  // evacuation map (west wall)
  const [mC, mG] = cv(1024, 768); const mT = K.tx(mC); mT.wrapS = mT.wrapT = THREE.ClampToEdgeWrapping; let mKey = '';
  const drawMap = (ex, bl) => { const k = ex.toFixed(2) + bl.toFixed(2); if (k === mKey) return; mKey = k; mG.setTransform(1, 0, 0, 1, 0, 0); evacMap(mG, 1024, 768, ex, bl); mT.needsUpdate = true; };
  drawMap(3, 1);
  add(new THREE.BoxGeometry(0.04, 0.72, 0.96), dark, 2.77, 1.5, 15.5, CO);
  const mapP = add(new THREE.PlaneGeometry(0.9, 0.675), new THREE.MeshBasicMaterial({ map: mT, color: '#c8ccd8' }), 2.792, 1.5, 15.5, CO, { cast: false }); mapP.rotation.y = Math.PI / 2;
  // exit door + sign (end wall z=25, faces -z)
  const exitDM = fadeM(toon({ map: K.tx(doorTex('', '#7a8494')) }));
  const exitD = add(new THREE.PlaneGeometry(1.1, 2.15), exitDM, CX, 1.075, 24.994, CO, { cast: false }); exitD.rotation.y = Math.PI;
  const exitSM = new THREE.MeshBasicMaterial({ map: K.tx(K.textCanvas('EXIT ➜', 256, 96, '#0e8a3a', '#eaffea', 'bold 62px sans-serif')), toneMapped: false });
  const exitS = add(new THREE.BoxGeometry(0.62, 0.22, 0.06), exitSM, CX, 2.42, 24.96, CO, { cast: false });
  const corrL = [L('#d8e4ff', 3, 9, CX, 2.4, 9), L('#d8e4ff', 3, 9, CX, 2.4, 16)];
  const exitL = L('#3aff7a', 3, 7, CX, 2.2, 24.2);
  // ---------- LOBBY ----------
  const LO = new THREE.Group(); LO.position.set(...LB); W.add(LO);
  const marble = toon({ map: K.tx((() => { const [c, g] = cv(256, 256); g.fillStyle = '#e8e4dc'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(120,110,100,.25)'; g.lineWidth = 2; for (let i = 0; i < 14; i++) { g.beginPath(); let x = R() * 256, y = R() * 256; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += R() * 50 - 25; y += R() * 50 - 25; g.lineTo(x, y); } g.stroke(); } return c; })(), 4, 4) });
  flat(16, 12, marble, 0, 0, 0.5, LO);
  add(new THREE.PlaneGeometry(16, 12), toon({ color: '#f2efe8' }), 0, 4, 0.5, LO, { cast: false }).rotation.x = Math.PI / 2;
  const lwM = toon({ map: K.tx(K.wall('#ece2d0', '#b8a888', 4, 20), 4, 2) });
  wb(16, 4, 0.1, 0, 2, -5.55, lwM, LO); wb(0.1, 4, 12, -8.05, 2, 0.5, lwM, LO); wb(0.1, 4, 12, 8.05, 2, 0.5, lwM, LO);
  const dkM = toon({ color: '#3a3e48' }), dtop = toon({ color: '#d8d0c4' });
  add(new THREE.BoxGeometry(3.0, 1.0, 0.7), marble, 0, 0.5, -1.0, LO); add(new THREE.BoxGeometry(3.1, 0.05, 0.8), dkM, 0, 1.025, -1.0, LO);
  add(new THREE.BoxGeometry(0.45, 0.3, 0.04), dark, 0.9, 1.2, -1.05, LO); add(new THREE.PlaneGeometry(0.4, 0.25), new THREE.MeshBasicMaterial({ color: '#4a6a8a' }), 0.9, 1.2, -1.028, LO, { cast: false }).rotation.y = Math.PI;
  add(new THREE.PlaneGeometry(4.2, 0.6), decal(K.textMat('MENARA SENTOSA', 1260, 180, null, '#2a3a5a', 'bold 130px serif')), 0, 3.0, -5.49, LO, { cast: false });
  add(new THREE.PlaneGeometry(1.0, 0.25), decal(K.textMat('SECURITY', 400, 100, '#24305a', '#ffffff', 'bold 60px sans-serif')), 0, 0.75, -0.645, LO, { cast: false });
  for (const x of [-5, -3.4]) { const d = add(new THREE.PlaneGeometry(1.2, 2.3), decal(liftM), x, 1.15, -5.49, LO, { cast: false }); }
  K.plant(5.5, -4.6, 1.6, LO); K.plant(-6.8, -4.6, 1.6, LO); K.plant(6.8, 3.5, 1.6, LO);
  const lglass = new THREE.MeshBasicMaterial({ color: '#8aa8c8', transparent: true, opacity: 0.16, depthWrite: false });
  add(new THREE.PlaneGeometry(16, 3.6), lglass, 0, 1.8, 6.4, LO, { cast: false }).userData.ndSkip = true;
  for (let x = -8; x <= 8; x += 2) add(new THREE.BoxGeometry(0.08, 3.6, 0.08), dkM, x, 1.8, 6.4, LO);
  const lobL = [L('#fff4e0', 3, 16, LB[0] - 3, 3.4, 0), L('#fff4e0', 3, 16, LB[0] + 3, 3.4, 0)];
  const lobPanels = []; for (const x of [-4, 0, 4]) for (const z of [-2.5, 1.5]) lobPanels.push(add(new THREE.BoxGeometry(1.4, 0.04, 1.4), neonOff, x, 3.97, z, LO, { cast: false }));
  // ---------- KOS ----------
  const KO = new THREE.Group(); KO.position.set(...KS); W.add(KO);
  flat(3.6, 3.6, toon({ map: K.tx(K.tiles('#e8dcc8', '#dccfb8', 6, 41), 2, 2) }), 0, 0, 0, KO);
  const kwM = toon({ map: K.tx(K.wall('#f2d8d0', '#d8b0a8', 9, 26), 2, 1) });
  wb(3.6, 2.8, 0.1, 0, 1.4, -1.85, kwM, KO); wb(0.1, 2.8, 3.6, -1.85, 1.4, 0, kwM, KO); wb(0.1, 2.8, 3.6, 1.85, 1.4, 0, kwM, KO);
  add(new THREE.PlaneGeometry(3.6, 3.6), toon({ color: '#f4ece4' }), 0, 2.8, 0, KO, { cast: false }).rotation.x = Math.PI / 2;
  add(new THREE.BoxGeometry(1.0, 0.03, 0.55), toon({ color: '#c89a6a' }), 0, 0.32, -0.9, KO); for (const sx of [-0.42, 0.42]) add(new THREE.BoxGeometry(0.04, 0.3, 0.45), dark, sx, 0.15, -0.9, KO);
  add(new THREE.BoxGeometry(0.42, 0.02, 0.28), toon({ color: '#5a5e68' }), 0, 0.345, -0.85, KO);
  const [lC, lG] = cv(256, 160); lG.fillStyle = '#f0a87a'; lG.fillRect(0, 0, 256, 160); lG.fillStyle = '#ffffff'; lG.fillRect(120, 90, 120, 56); lG.fillStyle = '#1b6be0'; lG.fillRect(130, 124, 44, 14); lG.fillStyle = '#c8ccd4'; lG.fillRect(186, 124, 44, 14);
  const lap = add(new THREE.BoxGeometry(0.42, 0.27, 0.015), toon({ color: '#5a5e68' }), 0, 0.48, -1.0, KO); lap.rotation.x = -0.25;
  const lapS = add(new THREE.PlaneGeometry(0.38, 0.23), new THREE.MeshBasicMaterial({ map: K.tx(lC), toneMapped: false }), 0, 0.48, -0.991, KO, { cast: false }); lapS.rotation.x = -0.25;
  add(new THREE.BoxGeometry(1.0, 0.18, 2.0), toon({ color: '#9ab8d8' }), 1.2, 0.09, 0.4, KO); add(new THREE.BoxGeometry(0.6, 0.1, 0.35), white, 1.2, 0.23, -0.4, KO);
  add(new THREE.PlaneGeometry(0.6, 0.8), decal(toon({ map: K.tx(K.textCanvas('KERJA\nKERAS!', 256, 340, '#3a6ab0', '#ffe14a', 'bold 64px sans-serif')) })), -0.9, 1.7, -1.79, KO, { cast: false });
  add(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ color: '#1a2448' }), 0.8, 1.6, -1.79, KO, { cast: false });
  const kosL = L('#ffd8a0', 0, 7, KS[0], 2.3, 0.3);
  // zones
  const Z = { office: [...offL, lampL, ceilL, ...corrL, exitL], lobby: lobL, kos: [kosL] };
  return {
    state(S, f) {
      const zone = S.zone || 'office';
      for (const k in Z) Z[k].forEach((l) => (l.visible = k === zone));
      drawS(S.scr || { mode: 'warn', pct: 1, ang: f * 0.08 });
      const st = S.stair || 0; stairM.opacity = 1 - st; stairSM.opacity = 1 - st; stairD.visible = stairS.visible = st < 0.995;
      const lb = S.liftBtn || 0; btnM.opacity = 1 - lb; btn.visible = lb < 0.995;
      drawMap(S.exits ?? 3, S.exitBlink ?? 1);
      const eg = S.exitGlow ?? 1; exitSM.color.setScalar(0.25 + 0.75 * eg); exitL.intensity = 3 * eg;
      const ed = S.exitDoor || 0; exitDM.opacity = 1 - ed; exitD.visible = ed < 0.995;
      const n = S.neon || 0; neons.forEach((m) => (m.material = n > 0.5 ? neonM : neonOff)); ceilL.intensity = 9 * n;
      offL.forEach((l) => (l.intensity = 5 * (1 - 0.4 * n)));
      const cn = S.corrNeon ?? 0.6; corrNeons.forEach((m, i) => (m.material = (i % 3 !== 1 && cn > 0.3) || cn > 0.9 ? neonM : neonOff)); corrL.forEach((l) => (l.intensity = 1 + 4 * cn));
      lampL.intensity = S.lamp === 0 ? 0 : 4; bulb.visible = S.lamp !== 0;
      const ll = S.lobbyLit ?? 1; lobL.forEach((l) => (l.intensity = 1.2 + 2.6 * ll)); lobPanels.forEach((m) => (m.material = ll > 0.5 ? neonM : neonOff));
      kosL.intensity = 5;
    },
  };
}
