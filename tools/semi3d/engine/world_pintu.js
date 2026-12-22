// Fakta "Lupa Setelah Lewat Pintu" (Brainova × Arka, tayang 23 Des 2026). Membungkus world_arka.js (markas dll.) + 3 zona baru:
//  KP (1200,0,0)  KAMAR KOS MODERN pagi: lantai kayu x -2.4..2.4, z -2.4..2.4, dinding mint muda, dinding belakang z=-2.4 dengan AMBANG PINTU
//                 (bukaan x -0.45..0.45, tinggi 2.1; kusen putih), daun pintu terbuka ke luar (ke lorong). Di balik pintu: lorong kos abu-biru
//                 (lantai z -2.4..-4.2, dinding z=-4.25, lampu plafon). Kasur kiri, meja + laptop generik + charger kanan, rak, poster abstrak, jendela kanan.
//                 Arka di ambang pintu: (0, 0, -2.36). state frameGlow 0..1 = garis kuning di kusen (berdenyut pelan dari story, bukan kedip per frame).
//  LR (1260,0,0)  DUA RUANGAN NYATA (lab psikologi generik, putih-abu): ruangan A (kamera) + ruangan B di balik dinding z=-2.4 dengan ambang pintu
//                 yang sama (bukaan x -0.45..0.45). Meja kecil + kotak sepatu di A (x=0.8, z=-1.4) dan di B (x=0.2, z=-4.3, terlihat lewat pintu).
//                 Arka mengintip dari ruangan B di (-0.4, 0, -2.8): sebagian badan tertutup dinding kiri bukaan.
//  VR (1320,0,0)  RUANGAN VIRTUAL bergaya game kotak-kotak: lantai grid terang, dinding blok lavender rendah (tinggi 1.2), meja A (x=-1.8) dan B (x=1.8)
//                 di z=-0.4. state divider 0/1 = dinding sekat di x=0 dengan ambang pintu. state av {x, z, ph, box, ry} = avatar kotak generik
//                 (kepala kubus, badan toska) yang membawa kardus; boxA/boxB 0/1 = kardus di meja.
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const KP = [1200, 0, 0], LR = [1260, 0, 0], VR = [1320, 0, 0];
export { MK, LB, GP, RF, PT, DS };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B = baseArka(api);
  const col = (c) => toon({ color: c });
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const lights = { kamar: [], lab2: [], game: [] };
  const L = (zone, par, c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); par.add(l); lights[zone].push([l, i]); return l; };
  const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
  // back wall with a doorway (x -0.45..0.45, h 2.1) at z = wz; room width 4.8, height 2.8
  const doorWall = (par, wz, mat, frameM) => {
    wb(1.95, 2.8, 0.14, -1.425, 1.4, wz, mat, par); wb(1.95, 2.8, 0.14, 1.425, 1.4, wz, mat, par); wb(0.9, 0.7, 0.14, 0, 2.45, wz, mat, par);
    // frame (kusen): jambs + head, 2 cm proud of the wall on both sides
    for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.08, 2.14, 0.2), frameM, s * 0.47, 1.07, wz, par);
    add(new THREE.BoxGeometry(1.02, 0.08, 0.2), frameM, 0, 2.14, wz, par);
  };
  // ======================= KAMAR KOS =======================
  const Kq = new THREE.Group(); Kq.position.set(...KP); scene.add(Kq);
  flat(4.8, 4.8, toon({ map: K.tx(P.planks(41), 3, 3), color: '#e8c8a0' }), 0, 0, 0, Kq);
  const mint = toon({ map: K.tx(K.wall('#cfe8dc', '#b8d8c8', 91, 30), 3, 1) });
  const white = col('#f6f4ee');
  doorWall(Kq, -2.4, mint, white);
  wb(0.14, 2.8, 4.8, -2.4, 1.4, 0, mint, Kq); wb(0.14, 2.8, 4.8, 2.4, 1.4, 0, mint, Kq);
  add(new THREE.PlaneGeometry(4.8, 4.8), col('#eef2ea'), 0, 2.8, 0, Kq, { cast: false }).rotation.x = Math.PI / 2;
  // hallway behind the door
  flat(6, 1.9, toon({ map: K.tx(K.tiles('#b8c0cc', '#aeb6c2', 6, 92), 3, 1) }), 0, 0, -3.35, Kq);
  const hallW = toon({ map: K.tx(K.wall('#9aacbe', '#7e90a4', 93, 40), 3, 1) });
  wb(6, 2.8, 0.14, 0, 1.4, -4.3, hallW, Kq);
  add(new THREE.PlaneGeometry(6, 1.9), col('#c8d0da'), 0, 2.8, -3.35, Kq, { cast: false }).rotation.x = Math.PI / 2;
  add(new THREE.BoxGeometry(0.9, 2.0, 0.05), col('#7a8aa0'), -1.6, 1.0, -4.2, Kq); // door across the hall
  add(new THREE.BoxGeometry(0.5, 0.06, 0.2), basic('#fff6dc'), 0, 2.76, -3.4, Kq, { cast: false });
  // door leaf opened outward (into the hall), hinge at x = +0.45
  const leaf = new THREE.Group(); leaf.position.set(0.45, 0, -2.5); leaf.rotation.y = -Math.PI * 0.42; Kq.add(leaf);
  add(new THREE.BoxGeometry(0.88, 2.06, 0.05), col('#e9e4d8'), -0.44, 1.03, 0, leaf);
  add(new THREE.SphereGeometry(0.035, 10, 8), col('#b8a050'), -0.8, 1.0, 0.04, leaf);
  // glow outline on the frame (no ink, slight offset in front of the jambs)
  const glowM = basic('#ffe24a', { transparent: true, opacity: 0, depthWrite: false });
  const glows = [add(new THREE.BoxGeometry(0.06, 2.16, 0.03), glowM, -0.47, 1.08, -2.28, Kq, { cast: false, recv: false }), add(new THREE.BoxGeometry(0.06, 2.16, 0.03), glowM, 0.47, 1.08, -2.28, Kq, { cast: false, recv: false }),
    add(new THREE.BoxGeometry(1.0, 0.06, 0.03), glowM, 0, 2.16, -2.28, Kq, { cast: false, recv: false })];
  glows.forEach((m) => { m.userData.ndSkip = true; m.renderOrder = 4; });
  // bed (left)
  const bedW = col('#8a6a4a'); wb(1.1, 0.35, 2.0, -1.75, 0.175, -0.9, bedW, Kq); wb(1.05, 0.18, 1.95, -1.75, 0.44, -0.9, col('#f4f2ea'), Kq);
  wb(1.07, 0.1, 1.2, -1.75, 0.56, -0.5, col('#5a8ac8'), Kq); wb(0.7, 0.14, 0.35, -1.75, 0.6, -1.65, col('#ffffff'), Kq); wb(1.1, 0.8, 0.08, -1.75, 0.6, -1.94, bedW, Kq);
  // desk + laptop + lamp + charger (right)
  const deskM = col('#c89a6a'); wb(1.2, 0.05, 0.6, 1.75, 0.75, -1.2, deskM, Kq); for (const [x, z] of [[1.2, -1.45], [2.3, -1.45], [1.2, -0.95], [2.3, -0.95]]) add(new THREE.BoxGeometry(0.05, 0.74, 0.05), col('#8a6a4a'), x, 0.37, z, Kq);
  add(new THREE.BoxGeometry(0.42, 0.02, 0.3), col('#9aa0aa'), 1.65, 0.785, -1.15, Kq); const lid = add(new THREE.BoxGeometry(0.42, 0.28, 0.02), col('#9aa0aa'), 1.65, 0.93, -1.31, Kq); lid.rotation.x = -0.25;
  add(new THREE.PlaneGeometry(0.37, 0.23), basic('#bfe0ff'), 1.65, 0.93, -1.297, Kq, { cast: false, recv: false }).rotation.x = -0.25;
  add(new THREE.CylinderGeometry(0.06, 0.08, 0.03, 12), col('#2a2a30'), 2.15, 0.79, -1.35, Kq); add(new THREE.CylinderGeometry(0.01, 0.01, 0.35, 6), col('#2a2a30'), 2.15, 0.96, -1.35, Kq);
  add(new THREE.ConeGeometry(0.1, 0.12, 12, 1, true), toon({ color: '#f2b530', side: THREE.DoubleSide }), 2.15, 1.15, -1.35, Kq);
  add(new THREE.BoxGeometry(0.06, 0.03, 0.04), col('#ffffff'), 2.0, 0.79, -1.0, Kq); add(new THREE.TorusGeometry(0.06, 0.008, 6, 16), col('#ffffff'), 1.92, 0.78, -0.98, Kq).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(0.2, 0.2, 0.45, 14), col('#3a4a6a'), 1.6, 0.225, -0.6, Kq); // stool
  // shelf + poster (left wall) + window (right wall)
  wb(0.25, 0.04, 0.9, -2.25, 1.6, 0.6, deskM, Kq); for (const [z, c] of [[0.3, '#e0703a'], [0.45, '#2bb3a3'], [0.6, '#f2b530'], [0.8, '#5a8ac8']]) add(new THREE.BoxGeometry(0.16, 0.26, 0.06), col(c), -2.22, 1.75, z, Kq);
  add(new THREE.PlaneGeometry(0.6, 0.8), toon({ map: K.tx(K.textCanvas('', 128, 170, '#f2b530', '#2a2030')) }), -2.32, 1.65, -0.6, Kq, { cast: false }).rotation.y = Math.PI / 2;
  add(new THREE.CircleGeometry(0.18, 20), col('#e0703a'), -2.315, 1.75, -0.6, Kq, { cast: false }).rotation.y = Math.PI / 2;
  add(new THREE.BoxGeometry(0.06, 1.1, 1.3), white, 2.36, 1.55, 0.3, Kq); add(new THREE.PlaneGeometry(1.15, 0.95), basic('#cfe8ff'), 2.32, 1.55, 0.3, Kq, { cast: false, recv: false }).rotation.y = -Math.PI / 2;
  add(new THREE.BoxGeometry(0.03, 0.95, 0.04), white, 2.31, 1.55, 0.3, Kq);
  const rugK = flat(1.6, 1.1, col('#e8a070'), 0, 0.025, 0.2, Kq); rugK.material.polygonOffset = true; rugK.material.polygonOffsetFactor = -2;
  K.plant(-2.0, 1.8, 1, Kq);
  L('kamar', Kq, '#fff0d8', 3.0, 9, 0, 2.5, 0.6); L('kamar', Kq, '#e8f2ff', 1.6, 6, 2.0, 1.6, 0.4); L('kamar', Kq, '#d8e4ff', 2.2, 4, 0, 2.5, -3.3);
  // ======================= DUA RUANGAN NYATA =======================
  const Lq = new THREE.Group(); Lq.position.set(...LR); scene.add(Lq);
  const labW = toon({ map: K.tx(K.wall('#eef0f2', '#d8dce2', 94, 30), 3, 1) }), labW2 = toon({ map: K.tx(K.wall('#e6ecf4', '#cdd6e2', 95, 30), 3, 1) });
  const labFloor = toon({ map: K.tx(K.tiles('#d0d4da', '#c6cad2', 8, 96), 3, 3) });
  flat(4.8, 4.8, labFloor, 0, 0, 0, Lq); flat(4.8, 3.0, labFloor, 0, 0, -3.9, Lq);
  doorWall(Lq, -2.4, labW, col('#8a9098'));
  wb(0.14, 2.8, 4.8, -2.4, 1.4, 0, labW, Lq); wb(0.14, 2.8, 4.8, 2.4, 1.4, 0, labW, Lq);
  wb(4.8, 2.8, 0.14, 0, 1.4, -5.45, labW2, Lq); wb(0.14, 2.8, 3.0, -2.4, 1.4, -3.95, labW2, Lq); wb(0.14, 2.8, 3.0, 2.4, 1.4, -3.95, labW2, Lq);
  add(new THREE.PlaneGeometry(4.8, 7.8), col('#f2f2f0'), 0, 2.8, -1.5, Lq, { cast: false }).rotation.x = Math.PI / 2;
  const table = (x, z) => { wb(0.9, 0.05, 0.6, x, 0.74, z, col('#e8e8ea'), Lq); for (const [dx, dz] of [[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]]) add(new THREE.BoxGeometry(0.04, 0.72, 0.04), col('#6a7078'), x + dx, 0.36, z + dz, Lq);
    wb(0.36, 0.14, 0.22, x, 0.835, z, col('#c88a50'), Lq); add(new THREE.BoxGeometry(0.38, 0.03, 0.24), col('#b07440'), x, 0.92, z, Lq); };
  table(0.8, -1.4); table(0.2, -4.3);
  for (const z of [0.4, -3.6]) add(new THREE.BoxGeometry(0.6, 0.05, 0.6), basic('#fffaf0'), 0, 2.76, z, Lq, { cast: false });
  add(new THREE.BoxGeometry(0.7, 0.5, 0.03), col('#2a3040'), -1.3, 1.6, -2.32, Lq); // wall clock-ish panel (generic)
  add(new THREE.CircleGeometry(0.16, 20), col('#ffffff'), -1.3, 1.6, -2.3, Lq, { cast: false });
  L('lab2', Lq, '#ffffff', 2.6, 9, 0, 2.5, 0.5); L('lab2', Lq, '#fff4e0', 2.4, 7, 0, 2.5, -3.8);
  // ======================= RUANGAN VIRTUAL =======================
  const Vq = new THREE.Group(); Vq.position.set(...VR); scene.add(Vq);
  const grid = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#eaf6ff'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#dcefff'; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128);
    g.strokeStyle = '#7ac8f0'; g.lineWidth = 4; g.strokeRect(2, 2, 252, 252); g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke(); return c; })();
  flat(40, 40, toon({ map: K.tx(grid, 20, 20) }), 0, 0, 0, Vq);
  const blockM = toon({ map: K.tx(K.tiles('#c8b8f0', '#b8a6e6', 4, 97), 4, 1) }), blockM2 = toon({ map: K.tx(K.tiles('#c8b8f0', '#b8a6e6', 4, 98), 2, 1) });
  wb(7.2, 1.2, 0.3, 0, 0.6, -2.2, blockM, Vq); wb(0.3, 1.2, 4.4, -3.6, 0.6, 0, blockM2, Vq); wb(0.3, 1.2, 4.4, 3.6, 0.6, 0, blockM2, Vq);
  const div = new THREE.Group(); Vq.add(div);
  wb(0.3, 1.2, 1.1, 0, 0.6, -1.65, blockM2, div); wb(0.3, 1.2, 1.1, 0, 0.6, 1.25, blockM2, div);
  add(new THREE.BoxGeometry(0.34, 0.2, 1.0), col('#f2b530'), 0, 1.3, -0.4, div); for (const z of [-0.92, 0.12]) add(new THREE.BoxGeometry(0.34, 1.4, 0.08), col('#f2b530'), 0, 0.7, z, div);
  const vTable = (x, lab) => { wb(0.8, 0.12, 0.6, x, 0.7, -0.4, col('#ffffff'), Vq); for (const [dx, dz] of [[-0.33, -0.23], [0.33, -0.23], [-0.33, 0.23], [0.33, 0.23]]) add(new THREE.BoxGeometry(0.08, 0.64, 0.08), col('#8a8ea8'), x + dx, 0.32, -0.4 + dz, Vq);
    const t = add(new THREE.PlaneGeometry(0.32, 0.32), toon({ map: K.tx(K.textCanvas(lab, 128, 128, '#2bb3a3', '#ffffff', 'bold 100px sans-serif')) }), x, 0.92 + 0.36, -0.4, Vq, { cast: false }); t.userData.ndSkip = false;
    add(new THREE.BoxGeometry(0.02, 0.36, 0.02), col('#5a5e70'), x, 0.94, -0.42, Vq); return t; };
  const tA = vTable(-1.8, 'A'), tB = vTable(1.8, 'B'); tA.position.y = tB.position.y = 1.3;
  const cardM = col('#c8904e'), tapeM = col('#e8c890');
  const mkBox = (par) => { const g = new THREE.Group(); par.add(g); add(new THREE.BoxGeometry(0.3, 0.24, 0.3), cardM, 0, 0, 0, g); add(new THREE.BoxGeometry(0.31, 0.03, 0.06), tapeM, 0, 0.12, 0, g); return g; };
  const boxA = mkBox(Vq); boxA.position.set(-1.8, 0.88, -0.4); const boxB = mkBox(Vq); boxB.position.set(1.8, 0.88, -0.4);
  // blocky avatar (generic)
  const av = new THREE.Group(); Vq.add(av);
  const skinM = col('#f0c8a0'), bodyM = col('#2bb3a3'), legM = col('#3e4a6a');
  add(new THREE.BoxGeometry(0.34, 0.34, 0.34), skinM, 0, 1.25, 0, av); add(new THREE.BoxGeometry(0.36, 0.1, 0.36), col('#3a2a20'), 0, 1.44, 0, av);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.05, 0.07, 0.02), col('#2a2030'), s * 0.08, 1.27, 0.171, av);
  add(new THREE.BoxGeometry(0.42, 0.46, 0.24), bodyM, 0, 0.84, 0, av);
  const legs = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.11, 0.6, 0); av.add(p); add(new THREE.BoxGeometry(0.16, 0.58, 0.18), legM, 0, -0.29, 0, p); add(new THREE.BoxGeometry(0.17, 0.08, 0.24), col('#ffffff'), 0, -0.56, 0.03, p); return p; });
  const arms = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.27, 1.02, 0); av.add(p); add(new THREE.BoxGeometry(0.12, 0.42, 0.14), bodyM, 0, -0.18, 0, p); add(new THREE.BoxGeometry(0.12, 0.1, 0.12), skinM, 0, -0.42, 0, p); return p; });
  const carry = mkBox(av); carry.position.set(0, 0.92, 0.3);
  L('game', Vq, '#ffffff', 2.0, 16, 0, 4, 3);
  return { ...B,
    state(S, f) {
      const z = S.zone || 'markas';
      B.state(S, f);
      Kq.visible = z === 'kamar'; Lq.visible = z === 'lab2'; Vq.visible = z === 'game';
      for (const n of ['kamar', 'lab2', 'game']) for (const [l, i] of lights[n]) { const on = n === z; l.visible = on; l.intensity = on ? i : 0; }
      if (Kq.visible) { glowM.opacity = S.frameGlow ?? 0; glows.forEach((m) => { m.visible = (S.frameGlow ?? 0) > 0.01; }); }
      if (Vq.visible) { div.visible = !!S.divider; boxA.visible = !!(S.boxA ?? 1); boxB.visible = !!S.boxB;
        const a = S.av || { x: -1.8, z: 0.4, ph: 0, box: 0 }; av.visible = a.on !== false; av.position.set(a.x, 0, a.z); av.rotation.y = a.ry ?? Math.PI / 2;
        const sw = Math.sin((a.ph || 0) * Math.PI * 2) * (a.walk ?? 1) * 0.5; legs[0].rotation.x = sw; legs[1].rotation.x = -sw;
        carry.visible = !!a.box; arms.forEach((p, i) => { p.rotation.x = a.box ? -1.25 : (i ? sw : -sw) * 0.8; }); }
    } };
}
