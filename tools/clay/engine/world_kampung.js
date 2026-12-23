// Kampungeri world: alley at night with pos ronda (z=-5, left), warung Bu Ningsih (z=-16, right), rumah warga (z=-25, left)
// and the pohon beringin field at the end (trunk z=-49). Marks/cameras/solids for this map live in marks.js.
import { makeKit } from './wkit.js';
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W);
  const R = P.rng(23);
  const bambooCv = (base = '#c9a35a') => { const [c, g] = cv(256, 256); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(90,60,20,.18)' : 'rgba(255,240,200,.12)'; g.fillRect(i * 32, 0, 32, 256); g.fillStyle = 'rgba(60,40,15,.55)'; g.fillRect(i * 32, 0, 3, 256);
      for (let k = 0; k < 3; k++) g.fillRect(i * 32, ((i * 53 + k * 90) % 256), 32, 4); } return c; };
  const gedekCv = () => { const [c, g] = cv(256, 256); g.fillStyle = '#b8935a'; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 16) for (let x = 0; x < 256; x += 16) { g.fillStyle = ((x + y) / 16) % 2 ? '#a07a42' : '#d0ad6c'; g.fillRect(x + 1, y + 1, 14, 14); } return c; };
  const bamboo = toon({ map: K.tx(bambooCv(), 1, 1) });
  // ---------- ALLEY ----------
  const road = add(new THREE.PlaneGeometry(3.4, 56), toon({ map: K.tx(K.asphalt(), 2, 28) }), 0, 0, -12, W, { cast: false }); road.rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.25, 0.08, 54), toon({ color: '#8d8f96' }), s * 1.58, 0.04, -11, W);
  const yard = add(new THREE.PlaneGeometry(4.2, 9.5), toon({ map: K.tx(P.dirt(4), 2, 4) }), -3.8, 0.012, -5, W, { cast: false }); yard.rotation.x = -Math.PI / 2;
  const wallCols = ['#9cc7c0', '#efe2c4', '#e9b9b0', '#c9d6a3', '#d7d0e8', '#f1cf98'];
  const lit = glow('#ffd77a'), dark = toon({ color: '#2a3148' }), wood = toon({ color: '#7a5434' }), frame = toon({ color: '#f4f1ea' });
  for (const s of [-1, 1]) {
    let z = 14; let i = s > 0 ? 3 : 1;
    while (z > -38.5) {
      const len = 4 + R() * 3, h = 2.4 + R() * 1.2, col = wallCols[(i++) % wallCols.length];
      const zc = z - len / 2;
      const clear = s < 0 ? [[-9.6, -0.4], [-29.5, -20.5]] : [[-9.6, -0.4], [-19.6, -12.4]];
      if (clear.some(([a, b]) => z - len < b && z > a)) { z -= len; continue; } // clearings: pos ronda, warung, rumah
      if (z - len < -38.5) { z -= len; continue; }
      add(tbox(0.4, h, len, 2), toon({ map: K.tx(K.wall(col, '#7b7f8a', i), 1, 1) }), s * 1.85, h / 2, zc, W);
      const fx = s * 1.64;
      if (R() < 0.7) { const wz = z - len * (0.3 + R() * 0.4), wy = 1.5 + R() * 0.3; const on = R() < 0.5;
        add(new THREE.BoxGeometry(0.06, 0.9, 0.95), frame, fx, wy, wz, W, { cast: false });
        add(new THREE.BoxGeometry(0.07, 0.76, 0.81), on ? lit : dark, fx - s * 0.005, wy, wz, W, { cast: false }); }
      if (R() < 0.5) add(new THREE.BoxGeometry(0.08, 2.0, 0.9), wood, fx, 1.0, z - len * 0.78, W, { cast: false });
      if (R() < 0.4) K.plant(s * 1.35, z - len * 0.2, 1, W);
      z -= len;
    }
  }
  // house behind the clearing (with a lit window)
  add(tbox(0.4, 3.0, 9.6, 2), toon({ map: K.tx(K.wall('#e8d9b4', '#8a7f6a', 5), 3, 1) }), -6.0, 1.5, -5, W);
  add(new THREE.BoxGeometry(0.06, 0.9, 1.1), frame, -5.78, 1.6, -3.2, W, { cast: false });
  add(new THREE.BoxGeometry(0.07, 0.76, 0.95), lit, -5.77, 1.6, -3.2, W, { cast: false });
  for (const zz of [-0.5, -9.5]) add(tbox(4.2, 1.2, 0.2, 2), toon({ map: K.tx(K.bricks('#a65a42', 3), 2, 1) }), -3.9, 0.6, zz, W);
  // right-side yard behind the cameras: low wall + dirt
  const yard2 = add(new THREE.PlaneGeometry(3.0, 9.5), toon({ map: K.tx(P.dirt(5), 2, 4) }), 3.2, 0.012, -5, W, { cast: false }); yard2.rotation.x = -Math.PI / 2;
  add(tbox(0.25, 1.1, 9.6, 2), toon({ map: K.tx(K.bricks('#a65a42', 4), 4, 1) }), 4.6, 0.55, -5, W);
  // banana trees
  const banana = (x, z, s = 1) => { add(new THREE.CylinderGeometry(0.1 * s, 0.14 * s, 2.2 * s, 8), toon({ color: '#6f8a3a' }), x, 1.1 * s, z, W);
    for (let k = 0; k < 6; k++) { const piv = new THREE.Group(); piv.position.set(x, 2.15 * s, z); piv.rotation.y = k * 1.05; W.add(piv);
      const leaf = add(new THREE.BoxGeometry(1.5 * s, 0.03, 0.42 * s), toon({ color: k % 2 ? '#4f9a3a' : '#3f8030' }), 0.72 * s, 0.12, 0, piv); leaf.rotation.z = -0.35 - (k % 3) * 0.15; } };
  banana(-5.0, -8.4, 1.1); banana(-5.2, -1.4, 0.95);
  // wires + lamps
  for (let k = 0; k < 7; k++) { const wire = add(new THREE.CylinderGeometry(0.012, 0.012, 3.8, 4), toon({ color: '#1f2230' }), 0, 3.6 + (k % 2) * 0.2, 8 - k * 11, W, { cast: false }); wire.rotation.z = Math.PI / 2 + (k % 2 ? 0.05 : -0.04); }
  const lamps = [K.lamp(1.5, -34, 4.2, -1, W), K.lamp(-1.5, -27, 4.2, 1, W), K.lamp(-1.5, -19, 4.2, 1, W), K.lamp(1.5, -11, 4.2, -1, W), K.lamp(1.5, -3.5, 4.2, -1, W), K.lamp(-1.5, 9, 4.2, 1, W)];  // ordered far -> near
  for (let k = 0; k < 10; k++) for (const s of [-1, 1]) { const r = add(new THREE.ConeGeometry(3, 1.6, 4), toon({ color: k % 2 ? '#8a4a3a' : '#5a6a8a' }), s * (4.8 + R() * 2), 3.8 + R(), 10 - k * 5, W, { cast: false }); r.rotation.y = Math.PI / 4; }
  // moon (never fogged)
  const moon = new THREE.Mesh(new THREE.SphereGeometry(9, 24, 16), new THREE.MeshBasicMaterial({ color: '#fff4cf', fog: false })); moon.position.set(-38, 95, -230); W.add(moon);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({ map: P.tex(P.radial('255,240,200', 0.35)), transparent: true, depthWrite: false, fog: false }));
  halo.position.copy(moon.position); halo.userData.ndSkip = true; W.add(halo);
  // ---------- POS RONDA (centre -2.9, -5) ----------
  const H = new THREE.Group(); H.position.set(-2.9, 0, -5); W.add(H);
  add(new THREE.BoxGeometry(1.6, 0.42, 2.6), toon({ map: K.tx(gedekCv(), 2, 1) }), 0, 0.21, 0, H);
  add(new THREE.BoxGeometry(1.7, 0.07, 2.7), bamboo, 0, 0.455, 0, H);
  for (const [px, pz] of [[0.75, 1.25], [-0.75, 1.25], [0.75, -1.25], [-0.75, -1.25]]) add(new THREE.CylinderGeometry(0.065, 0.075, 2.45, 8), toon({ color: '#b08a48' }), px, 1.22, pz, H);
  add(new THREE.BoxGeometry(0.08, 0.9, 2.6), toon({ map: K.tx(gedekCv(), 2, 1) }), -0.78, 0.95, 0, H);
  add(new THREE.BoxGeometry(1.7, 0.1, 0.1), toon({ color: '#8a6a38' }), 0, 2.4, 1.25, H); add(new THREE.BoxGeometry(1.7, 0.1, 0.1), toon({ color: '#8a6a38' }), 0, 2.4, -1.25, H);
  add(new THREE.BoxGeometry(0.1, 0.1, 2.7), toon({ color: '#8a6a38' }), 0.75, 2.4, 0, H);
  const roof = add(new THREE.ConeGeometry(1.75, 0.95, 4), toon({ map: K.tx(P.roof(9), 2, 2) }), 0, 2.92, 0, H); roof.rotation.y = Math.PI / 4; roof.scale.set(0.95, 1, 1.32);
  const sign = add(new THREE.PlaneGeometry(1.25, 0.36), K.textMat('POS RONDA', 700, 200, '#f2e6c4', '#7a2a1a', 'bold 92px sans-serif', false, '#5a3a1a'), 0.82, 2.12, 0, H, { cast: false }); sign.rotation.y = Math.PI / 2;
  // props on the bale: thermos, two glasses, checker board
  add(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 12), toon({ color: '#c63a32' }), -0.45, 0.64, 0.25, H);
  for (const zz of [-0.1, 0.05]) add(new THREE.CylinderGeometry(0.04, 0.035, 0.1, 10), toon({ color: '#5a3420' }), -0.3, 0.54, zz, H);
  const [cc, cg] = cv(256, 256); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { cg.fillStyle = (i + j) % 2 ? '#3a2a1a' : '#e8d8b0'; cg.fillRect(i * 32, j * 32, 32, 32); }
  add(new THREE.BoxGeometry(0.4, 0.03, 0.4), [wood, wood, toon({ map: K.tx(cc) }), wood, wood, wood], -0.5, 0.505, -0.55, H);
  // hanging bulb
  const bulb = add(new THREE.SphereGeometry(0.08, 10, 8), glow('#fff0c0'), 0.1, 2.1, 0, H, { cast: false });
  add(new THREE.CylinderGeometry(0.006, 0.006, 0.3, 4), toon({ color: '#222' }), 0.1, 2.28, 0, H, { cast: false });
  const hl = new THREE.PointLight('#ffd9a0', 7, 7, 1.4); hl.position.set(-2.8, 2.0, -5); scene.add(hl);
  // kentongan on the front-right post (z=-6.25), swings when bonked
  const kp = new THREE.Group(); kp.position.set(0.75, 1.78, -1.12); H.add(kp);
  add(new THREE.CylinderGeometry(0.008, 0.008, 0.18, 4), toon({ color: '#2a2020' }), 0, -0.09, 0, kp, { cast: false });
  const kBody = add(new THREE.CylinderGeometry(0.075, 0.08, 0.55, 12), toon({ color: '#8a5530' }), 0, -0.46, 0, kp);
  add(new THREE.BoxGeometry(0.03, 0.34, 0.035), toon({ color: '#1e120a' }), 0.07, -0.46, 0, kp, { cast: false });
  for (const yy of [-0.22, -0.7]) add(new THREE.TorusGeometry(0.08, 0.012, 6, 14), toon({ color: '#3a2412' }), 0, yy, 0, kp).rotation.x = Math.PI / 2;

  // ---------- WARUNG BU NINGSIH (right, front faces -x at x=2.05, centre z=-16) ----------
  const Wg = new THREE.Group(); Wg.position.set(0, 0, -16); W.add(Wg);
  const yardW = add(new THREE.PlaneGeometry(3.2, 7.4), toon({ map: K.tx(P.dirt(6), 2, 4) }), 3.2, 0.012, 0, Wg, { cast: false }); yardW.rotation.x = -Math.PI / 2;
  add(tbox(0.3, 3.0, 3.6, 2), toon({ map: K.tx(K.wall('#f3d98a', '#8a7f6a', 7), 2, 1) }), 4.5, 1.5, 0, Wg);
  for (const zz of [-1.65, 1.65]) add(tbox(2.6, 3.0, 0.2, 2), toon({ map: K.tx(K.wall('#f3d98a', '#8a7f6a', 8), 2, 1) }), 3.25, 1.5, zz, Wg);
  add(new THREE.BoxGeometry(0.5, 0.82, 2.4), toon({ map: K.tx(P.planks(4), 2, 1) }), 2.15, 0.41, 0, Wg);
  add(new THREE.BoxGeometry(0.6, 0.06, 2.5), toon({ color: '#c79a5a' }), 2.15, 0.84, 0, Wg);
  const goods = ['#e2483a', '#f2c230', '#3a9ad9', '#5ab55a', '#f08a2a', '#b05ad9', '#ffffff'];
  for (let r = 0; r < 3; r++) { add(new THREE.BoxGeometry(0.4, 0.04, 2.8), toon({ color: '#8a5a32' }), 4.15, 0.9 + r * 0.55, 0, Wg);
    for (let k = 0; k < 9; k++) add(new THREE.BoxGeometry(0.22, 0.26 + (k % 3) * 0.06, 0.22), toon({ color: goods[(k + r * 2) % goods.length] }), 4.12, 1.06 + r * 0.55 + (k % 3) * 0.03, -1.15 + k * 0.29, Wg); }
  for (let k = 0; k < 4; k++) { const jar = add(new THREE.CylinderGeometry(0.1, 0.1, 0.24, 14), new THREE.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.55, roughness: 0.1 }), 2.1, 0.99, -0.85 + k * 0.55, Wg); }
  for (let k = 0; k < 9; k++) { const st = add(new THREE.BoxGeometry(0.02, 0.5, 0.07), toon({ color: goods[k % goods.length] }), 1.95, 2.12, -1.1 + k * 0.275, Wg, { cast: false }); }  // hanging sachet strips
  const awn = add(new THREE.BoxGeometry(2.9, 0.06, 3.7), toon({ map: K.tx(K.curtainCanvas('#d8392b'), 4, 1) }), 3.05, 2.55, 0, Wg); awn.rotation.z = 0.12;
  const [swc, swg] = cv(600, 250); swg.fillStyle = '#2f4a2a'; swg.fillRect(0, 0, 600, 250); swg.fillStyle = '#fff4d6'; swg.fillRect(12, 12, 576, 226);
  swg.fillStyle = '#2f6a3a'; swg.textAlign = 'center'; swg.textBaseline = 'middle'; swg.font = 'bold 88px sans-serif'; swg.fillText('WARUNG', 300, 78); swg.font = 'bold 70px sans-serif'; swg.fillText('BU NINGSIH', 300, 172);
  const swt = new THREE.CanvasTexture(swc); swt.colorSpace = THREE.SRGBColorSpace;
  const sw = add(new THREE.PlaneGeometry(1.2, 0.5), new THREE.MeshBasicMaterial({ map: swt }), 1.8, 2.72, 0, Wg, { cast: false }); sw.rotation.y = -Math.PI / 2;
  const bench = add(new THREE.BoxGeometry(0.4, 0.06, 1.4), toon({ color: '#9a6a3a' }), 2.35, 0.43, -2.85, Wg);
  for (const zz of [-3.45, -2.25]) add(new THREE.BoxGeometry(0.34, 0.4, 0.06), toon({ color: '#7a4a2a' }), 2.35, 0.2, zz, Wg);
  add(new THREE.SphereGeometry(0.07, 10, 8), glow('#fff0c0'), 2.4, 2.3, 0, Wg, { cast: false });
  const wl = new THREE.PointLight('#ffd9a0', 6, 7, 1.4); wl.position.set(2.2, 2.2, -16); scene.add(wl);
  // ---------- RUMAH WARGA (left, facade x=-3.85, door z=-25, teras 0.15 high) ----------
  const Rm = new THREE.Group(); Rm.position.set(0, 0, -25); W.add(Rm);
  add(tbox(0.3, 3.3, 9.0, 2), toon({ map: K.tx(K.wall('#bfe0d8', '#6a8a84', 9), 3, 1) }), -4.0, 1.65, 0, Rm);
  add(new THREE.BoxGeometry(1.65, 0.15, 8.8), toon({ map: K.tx(K.tiles('#d9c7a8', '#c4ae8a', 8, 5), 2, 6) }), -3.18, 0.075, 0, Rm);
  add(new THREE.BoxGeometry(0.08, 2.15, 1.05), toon({ color: '#6a4426' }), -3.83, 1.15, 0, Rm);
  const doorP = new THREE.Group(); doorP.position.set(-3.8, 0.15, 0.45); Rm.add(doorP);
  add(new THREE.BoxGeometry(0.06, 1.95, 0.9), toon({ map: K.tx(P.planks(6, 1), 1, 1) }), 0, 0.975, -0.45, doorP);
  add(new THREE.SphereGeometry(0.03, 8, 6), toon({ color: '#d8b040' }), 0.05, 0.95, -0.8, doorP);
  const doorDark = add(new THREE.BoxGeometry(0.02, 1.95, 0.9), toon({ color: '#0d0f1c' }), -3.775, 1.125, 0, Rm, { cast: false });   // in front of the door-frame box, so an open door shows a dark interior
  const litR = glow('#ffd77a'), bulbR = glow('#fff0c0');   // jendela & bohlam teras rumah ikut meredup bersama S.rumah (sejak ep24)
  for (const zz of [-1.9, 1.9]) { add(new THREE.BoxGeometry(0.06, 0.95, 1.1), frame, -3.83, 1.6, zz, Rm, { cast: false }); add(new THREE.BoxGeometry(0.07, 0.8, 0.95), litR, -3.82, 1.6, zz, Rm, { cast: false }); }
  const over = add(new THREE.BoxGeometry(1.9, 0.08, 9.0), toon({ map: K.tx(P.roof(12), 2, 4) }), -3.1, 2.75, 0, Rm); over.rotation.z = -0.18;
  for (const zz of [-3.6, 3.6]) add(new THREE.CylinderGeometry(0.07, 0.07, 2.6, 8), toon({ color: '#f1ede4' }), -2.45, 1.45, zz, Rm);
  const chair = new THREE.Group(); chair.position.set(-3.1, 0.15, -2.0); Rm.add(chair);
  add(new THREE.BoxGeometry(0.45, 0.05, 0.45), wood, 0, 0.45, 0, chair); add(new THREE.BoxGeometry(0.05, 0.5, 0.45), wood, -0.22, 0.7, 0, chair);
  for (const [a, b] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) add(new THREE.BoxGeometry(0.04, 0.45, 0.04), wood, a, 0.22, b, chair);
  K.plant(-2.7, -25 + 1.2, 1, W); K.plant(-2.7, -25 - 3.2, 0.8, W);
  add(new THREE.SphereGeometry(0.06, 10, 8), bulbR, -3.72, 2.35, 0.75, Rm, { cast: false });
  const rl = new THREE.PointLight('#ffd9a0', 5, 6, 1.4); rl.position.set(-3.3, 2.3, -24.3); scene.add(rl);
  const yardR = add(new THREE.PlaneGeometry(2.0, 9.0), toon({ map: K.tx(P.grass(7), 2, 4) }), -3.3, 0.008, 0, Rm, { cast: false }); yardR.rotation.x = -Math.PI / 2;
  // ---------- LAPANGAN + POHON BERINGIN (end of the alley) ----------
  const field = add(new THREE.PlaneGeometry(40, 30), toon({ map: K.tx(P.grass(8), 10, 8) }), 0, 0.005, -53.5, W, { cast: false }); field.rotation.x = -Math.PI / 2;
  const Bt = new THREE.Group(); Bt.position.set(0, 0, -49); W.add(Bt);
  const bark = toon({ color: '#5a4a3a' }), bark2 = toon({ color: '#4a3c2e' }), leaf = toon({ color: '#2f5a32' }), leaf2 = toon({ color: '#264a2a' });
  [[0, 0, 0.55], [-0.35, 0.25, 0.32], [0.38, -0.2, 0.3], [0.1, 0.42, 0.28], [-0.2, -0.4, 0.26]].forEach(([x, z, r], i) => add(new THREE.CylinderGeometry(r * 0.8, r, 4.2, 10), i % 2 ? bark2 : bark, x, 2.1, z, Bt));
  for (let k = 0; k < 7; k++) { const a = k * 0.9 + 0.3, rr = 0.9 + (k % 3) * 0.25; const br = add(new THREE.CylinderGeometry(0.12, 0.2, 2.6, 7), bark, Math.cos(a) * rr * 0.6, 4.2, Math.sin(a) * rr * 0.6, Bt); br.rotation.z = Math.cos(a) * 0.7; br.rotation.x = -Math.sin(a) * 0.7; }
  const canopy = [];   // leaf clumps; world state sway (0..1) makes them rustle on their own
  [[0, 5.6, 0, 3.0], [-2.4, 5.0, 0.6, 2.3], [2.3, 5.1, -0.4, 2.4], [0.8, 6.4, 1.4, 2.0], [-1.2, 6.1, -1.5, 2.2], [1.5, 4.6, 2.0, 1.8], [-1.6, 4.5, 1.9, 1.7]].forEach(([x, y, z, r], i) => {
    const c = add(new THREE.SphereGeometry(r, 18, 12), i % 2 ? leaf : leaf2, x, y, z, Bt); c.scale.y = 0.75; canopy.push([c, x, y, z]); });
  for (let k = 0; k < 16; k++) { const a = Math.PI + (k / 15) * Math.PI, rr = 1.4 + (k % 4) * 0.6, len = 1.6 + (k % 3) * 0.7;   // roots only behind the trunk (never in front of the cast)
    add(new THREE.CylinderGeometry(0.02, 0.035, len, 5), bark2, Math.cos(a) * rr, 4.4 - len / 2, Math.sin(a) * rr, Bt, { cast: false }); }
  for (let k = 0; k < 5; k++) { const rk = add(new THREE.SphereGeometry(0.25 + (k % 2) * 0.12, 8, 6), toon({ color: '#7a7a7a' }), -2.6 + k * 1.3, 0.12, 1.6 + (k % 2) * 0.5, Bt); rk.scale.y = 0.6; }
  for (let k = 0; k < 14; k++) add(new THREE.CylinderGeometry(0.04, 0.04, 1.1, 6), toon({ color: '#c9a35a' }), -9 + k * 1.4, 0.55, -40.5, W);
  add(new THREE.BoxGeometry(18, 0.05, 0.05), toon({ color: '#b08a48' }), 0, 0.85, -40.5, W); add(new THREE.BoxGeometry(18, 0.05, 0.05), toon({ color: '#b08a48' }), 0, 0.45, -40.5, W);
  for (let k = 0; k < 8; k++) { const t = add(new THREE.ConeGeometry(1.4, 4 + (k % 3), 7), toon({ color: '#1f3a28' }), -16 + k * 4.5 + (k % 2), 2.2, -64 - (k % 3) * 2, W, { cast: false }); }
  const ml = new THREE.PointLight('#b8c4ff', 11, 16, 1.2); ml.position.set(1.2, 3.6, -43.2); scene.add(ml);

  return {
    state(S, f, L) {
      const off = S.lampOff ?? 0;  // how many lamps are switched off, counted from the far end of the alley
      lamps.forEach((l, i) => { const k = Math.max(0, Math.min(1, off - i)); l.light.intensity = 9 * (S.lamps ?? 1) * (1 - k); l.head.material.color.set(k > 0.5 ? '#3a3a40' : '#ffe7a8'); });
      hl.intensity = 7 * (S.hut ?? 1);
      kp.rotation.x = S.kSwing || 0; kp.rotation.z = (S.kSwing || 0) * 0.4;
      wl.intensity = 6 * (S.warung ?? 1); rl.intensity = 5 * (S.rumah ?? 1); { const kr = Math.max(0, Math.min(1, S.rumah ?? 1)); litR.color.set('#ffd77a').multiplyScalar(0.1 + 0.9 * kr); bulbR.color.set('#fff0c0').multiplyScalar(0.12 + 0.88 * kr); } ml.intensity = 6 * (S.field ?? 1);
      doorP.rotation.y = -1.6 * (S.door || 0); doorDark.visible = (S.door || 0) > 0.02;
      const sw = S.sway || 0; canopy.forEach(([c, x, y, z], i) => { c.position.set(x + sw * 0.16 * Math.sin(f * 0.21 + i * 1.7), y + sw * 0.05 * Math.sin(f * 0.33 + i), z + sw * 0.1 * Math.sin(f * 0.17 + i * 2.3)); c.rotation.z = sw * 0.06 * Math.sin(f * 0.19 + i); });
    },
  };
}
