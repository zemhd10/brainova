// Series "Lampu Merah Kemuning" (LOCKED for part 1-2, 9 Des 2026). Perempatan kota jam 2 pagi: biru malam + lampu jalan oranye + merah.
// Intersection at origin. NS road x -4.6..4.6 (Farel heads -z on the LEFT lane x=-2), EW road z -4.6..4.6. Roads y=0.05, markings y=0.09, ground y=0.
//   zebra cross on the +z arm: 8 bars across the road, bar i (1..8) at z = ZB(i) = 4.9 + 0.5*(i-1)  (bar 8 nearest the bike, z=8.4).
//   stop line z=9.0 (x -4.4..0). Bike BK=(-2, 0, 10.2) facing -z (front tyre z≈9.45).
//   traffic light: pole (-5.3,0,-5.3), arm over the lane, head at TL=(-2, 4.7, -5.3) facing +z; LED countdown box at (-1.1, 4.7, -5.3).
//   hospital (lit "RUMAH SAKIT" + red cross) on far-left corner around (-13, 0, -13); blue H sign with arrow at (-5.4, 2.6, -6).
//   corner shophouses with closed shutters; orange street lamps at the 4 corners.
// Pangkalan ojol at PK=(80,0,0): closed minimarket (shutter down), wooden bench along x, 2 parked bikes, one warm lamp.
// Kamar rawat at RW=(-80,0,0): soft green-blue walls, warm bed lamp, bed along x, window, IV pole (NOT like the white IGD).
// state: { red 1/0 (0 = green), cd '99' (LED text), cdCol, car {x,z,lights,vis}, bike {z}, bikeLight 0/1 }
import { makeKit } from './wkit.js';
export const BK = [-2, 0, 10.2], TL = [-2, 4.7, -5.3], PK = [80, 0, 0], RW = [-80, 0, 0];
export const ZB = (i) => 4.9 + 0.5 * (i - 1);
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(91);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const dark = toon({ color: '#22252e' }), white = toon({ color: '#eef0f2' }), steel = toon({ color: '#8a929c' });
  // ---------- INTERSECTION ----------
  flat(120, 120, toon({ map: K.tx(P.dirt(5), 30, 30), color: '#5a6248' }), 0, 0, 0);
  const asM = toon({ map: K.tx(K.asphalt(5), 3, 20) }), asM2 = toon({ map: K.tx(K.asphalt(6), 9, 1.5) });
  flat(9.2, 116, asM, 0, 0.05, 0);                                       // NS road
  flat(53.4, 9.2, asM2, -31.3, 0.05, 0); flat(53.4, 9.2, asM2, 31.3, 0.05, 0);   // EW road (two pieces, no overlap)
  const paint = toon({ color: '#f2f2ec' }), yel = toon({ color: '#e8c23a' });
  for (let i = 1; i <= 8; i++) flat(8.8, 0.3, paint, 0, 0.09, ZB(i));     // zebra bars
  flat(4.4, 0.25, paint, -2.2, 0.09, 9.0);                               // stop line
  for (let z = 11; z < 56; z += 4) flat(0.15, 2, paint, 0, 0.09, z);     // centre dashes (+z arm)
  for (let z = -7; z > -56; z -= 4) flat(0.15, 2, paint, 0, 0.09, z);
  for (let x = 7; x < 56; x += 4) { flat(2, 0.15, paint, x, 0.09, 0); flat(2, 0.15, paint, -x, 0.09, 0); }
  // sidewalks (corner blocks)
  const walkM = toon({ map: K.tx(K.tiles('#a8a49a', '#9a968c', 6, 8), 6, 6) });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    add(tbox(15, 0.2, 15, 2), walkM, sx * 12.1, 0.1, sz * 12.1);
    add(new THREE.BoxGeometry(15, 0.22, 0.12), toon({ color: '#d8d4ca' }), sx * 12.1, 0.11, sz * 4.66);
    add(new THREE.BoxGeometry(0.12, 0.22, 15), toon({ color: '#d8d4ca' }), sx * 4.66, 0.11, sz * 12.1);
  }
  // shophouses (ruko) with closed shutters
  const shutter = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#9aa0a8'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 10) { g.fillStyle = '#7a8088'; g.fillRect(0, y, 256, 3); } return c; })();
  const shM = toon({ map: K.tx(shutter, 1, 1) });
  const ruko = (x, z, rotY, cols, signTxt, signCol) => { const g = new THREE.Group(); g.position.set(x, 0.2, z); g.rotation.y = rotY; W.add(g);
    const wallM = toon({ map: K.tx(K.wall(cols[0], cols[1], 3 + x, 30), 3, 2) });
    add(tbox(10, 7, 6, 2), wallM, 0, 3.5, -3, g);
    for (let i = -1; i <= 1; i++) { add(new THREE.PlaneGeometry(2.6, 2.6), decal(shM.clone()), i * 3.2, 1.3, 0.01, g, { cast: false });
      add(new THREE.BoxGeometry(2.4, 1.2, 0.05), toon({ color: '#2a3048', emissive: '#0a1020' }), i * 3.2, 4.8, 0.02, g, { cast: false }); }
    add(new THREE.BoxGeometry(10.2, 0.25, 1.2), toon({ color: cols[1] }), 0, 2.9, 0.5, g);
    if (signTxt) add(new THREE.PlaneGeometry(6, 0.7), decal(K.textMat(signTxt, 900, 105, signCol, '#ffffff', 'bold 70px sans-serif')), 0, 3.4, 0.03, g, { cast: false });
    return g; };
  ruko(-12, 9.4, Math.PI / 2, ['#c9b9a0', '#7a5a4a'], 'TOKO BANGUNAN', '#7a5a3a');
  ruko(12, 9.4, -Math.PI / 2, ['#b8c4c8', '#4a6a7a'], 'FOTOKOPI 24', '#3a5a8a');
  ruko(13, 20.5, Math.PI, ['#c8b0b0', '#7a4a4a'], 'APOTEK', '#2a8a5a');
  ruko(-13, 20.5, Math.PI, ['#bfc0a8', '#5a6a4a'], 'BENGKEL', '#4a4a52');
  // hospital on far-left corner
  const hos = new THREE.Group(); hos.position.set(-14, 0.2, -13); W.add(hos);
  add(tbox(14, 9, 10, 2), toon({ map: K.tx(K.wall('#e8ecee', '#7aa0b0', 21, 30), 3, 2) }), 0, 4.5, -2, hos);
  for (let r = 0; r < 3; r++) for (let i = -3; i <= 3; i++) add(new THREE.BoxGeometry(1.2, 1.0, 0.05), glow(r === 0 && i > 0 ? '#fff0c0' : (R() > 0.55 ? '#ffe9b0' : '#2a3450')), i * 1.9, 2 + r * 2.4, 3.03, hos, { cast: false });
  add(new THREE.PlaneGeometry(7.2, 1.0), new THREE.MeshBasicMaterial({ map: K.tx(K.textCanvas('RUMAH SAKIT', 1100, 150, '#ffffff', '#c8202a', 'bold 110px sans-serif')) }), 0, 8.2, 3.06, hos, { cast: false });
  const crossC = (() => { const [c, g] = cv(128, 128); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#e02a2a'; g.fillRect(44, 12, 40, 104); g.fillRect(12, 44, 104, 40); return c; })();
  add(new THREE.PlaneGeometry(1.4, 1.4), new THREE.MeshBasicMaterial({ map: K.tx(crossC) }), 5.6, 8.2, 3.06, hos, { cast: false });
  const hosL = new THREE.PointLight('#ffe8c0', 5, 14, 1.4); hosL.position.set(-12, 3, -7.5); scene.add(hosL);
  // blue H sign with arrow (hospital is one turn away, across the junction)
  const hC = (() => { const [c, g] = cv(256, 320); g.fillStyle = '#1e5ab8'; g.fillRect(0, 0, 256, 320); g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(8, 8, 240, 304);
    g.fillStyle = '#fff'; g.font = 'bold 170px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', 128, 120);
    g.beginPath(); g.moveTo(40, 250); g.lineTo(100, 210); g.lineTo(100, 235); g.lineTo(210, 235); g.lineTo(210, 265); g.lineTo(100, 265); g.lineTo(100, 290); g.closePath(); g.fill(); return c; })();
  add(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8), steel, -5.4, 1.5, -5.6);
  add(new THREE.PlaneGeometry(0.8, 1.0), toon({ map: K.tx(hC), emissive: '#0a1a40' }), -5.4, 2.8, -5.54, W, { cast: false });
  // street name sign
  add(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 8), steel, -5.2, 1.8, 5.3);
  add(new THREE.PlaneGeometry(1.8, 0.36), decal(K.textMat('JL. KEMUNING', 600, 120, '#1e7a4a', '#ffffff', 'bold 72px sans-serif', false, '#ffffff')), -5.2, 3.3, 5.36, W, { cast: false });
  // trees + far skyline
  const tree = (x, z, s = 1) => { add(new THREE.CylinderGeometry(0.15 * s, 0.2 * s, 2.4 * s, 7), toon({ color: '#4a3a2a' }), x, 1.2 * s, z); add(new THREE.SphereGeometry(1.5 * s, 10, 8), toon({ color: '#1f3a2c' }), x, 3.0 * s, z); add(new THREE.SphereGeometry(1.1 * s, 10, 8), toon({ color: '#28463a' }), x + 0.6 * s, 3.6 * s, z + 0.3); };
  for (let i = 0; i < 6; i++) tree(8 + i * 2.6, -8 - (i % 2) * 2.5, 1 + R() * 0.3);
  tree(-6.5, 16, 1.1); tree(6.6, 26, 1.0);
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, r = 70 + R() * 15, h = 8 + R() * 22; if (Math.abs(Math.cos(a)) > 0.75) continue; const b = add(new THREE.BoxGeometry(6 + R() * 6, h, 6), toon({ color: '#1a2038' }), Math.cos(a) * r, h / 2, Math.sin(a) * r, W, { cast: false });
    for (let k = 0; k < 4; k++) add(new THREE.BoxGeometry(0.6, 0.6, 0.05), glow(R() > 0.5 ? '#ffd890' : '#8aa0d0'), b.position.x + (R() - 0.5) * 4, 2 + R() * (h - 3), b.position.z, W, { cast: false }).lookAt(0, 3, 0); }
  // orange street lamps
  const lampOr = (x, z, dir) => { const L = K.lamp(x, z, 5.2, dir); L.head.material.color.set('#ffb860'); L.light.color.set('#ff9a40'); L.light.intensity = 14; L.light.distance = 16; };
  lampOr(-5.3, 7.5, 1); lampOr(5.3, -7.5, -1); lampOr(5.3, 12, -1); lampOr(-5.4, -9, 1);
  // traffic light
  add(new THREE.CylinderGeometry(0.1, 0.12, 5.4, 10), dark, -5.3, 2.7, -5.3);
  add(new THREE.BoxGeometry(4.6, 0.12, 0.12), dark, -3.0, 5.35, -5.3);
  const tlG = new THREE.Group(); tlG.position.set(...TL); W.add(tlG);
  add(new THREE.BoxGeometry(0.5, 1.4, 0.32), toon({ color: '#1a1c22' }), 0, 0, 0, tlG);
  const lens = (y, c) => { const m = add(new THREE.CircleGeometry(0.17, 20), new THREE.MeshBasicMaterial({ color: c }), 0, y, 0.165, tlG, { cast: false });
    const v = add(new THREE.BoxGeometry(0.42, 0.04, 0.22), toon({ color: '#14161a' }), 0, y + 0.2, 0.25, tlG, { cast: false }); return m; };
  const lR = lens(0.42, '#ff2a1e'), lY = lens(0, '#3a2a10'), lG = lens(-0.42, '#0a3a1a');
  const tlL = new THREE.PointLight('#ff3020', 3, 6, 1.5); tlL.position.set(TL[0], TL[1] - 0.4, TL[2] + 1.0); scene.add(tlL);
  const [ledC, ledG] = cv(256, 160); const ledT = K.tx(ledC); ledT.wrapS = ledT.wrapT = THREE.ClampToEdgeWrapping; let ledKey = '';
  const drawLed = (txt, col) => { const k = txt + col; if (k === ledKey) return; ledKey = k; ledG.fillStyle = '#0c0606'; ledG.fillRect(0, 0, 256, 160);
    ledG.fillStyle = 'rgba(255,60,40,0.08)'; for (let x = 6; x < 256; x += 12) for (let y = 6; y < 160; y += 12) ledG.fillRect(x, y, 6, 6);
    ledG.font = 'bold 140px monospace'; ledG.textAlign = 'center'; ledG.textBaseline = 'middle'; ledG.shadowColor = col; ledG.shadowBlur = 20; ledG.fillStyle = col; ledG.fillText(txt, 128, 86); ledG.shadowBlur = 0; ledT.needsUpdate = true; };
  drawLed('99', '#ff3a2a');
  add(new THREE.BoxGeometry(0.95, 0.66, 0.2), toon({ color: '#1a1c22' }), TL[0] + 0.85, TL[1] + 0.2, TL[2]);
  add(new THREE.PlaneGeometry(0.85, 0.53), new THREE.MeshBasicMaterial({ map: ledT, toneMapped: false }), TL[0] + 0.85, TL[1] + 0.2, TL[2] + 0.105, W, { cast: false });
  add(new THREE.BoxGeometry(0.06, 0.5, 0.06), dark, TL[0], TL[1] + 0.85, TL[2]);
  // ---------- motorbike (Farel's matic) ----------
  const mkBike = (col = '#2a2c34', acc = '#2fb34a') => { const b = new THREE.Group();
    const tyre = toon({ color: '#16171c' }), rim = toon({ color: '#9aa0a8' }), body = toon({ color: col }), accM = toon({ color: acc });
    for (const z of [-0.62, 0.62]) { const w = add(new THREE.TorusGeometry(0.26, 0.085, 8, 20), tyre, 0, 0.34, z, b); w.rotation.y = Math.PI / 2; const r = add(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 14), rim, 0, 0.34, z, b); r.rotation.z = Math.PI / 2; }
    add(new THREE.BoxGeometry(0.34, 0.3, 1.1), body, 0, 0.48, 0.1, b);                  // floor / body
    add(new THREE.BoxGeometry(0.36, 0.34, 0.7), body, 0, 0.62, 0.42, b);                // rear body
    add(new THREE.BoxGeometry(0.32, 0.1, 0.78), toon({ color: '#1a1a1e' }), 0, 0.82, 0.36, b);  // seat
    add(new THREE.BoxGeometry(0.36, 0.7, 0.22), accM, 0, 0.75, -0.42, b).rotation.x = -0.25; // front shield
    add(new THREE.BoxGeometry(0.12, 0.5, 0.12), body, 0, 1.0, -0.5, b).rotation.x = -0.25;
    add(new THREE.BoxGeometry(0.7, 0.06, 0.08), dark, 0, 1.22, -0.56, b);              // handlebar
    add(new THREE.BoxGeometry(0.26, 0.14, 0.12), body, 0, 1.18, -0.6, b);
    const hl = add(new THREE.CircleGeometry(0.08, 14), glow('#fff6d0'), 0, 1.16, -0.665, b, { cast: false }); hl.rotation.y = Math.PI;
    add(new THREE.BoxGeometry(0.2, 0.08, 0.04), glow('#ff3a2a'), 0, 0.7, 0.78, b, { cast: false });
    for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.03, 0.03, 0.18), dark, s * 0.36, 1.2, -0.5, b);
    return { g: b, hl }; };
  const bike = mkBike(); bike.g.position.set(...BK); W.add(bike.g);
  const bikeL = new THREE.SpotLight('#fff2c8', 18, 14, 0.5, 0.6, 1.2); scene.add(bikeL); scene.add(bikeL.target);
  // ---------- black car ----------
  const car = new THREE.Group(); W.add(car); const carMats = [];
  const cm = (c) => { const m = toon({ color: c, transparent: true }); carMats.push(m); return m; };
  const blk = cm('#14151a'), glass = cm('#3a4660'), tyreC = cm('#0c0c10');
  add(new THREE.BoxGeometry(1.8, 0.6, 4.3), blk, 0, 0.6, 0, car); add(new THREE.BoxGeometry(1.6, 0.5, 2.2), blk, 0, 1.15, 0.2, car);
  add(new THREE.BoxGeometry(1.62, 0.38, 0.05), glass, 0, 1.15, -0.92, car).rotation.x = 0.4; add(new THREE.BoxGeometry(1.62, 0.36, 0.05), glass, 0, 1.15, 1.32, car).rotation.x = -0.4;
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.05, 0.34, 1.9), glass, s * 0.81, 1.17, 0.2, car);
  for (const x of [-0.8, 0.8]) for (const z of [-1.35, 1.35]) { const w = add(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 14), tyreC, x, 0.34, z, car); w.rotation.z = Math.PI / 2; }
  const hlM = new THREE.MeshBasicMaterial({ color: '#fff8dc', transparent: true }), tlM = new THREE.MeshBasicMaterial({ color: '#ff2a1e', transparent: true }); carMats.push(hlM, tlM);
  for (const s of [-1, 1]) { add(new THREE.BoxGeometry(0.4, 0.14, 0.04), hlM, s * 0.6, 0.72, -2.16, car, { cast: false }); add(new THREE.BoxGeometry(0.4, 0.12, 0.04), tlM, s * 0.6, 0.74, 2.16, car, { cast: false }); }
  const carL = new THREE.SpotLight('#fff4d0', 0, 30, 0.45, 0.5, 1.0); scene.add(carL); scene.add(carL.target);
  // ---------- PANGKALAN (x=80) ----------
  const pk = new THREE.Group(); pk.position.set(...PK); W.add(pk);
  flat(30, 30, toon({ map: K.tx(K.asphalt(12), 6, 6) }), 0, 0.0, 0, pk);
  add(tbox(14, 0.2, 5, 2), walkM, 0, 0.1, -3.5, pk);
  add(tbox(14, 6, 6, 2), toon({ map: K.tx(K.wall('#d8d8d0', '#4a6aa0', 31, 30), 3, 2) }), 0, 3.2, -9, pk);
  add(new THREE.PlaneGeometry(9, 2.8), decal(shM.clone()), 0, 1.6, -5.98, pk, { cast: false });
  add(new THREE.BoxGeometry(12, 0.9, 0.2), toon({ color: '#3a5aa8' }), 0, 3.6, -5.9, pk);
  add(new THREE.PlaneGeometry(6, 0.6), decal(K.textMat('MINIMARKET', 900, 90, '#3a5aa8', '#ffffff', 'bold 70px sans-serif')), 0, 3.6, -5.79, pk, { cast: false });
  add(new THREE.PlaneGeometry(2.0, 0.5), decal(K.textMat('TUTUP', 400, 100, '#c8302a', '#ffffff', 'bold 70px sans-serif')), 2.4, 2.3, -5.96, pk, { cast: false });
  const wood = toon({ map: K.tx(P.planks(5), 1, 1), color: '#a0703c' });
  add(new THREE.BoxGeometry(3.2, 0.1, 0.5), wood, 0, 0.62, -2.0, pk); for (const x of [-1.4, 1.4]) add(new THREE.BoxGeometry(0.1, 0.42, 0.45), wood, x, 0.41, -2.0, pk);
  add(new THREE.BoxGeometry(3.2, 0.5, 0.08), wood, 0, 0.95, -2.25, pk);
  const pb1 = mkBike('#3a3e4a', '#2fb34a'); pb1.g.position.set(-3.6, 0, 0.6); pb1.g.rotation.y = 0.5; pk.add(pb1.g);
  const pb2 = mkBike('#5a2a2a', '#2fb34a'); pb2.g.position.set(3.8, 0, 0.8); pb2.g.rotation.y = -0.6; pk.add(pb2.g);
  add(new THREE.PlaneGeometry(1.6, 0.5), decal(K.textMat('PANGKALAN OJOL', 640, 200, '#2fb34a', '#ffffff', 'bold 72px sans-serif')), -4.6, 2.4, -5.96, pk, { cast: false });
  const pkLamp = K.lamp(-1.5, -4.2, 4.0, 1, pk); pkLamp.light.position.set(PK[0] - 0.8, 3.6, -4.2); pkLamp.light.color.set('#ffc070'); pkLamp.light.intensity = 12;
  add(new THREE.CylinderGeometry(0.22, 0.2, 0.5, 10), toon({ color: '#c8a050' }), 1.9, 0.45, -2.0, pk);   // kettle/stool
  add(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 10), toon({ color: '#f0f0f0' }), 0.9, 0.72, -2.0, pk);  // glass of coffee
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; add(new THREE.BoxGeometry(8, 6 + i * 3, 6), toon({ color: '#1a2038' }), PK[0] + Math.cos(a) * 30 - PK[0], 4, Math.sin(a) * 30 - 18, pk, { cast: false }); }
  // ---------- KAMAR RAWAT (x=-80) ----------
  const rw = new THREE.Group(); rw.position.set(...RW); W.add(rw);
  const rwWall = toon({ map: K.tx(K.wall('#cfe4dc', '#8ab0a4', 41, 40), 2, 1) });
  flat(8, 7, toon({ map: K.tx(K.tiles('#e8dcc8', '#dccfb8', 8, 7), 3, 3) }), 0, 0.0, 0, rw);
  add(tbox(8, 3, 0.1, 2), rwWall, 0, 1.5, -3.5, rw); add(tbox(0.1, 3, 7, 2), rwWall, -4, 1.5, 0, rw); add(tbox(0.1, 3, 7, 2), rwWall, 4, 1.5, 0, rw);
  add(new THREE.PlaneGeometry(8, 7), toon({ color: '#f0f2ee' }), 0, 3, 0, rw, { cast: false }).rotation.x = Math.PI / 2;
  add(new THREE.BoxGeometry(2.2, 0.5, 1.0), toon({ color: '#e8ecee' }), 0, 0.5, -2.2, rw);                 // bed
  add(new THREE.BoxGeometry(2.1, 0.12, 0.95), toon({ color: '#f8f8f4' }), 0, 0.8, -2.2, rw);
  add(new THREE.BoxGeometry(1.3, 0.1, 0.96), toon({ color: '#8ab8d8' }), 0.35, 0.88, -2.2, rw);           // blanket
  add(new THREE.BoxGeometry(0.5, 0.14, 0.6), toon({ color: '#ffffff' }), -0.8, 0.92, -2.2, rw);           // pillow
  add(new THREE.BoxGeometry(0.06, 0.9, 1.0), steel, -1.12, 1.0, -2.2, rw);
  add(new THREE.CylinderGeometry(0.02, 0.02, 1.9, 6), steel, -1.5, 0.95, -1.4, rw); add(new THREE.BoxGeometry(0.16, 0.24, 0.05), toon({ color: '#d8f0ff' }), -1.5, 1.8, -1.4, rw);
  const winR = add(new THREE.PlaneGeometry(1.6, 1.2), new THREE.MeshBasicMaterial({ color: '#22305a' }), 1.6, 1.7, -3.44, rw, { cast: false });
  for (const x of [0.8, 1.6, 2.4]) add(new THREE.BoxGeometry(0.05, 1.2, 0.05), white, x, 1.7, -3.42, rw);
  add(new THREE.BoxGeometry(0.5, 0.6, 0.45), toon({ color: '#c8a87a' }), 1.6, 0.3, -2.4, rw);              // side table
  const rwL = new THREE.PointLight('#ffe0b0', 8, 9, 1.3); rwL.position.set(RW[0] + 0.5, 2.5, -1.2); scene.add(rwL);
  return {
    state(S, f) {
      const red = S.red ?? 1; lR.material.color.set(red ? '#ff2a1e' : '#3a0a08'); lG.material.color.set(red ? '#0a3a1a' : '#2aff6a');
      tlL.color.set(red ? '#ff3020' : '#30ff70');
      drawLed(S.cd ?? '99', S.cdCol || (red ? '#ff3a2a' : '#3aff6a'));
      const bz = S.bike?.z ?? BK[2]; bike.g.position.set(S.bike?.x ?? BK[0], 0, bz);
      bikeL.intensity = (S.bikeLight ?? 1) * 18; bikeL.position.set(bike.g.position.x, 1.15, bz - 0.7); bikeL.target.position.set(bike.g.position.x, 0, bz - 8);
      const c = S.car; car.visible = !!c && (c.vis ?? 1) > 0.01;
      if (c) { car.position.set(c.x ?? 2, 0.05, c.z); const v = c.vis ?? 1; carMats.forEach((m) => { m.opacity = v; m.depthWrite = v > 0.98; }); car.traverse((o) => { if (o.isMesh) o.userData.ndSkip = v < 0.98; });
        const li = c.lights ?? 1; hlM.color.set(li > 0.5 ? '#fff8dc' : '#3a3a30'); tlM.color.set(li > 0.5 ? '#ff2a1e' : '#3a1010');
        carL.intensity = li > 0.5 ? 40 * v : 0; carL.position.set(car.position.x, 0.9, c.z - 2.3); carL.target.position.set(car.position.x, 0, c.z - 14); }
      else carL.intensity = 0;
    },
  };
}
