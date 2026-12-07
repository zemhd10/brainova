// Series "Antrean Nol" (LOCKED for part 1-2, 8 Des 2026). Ruang tunggu IGD rumah sakit kota, jam 2 pagi, neon putih dingin.
// Room at origin: floor x -5..5, z -4..4 (white glossy tiles), ceiling y=3.
//   back wall z=-4: loket kaca (counter x -1.2..1.2) + red LED display above it (centre (0, 2.45, -3.93)), wall clock (2.2, 2.45).
//   queue machine (red, green button, ticket slot) at QM=(-3.3, 0, -3.45) facing +z.
//   blue metal waiting chairs: rows at z=0.6 and z=2.2, seats x -3.6..0.6, facing -z (towards loket).
//   wheelchair (Mama) at WC=(1.9, 0, 0.9) facing -z.  Nurse desk (meja jaga) at ND=(3.6, 0, -1.6) facing -x, green curtain (bilik) on right wall x=5.
//   window on right wall x=5, z 1.6..3.4 (morning light). ceiling speaker at (0.9, 2.96, -1.2).
//   left wall x=-5 has a corridor opening z -1..1 -> corridor x -5..-22 (floor y=0); "loket ujung" (old wooden, yellow lamp) at x=-21.
// state: { led:'009', ledBlink 0/1, neon 0..1, tick 0..1 (ticket out of slot), ujung 0..1 (exists), ujungLamp 0..1, morning 0/1,
//          deskTicket 0/1, glasses 0/1, photo 0/1, blanket 0/1 (on wheelchair seat when Mama stands), wcMama }
import { makeKit } from './wkit.js';
export const QM = [-3.3, 0, -3.45], WC = [1.9, 0, 0.9], ND = [3.6, 0, -1.6], UJ = [-21, 0, 0];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(81);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const wallM = toon({ map: K.tx(K.wall('#eef3f4', '#8fb8c8', 4, 50), 2, 1) });
  const tileM = toon({ map: K.tx(K.tiles('#f4f6f6', '#e4e9ea', 8, 4), 4, 3.2) });
  const white = toon({ color: '#f6f8f8' }), steel = toon({ color: '#a8b0b8' }), dark = toon({ color: '#2a2e36' });
  // ---------- ROOM ----------
  flat(10, 8, tileM, 0, 0, 0);
  const wb = (w, h, d, x, y, z, m = wallM) => add(tbox(w, h, d, 2), m, x, y, z);
  wb(10, 3, 0.1, 0, 1.5, -4.05);                                  // back
  wb(0.1, 3, 3, -5.05, 1.5, -2.5); wb(0.1, 3, 3, -5.05, 1.5, 2.5); wb(0.1, 1.0, 2, -5.05, 2.5, 0);   // left with corridor opening z -1..1
  wb(0.1, 3, 3.6, 5.05, 1.5, -2.2); wb(0.1, 3, 0.6, 5.05, 1.5, 3.7); wb(0.1, 0.9, 1.8, 5.05, 0.45, 2.5); wb(0.1, 0.6, 1.8, 5.05, 2.7, 2.5); // right with window z 1.6..3.4
  wb(10, 3, 0.1, 0, 1.5, 4.05);
  add(new THREE.PlaneGeometry(10, 8), white, 0, 3, 0, W, { cast: false }).rotation.x = Math.PI / 2;
  const neonTubes = []; for (const [x, z] of [[-2.5, -1.5], [2.5, -1.5], [-2.5, 2], [2.5, 2]]) { const t = add(new THREE.BoxGeometry(1.3, 0.05, 0.2), glow('#f4fbff'), x, 2.97, z, W, { cast: false }); neonTubes.push(t); }
  const neonL = [[-2, 2.6, -1], [2, 2.6, -1], [0, 2.6, 2.4]].map(([x, y, z]) => { const l = new THREE.PointLight('#eef8ff', 7, 11, 1.1); l.position.set(x, y, z); scene.add(l); return l; });
  add(new THREE.BoxGeometry(10, 0.12, 0.02), toon({ color: '#8fb8c8' }), 0, 0.06, -3.99, W, { cast: false });
  // loket kaca
  add(new THREE.BoxGeometry(2.6, 1.05, 0.5), toon({ color: '#d8e2e6' }), 0, 0.525, -3.75);
  add(new THREE.BoxGeometry(2.7, 0.05, 0.6), toon({ color: '#9aa8b0' }), 0, 1.07, -3.72);
  add(new THREE.BoxGeometry(2.6, 0.9, 0.03), new THREE.MeshBasicMaterial({ color: '#bfe0ee', transparent: true, opacity: 0.35, depthWrite: false }), 0, 1.55, -3.55, W, { cast: false }).userData.ndSkip = true;
  for (const x of [-1.3, 0, 1.3]) add(new THREE.BoxGeometry(0.05, 0.9, 0.05), steel, x, 1.55, -3.55);
  add(new THREE.PlaneGeometry(1.4, 0.32), decal(K.textMat('LOKET IGD', 560, 128, '#1e5a8a', '#ffffff', 'bold 72px sans-serif')), 0, 2.08, -3.98, W, { cast: false });
  add(new THREE.BoxGeometry(2.6, 0.9, 0.04), toon({ color: '#5a8aa0' }), 0, 1.55, -3.97, W, { cast: false });   // back office wall behind glass
  // LED display (dynamic)
  const [ledC, ledG] = cv(512, 192); const ledT = K.tx(ledC); ledT.wrapS = ledT.wrapT = THREE.ClampToEdgeWrapping;
  let ledKey = '';
  const drawLed = (txt, on) => { const k = txt + on; if (k === ledKey) return; ledKey = k; ledG.fillStyle = '#140808'; ledG.fillRect(0, 0, 512, 192);
    ledG.fillStyle = 'rgba(255,40,30,0.08)'; for (let x = 6; x < 512; x += 12) for (let y = 6; y < 192; y += 12) ledG.fillRect(x, y, 6, 6);
    if (on) { ledG.font = 'bold 150px monospace'; ledG.textAlign = 'center'; ledG.textBaseline = 'middle'; ledG.shadowColor = '#ff3a2a'; ledG.shadowBlur = 24; ledG.fillStyle = '#ff4a36'; ledG.fillText(txt, 256, 104); ledG.shadowBlur = 0; }
    ledT.needsUpdate = true; };
  drawLed('009', 1);
  add(new THREE.BoxGeometry(1.25, 0.52, 0.1), dark, 0, 2.48, -3.95);
  add(new THREE.PlaneGeometry(1.12, 0.42), new THREE.MeshBasicMaterial({ map: ledT, toneMapped: false }), 0, 2.48, -3.895, W, { cast: false });
  const ledL = new THREE.PointLight('#ff3a2a', 1.6, 4, 1.5); ledL.position.set(0, 2.4, -3.4); scene.add(ledL);
  // wall clock 02.00
  const clockC = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#2a2030'; g.stroke();
    g.fillStyle = '#2a2030'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillRect(128 + Math.sin(a) * 96 - 5, 128 - Math.cos(a) * 96 - 5, 10, 10); } return c; })();
  add(new THREE.CircleGeometry(0.22, 24), toon({ map: K.tx(clockC) }), 2.2, 2.42, -3.99, W, { cast: false });
  const hand = (len, w, rot) => { const p = new THREE.Group(); p.position.set(2.2, 2.42, -3.97); W.add(p); add(new THREE.BoxGeometry(w, len, 0.008), toon({ color: '#2a2030' }), 0, len / 2 - 0.02, 0, p, { cast: false }); p.rotation.z = rot; return p; };
  const hH = hand(0.12, 0.024, -Math.PI * 2 * 2 / 12), hM = hand(0.17, 0.014, 0);
  // poster
  add(new THREE.PlaneGeometry(0.6, 0.8), decal(K.textMat('CUCI\nTANGAN\n6 LANGKAH', 300, 400, '#e8f6ec', '#2a7a4a', 'bold 48px sans-serif')), -1.9, 1.7, -3.98, W, { cast: false });
  // queue machine
  const qm = new THREE.Group(); qm.position.set(...QM); W.add(qm);
  add(new THREE.BoxGeometry(0.55, 1.35, 0.42), toon({ color: '#d0302a' }), 0, 0.675, 0, qm);
  add(new THREE.BoxGeometry(0.6, 0.06, 0.46), toon({ color: '#a82420' }), 0, 1.38, 0, qm);
  add(new THREE.BoxGeometry(0.38, 0.26, 0.02), toon({ color: '#1e2a3a', emissive: '#203a5a' }), 0, 1.12, 0.215, qm, { cast: false });
  add(new THREE.PlaneGeometry(0.42, 0.12), decal(K.textMat('AMBIL ANTREAN', 420, 120, '#ffffff', '#d0302a', 'bold 56px sans-serif')), 0, 1.3, 0.212, qm, { cast: false });
  add(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 16), glow('#3ad06a'), 0.0, 0.88, 0.22, qm, { cast: false }).rotation.x = Math.PI / 2;
  add(new THREE.BoxGeometry(0.22, 0.025, 0.03), dark, 0, 0.72, 0.215, qm, { cast: false });
  const tCan = K.textCanvas('000', 200, 280, '#fbfbf6', '#1a1a20', 'bold 90px monospace');
  const tick = add(new THREE.PlaneGeometry(0.16, 0.22), toon({ map: K.tx(tCan), side: THREE.DoubleSide }), 0, 0.64, 0.24, qm, { cast: false }); tick.rotation.x = -0.25;
  // chairs
  const blue = toon({ color: '#2f6fb8' }), blueD = toon({ color: '#24589a' });
  const chairRow = (z, x0, n) => { add(new THREE.BoxGeometry(n * 0.55, 0.05, 0.06), steel, x0 + (n - 1) * 0.275, 0.3, z);
    for (let i = 0; i < n; i++) { const x = x0 + i * 0.55; add(new THREE.BoxGeometry(0.48, 0.05, 0.45), blue, x, 0.45, z); add(new THREE.BoxGeometry(0.48, 0.45, 0.05), blueD, x, 0.72, z + 0.23).rotation.x = -0.12; }
    for (const x of [x0 - 0.1, x0 + (n - 1) * 0.55 + 0.1]) add(new THREE.BoxGeometry(0.05, 0.45, 0.4), steel, x, 0.22, z); };
  chairRow(0.6, -3.6, 7); chairRow(2.2, -3.6, 7);
  // wheelchair
  const wc = new THREE.Group(); wc.position.set(...WC); wc.rotation.y = -Math.PI / 2; W.add(wc);
  add(new THREE.BoxGeometry(0.5, 0.06, 0.48), toon({ color: '#3a3e48' }), 0, 0.5, 0, wc);
  add(new THREE.BoxGeometry(0.5, 0.5, 0.05), toon({ color: '#3a3e48' }), 0, 0.8, 0.25, wc);
  for (const s of [-1, 1]) { const w = add(new THREE.TorusGeometry(0.3, 0.025, 6, 20), steel, s * 0.3, 0.32, 0.08, wc); w.rotation.y = Math.PI / 2;
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 10), dark, s * 0.2, 0.06, -0.28, wc).rotation.z = Math.PI / 2;
    add(new THREE.BoxGeometry(0.04, 0.04, 0.45), steel, s * 0.27, 0.72, 0.0, wc); add(new THREE.BoxGeometry(0.03, 0.4, 0.03), steel, s * 0.22, 1.0, 0.3, wc); }
  add(new THREE.BoxGeometry(0.4, 0.03, 0.18), steel, 0, 0.12, -0.36, wc);
  const blanket = add(new THREE.BoxGeometry(0.52, 0.05, 0.5), toon({ color: '#cfe8d0' }), 0, 0.55, -0.05, wc, { cast: false });
  const blanketF = add(new THREE.BoxGeometry(0.6, 0.04, 0.5), toon({ color: '#cfe8d0' }), 0.0, 0.02, -0.55, wc, { cast: false });
  // nurse desk + curtain
  const nd = new THREE.Group(); nd.position.set(...ND); W.add(nd);
  add(new THREE.BoxGeometry(0.75, 0.95, 1.9), toon({ color: '#e4ecef' }), 0, 0.475, 0, nd);
  add(new THREE.BoxGeometry(0.85, 0.05, 2.0), toon({ color: '#7aa0b4' }), 0, 0.97, 0, nd);
  add(new THREE.BoxGeometry(0.06, 0.32, 0.45), dark, 0.2, 1.17, 0.55, nd).rotation.y = -0.3;            // monitor
  add(new THREE.BoxGeometry(0.02, 0.26, 0.4), toon({ color: '#9ad0f0', emissive: '#2a5a7a' }), 0.165, 1.17, 0.55, nd, { cast: false }).rotation.y = -0.3;
  const photo = new THREE.Group(); photo.position.set(0.15, 1.0, -0.5); nd.add(photo);
  add(new THREE.BoxGeometry(0.03, 0.2, 0.16), toon({ color: '#6a4a2a' }), 0, 0.1, 0, photo).rotation.z = 0.25;
  const phC = (() => { const [c, g] = cv(160, 200); g.fillStyle = '#cdbb94'; g.fillRect(0, 0, 160, 200); g.fillStyle = '#7a5a3a'; g.beginPath(); g.arc(80, 78, 34, 0, 7); g.fill(); g.fillStyle = '#8a3a2a'; g.fillRect(36, 116, 88, 84); g.fillStyle = '#e0b040'; for (let i = 0; i < 6; i++) g.fillRect(44 + (i % 3) * 26, 130 + Math.floor(i / 3) * 30, 12, 12); return c; })();
  const phF = add(new THREE.PlaneGeometry(0.13, 0.17), toon({ map: K.tx(phC) }), -0.025, 0.1, 0, photo, { cast: false }); phF.rotation.y = -Math.PI / 2; phF.rotation.x = 0; phF.rotation.z = 0;
  const glasses = new THREE.Group(); glasses.position.set(0.1, 1.0, 0.0); nd.add(glasses);
  for (const s of [-1, 1]) { const r = add(new THREE.TorusGeometry(0.035, 0.006, 6, 14), dark, 0, 0.012, s * 0.045, glasses, { cast: false }); r.rotation.x = Math.PI / 2; }
  const dTick = add(new THREE.PlaneGeometry(0.12, 0.17), toon({ map: K.tx(tCan) }), 0.18, 0.003 + 1.0, -0.15, nd, { cast: false }); dTick.rotation.x = -Math.PI / 2; dTick.rotation.z = -Math.PI / 2 + 0.2;
  const curtM = toon({ map: K.tx(K.curtainCanvas('#8fcfa8'), 3, 1), color: '#c8f0d8' });
  add(new THREE.BoxGeometry(0.04, 2.3, 3.2), curtM, 4.9, 1.25, -2.2);
  add(new THREE.BoxGeometry(0.03, 0.03, 3.4), steel, 4.9, 2.45, -2.2);
  // window (night: dark blue city; morning: bright)
  const winM = new THREE.MeshBasicMaterial({ color: '#1a2448' }); const win = add(new THREE.PlaneGeometry(1.8, 1.5), winM, 5.1, 1.65, 2.5, W, { cast: false }); win.rotation.y = -Math.PI / 2;
  for (const z of [1.6, 2.5, 3.4]) add(new THREE.BoxGeometry(0.06, 1.5, 0.05), white, 5.05, 1.65, z);
  const sunL = new THREE.SpotLight('#ffe6b8', 0, 12, 0.6, 0.5, 1); sunL.position.set(6.5, 3.2, 2.5); sunL.target.position.set(2, 0, 1.5); scene.add(sunL); scene.add(sunL.target);
  // speaker
  add(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 18), white, 0.9, 2.97, -1.2, W, { cast: false });
  add(new THREE.CircleGeometry(0.12, 18), dark, 0.9, 2.94, -1.2, W, { cast: false }).rotation.x = Math.PI / 2;
  K.plant(4.4, 3.4, 1.3);
  // ---------- CORRIDOR (x -5..-22) ----------
  const C0 = new THREE.Group(); W.add(C0);
  flat(17, 2.0, toon({ map: K.tx(K.tiles('#e8ecec', '#d6dcdc', 8, 6), 8, 1) }), -13.5, 0, 0, C0);
  add(tbox(17, 3, 0.1, 2), wallM, -13.5, 1.5, -1.05, C0); add(tbox(17, 3, 0.1, 2), wallM, -13.5, 1.5, 1.05, C0);
  add(new THREE.PlaneGeometry(17, 2.1), white, -13.5, 3, 0, C0, { cast: false }).rotation.x = Math.PI / 2;
  const cTubes = []; for (const x of [-8, -12, -16]) cTubes.push(add(new THREE.BoxGeometry(0.2, 0.05, 1.0), glow('#eef6fa'), x, 2.97, 0, C0, { cast: false }));
  const corL = new THREE.PointLight('#eef8ff', 4, 9, 1.2); corL.position.set(-10, 2.6, 0); scene.add(corL);
  for (const x of [-9, -14]) { add(new THREE.BoxGeometry(1.0, 2.2, 0.05), toon({ color: '#9ab8c8' }), x, 1.1, -1.0, C0); add(new THREE.PlaneGeometry(0.5, 0.18), decal(K.textMat(x === -9 ? 'RONTGEN' : 'LAB', 250, 90, '#ffffff', '#1e5a8a', 'bold 44px sans-serif')), x, 2.0, -0.97, C0, { cast: false }); }
  add(tbox(0.1, 3, 2.1, 2), toon({ map: K.tx(K.wall('#d8d0b8', '#8a7a5a', 7, 40), 1, 1) }), -22.05, 1.5, 0, C0);
  // loket ujung: old wooden counter, frosted glass, dim yellow lamp
  const uj = new THREE.Group(); uj.position.set(...UJ); W.add(uj);
  const oak = toon({ map: K.tx(P.planks(23), 1, 1), color: '#8a6038' });
  add(new THREE.BoxGeometry(0.6, 1.05, 1.7), oak, 0, 0.525, 0, uj);
  add(new THREE.BoxGeometry(0.7, 0.05, 1.8), toon({ color: '#5a3a1e' }), 0, 1.08, 0, uj);
  add(new THREE.BoxGeometry(0.05, 0.95, 1.6), new THREE.MeshBasicMaterial({ color: '#d8d0b0', transparent: true, opacity: 0.7, depthWrite: false }), -0.05, 1.6, 0, uj, { cast: false }).userData.ndSkip = true;
  add(new THREE.BoxGeometry(0.1, 1.0, 1.8), oak, 0.05, 2.55, 0, uj);
  add(new THREE.PlaneGeometry(0.9, 0.22), decal(K.textMat('LOKET', 400, 100, '#5a3a1e', '#e8d8a8', 'bold 64px serif')), 0.11, 2.55, 0, uj, { cast: false }).rotation.y = Math.PI / 2;
  const ujBulb = add(new THREE.SphereGeometry(0.08, 10, 8), glow('#ffcf6a'), 0.6, 2.75, 0, uj, { cast: false });
  add(new THREE.CylinderGeometry(0.005, 0.005, 0.25, 4), dark, 0.6, 2.88, 0, uj, { cast: false });
  const ujL = new THREE.PointLight('#ffc860', 4, 6, 1.4); ujL.position.set(-20.2, 2.5, 0); scene.add(ujL);
  return {
    state(S, f) {
      drawLed(S.led ?? '009', S.ledBlink ? (Math.floor(f / (S.ledFast ? 6 : 12)) % 2 === 0 ? 1 : 0) : 1);
      const n = S.neon ?? 1; neonTubes.forEach((t) => t.material.color.set(n > 0.5 ? '#f4fbff' : '#7a8a96')); neonL.forEach((l) => (l.intensity = 7 * n)); corL.intensity = 4 * n;
      cTubes.forEach((t) => t.material.color.set(n > 0.5 ? '#eef6fa' : '#7a8a96'));
      ledL.intensity = 1.6;
      const t = S.tick ?? 1; tick.position.y = 0.72 - 0.09 * t; tick.visible = t > 0.02 && !S.noTick;
      const u = S.ujung ?? 0; uj.visible = u > 0.01; const ul = (S.ujungLamp ?? 1) * u; ujL.intensity = 4 * ul; ujBulb.material.color.set(ul > 0.5 ? '#ffcf6a' : '#4a4030');
      const m = !!S.morning; winM.color.set(m ? '#fff4d8' : '#1a2448'); sunL.intensity = m ? 30 : 0;
      dTick.visible = !!S.deskTicket; glasses.visible = S.glasses ?? 1; photo.visible = S.photo ?? 1;
      blanket.visible = !S.blanketDown; blanketF.visible = !!S.blanketDown;
    },
  };
}
