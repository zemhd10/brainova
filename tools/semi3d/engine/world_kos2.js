// Series "Hapus Objek" (LOCKED for part 1-2, 12 Des 2026). Kamar kos dua orang, palet oranye-cokelat hangat + cahaya putih lingkaran seleksi.
// ROOM at origin: floor x -3..3, z -2.5..2.6, ceiling y=2.7. Back wall z=-2.5 has a window (x -0.7..0.7, y 1.0..2.1) with an orange street lamp outside.
//   Intan's bed on the LEFT (x -2.95..-2.05, z -0.7..1.3, mattress top y≈0.5), nakas (night stand) at NK=(-2.5,0,-1.2) (top y 0.55).
//   Lusi's bed on the RIGHT (x 2.05..2.95, z -0.7..1.3), yellow-white checked blanket is drawn on Lusi's sleeper card (story).
//   Desk under the window-left at DK=(-1.15,0,-2.15) (top y 0.75): stacked dirty cups (state cups 0..1), laptop (state laptop 0/1, lapOn 0..1).
//   Wardrobe with mirror front at WR=(1.35,0,-2.2): mirror plane at z=MZ=-1.895 (x 0.95..1.75, y 0.35..1.95), faces +z.
// GATE at GT=(60,0,0) (morning): kos facade (cream, 2 floors) z=-3, iron gate tosca x -2.1..2.1 at z=0, gang z 0..6, wall + houses z=6.6,
//   grey matic motor parked across the gate at (GT.x+0.2, 0, 0.85) (state motor 0..1), electric pole at (GT.x+3.0, 0, 1.4) with DICARI poster (state poster 0/1).
// state: { zone:'room'|'gate', lamp 0..1 (ceiling lamp), night 0..1 (window: 1 = night + orange lamp), cups 0..1, phoneN 0..1 (phone on nakas glow),
//          laptop 0/1 (present), lapOn 0..1 (screen glow), motor 0..1, poster 0/1 }
import { makeKit } from './wkit.js';
export const NK = [-2.5, 0, -1.2], DK = [-1.15, 0, -2.15], WR = [1.35, 0, -2.2], MZ = -1.895, GT = [60, 0, 0];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(1212);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const wb = (w, h, d, x, y, z, m, par = W) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const L = (col, i, d, x, y, z) => { const l = new THREE.PointLight(col, i, d, 1.4); l.position.set(x, y, z); scene.add(l); return l; };
  const dark = toon({ color: '#2a2420' }), white = toon({ color: '#f4efe6' }), wood = toon({ color: '#8a5a3a' }), woodL = toon({ color: '#b88a5a' });
  // ---------- ROOM ----------
  const RO = new THREE.Group(); W.add(RO);
  flat(6, 5.1, toon({ map: K.tx(K.tiles('#d8b48a', '#cfa87e', 10, 12), 3, 2.5), color: '#e8c8a0' }), 0, 0, 0.05, RO);
  add(new THREE.PlaneGeometry(6, 5.1), toon({ color: '#efe2cc' }), 0, 2.7, 0.05, RO, { cast: false }).rotation.x = Math.PI / 2;
  const wM = toon({ map: K.tx(K.wall('#e8c49a', '#a8683a', 12, 34), 3, 1) });
  wb(0.1, 2.7, 5.1, -3.05, 1.35, 0.05, wM, RO); wb(0.1, 2.7, 5.1, 3.05, 1.35, 0.05, wM, RO); wb(6.2, 2.7, 0.1, 0, 1.35, 2.65, wM, RO);
  // back wall with window x -0.7..0.7, y 1.0..2.1
  wb(2.4, 2.7, 0.1, -1.9, 1.35, -2.55, wM, RO); wb(2.4, 2.7, 0.1, 1.9, 1.35, -2.55, wM, RO); wb(1.4, 1.0, 0.1, 0, 0.5, -2.55, wM, RO); wb(1.4, 0.6, 0.1, 0, 2.4, -2.55, wM, RO);
  const [wc, wg] = cv(256, 220); const winT = K.tx(wc); winT.wrapS = winT.wrapT = THREE.ClampToEdgeWrapping;
  const winM = new THREE.MeshBasicMaterial({ map: winT }); add(new THREE.PlaneGeometry(1.4, 1.1), winM, 0, 1.55, -2.62, RO, { cast: false, recv: false });
  let winK = -1; const drawWin = (n) => { const k = Math.round(n * 10) / 10; if (k === winK) return; winK = k;
    const sky = (a, b) => { const gr = wg.createLinearGradient(0, 0, 0, 220); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr; };
    wg.fillStyle = sky(k > 0.5 ? '#0e1430' : '#8ec4ee', k > 0.5 ? '#2a2a48' : '#f4e2c4'); wg.fillRect(0, 0, 256, 220);
    wg.fillStyle = k > 0.5 ? '#1a1a26' : '#9a8a7a'; wg.fillRect(0, 150, 256, 70); wg.fillStyle = k > 0.5 ? '#2a2630' : '#c8b8a0'; for (let i = 0; i < 5; i++) wg.fillRect(i * 56, 120 - (i % 2) * 20, 46, 100);
    if (k > 0.5) { const gr = wg.createRadialGradient(190, 70, 4, 190, 70, 90); gr.addColorStop(0, 'rgba(255,190,90,0.95)'); gr.addColorStop(1, 'rgba(255,150,60,0)'); wg.fillStyle = gr; wg.fillRect(0, 0, 256, 220); wg.fillStyle = '#ffd890'; wg.fillRect(176, 64, 30, 10); }
    wg.fillStyle = '#3a3030'; wg.fillRect(186, 74, 6, 146); winT.needsUpdate = true; };
  for (const x of [-0.7, 0, 0.7]) add(new THREE.BoxGeometry(0.06, 1.12, 0.08), white, x, 1.55, -2.5, RO); for (const y of [1.0, 2.1]) add(new THREE.BoxGeometry(1.46, 0.06, 0.1), white, 0, y, -2.5, RO);
  add(new THREE.BoxGeometry(1.5, 0.04, 0.2), white, 0, 0.98, -2.42, RO);
  add(new THREE.BoxGeometry(0.42, 1.3, 0.05), toon({ map: K.tx(K.curtainCanvas('#e89a4a'), 1, 1) }), -0.95, 1.5, -2.45, RO); add(new THREE.BoxGeometry(0.42, 1.3, 0.05), toon({ map: K.tx(K.curtainCanvas('#e89a4a'), 1, 1) }), 0.95, 1.5, -2.45, RO);
  // beds (single), Intan left / Lusi right
  const bed = (x, sheet, quilt) => { add(new THREE.BoxGeometry(0.9, 0.28, 2.0), wood, x, 0.14, 0.3, RO); add(new THREE.BoxGeometry(0.86, 0.16, 1.96), toon({ color: sheet }), x, 0.36, 0.3, RO);
    add(new THREE.BoxGeometry(0.92, 0.9, 0.08), wood, x, 0.45, -0.72, RO); add(new THREE.BoxGeometry(0.56, 0.1, 0.34), white, x, 0.49, -0.48, RO);
    if (quilt) add(new THREE.BoxGeometry(0.88, 0.05, 0.9), toon({ map: K.tx(quilt, 2, 2) }), x, 0.465, 0.8, RO); };
  bed(-2.5, '#f0e8dc', K.tiles('#c8603a', '#e8a070', 6, 4)); bed(2.5, '#f4efe4', null);
  // nakas + small lamp + Intan's phone glow
  add(new THREE.BoxGeometry(0.42, 0.55, 0.4), woodL, NK[0], 0.275, NK[2], RO); add(new THREE.BoxGeometry(0.44, 0.03, 0.42), wood, NK[0], 0.565, NK[2], RO);
  const phN = add(new THREE.BoxGeometry(0.08, 0.012, 0.15), toon({ color: '#9fe0c8' }), NK[0] + 0.05, 0.587, NK[2] + 0.05, RO, { cast: false });
  const phScrM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, toneMapped: false });
  const phScr = flat(0.065, 0.13, phScrM, NK[0] + 0.05, 0.595, NK[2] + 0.05, RO); phScr.userData.ndSkip = true;
  // desk + chair + cups + laptop + bin
  add(new THREE.BoxGeometry(1.1, 0.04, 0.55), woodL, DK[0], 0.75, DK[2], RO); for (const sx of [-0.5, 0.5]) add(new THREE.BoxGeometry(0.05, 0.73, 0.5), wood, DK[0] + sx, 0.365, DK[2], RO);
  add(new THREE.BoxGeometry(0.42, 0.05, 0.42), toon({ color: '#c0562e' }), DK[0], 0.45, DK[2] + 0.6, RO); for (const [a, b] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) add(new THREE.BoxGeometry(0.03, 0.45, 0.03), dark, DK[0] + a, 0.225, DK[2] + 0.6 + b, RO);
  add(new THREE.BoxGeometry(0.42, 0.45, 0.04), toon({ color: '#c0562e' }), DK[0], 0.7, DK[2] + 0.8, RO);
  const CU = new THREE.Group(); CU.position.set(DK[0] - 0.3, 0.77, DK[2] + 0.05); RO.add(CU);
  const cupM = [toon({ color: '#f4f0e8' }), toon({ color: '#7ab8d8' }), toon({ color: '#e8c44a' }), toon({ color: '#f4f0e8' }), toon({ color: '#d87a6a' })];
  [[0, 0, 0], [0.13, 0, 0.04], [-0.1, 0, 0.1], [0.05, 0.13, 0.04], [0.2, 0, -0.08]].forEach(([x, y, z], i) => { add(new THREE.CylinderGeometry(0.055, 0.045, 0.13, 14), cupM[i], x, y + 0.065, z, CU);
    add(new THREE.CylinderGeometry(0.047, 0.047, 0.01, 14), toon({ color: '#5a3a24' }), x, y + 0.11, z, CU, { cast: false }); });
  flat(0.2, 0.14, toon({ color: '#b8905a' }), 0.0, 0.005, 0.2, CU); // stain
  const LP = new THREE.Group(); LP.position.set(DK[0] + 0.25, 0.77, DK[2]); RO.add(LP);
  const lapG = toon({ color: '#9a9ea6' }); add(new THREE.BoxGeometry(0.42, 0.02, 0.29), lapG, 0, 0.01, 0.04, LP);
  const lid = new THREE.Group(); lid.position.set(0, 0.02, -0.1); lid.rotation.x = -0.25; LP.add(lid);
  add(new THREE.BoxGeometry(0.42, 0.28, 0.015), lapG, 0, 0.14, 0, lid);
  const lapScrM = new THREE.MeshBasicMaterial({ color: '#20242c', toneMapped: false }); add(new THREE.PlaneGeometry(0.38, 0.24), lapScrM, 0, 0.145, 0.009, lid, { cast: false });
  const [sc, sg] = cv(128, 128); sg.fillStyle = '#3a3aa8'; sg.beginPath(); sg.arc(64, 64, 34, 0, 7); sg.fill(); sg.strokeStyle = '#ffb84a'; sg.lineWidth = 9; sg.beginPath(); sg.ellipse(64, 64, 60, 16, -0.3, 0, 7); sg.stroke();
  const st = add(new THREE.PlaneGeometry(0.11, 0.11), decal(new THREE.MeshBasicMaterial({ map: K.tx(sc), transparent: true })), 0.08, 0.15, -0.009, lid, { cast: false }); st.rotation.y = Math.PI;
  add(new THREE.CylinderGeometry(0.13, 0.11, 0.32, 14), toon({ color: '#5a8a6a' }), DK[0] + 0.75, 0.16, DK[2] + 0.1, RO);
  // books shelf on left wall above Intan's bed
  add(new THREE.BoxGeometry(0.25, 0.03, 1.0), wood, -2.88, 1.55, 0.2, RO); for (let i = 0; i < 7; i++) add(new THREE.BoxGeometry(0.18, 0.22 + R() * 0.06, 0.06), toon({ color: ['#c0562e', '#3a6aa0', '#e8c44a', '#5a8a5a', '#8a4a6a'][i % 5] }), -2.86, 1.68, -0.15 + i * 0.1, RO);
  // poster on right wall above Lusi + clothes hooks
  const pp = add(new THREE.PlaneGeometry(0.55, 0.75), decal(toon({ map: K.tx((() => { const [c, g] = cv(128, 176); g.fillStyle = '#1e2240'; g.fillRect(0, 0, 128, 176); g.fillStyle = '#f6f6f0'; g.beginPath(); g.arc(64, 70, 34, 0, 7); g.fill(); g.fillStyle = '#1e2240'; g.beginPath(); g.arc(80, 60, 30, 0, 7); g.fill(); g.fillStyle = '#e8c44a'; for (const [x, y] of [[24, 30], [100, 130], [30, 140], [104, 24]]) g.fillRect(x, y, 5, 5); return c; })()) })), 2.995, 1.55, 0.3, RO, { cast: false }); pp.rotation.y = -Math.PI / 2;
  // wardrobe + mirror
  add(new THREE.BoxGeometry(1.15, 2.1, 0.55), toon({ color: '#a8724a' }), WR[0], 1.05, WR[2], RO);
  add(new THREE.BoxGeometry(0.92, 1.68, 0.02), toon({ color: '#6a4a30' }), WR[0], 1.15, WR[2] + 0.28, RO);
  const [mc, mg] = cv(128, 256); const mgr = mg.createLinearGradient(0, 0, 128, 256); mgr.addColorStop(0, '#d8e8f0'); mgr.addColorStop(0.5, '#a8bcc8'); mgr.addColorStop(1, '#8aa0b0'); mg.fillStyle = mgr; mg.fillRect(0, 0, 128, 256);
  mg.strokeStyle = 'rgba(255,255,255,0.6)'; mg.lineWidth = 8; for (const o of [40, 70]) { mg.beginPath(); mg.moveTo(o, 0); mg.lineTo(o - 40, 80); mg.stroke(); }
  const mirM = toon({ map: K.tx(mc), transparent: true, opacity: 0.92, depthWrite: false }); const mir = add(new THREE.PlaneGeometry(0.8, 1.6), mirM, WR[0], 1.15, MZ, RO, { cast: false }); mir.userData.ndSkip = true;
  add(new THREE.CylinderGeometry(0.015, 0.015, 0.12, 8), toon({ color: '#d8b860' }), WR[0] + 0.5, 1.1, WR[2] + 0.3, RO);
  // rug + ceiling lamp + door (front wall, behind cameras)
  flat(1.6, 1.2, toon({ map: K.tx(K.tiles('#c8603a', '#e8a070', 4, 9), 1, 1) }), 0, 0.006, 0.4, RO);
  const lampM = glow('#fff0d0'); add(new THREE.CylinderGeometry(0.22, 0.26, 0.08, 18), lampM, 0, 2.64, 0.2, RO, { cast: false });
  const lampL = L('#ffcf90', 6, 9, 0, 2.3, 0.3), winL = L('#ffa850', 2.2, 5, 0, 1.6, -2.1), phoneL = L('#e8fff4', 0, 2.6, NK[0] + 0.1, 0.9, NK[2] + 0.2), lapL = L('#e8f0ff', 0, 2.4, DK[0] + 0.25, 1.0, DK[2] + 0.4);
  const fillL = L('#ffb070', 1.0, 8, 0, 1.6, 2.0);
  // ---------- GATE / GANG ----------
  const GA = new THREE.Group(); GA.position.set(...GT); W.add(GA);
  flat(30, 7, toon({ map: K.tx(K.asphalt(41), 8, 2), color: '#b8b4ac' }), 0, 0, 3.2, GA);
  flat(30, 3.4, toon({ map: K.tx(K.tiles('#c8c0b0', '#bcb4a4', 6, 13), 8, 1) }), 0, 0, -1.6, GA); // kos front yard
  const facM = toon({ map: K.tx(K.wall('#f0e0c0', '#c88a5a', 51, 40), 4, 2) });
  wb(12, 6, 0.2, 0, 3, -3.4, facM, GA);
  for (const x of [-3.2, 0.2, 3.6]) for (const y of [1.6, 4.4]) { add(new THREE.BoxGeometry(1.1, 1.0, 0.06), toon({ color: '#5a4a3a' }), x, y, -3.28, GA); add(new THREE.PlaneGeometry(0.95, 0.85), toon({ color: y > 3 ? '#a8c8d8' : '#8ab0c0' }), x, y, -3.24, GA, { cast: false }); }
  add(new THREE.BoxGeometry(12.2, 0.2, 0.8), toon({ color: '#b8603a' }), 0, 3.05, -3.0, GA); // canopy
  const sign = add(new THREE.PlaneGeometry(1.8, 0.45), decal(K.textMat('KOS PUTRI', 600, 150, '#f4efe0', '#a8483a', 'bold 96px sans-serif', '#a8483a')), 0.2, 2.55, -3.28, GA, { cast: false });
  // fence walls + pillars + gate (tosca)
  const tosca = toon({ color: '#1fa89a' }), toscaD = toon({ color: '#14786e' }), pil = toon({ map: K.tx(K.wall('#e8dcc4', '#b8a888', 7, 50), 1, 1) });
  wb(4.5, 1.5, 0.22, -4.6, 0.75, 0, pil, GA); wb(4.5, 1.5, 0.22, 4.6, 0.75, 0, pil, GA);
  for (const x of [-2.25, 2.25]) { wb(0.38, 1.9, 0.38, x, 0.95, 0, pil, GA); add(new THREE.BoxGeometry(0.46, 0.08, 0.46), toon({ color: '#c8b898' }), x, 1.94, 0, GA); }
  for (const x0 of [-2.05, 0.03]) { add(new THREE.BoxGeometry(2.02, 0.07, 0.06), toscaD, x0 + 1.01, 1.6, 0, GA); add(new THREE.BoxGeometry(2.02, 0.07, 0.06), toscaD, x0 + 1.01, 0.12, 0, GA); add(new THREE.BoxGeometry(2.02, 0.05, 0.05), toscaD, x0 + 1.01, 0.9, 0, GA);
    for (let i = 0; i <= 12; i++) add(new THREE.BoxGeometry(0.035, 1.5, 0.035), tosca, x0 + 0.02 + i * 0.165, 0.86, 0, GA, { cast: i % 3 === 0 }); }
  add(new THREE.BoxGeometry(0.06, 0.14, 0.1), toon({ color: '#c8a040' }), 0.0, 0.95, 0.06, GA); // latch
  // motor (grey matic) parked across the gate
  const MO = new THREE.Group(); MO.position.set(0.2, 0, 0.85); GA.add(MO);
  const grey = toon({ color: '#9aa0a8' }), greyD = toon({ color: '#5a6068' }), blk = toon({ color: '#1e2026' });
  for (const x of [-0.62, 0.62]) { const w = add(new THREE.TorusGeometry(0.2, 0.07, 10, 22), blk, x, 0.27, 0, MO); add(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 14), toon({ color: '#c8ccd2' }), x, 0.27, 0, MO).rotation.x = Math.PI / 2; }
  add(new THREE.BoxGeometry(0.9, 0.32, 0.36), grey, 0.12, 0.5, 0, MO); add(new THREE.BoxGeometry(0.7, 0.1, 0.32), blk, 0.18, 0.72, 0, MO);
  add(new THREE.BoxGeometry(0.38, 0.12, 0.3), greyD, -0.32, 0.33, 0, MO); add(new THREE.BoxGeometry(0.18, 0.7, 0.3), grey, -0.52, 0.62, 0, MO).rotation.z = -0.25;
  add(new THREE.CylinderGeometry(0.02, 0.02, 0.6, 8), blk, -0.6, 1.0, 0, MO).rotation.x = Math.PI / 2; add(new THREE.BoxGeometry(0.1, 0.1, 0.16), glow('#fff6d0'), -0.66, 0.88, 0, MO, { cast: false });
  add(new THREE.BoxGeometry(0.3, 0.05, 0.12), toon({ color: '#d8d8d0' }), 0.62, 0.55, 0.19, MO, { cast: false }); // plate
  // gang opposite: wall + houses + plants
  wb(30, 1.8, 0.2, 0, 0.9, 6.8, toon({ map: K.tx(K.wall('#d8c8a8', '#9a8a6a', 61, 40), 8, 1) }), GA);
  for (let i = 0; i < 5; i++) { const x = -10 + i * 5; add(new THREE.BoxGeometry(4.2, 3.2, 3), toon({ color: ['#e8b48a', '#c8d8b8', '#f0d8a0', '#b8c8d8', '#e8c0b0'][i] }), x, 1.6, 8.6, GA); const rf = add(new THREE.ConeGeometry(3.2, 1.2, 4), toon({ color: '#a84a3a' }), x, 3.8, 8.6, GA); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, 0.7); }
  K.plant(-3.0, -0.6, 1.1, GA); K.plant(3.4, -0.6, 1.1, GA); K.plant(-6.0, 6.2, 1.3, GA);
  // electric pole + poster
  add(new THREE.CylinderGeometry(0.1, 0.13, 7, 10), toon({ color: '#8a8a84' }), 3.0, 3.5, 1.4, GA); add(new THREE.BoxGeometry(1.2, 0.08, 0.08), toon({ color: '#6a6a64' }), 3.0, 6.5, 1.4, GA);
  for (const dz of [-1, 1]) { const w = add(new THREE.CylinderGeometry(0.012, 0.012, 30, 4), blk, 3.0, 6.3, 1.4 + dz * 0.4, GA, { cast: false }); w.rotation.x = Math.PI / 2; w.rotation.z = 0; w.position.x = 3.0; w.rotation.set(0, 0, Math.PI / 2); }
  const [pc, pg] = cv(300, 420); pg.fillStyle = '#f6f2e4'; pg.fillRect(0, 0, 300, 420); pg.fillStyle = '#c0281e'; pg.font = 'bold 64px sans-serif'; pg.textAlign = 'center'; pg.fillText('DICARI', 150, 80);
  pg.fillStyle = '#9aa0a8'; pg.fillRect(60, 120, 180, 110); pg.fillStyle = '#1e2026'; pg.beginPath(); pg.arc(95, 225, 26, 0, 7); pg.arc(205, 225, 26, 0, 7); pg.fill();
  pg.fillStyle = '#2a2a30'; pg.font = 'bold 34px sans-serif'; pg.fillText('MOTOR HILANG', 150, 300); pg.font = '26px sans-serif'; pg.fillText('matic abu-abu', 150, 345); pg.fillText('depan kos putri', 150, 380);
  const post = add(new THREE.PlaneGeometry(0.34, 0.48), decal(toon({ map: K.tx(pc) })), 3.0, 1.55, 1.535, GA, { cast: false });
  const sunL = L('#fff0d0', 0, 30, GT[0] + 2, 6, 5);
  const Z = { room: [lampL, winL, phoneL, lapL, fillL], gate: [sunL] };
  return {
    state(S, f) {
      const zone = S.zone || 'room'; const on = new Set(Z[zone] || []); for (const k in Z) Z[k].forEach((l) => (l.visible = on.has(l)));
      const lp = S.lamp ?? 1; lampL.intensity = 6 * lp; lampM.color.set(lp > 0.5 ? '#fff0d0' : '#6a5a48'); fillL.intensity = 0.4 + 0.8 * lp;
      const nt = S.night ?? 1; drawWin(nt); winL.intensity = nt > 0.5 ? 2.6 : 0.8; winL.color.set(nt > 0.5 ? '#ffa850' : '#fff0d8');
      const c = S.cups ?? 1; CU.visible = c > 0.01; CU.scale.setScalar(Math.max(0.001, c));
      const pn = S.phoneN || 0; phScrM.opacity = pn; phoneL.intensity = 2.4 * pn; phN.visible = S.phoneOnNakas !== 0;
      LP.visible = !!S.laptop; const lo = S.lapOn || 0; lapScrM.color.setRGB(0.13 + 0.8 * lo, 0.14 + 0.82 * lo, 0.17 + 0.83 * lo); lapL.intensity = 2.2 * lo;
      const m = S.motor ?? 1; MO.visible = m > 0.01; MO.scale.setScalar(Math.max(0.001, m));
      post.visible = !!S.poster; sunL.intensity = zone === 'gate' ? 1.5 : 0;
    },
  };
}
