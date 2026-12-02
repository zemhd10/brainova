// Series "Jaring Bapak" (LOCKED for part 1-2, 3 Des 2026). Kampung nelayan:
// shoreline along x at z=4 (sand z<4 at y=0.05, sea y=0 everywhere), rumah panggung Pak Darsa (x -8..-2, z -10..-6, floor top FY=1.6,
// veranda z -6..-4.5, stairs at x≈-2.6), kolong with the biscuit tin at TIN, perahu biru-putih at BOAT (deck y 0.75) with green net,
// Fajri's tikar inside under the front window, chalk marks on the front-right kolong post.
// state: { tinLid 0..1, tinLock, items 'six'|'seven'|'watch', netSandal, pair, vapor, chalk n, calm, petro, room (lamp), anklet:[x,y,z]|null,
//          ankFly 0..1, soundLine 0..1, blackSand, netLap, footprints }
import { makeKit } from './wkit.js';
export const FY = 2.1, TIN = [-4.0, 0.05, -6.9], BOAT = [3.0, 0.05, 2.0];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, waterMat, waterU, flatNd, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(31);
  waterU.scale.value.set(0.3, 0.12);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), waterMat); sea.rotation.x = -Math.PI / 2; sea.userData.nd = flatNd; sea.receiveShadow = false; scene.add(sea);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const sandC = (base, seed) => { const [c, g] = cv(256, 256), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,250,235' : '40,32,24'},${0.05 + r() * 0.12})`; g.fillRect(r() * 256, r() * 256, 2, 2); }
    for (let i = 0; i < 10; i++) { g.strokeStyle = 'rgba(60,50,40,.12)'; g.lineWidth = 3; g.beginPath(); const y = r() * 256; g.moveTo(0, y); g.bezierCurveTo(80, y + 10, 170, y - 10, 256, y + 4); g.stroke(); } return c; };
  flat(400, 200, toon({ map: K.tx(sandC('#b9a888', 3), 80, 40) }), 0, 0.05, -96);
  flat(400, 1.0, toon({ map: K.tx(sandC('#7d705e', 4), 80, 1) }), 0, 0.095, 3.5);       // wet band (4.5 cm above sand)
  const foam = []; for (let i = 0; i < 3; i++) foam.push(add(new THREE.BoxGeometry(400, 0.02, 0.18 - i * 0.04), toon({ color: '#f4f8fa' }), 0, 0.02, 4.4 + i * 0.7, W, { cast: false }));
  // far hills, palms, neighbour stilt houses
  for (let i = 0; i < 10; i++) { const h = 14 + R() * 12; add(new THREE.ConeGeometry(22 + R() * 10, h, 7), toon({ color: ['#3f5f4a', '#4a6a52', '#38554a'][i % 3] }), -110 + i * 24, h / 2 - 1, -70 - R() * 20, W, { cast: false }); }
  const palm = (x, z, s = 1) => { const lean = (R() - 0.5) * 0.5; const t = add(new THREE.CylinderGeometry(0.1 * s, 0.17 * s, 5.5 * s, 7), toon({ color: '#8a6a4a' }), x, 2.75 * s, z); t.rotation.z = lean;
    const top = [x - Math.sin(lean) * 2.75 * s, 5.5 * s, z]; for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; const l = add(new THREE.ConeGeometry(0.35 * s, 2.6 * s, 4), toon({ color: k % 2 ? '#3f7a3a' : '#2f6a34' }), top[0] + Math.cos(a) * 1.0 * s, top[1] - 0.25 * s, top[2] + Math.sin(a) * 1.0 * s); l.rotation.z = Math.PI / 2 - Math.cos(a) * 0.2; l.rotation.y = -a; l.scale.set(1, 1, 0.25); }
    add(new THREE.SphereGeometry(0.3 * s, 8, 6), toon({ color: '#5a7a3a' }), top[0], top[1] - 0.2 * s, top[2]); };
  [[-12, -4], [-15, -9], [-10, -14], [1, -9], [5, -3], [9, -12], [16, -5], [22, -10], [-22, -6], [28, -4], [-30, -11]].forEach(([x, z]) => palm(x, z, 0.9 + R() * 0.3));
  const stilt = (x, z, col) => { const G = new THREE.Group(); G.position.set(x, 0, z); W.add(G);
    for (const a of [-1.6, 1.6]) for (const b of [-1.2, 1.2]) add(new THREE.CylinderGeometry(0.08, 0.08, 1.5, 6), toon({ color: '#5a4030' }), a, 0.75, b, G);
    add(tbox(3.6, 2.0, 2.8, 2), toon({ map: K.tx(P.planks(R() * 99 | 0), 1, 1), color: col }), 0, 2.5, 0, G);
    for (const s of [-1, 1]) { const r = add(new THREE.BoxGeometry(4.2, 0.1, 1.9), toon({ map: K.tx(P.roof(9), 2, 1), color: '#9a8a8a' }), 0, 3.85, s * 0.8, G); r.rotation.x = s * 0.55; }
    add(new THREE.BoxGeometry(0.6, 0.5, 0.05), glow('#ffd890'), 0.6, 2.6, 1.43, G, { cast: false }).userData.win = true; return G; };
  const neigh = [stilt(10, -9, '#c8a07a'), stilt(17, -8, '#b0907a'), stilt(-16, -12, '#c0a890'), stilt(25, -10, '#a8886a')];
  // moon over the sea
  const moonM = glow('#f4f0d8'); moonM.fog = false; const moon = add(new THREE.SphereGeometry(9, 20, 14), moonM, -50, 60, 230, W, { cast: false }); moon.userData.ndSkip = true;
  // ---------- RUMAH PANGGUNG ----------
  const H = new THREE.Group(); W.add(H);
  const plank = (seed, col) => toon({ map: K.tx(P.planks(seed), 1, 1), color: col });
  const postM = toon({ color: '#5a4030' }), wallM = plank(3, '#b88a5e'), wallD = plank(5, '#9a7050'), floorM = plank(7, '#a87a50');
  const posts = []; for (const x of [-8, -5, -2]) for (const z of [-10, -6, -4.5]) posts.push(add(new THREE.CylinderGeometry(0.1, 0.11, FY, 8), postM, x, FY / 2, z, H));
  add(tbox(6.2, 0.2, 5.75, 2), floorM, -5, FY - 0.1, -7.35, H);
  const wb = (w, h, d, x, y, z, m = wallM) => add(tbox(w, h, d, 1.5), m, x, y, z, H);
  wb(6, 2.4, 0.1, -5, FY + 1.2, -10); wb(0.1, 2.4, 4, -8, FY + 1.2, -8); wb(0.1, 2.4, 4, -2, FY + 1.2, -8);
  wb(1.6, 2.4, 0.1, -7.2, FY + 1.2, -6); wb(1.8, 2.4, 0.1, -4.5, FY + 1.2, -6); wb(0.8, 2.4, 0.1, -2.4, FY + 1.2, -6);
  wb(1.0, 0.7, 0.1, -5.9, FY + 0.35, -6); wb(1.0, 0.9, 0.1, -5.9, FY + 1.95, -6); wb(0.8, 0.4, 0.1, -3.2, FY + 2.2, -6);
  add(new THREE.BoxGeometry(1.1, 0.08, 0.2), postM, -5.9, FY + 0.72, -5.95, H);   // window sill
  for (const s of [-1, 1]) { const r = add(new THREE.BoxGeometry(6.8, 0.14, 3.0), toon({ map: K.tx(P.roof(9), 3, 1), color: '#7a6a6a' }), -5, FY + 3.05, -8 + s * 1.28, H); r.rotation.x = s * 0.62; }
  for (const x of [-8, -2]) { const gab = new THREE.Shape(); gab.moveTo(-2, 0); gab.lineTo(2, 0); gab.lineTo(0, 1.25); gab.closePath(); const m = add(new THREE.ShapeGeometry(gab), wallD, x, FY + 2.4, -8, H); m.rotation.y = Math.PI / 2; m.material = wallD.clone(); m.material.side = THREE.DoubleSide; }
  const vr = add(new THREE.BoxGeometry(6.6, 0.1, 1.9), toon({ map: K.tx(P.roof(9), 3, 1), color: '#7a6a6a' }), -5, FY + 2.25, -5.25, H); vr.rotation.x = 0.18;
  for (const x of [-8, -2]) add(new THREE.CylinderGeometry(0.07, 0.07, 2.1, 7), postM, x, FY + 1.05, -4.55, H);
  for (let i = 0; i < 5; i++) add(new THREE.BoxGeometry(0.8, 0.08, 0.32), floorM, -2.6, FY - 0.3 - i * 0.38, -4.3 + i * 0.35, H);   // stairs down to the sand
  for (const x of [-7.95, -7.4, -6.85, -6.3]) add(new THREE.BoxGeometry(0.05, 0.6, 0.05), postM, x, FY + 0.3, -4.55, H);
  add(new THREE.BoxGeometry(1.7, 0.05, 0.06), postM, -7.1, FY + 0.6, -4.55, H);
  // chalk marks on the front-right post
  const chalk = []; for (let i = 0; i < 3; i++) chalk.push(add(new THREE.BoxGeometry(0.014, 0.2, 0.008), glow('#e8e8de'), -2.04 + i * 0.04, 1.05, -4.39, H, { cast: false }));
  // veranda chair (faces +z) + net basket
  const chair = new THREE.Group(); chair.position.set(-6.4, FY, -5.15); H.add(chair);
  add(new THREE.BoxGeometry(0.62, 0.06, 0.55), postM, 0, 0.45, 0, chair); add(new THREE.BoxGeometry(0.62, 0.6, 0.05), postM, 0, 0.75, -0.27, chair);
  for (const [x, z] of [[-0.27, -0.23], [0.27, -0.23], [-0.27, 0.23], [0.27, 0.23]]) add(new THREE.BoxGeometry(0.05, 0.45, 0.05), postM, x, 0.22, z, chair);
  // door + window glow
  add(new THREE.BoxGeometry(0.8, 2.0, 0.05), wallD, -3.2, FY + 1.0, -6.12, H, { cast: false });
  const doorGlow = add(new THREE.BoxGeometry(0.06, 1.8, 0.02), glow('#ffcf80'), -2.82, FY + 0.95, -6.04, H, { cast: false });
  // ---------- INTERIOR: Fajri's tikar under the window ----------
  const tikC = (() => { const [c, g] = cv(128, 256); for (let y = 0; y < 256; y += 8) { g.fillStyle = (y / 8) % 2 ? '#d8b46a' : '#c89a50'; g.fillRect(0, y, 128, 8); } g.strokeStyle = '#a8443a'; g.lineWidth = 8; g.strokeRect(8, 8, 112, 240); return c; })();
  add(new THREE.BoxGeometry(0.95, 0.045, 1.9), toon({ map: K.tx(tikC, 1, 1) }), -5.9, FY + 0.0225, -7.25, H);   // top FY+0.045
  const pillow = add(new THREE.BoxGeometry(0.55, 0.12, 0.32), toon({ color: '#f2ece0' }), -5.9, FY + 0.1, -8.0, H);
  add(new THREE.BoxGeometry(0.9, 0.05, 0.45), toon({ color: '#5a7ab0' }), -5.9, FY + 0.07, -6.6, H);   // sarung blanket
  const roomLamp = add(new THREE.SphereGeometry(0.05, 8, 6), glow('#ffd890'), -7.6, FY + 0.32, -9.6, H, { cast: false });
  add(new THREE.CylinderGeometry(0.05, 0.06, 0.2, 8), toon({ color: '#6a5a4a' }), -7.6, FY + 0.17, -9.6, H);
  const roomL = new THREE.PointLight('#ffb860', 3, 6, 1.5); roomL.position.set(-7.4, FY + 0.6, -9.3); scene.add(roomL);
  const moonIn = new THREE.PointLight('#9ab0ff', 0, 5, 1.2); moonIn.position.set(-5.9, FY + 1.2, -6.3); scene.add(moonIn);
  // floor pieces of black sand (part 2)
  const bsand = new THREE.Group(); H.add(bsand); for (let i = 0; i < 30; i++) add(new THREE.SphereGeometry(0.02 + R() * 0.02, 5, 4), toon({ color: '#22201e' }), -3.4 + (R() - 0.5) * 0.7, FY + 0.012, -5.0 + (R() - 0.5) * 0.6, bsand, { cast: false }).scale.y = 0.4;
  // ---------- KOLONG: tin + petromaks ----------
  const tinG = new THREE.Group(); tinG.position.set(...TIN); W.add(tinG);
  const rust = toon({ map: K.tx((() => { const [c, g] = cv(256, 64), r = P.rng(8); g.fillStyle = '#9a8a6a'; g.fillRect(0, 0, 256, 64); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${130 + r() * 50},${60 + r() * 30},30,${0.3 + r() * 0.4})`; g.beginPath(); g.ellipse(r() * 256, r() * 64, 3 + r() * 12, 2 + r() * 6, 0, 0, 7); g.fill(); } g.fillStyle = '#6a5a3a'; g.fillRect(0, 6, 256, 4); g.fillRect(0, 54, 256, 4); return c; })(), 2, 1), side: THREE.DoubleSide });
  add(new THREE.CylinderGeometry(0.2, 0.2, 0.2, 24, 1, true), rust, 0, 0.1, 0, tinG);
  add(new THREE.CylinderGeometry(0.2, 0.2, 0.01, 24), toon({ color: '#4a3a2a' }), 0, 0.005, 0, tinG);
  const itemCanvas = (kind) => { const [c, g] = cv(512, 512); g.fillStyle = '#3a2e22'; g.fillRect(0, 0, 512, 512);
    const wet = (x, y, rx, ry) => { g.fillStyle = 'rgba(160,200,230,0.25)'; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
    const tag = (x, y, name, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#f2ead6'; g.fillRect(-58, -18, 116, 36); g.strokeStyle = '#2a2030'; g.lineWidth = 3; g.strokeRect(-58, -18, 116, 36); g.fillStyle = '#2a2030'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name, 0, 1); g.restore(); };
    const ol = (fill) => { g.fillStyle = fill; g.fill(); g.lineWidth = 6; g.strokeStyle = '#1e1810'; g.stroke(); };
    if (kind === 'watch') { // others pushed to the rim, the watch at the bottom
      g.save(); g.translate(256, 270); g.beginPath(); g.ellipse(0, 0, 70, 70, 0, 0, 7); ol('#8a7a5a'); g.beginPath(); g.ellipse(0, 0, 52, 52, 0, 0, 7); ol('#d8d0b8');
      g.strokeStyle = '#2a2030'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -36); g.moveTo(0, 0); g.lineTo(26, 10); g.stroke();
      g.fillStyle = '#5a4630'; g.fillRect(-30, -160, 60, 90); g.fillRect(-30, 70, 60, 90); g.restore(); wet(256, 270, 120, 150);
      g.fillStyle = '#5a5a5a'; g.fillRect(40, 60, 90, 22); tag(110, 120, 'BU YATI', -0.3); g.beginPath(); g.ellipse(420, 120, 50, 30, 0, 0, 7); ol('#222'); tag(400, 190, 'PAK RUSLI', 0.2);
      return c; }
    // comb
    g.save(); g.translate(150, 150); g.rotate(-0.4); g.fillStyle = '#c84a4a'; g.fillRect(-80, -16, 160, 26); for (let i = 0; i < 14; i++) g.fillRect(-76 + i * 11, 8, 6, 30); g.restore(); tag(150, 225, 'BU YATI', -0.2);
    // peci
    g.beginPath(); g.ellipse(360, 140, 85, 52, 0.2, 0, 7); ol('#1e1e24'); g.strokeStyle = '#4a4a5a'; g.lineWidth = 5; g.beginPath(); g.ellipse(360, 140, 60, 34, 0.2, 0, 7); g.stroke(); tag(360, 220, 'PAK RUSLI', 0.15);
    // bracelet
    g.beginPath(); g.ellipse(130, 340, 52, 52, 0, 0, 7); g.lineWidth = 14; g.strokeStyle = '#d8b040'; g.stroke(); tag(140, 420, 'NENG SITI', 0.1);
    // glasses
    g.lineWidth = 7; g.strokeStyle = '#1e1810'; g.beginPath(); g.ellipse(300, 330, 30, 24, 0, 0, 7); g.moveTo(390, 330); g.ellipse(360, 330, 30, 24, 0, 0, 7); g.moveTo(330, 330); g.lineTo(330, 330); g.stroke(); tag(330, 385, 'MBAH KARTO', -0.1);
    // key + ring
    g.fillStyle = '#b8b8c0'; g.fillRect(420, 260, 60, 14); g.beginPath(); g.ellipse(415, 267, 18, 18, 0, 0, 7); ol('#b8b8c0'); tag(440, 310, 'MAS DODI', 0.3);
    // small toy boat
    g.beginPath(); g.moveTo(220, 460); g.lineTo(320, 460); g.lineTo(300, 490); g.lineTo(240, 490); g.closePath(); ol('#e8e8e8'); tag(270, 440, 'DIK ANDI', 0);
    if (kind === 'seven') { g.save(); g.translate(256, 250); g.rotate(0.5); g.beginPath(); g.roundRect(-34, -90, 68, 180, 30); ol('#2f86d8'); g.strokeStyle = '#1a4a8a'; g.lineWidth = 10; g.beginPath(); g.moveTo(0, -60); g.lineTo(-30, 0); g.moveTo(0, -60); g.lineTo(30, 0); g.stroke(); g.restore(); }
    [[150, 150, 90, 50], [360, 140, 90, 60], [130, 340, 60, 60], [330, 330, 70, 40]].forEach((e) => wet(...e));
    return c; };
  const itemTex = { six: K.tx(itemCanvas('six')), seven: K.tx(itemCanvas('seven')), watch: K.tx(itemCanvas('watch')) };
  const itemM = toon({ map: itemTex.six });
  const items = add(new THREE.CircleGeometry(0.19, 28), itemM, 0, 0.13, 0, tinG, { cast: false }); items.rotation.x = -Math.PI / 2;
  const lid = add(new THREE.CylinderGeometry(0.212, 0.212, 0.035, 24), toon({ map: rust.map, color: '#c8b890' }), 0, 0.215, 0, tinG);
  const lock = new THREE.Group(); tinG.add(lock); lock.position.set(0, 0.17, 0.215);
  add(new THREE.BoxGeometry(0.07, 0.07, 0.03), toon({ color: '#d8a83a' }), 0, -0.02, 0.015, lock);
  add(new THREE.TorusGeometry(0.025, 0.007, 6, 12, Math.PI), toon({ color: '#c8c8d0' }), 0, 0.015, 0.015, lock);
  // petromaks under the floor
  const pet = new THREE.Group(); pet.position.set(-4.5, FY - 0.45, -6.6); W.add(pet);
  add(new THREE.CylinderGeometry(0.004, 0.004, 0.25, 4), postM, 0, 0.13, 0, pet, { cast: false });
  add(new THREE.ConeGeometry(0.13, 0.1, 10), toon({ color: '#c8c8c8' }), 0, 0.0, 0, pet, { cast: false });
  const petGlow = add(new THREE.SphereGeometry(0.07, 10, 8), glow('#fff0b0'), 0, -0.1, 0, pet, { cast: false });
  add(new THREE.CylinderGeometry(0.05, 0.08, 0.14, 10), toon({ color: '#9a9aa2' }), 0, -0.24, 0, pet, { cast: false });
  const petL = new THREE.PointLight('#ffcf80', 0, 9, 1.4); petL.position.set(-4.4, FY - 0.7, -6.3); scene.add(petL);
  // ---------- PERAHU biru-putih + jaring ----------
  const B = new THREE.Group(); B.position.set(...BOAT); W.add(B);
  const hs = new THREE.Shape(); hs.moveTo(-2.5, 0); hs.quadraticCurveTo(-1.6, -0.72, 0, -0.75); hs.quadraticCurveTo(1.6, -0.72, 2.6, 0); hs.quadraticCurveTo(1.6, 0.72, 0, 0.75); hs.quadraticCurveTo(-1.6, 0.72, -2.5, 0);
  const deckM = toon({ map: K.tx(P.planks(2, 0), 2, 1), color: '#b8946a' });
  const hull = (h, y0, side, sc) => { const g = new THREE.ExtrudeGeometry(hs, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); const m = add(g, [deckM, side], 0, 0, 0, B); m.scale.set(sc, 1, sc); return m; };
  hull(0.4, 0, toon({ color: '#2f6ab8' }), 0.9); hull(0.3, 0.4, toon({ color: '#f2f2ee' }), 1.0); add(new THREE.BoxGeometry(5.0, 0.05, 0.02), toon({ color: '#c83a3a' }), 0, 0.55, 0.755, B, { cast: false });
  const netC = (() => { const [c, g] = cv(128, 128); g.fillStyle = '#2a5a36'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#6ab878'; g.lineWidth = 3; for (let i = -128; i < 256; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.moveTo(i, 128); g.lineTo(i + 128, 0); g.stroke(); } return c; })();
  const netM = toon({ map: K.tx(netC, 2, 2) });
  const netG = new THREE.Group(); B.add(netG);
  [[-0.6, 0.0, 0.5], [-0.1, 0.15, 0.42], [0.4, -0.1, 0.38], [-0.3, -0.3, 0.32], [0.2, 0.32, 0.3]].forEach(([x, z, r]) => { const m = add(new THREE.SphereGeometry(r, 12, 8), netM, x, 0.72, z, netG); m.scale.y = 0.45; });
  const drape = add(new THREE.PlaneGeometry(1.2, 0.5), toon({ map: K.tx(netC, 2, 1), side: THREE.DoubleSide }), -0.4, 0.5, 0.79, B, { cast: false });
  // floats + paddle
  for (let i = 0; i < 4; i++) add(new THREE.SphereGeometry(0.06, 8, 6), toon({ color: '#ff8a2a' }), -1.2 + i * 0.25, 0.75, 0.82, B, { cast: false });
  const pad = add(new THREE.BoxGeometry(2.2, 0.04, 0.12), postM, 1.4, 0.8, -0.3, B); pad.rotation.y = 0.2;
  // ---------- sandals ----------
  const sandal = (wet) => { const G = new THREE.Group(); const m = toon({ color: wet ? '#1f5a9a' : '#2f86d8' });
    const sole = add(new THREE.CapsuleGeometry(0.05, 0.16, 4, 10), m, 0, 0.012, 0, G); sole.rotation.x = Math.PI / 2; sole.scale.set(1, 1, 0.22);
    const strap = toon({ color: wet ? '#123a6a' : '#1a4a8a' });
    for (const s of [-1, 1]) { const A = new THREE.Vector3(0, 0.026, -0.075), Bv = new THREE.Vector3(s * 0.047, 0.022, 0.03), d = Bv.clone().sub(A);
      const st = add(new THREE.CylinderGeometry(0.009, 0.009, d.length(), 5), strap, 0, 0, 0, G); st.position.copy(A).addScaledVector(d, 0.5); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
    add(new THREE.SphereGeometry(0.012, 6, 5), strap, 0, 0.026, -0.075, G);
    add(new THREE.TorusGeometry(0.012, 0.004, 5, 10), toon({ color: '#c8c8d0' }), 0.042, 0.03, 0.02, G);   // wire splice
    const drops = []; if (wet) for (let i = 0; i < 3; i++) drops.push(add(new THREE.SphereGeometry(0.008, 6, 5), toon({ color: '#bfe6ff' }), -0.03 + i * 0.03, 0.0, 0.07 - i * 0.05, G, { cast: false }));
    G.userData.drops = drops; W.add(G); return G; };
  const sNet = sandal(true); sNet.position.set(BOAT[0] - 0.15, 0.97, BOAT[2] + 0.1); sNet.rotation.y = 0.5; sNet.scale.setScalar(1.35);
  const sWet = sandal(true), sDry = sandal(false); sWet.position.set(0.92, 0.062, 2.6); sDry.position.set(0.79, 0.062, 2.6); sWet.rotation.y = 0.08; sDry.rotation.y = -0.05;
  const vapor = []; for (let i = 0; i < 5; i++) vapor.push(add(new THREE.SphereGeometry(0.02 + i * 0.006, 8, 6), toon({ color: '#eef6ff', transparent: true, opacity: 0.4 }), 0.95, 0.1, 2.6, W, { cast: false }));
  vapor.forEach((v) => (v.userData.ndSkip = true));
  // ---------- anklet (gelang kaki perak + lonceng) ----------
  const ank = new THREE.Group(); W.add(ank);
  add(new THREE.TorusGeometry(0.05, 0.006, 6, 20), toon({ color: '#e8eaf0' }), 0, 0, 0, ank).rotation.x = Math.PI / 2;
  const bell = add(new THREE.SphereGeometry(0.014, 8, 6), toon({ color: '#d8dce8' }), 0.05, -0.012, 0, ank);
  const ankGlow = add(new THREE.SphereGeometry(0.085, 10, 8), glow('#f4faff'), 0, 0, 0, W, { cast: false });
  // sound line from the pillow to the window (part 2)
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-5.9, FY + 0.2, -7.9), new THREE.Vector3(-5.8, FY + 0.6, -7.0), new THREE.Vector3(-5.9, FY + 1.0, -6.0), new THREE.Vector3(-5.2, FY + 1.6, -2.0), new THREE.Vector3(-3, 2.2, 6)]);
  const sl = add(new THREE.TubeGeometry(curve, 80, 0.012, 5, false), glow('#bfe6ff'), 0, 0, 0, W, { cast: false }); sl.userData.ndSkip = true;
  const slN = sl.geometry.index.count;
  return {
    state(S, f) {
      const lidK = S.tinLid ?? 0; lid.position.set(lidK * 0.36, 0.215 - lidK * 0.17, lidK * 0.05); lid.rotation.z = -lidK * 1.25;
      lock.visible = !!S.tinLock; itemM.map = itemTex[S.items || 'six'];
      const pk = S.petro ?? 0; petGlow.visible = pk > 0.01; petL.intensity = 6 * pk;
      roomLamp.visible = !!S.room; roomL.intensity = S.room ? 2.2 : 0; moonIn.intensity = S.room ? 1.6 : 0; doorGlow.visible = !!S.room || !!S.houseLit;
      chalk.forEach((c, i) => (c.visible = i < (S.chalk ?? 0)));
      sNet.visible = !!S.netSandal; sWet.visible = sDry.visible = !!S.pair;
      [sNet, sWet].forEach((s) => s.userData.drops.forEach((d, i) => { const ph = ((f / 40) + i * 0.33) % 1; d.position.y = -ph * 0.06; d.visible = ph < 0.9; }));
      vapor.forEach((v, i) => { const ph = ((f / 75) + i / 5) % 1; v.visible = !!S.vapor; v.position.set(0.92 + Math.sin(ph * 4 + i) * 0.02, 0.08 + ph * 0.16, 2.6 + Math.cos(ph * 3 + i) * 0.015); v.material.opacity = 0.45 * Math.sin(ph * Math.PI); });
      const calm = !!S.calm; foam.forEach((m, i) => { m.visible = !calm; m.position.z = 4.45 + i * 0.7 + 0.35 * Math.sin(f / 45 + i * 1.3); });
      waterU.scale.value.set(calm ? 0.02 : 0.3, calm ? 0.01 : 0.12);
      ank.visible = !!S.anklet; ankGlow.visible = !!S.ankGlow && !!S.anklet;
      if (S.anklet) { ank.position.set(...S.anklet); ank.rotation.y = f * 0.02 * (S.ankSpin || 0); bell.position.y = -0.012 + 0.004 * Math.sin(f * Math.PI * 2 / 30) * (S.ring || 0); ankGlow.position.set(...S.anklet); }
      const k = S.soundLine ?? 0; sl.visible = k > 0.01; sl.geometry.setDrawRange(0, Math.floor(slN * k / 3) * 3);
      bsand.visible = !!S.blackSand; netG.visible = S.boatNet ?? true;
      neigh.forEach((n) => n.children.forEach((c) => { if (c.userData.win) c.visible = !!S.night; }));
    },
  };
}
