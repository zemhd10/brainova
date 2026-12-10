// Series "Driver Menuju Lokasi Anda" (LOCKED for part 1-2, 11 Des 2026). Apartemen lantai 17, jam 2 pagi. Palet hijau aplikasi + cahaya HP di kamar gelap.
// ROOM (unit 1708) at origin: floor x -2.5..2.5, z -2.5..2.5, ceiling y=2.7. Back wall z=-2.5 has a glass sliding door to the balcony (x -1.6..0.6).
//   Bed along the left wall (x -2.45..-0.95, z 0.3..2.3, top y≈0.5). Desk back-right (x≈1.8, z≈-2.1). Unit door on the RIGHT wall x=2.5, centre z=DZ=1.3
//   (inside face x=2.47, faces -x): deadbolt + chain (state chain 0..1), light gap under the door + two foot shadows (state feet 0..1).
// BALCONY: z -2.55..-3.8, railing at z=-3.72 (top y 1.05). Divider wall at x=-2.55 (z -2.55..-3.35, leaves a gap at the railing).
//   Neighbour balcony (1709) x -7.6..-2.6; its far wall x=-7.6 has the "TANGGA DARURAT" door. City lights 52 m below (ground y=-52).
// CORRIDOR outside the unit door: x 2.55..4.65, z -2.4..9, maroon carpet, warm yellow lamps; door 1708 outside face at x=2.53 (faces +x).
// LOBBY at LB=(-60,0,0): marble, elevator doors on back wall z=-4, DICARI poster on back wall at (LB.x+2.6, 1.55, -3.95), stair door on left wall x=-7,
//   green helmet on the floor at (LB.x+0.4, 0, 0.6) (state helmet 0/1), glass front z=5.
// STAIRS at ST=(60,0,0): concrete switchback, landings east (x 1..2) at y = 3n (n 0..3), flights descend west along z<0 then east along z>0.
//   stairPos(t) helper exported: t in [0..4] floors from top (y=9) -> [x,y,z]. Floor numbers via state floorTop (number painted at the top landing).
// state: { zone:'room'|'balcony'|'corr'|'lobby'|'stairs', phone 0..1 (phone glow near Kirana at phonePos), phonePos [x,y,z], chain 0..1, lock 0/1,
//          feet 0..1, gap 0..1, roomLamp 0/1, helmet 0/1, poster 0/1, floorTop (number), corrLamp 0..1 }
import { makeKit } from './wkit.js';
import { poster as posterDraw } from './props_ojol.js';
export const DZ = 1.3, LB = [-60, 0, 0], ST = [60, 0, 0];
export const stairPos = (t) => { // t: 0 = top east landing (y=9), each unit = one floor (2 flights)
  const n = Math.floor(t), u = t - n, y0 = 9 - 3 * n;
  if (u < 0.5) { const k = u / 0.5; return [ST[0] + 1.0 - 2.0 * k, y0 - 1.5 * k, -0.75]; }
  const k = (u - 0.5) / 0.5; return [ST[0] - 1.0 + 2.0 * k, y0 - 1.5 - 1.5 * k, 0.75]; };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(1708);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const wb = (w, h, d, x, y, z, m, par = W) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const dark = toon({ color: '#22252e' }), white = toon({ color: '#eef0f2' }), steel = toon({ color: '#8a929c' });
  const L = (col, i, d, x, y, z) => { const l = new THREE.PointLight(col, i, d, 1.4); l.position.set(x, y, z); scene.add(l); return l; };
  // ---------- ROOM ----------
  const RO = new THREE.Group(); W.add(RO);
  const parquet = toon({ map: K.tx(P.planks(17), 2.5, 2.5), color: '#c8a888' });
  flat(5, 5, parquet, 0, 0, 0, RO);
  add(new THREE.PlaneGeometry(5, 5), toon({ color: '#cfd4d8' }), 0, 2.7, 0, RO, { cast: false }).rotation.x = Math.PI / 2;
  const rwM = toon({ map: K.tx(K.wall('#c9d2cc', '#8fa096', 17, 26), 2, 1) });
  wb(0.1, 2.7, 5, -2.55, 1.35, 0, rwM, RO); wb(5.1, 2.7, 0.1, 0, 1.35, 2.55, rwM, RO);
  // right wall with door opening z 0.82..1.78
  wb(0.1, 2.7, 3.32, 2.55, 1.35, -0.84, rwM, RO); wb(0.1, 2.7, 0.72, 2.55, 1.35, 2.14, rwM, RO); wb(0.1, 0.55, 0.96, 2.55, 2.425, DZ, rwM, RO);
  // back wall with glass door opening x -1.6..0.6
  wb(0.9, 2.7, 0.1, -2.05, 1.35, -2.55, rwM, RO); wb(1.9, 2.7, 0.1, 1.55, 1.35, -2.55, rwM, RO); wb(2.2, 0.4, 0.1, -0.5, 2.5, -2.55, rwM, RO);
  for (const x of [-1.6, -0.5, 0.6]) add(new THREE.BoxGeometry(0.06, 2.3, 0.08), dark, x, 1.15, -2.55, RO);
  add(new THREE.BoxGeometry(2.2, 0.05, 0.1), dark, -0.5, 0.025, -2.55, RO);
  const glass = new THREE.MeshBasicMaterial({ color: '#8ab8c8', transparent: true, opacity: 0.1, depthWrite: false });
  add(new THREE.PlaneGeometry(2.2, 2.3), glass, -0.5, 1.15, -2.53, RO, { cast: false }).userData.ndSkip = true;
  // curtain (half open, left)
  const curt = toon({ map: K.tx(K.curtainCanvas('#5a7a6a'), 2, 1), side: THREE.DoubleSide }); add(new THREE.BoxGeometry(0.7, 2.3, 0.06), curt, -1.95, 1.2, -2.42, RO);
  // bed
  add(new THREE.BoxGeometry(1.5, 0.3, 2.0), toon({ color: '#6a5040' }), -1.7, 0.15, 1.3, RO);
  add(new THREE.BoxGeometry(1.44, 0.18, 1.94), toon({ color: '#eceae4' }), -1.7, 0.39, 1.3, RO);
  add(new THREE.BoxGeometry(1.46, 0.08, 1.3), toon({ color: '#7a8a9a' }), -1.7, 0.51, 1.62, RO);
  add(new THREE.BoxGeometry(0.6, 0.12, 0.38), white, -1.95, 0.55, 0.55, RO); add(new THREE.BoxGeometry(0.1, 1.0, 2.0), toon({ color: '#6a5040' }), -2.44, 0.5, 1.3, RO);
  // desk + chair + lamp (off) + small fridge
  add(new THREE.BoxGeometry(1.2, 0.04, 0.6), toon({ color: '#e8e2d4' }), 1.75, 0.74, -2.15, RO); for (const sx of [-0.55, 0.55]) add(new THREE.BoxGeometry(0.04, 0.72, 0.56), steel, 1.75 + sx, 0.36, -2.15, RO);
  add(new THREE.BoxGeometry(0.45, 0.06, 0.45), toon({ color: '#3a4048' }), 1.75, 0.46, -1.6, RO); add(new THREE.BoxGeometry(0.45, 0.5, 0.05), toon({ color: '#3a4048' }), 1.75, 0.72, -1.38, RO);
  add(new THREE.CylinderGeometry(0.08, 0.1, 0.03, 12), dark, 2.15, 0.775, -2.25, RO); add(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 6), dark, 2.15, 0.95, -2.25, RO);
  add(new THREE.BoxGeometry(0.32, 0.24, 0.02), toon({ color: '#3a3e48' }), 1.6, 0.89, -2.32, RO);
  add(new THREE.BoxGeometry(0.5, 0.85, 0.5), toon({ color: '#d8dce2' }), 2.15, 0.425, 2.15, RO);
  // rug + shoes near the door + framed print
  flat(1.6, 1.0, toon({ color: '#3a5a4a' }), 0.4, 0.006, 0.7, RO);
  add(new THREE.BoxGeometry(0.6, 0.3, 0.3), toon({ color: '#8a6a4a' }), 2.25, 0.15, 0.45, RO);
  add(new THREE.PlaneGeometry(0.6, 0.8), decal(toon({ color: '#a8c8b8' })), -0.2, 1.65, 2.495, RO, { cast: false }).rotation.y = Math.PI;
  // unit door (inside face) with deadbolt + chain
  const doorTex = (num, col) => { const [c, g] = cv(256, 560); g.fillStyle = col; g.fillRect(0, 0, 256, 560); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 8; g.strokeRect(20, 30, 216, 220); g.strokeRect(20, 290, 216, 240);
    if (num) { g.fillStyle = '#d8b860'; g.fillRect(78, 120, 100, 50); g.fillStyle = '#2a2020'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText(num, 128, 158); } return c; };
  const doorIn = add(new THREE.BoxGeometry(0.05, 2.1, 0.94), toon({ map: K.tx(doorTex('', '#7a5a42')) }), 2.53, 1.05, DZ, RO); doorIn.position.y = 1.08;
  add(new THREE.BoxGeometry(0.08, 2.18, 0.06), toon({ color: '#5a4030' }), 2.5, 1.09, DZ - 0.5, RO); add(new THREE.BoxGeometry(0.08, 2.18, 0.06), toon({ color: '#5a4030' }), 2.5, 1.09, DZ + 0.5, RO);
  add(new THREE.BoxGeometry(0.08, 0.06, 1.06), toon({ color: '#5a4030' }), 2.5, 2.17, DZ, RO);
  add(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 12), toon({ color: '#c8b070' }), 2.48, 1.0, DZ - 0.36, RO).rotation.z = Math.PI / 2; // handle
  add(new THREE.BoxGeometry(0.03, 0.1, 0.03), toon({ color: '#c8b070' }), 2.48, 1.0, DZ - 0.3, RO);
  add(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 16), toon({ color: '#c8b070' }), 2.495, 1.25, DZ - 0.36, RO).rotation.z = Math.PI / 2; // deadbolt rose
  const bolt = add(new THREE.BoxGeometry(0.03, 0.09, 0.022), toon({ color: '#e0c880' }), 2.475, 1.25, DZ - 0.36, RO, { cast: false });
  add(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 8), dark, 2.497, 1.6, DZ, RO).rotation.z = Math.PI / 2; // peephole
  add(new THREE.BoxGeometry(0.02, 0.025, 0.18), steel, 2.497, 1.45, DZ - 0.32, RO); // chain track on door
  add(new THREE.BoxGeometry(0.03, 0.06, 0.05), steel, 2.46, 1.45, DZ - 0.6, RO); // chain anchor on frame
  const links = []; const linkG = new THREE.TorusGeometry(0.018, 0.005, 6, 10), linkM = toon({ color: '#c8ccd4' });
  for (let i = 0; i < 7; i++) links.push(add(linkG, linkM, 2.45, 1.4, DZ - 0.6, RO, { cast: false }));
  // light gap under the door + foot shadows
  const gapM = new THREE.MeshBasicMaterial({ color: '#ffcf6a', transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false });
  const gapLine = add(new THREE.PlaneGeometry(0.86, 0.024), gapM, 2.503, 0.013, DZ, RO, { cast: false }); gapLine.rotation.y = -Math.PI / 2; gapLine.userData.ndSkip = true;
  const spillM = new THREE.MeshBasicMaterial({ map: P.tex(P.radial('255,200,110', 0.7)), transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false });
  const spill = flat(0.9, 1.3, spillM, 2.1, 0.012, DZ, RO); spill.userData.ndSkip = true;
  const footM = new THREE.MeshBasicMaterial({ color: '#0a0806', transparent: true, opacity: 0, depthWrite: false });
  const feet = [-0.13, 0.13].map((dz) => { const m = add(new THREE.PlaneGeometry(0.1, 0.02), footM, 2.501, 0.011, DZ + dz, RO, { cast: false }); m.rotation.y = -Math.PI / 2; m.userData.ndSkip = true; return m; });
  const footSp = [-0.13, 0.13].map((dz) => { const m = flat(0.5, 0.12, footM, 2.22, 0.016, DZ + dz, RO); m.userData.ndSkip = true; return m; });
  const roomL = L('#7aa8ff', 2.2, 9, -0.5, 2.0, -3.5), phoneL = L('#c8ffd8', 0, 3.2, 0, 1.2, 0), gapL = L('#ffc870', 0, 1.6, 2.35, 0.08, DZ), lampRoom = L('#ffe0b0', 0, 7, 0, 2.4, 0.5);
  // ---------- BALCONY + NEIGHBOUR ----------
  const BA = new THREE.Group(); W.add(BA);
  const conc = toon({ map: K.tx(K.tiles('#9a9c98', '#8e908c', 6, 31), 3, 1), color: '#b8bab4' });
  add(new THREE.BoxGeometry(15.4, 0.2, 1.3), conc, -2.6, -0.1, -3.2, BA);
  for (let x = -7.5; x <= 2.5; x += 0.25) add(new THREE.BoxGeometry(0.03, 1.0, 0.03), dark, x, 0.5, -3.75, BA, { cast: false });
  add(new THREE.BoxGeometry(10.2, 0.05, 0.08), dark, -2.5, 1.04, -3.75, BA); add(new THREE.BoxGeometry(10.2, 0.04, 0.05), dark, -2.5, 0.08, -3.75, BA);
  add(new THREE.BoxGeometry(0.12, 2.4, 0.8), toon({ color: '#c4c8c2' }), -2.55, 1.2, -2.95, BA); // divider (gap at the railing)
  const facM = toon({ map: K.tx(K.wall('#a8b0a8', '#8a928a', 23, 10), 8, 2) });
  wb(5.1, 2.8, 0.1, -5.1, 1.4, -2.55, facM, BA); // neighbour wall
  add(new THREE.PlaneGeometry(2.0, 2.2), new THREE.MeshBasicMaterial({ color: '#141a24' }), -5.0, 1.1, -2.49, BA, { cast: false });
  for (const x of [-6.0, -5.0, -4.0]) add(new THREE.BoxGeometry(0.05, 2.2, 0.06), dark, x, 1.1, -2.48, BA);
  wb(0.1, 2.8, 1.3, -7.65, 1.4, -3.2, facM, BA);
  const sdM = toon({ map: K.tx(doorTex('', '#b8603a')) }); const sd = add(new THREE.PlaneGeometry(0.9, 2.0), sdM, -7.59, 1.0, -3.15, BA, { cast: false }); sd.rotation.y = Math.PI / 2;
  const sdS = add(new THREE.PlaneGeometry(0.9, 0.18), decal(K.textMat('TANGGA DARURAT', 512, 100, '#18a84a', '#ffffff', 'bold 54px sans-serif')), -7.59, 2.2, -3.15, BA, { cast: false }); sdS.rotation.y = Math.PI / 2;
  // facade below / beside + plants on the neighbour balcony
  const facWin = (() => { const [c, g] = cv(256, 256), r = P.rng(77); g.fillStyle = '#4a5468'; g.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 4; j++) { g.fillStyle = '#3a4252'; g.fillRect(0, j * 64 + 50, 256, 8); for (let i = 0; i < 4; i++) { const lit = r() < 0.22; g.fillStyle = lit ? (r() < 0.5 ? '#ffd88a' : '#bff0d0') : '#1a2030'; g.fillRect(i * 64 + 10, j * 64 + 12, 44, 34); } } return c; })();
  const facWM = new THREE.MeshBasicMaterial({ map: K.tx(facWin, 26 / 16, 50 / 12) });
  add(new THREE.PlaneGeometry(26, 50), facWM, -2, -25.2, -3.86, BA, { cast: false, recv: false }).rotation.y = Math.PI;
  add(new THREE.PlaneGeometry(10, 12), facWM, 7.6, 3.0, -2.62, BA, { cast: false, recv: false }).rotation.y = Math.PI; add(new THREE.PlaneGeometry(10, 12), facWM, -12.7, 3.0, -2.62, BA, { cast: false, recv: false }).rotation.y = Math.PI;
  K.plant(-6.9, -3.35, 1.2, BA);
  // city 52 m below
  const winTex = (seed, lit) => { const [c, g] = cv(128, 256), r = P.rng(seed); g.fillStyle = '#141a2c'; g.fillRect(0, 0, 128, 256);
    for (let y = 8; y < 256; y += 16) for (let x = 6; x < 128; x += 14) { g.fillStyle = r() < lit ? (r() < 0.6 ? '#ffd88a' : (r() < 0.5 ? '#bff0d0' : '#bfe0ff')) : '#222a40'; g.fillRect(x, y, 8, 9); } return c; };
  const bm = [0, 1, 2, 3].map((i) => new THREE.MeshBasicMaterial({ map: K.tx(winTex(60 + i, 0.3), 2, 4) }));
  for (let i = 0; i < 26; i++) { const x = -70 + i * 5.6 + R() * 2, z = -22 - R() * 50, h = 18 + R() * 50, w = 5 + R() * 5;
    const b = add(new THREE.BoxGeometry(w, h, w), bm[i % 4], x, -52 + h / 2, z, W, { cast: false, recv: false }); b.userData.ndSkip = true; }
  const ground = flat(160, 90, new THREE.MeshBasicMaterial({ color: '#0a0e18' }), -2, -52, -50); ground.userData.ndSkip = true;
  const road = flat(160, 6, new THREE.MeshBasicMaterial({ color: '#2a2a30' }), -2, -51.9, -16); road.userData.ndSkip = true;
  for (let x = -70; x < 70; x += 7) { const s = add(new THREE.SphereGeometry(0.35, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffb860' }), x, -48, -12.5, W, { cast: false }); s.userData.ndSkip = true; }
  const balL = L('#9ab8ff', 0, 12, -2.5, 2.4, -3.2);
  // ---------- CORRIDOR ----------
  const CO = new THREE.Group(); W.add(CO);
  const carpet = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#6a1e24'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#8a3a2a'; g.lineWidth = 6;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(i * 64 + 32, j * 64 + 8); g.lineTo(i * 64 + 56, j * 64 + 32); g.lineTo(i * 64 + 32, j * 64 + 56); g.lineTo(i * 64 + 8, j * 64 + 32); g.closePath(); g.stroke(); }
    g.strokeStyle = '#c89a4a'; g.lineWidth = 8; g.strokeRect(4, -10, 248, 276); return c; })();
  flat(2.1, 11.4, toon({ map: K.tx(carpet, 1, 5.4) }), 3.6, 0, 3.3, CO);
  add(new THREE.PlaneGeometry(2.1, 11.4), toon({ color: '#d8ccb0' }), 3.6, 2.6, 3.3, CO, { cast: false }).rotation.x = Math.PI / 2;
  const cwM = toon({ map: K.tx(K.wall('#e8dcc0', '#8a5a3a', 31, 60), 4, 1) });
  wb(0.1, 2.6, 11.4, 4.7, 1.3, 3.3, cwM, CO); wb(2.2, 2.6, 0.1, 3.6, 1.3, -2.45, cwM, CO); wb(2.2, 2.6, 0.1, 3.6, 1.3, 9.05, cwM, CO);
  wb(0.1, 2.6, 6.5, 2.6, 1.3, 5.75, cwM, CO); // west wall beyond the room
  const doorOut = (num, x, z, ry) => { const d = add(new THREE.PlaneGeometry(0.94, 2.1), decal(toon({ map: K.tx(doorTex(num, '#6a4a34')) })), x, 1.05, z, CO, { cast: false }); d.rotation.y = ry; return d; };
  doorOut('1708', 2.562, DZ, Math.PI / 2); doorOut('1707', 2.653, 6.5, Math.PI / 2); doorOut('1710', 4.647, 0.4, -Math.PI / 2); doorOut('1711', 4.647, 5.6, -Math.PI / 2);
  const sconceM = glow('#ffd88a'); const corrL = [];
  for (const z of [-0.6, 3.4, 7.4]) { add(new THREE.BoxGeometry(0.4, 0.04, 0.4), sconceM, 3.6, 2.58, z, CO, { cast: false }); corrL.push(L('#ffc870', 3, 6, 3.6, 2.3, z)); }
  // ---------- LOBBY ----------
  const LO = new THREE.Group(); LO.position.set(...LB); W.add(LO);
  const marble = toon({ map: K.tx(P.marble(12), 4, 3), color: '#d8dcd8' });
  flat(14, 10, marble, 0, 0, 0.5, LO); add(new THREE.PlaneGeometry(14, 10), toon({ color: '#e4e2dc' }), 0, 4, 0.5, LO, { cast: false }).rotation.x = Math.PI / 2;
  const lwM = toon({ map: K.tx(K.wall('#d8d4c8', '#6a6a62', 41, 30), 4, 2) });
  wb(14, 4, 0.1, 0, 2, -4.05, lwM, LO); wb(0.1, 4, 10, -7.05, 2, 0.5, lwM, LO); wb(0.1, 4, 10, 7.05, 2, 0.5, lwM, LO);
  const liftM = toon({ map: K.tx((() => { const [c, g] = cv(256, 512); g.fillStyle = '#b8c0c8'; g.fillRect(0, 0, 256, 512); g.fillStyle = 'rgba(255,255,255,.25)'; for (let x = 0; x < 256; x += 22) g.fillRect(x, 0, 6, 512); g.fillStyle = '#4a5260'; g.fillRect(124, 0, 8, 512); return c; })()) });
  for (const x of [-3.6, -1.6]) { add(new THREE.PlaneGeometry(1.2, 2.3), decal(liftM), x, 1.15, -3.99, LO, { cast: false }); add(new THREE.BoxGeometry(1.36, 2.42, 0.06), steel, x, 1.2, -4.0, LO); }
  const [pC, pG] = cv(1000, 1000); posterDraw(pG, 1000); const posterM = decal(toon({ map: K.tx(pC) }));
  const posterP = add(new THREE.PlaneGeometry(0.95, 0.95), posterM, 2.6, 1.55, -3.985, LO, { cast: false });
  add(new THREE.BoxGeometry(2.6, 1.0, 0.7), toon({ color: '#3a3e44' }), 4.2, 0.5, -1.4, LO); add(new THREE.BoxGeometry(2.7, 0.05, 0.8), marble, 4.2, 1.02, -1.4, LO);
  add(new THREE.PlaneGeometry(3.6, 0.5), decal(K.textMat('LOBI · LANTAI 1', 1100, 150, null, '#3a4048', 'bold 100px sans-serif')), -2.6, 3.0, -3.98, LO, { cast: false });
  const lsd = add(new THREE.PlaneGeometry(0.95, 2.05), decal(toon({ map: K.tx(doorTex('', '#b8603a')) })), -6.99, 1.03, -1.5, LO, { cast: false }); lsd.rotation.y = Math.PI / 2;
  const lss = add(new THREE.PlaneGeometry(0.95, 0.18), decal(K.textMat('TANGGA DARURAT', 512, 100, '#18a84a', '#ffffff', 'bold 54px sans-serif')), -6.99, 2.25, -1.5, LO, { cast: false }); lss.rotation.y = Math.PI / 2;
  K.plant(6.2, -3.4, 1.6, LO); K.plant(-6.3, 3.8, 1.6, LO);
  const lglass = new THREE.MeshBasicMaterial({ color: '#6a88a8', transparent: true, opacity: 0.18, depthWrite: false });
  add(new THREE.PlaneGeometry(14, 3.6), lglass, 0, 1.8, 5.5, LO, { cast: false }).userData.ndSkip = true; for (let x = -7; x <= 7; x += 2) add(new THREE.BoxGeometry(0.08, 3.6, 0.08), dark, x, 1.8, 5.5, LO);
  // helmet on the floor
  const HM = new THREE.Group(); HM.position.set(0.4, 0, 0.6); LO.add(HM); HM.rotation.set(0.15, 2.28, 0.25);
  add(new THREE.SphereGeometry(0.17, 18, 14), toon({ color: '#1f6a3a' }), 0, 0.16, 0, HM);
  const vis = add(new THREE.SphereGeometry(0.172, 16, 10, -0.9, 1.8, 1.1, 0.7), toon({ color: '#101418', side: THREE.DoubleSide }), 0, 0.16, 0, HM, { cast: false });
  const lobL = [L('#e8f0ff', 3, 16, LB[0] - 3, 3.5, 0), L('#e8f0ff', 3, 16, LB[0] + 3, 3.5, 0), L('#c8ffd8', 1.2, 5, LB[0] + 0.4, 1.0, 1.2)];
  for (const x of [-4, 0, 4]) for (const z of [-2, 2]) add(new THREE.BoxGeometry(1.2, 0.04, 1.2), glow('#eef4ff'), x, 3.97, z, LO, { cast: false });
  // ---------- STAIRS ----------
  const SO = new THREE.Group(); SO.position.set(...ST); W.add(SO);
  const sconc = toon({ map: K.tx(K.tiles('#a8aaa4', '#9ea09a', 4, 51), 1, 1), color: '#c0c2bc' });
  const swM = toon({ map: K.tx(K.wall('#c8ccc0', '#6a8a72', 51, 110), 2, 1) });
  wb(0.1, 15, 3.2, 2.05, 5.5, 0, swM, SO); wb(0.1, 15, 3.2, -2.05, 5.5, 0, swM, SO); wb(4.2, 15, 0.1, 0, 5.5, -1.6, swM, SO); wb(4.2, 15, 0.1, 0, 5.5, 1.6, swM, SO);
  add(new THREE.BoxGeometry(4.2, 0.1, 3.3), swM, 0, 13.0, 0, SO);
  const numMats = []; const numPlanes = [];
  for (let n = 0; n < 4; n++) { const y0 = 9 - 3 * n;
    add(new THREE.BoxGeometry(1.0, 0.15, 3.1), sconc, 1.5, y0 - 0.075, 0, SO); add(new THREE.BoxGeometry(1.0, 0.15, 3.1), sconc, -1.5, y0 - 1.575, 0, SO);
    for (let i = 0; i < 10; i++) { add(new THREE.BoxGeometry(0.2, 0.15, 1.45), sconc, 0.9 - i * 0.2, y0 - 0.15 * i - 0.075, -0.775, SO); add(new THREE.BoxGeometry(0.2, 0.15, 1.45), sconc, -0.9 + i * 0.2, y0 - 1.5 - 0.15 * i - 0.075, 0.775, SO); }
    const rl = add(new THREE.CylinderGeometry(0.025, 0.025, 2.5, 6), toon({ color: '#c8a03a' }), 0, y0 - 0.75 + 0.95, -0.04, SO, { cast: false }); rl.rotation.z = Math.atan2(1.5, 2) + Math.PI / 2;
    const r2 = add(new THREE.CylinderGeometry(0.025, 0.025, 2.5, 6), toon({ color: '#c8a03a' }), 0, y0 - 2.25 + 0.95, 0.04, SO, { cast: false }); r2.rotation.z = -Math.atan2(1.5, 2) + Math.PI / 2;
    add(new THREE.BoxGeometry(4.0, 0.05, 0.05), toon({ color: '#c8a03a' }), 0, y0 - 1.5, 0, SO, { cast: false }).visible = false;
    const [nc] = cv(256, 256); const nt = K.tx(nc); nt.wrapS = nt.wrapT = THREE.ClampToEdgeWrapping; const nm = decal(toon({ map: nt })); numMats.push({ c: nc, t: nt, k: '' });
    const np = add(new THREE.PlaneGeometry(0.9, 0.9), nm, 1.99, y0 + 1.3, 0.6, SO, { cast: false }); np.rotation.y = -Math.PI / 2; numPlanes.push(np);
    add(new THREE.BoxGeometry(0.5, 0.05, 0.16), glow('#e8fff0'), 1.5, y0 + 2.4, -0.9, SO, { cast: false });
  }
  const drawNums = (top) => numMats.forEach((m, n) => { const v = String(Math.max(1, top - n)); if (m.k === v) return; m.k = v; const g = m.c.getContext('2d');
    g.fillStyle = '#d8dccc'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#18a84a'; g.fillRect(0, 0, 256, 40); g.fillStyle = '#c0281e'; g.font = 'bold 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(v, 128, 150); m.t.needsUpdate = true; });
  drawNums(17);
  const stL = [0, 1, 2, 3].map((n) => L('#e0ffe8', 2.4, 6, ST[0] + 1.2, 9 - 3 * n + 2.2, 0));
  // zones
  const Z = { room: [roomL, phoneL, gapL, lampRoom], balcony: [balL, roomL, phoneL], corr: corrL, lobby: lobL, stairs: stL };
  return {
    state(S, f) {
      const zone = S.zone || 'room';
      const on = new Set(Z[zone] || []); for (const k in Z) Z[k].forEach((l) => (l.visible = on.has(l)));
      const ph = S.phone ?? 0; phoneL.intensity = 2.4 * ph; if (S.phonePos) phoneL.position.set(...S.phonePos);
      lampRoom.intensity = S.roomLamp ? 5 : 0;
      const ch = S.chain || 0; // 0 hanging from anchor, 1 slid into the door track
      links.forEach((m, i) => { const t = i / 6; const hz = DZ - 0.6, hy = 1.42 - t * 0.2; const lz = DZ - 0.6 + t * 0.42, ly = 1.45 - Math.sin(t * Math.PI) * 0.06;
        m.position.set(2.455, hy + (ly - hy) * ch, hz + (lz - hz) * ch); m.rotation.set(0, i % 2 ? Math.PI / 2 : 0, ch > 0.5 ? Math.PI / 2 : 0); });
      bolt.rotation.x = S.lock ? Math.PI / 2 : 0;
      const gp = S.gap ?? 1; gapM.opacity = 0.9 * gp; spillM.opacity = 0.7 * gp; gapL.intensity = 0.5 * gp;
      const ft = S.feet || 0; footM.opacity = 0.95 * ft; feet.forEach((m) => (m.visible = ft > 0.01)); footSp.forEach((m) => (m.visible = ft > 0.01));
      balL.intensity = zone === 'balcony' ? 2.4 : 0; roomL.intensity = zone === 'balcony' ? 1.2 : 2.2;
      HM.visible = S.helmet !== 0; posterP.visible = S.poster !== 0;
      drawNums(S.floorTop || 17);
      const cl = S.corrLamp ?? 1; corrL.forEach((l) => (l.intensity = 3 * cl));
    },
  };
}
