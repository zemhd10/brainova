// BRAINOVA × ARKA (sejak 14 Des 2026) — dunia bersama untuk video fakta & misteri nyata yang dipandu Arka.
// Hanya zona aktif yang terlihat (state.zone), jadi lokasi tidak saling tembus. Tiap zona punya Group + lampu sendiri.
//  MK  (0,0,0)    MARKAS ARKA: ruang penyelidik malam (lantai kayu x -3..3, z -2.5..3), dinding belakang z=-2.5 biru tua,
//                 papan gabus (x -0.2..1.8, y 1.1..2.1) dengan kertas + benang merah, meja kayu di (1.6,0,-1.9) + lampu meja kuning,
//                 rak buku kiri (x=-2.6), jendela malam kanan atas. Arka berdiri di (0,0,-0.6).
//  LB  (60,0,0)   LAB GELITIK: lab putih-toska, meja (0,0.8,-1.2) x -1..1; kotak tuas kiri (-0.55), lengan robot kanan (0.55) dengan spons kuning
//                 yang mengusap bantalan telapak di (0.25,0.86,-1.05). state lever 0..1, rob 0..1 (sapuan), robLate (dipakai story).
//  GP  (120,0,0)  GUNUNG PADANG: bukit berundak (5 teras naik ke -z), batu kolom andesit bersegi enam berserakan/bertumpuk di teras 1-2,
//                 pepohonan, pegunungan berkabut. Arka di teras bawah (0,0,0). state mist 0..1.
//  RF  (180,0,0)  ATAP GEDUNG MALAM: lantai beton x -4..4, z -3..3, parapet z=-3.1, tandon air kiri, gedung kota dengan jendela menyala,
//                 Bulan purnama besar (billboard) arah -z (state moonX, moonY, moonS).
//  PT  (240,0,0)  PANTAI MALAM: pasir y=0.05 (z<4), laut y=0 mulai state tide (z garis air, default 2.2 -> naik ke 0.3), Bulan rendah.
//  DS  (300,0,0)  DESA 1876 (Olympia Springs, Kentucky; ilustratif): jalan tanah sepanjang x, rumah kayu & lumbung, pagar kayu, ladang, langit cerah.
//                 state umb {x,z,on} = payung 3D (kanopi merah) di tangan Arka; meat {t0, on, k} = potongan daging kartun jatuh (merah muda polos, tidak gore).
import { makeKit } from './wkit.js';
export const MK = [0, 0, 0], LB = [60, 0, 0], GP = [120, 0, 0], RF = [180, 0, 0], PT = [240, 0, 0], DS = [300, 0, 0];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv, waterMat } = api; const K = makeKit(api);
  const Z = {}; const mkZone = (name, pos) => { const g = new THREE.Group(); g.position.set(...pos); scene.add(g); Z[name] = { g, lights: [] }; return g; };
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const L = (zone, col, i, d, x, y, z) => { const l = new THREE.PointLight(col, i, d, 1.4); l.position.set(x, y, z); Z[zone].g.add(l); Z[zone].lights.push([l, i]); return l; };
  const col = (c) => toon({ color: c });
  // ======================= MARKAS =======================
  const M = mkZone('markas', MK);
  flat(6.4, 5.8, toon({ map: K.tx(P.planks(11), 3, 3) }), 0, 0, 0.3, M);
  const navyW = toon({ map: K.tx(K.wall('#2c3a5e', '#22304e', 81, 30), 3, 1) });
  wb(6.4, 3.0, 0.14, 0, 1.5, -2.57, navyW, M); wb(0.14, 3.0, 5.8, -3.2, 1.5, 0.3, navyW, M); wb(0.14, 3.0, 5.8, 3.2, 1.5, 0.3, navyW, M);
  add(new THREE.PlaneGeometry(6.4, 5.8), col('#1c2640'), 0, 3.0, 0.3, M, { cast: false }).rotation.x = Math.PI / 2;
  // cork board with notes, photos, red strings, question marks
  const cork = (() => { const [c, g] = cv(512, 256), r = P.rng(5); g.fillStyle = '#c89a62'; g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${90 + r() * 60},${60 + r() * 30},20,.25)`; g.fillRect(r() * 512, r() * 256, 2, 2); }
    const notes = [[40, 30, '#fff6c8'], [170, 20, '#ffffff'], [320, 36, '#c8f0ff'], [420, 120, '#fff6c8'], [60, 150, '#ffd8e0'], [220, 140, '#ffffff'], [340, 170, '#e0ffd8']];
    const pins = []; notes.forEach(([x, y, cc], i) => { g.save(); g.translate(x + 40, y + 34); g.rotate((r() - 0.5) * 0.2); g.fillStyle = cc; g.fillRect(-40, -34, 80, 68);
      g.fillStyle = 'rgba(40,40,60,.55)'; for (let k = 0; k < 3; k++) g.fillRect(-30, -18 + k * 14, 50 - k * 8, 5);
      if (i % 3 === 1) { g.fillStyle = '#e0362f'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.fillText('?', 18, 24); } g.restore(); pins.push([x + 40, y + 8]); });
    g.strokeStyle = '#d82a2a'; g.lineWidth = 3; g.beginPath(); pins.forEach(([x, y], i) => { if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.moveTo(pins[0][0], pins[0][1]); g.lineTo(pins[4][0], pins[4][1]); g.moveTo(pins[2][0], pins[2][1]); g.lineTo(pins[5][0], pins[5][1]); g.stroke();
    pins.forEach(([x, y]) => { g.fillStyle = '#e0362f'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }); return c; })();
  add(new THREE.BoxGeometry(2.1, 1.1, 0.05), col('#6a4428'), 0.8, 1.62, -2.47, M);
  add(new THREE.PlaneGeometry(2.0, 1.0), toon({ map: K.tx(cork) }), 0.8, 1.62, -2.44, M, { cast: false });
  // desk + lamp + books + globe
  const wood = toon({ map: K.tx(P.planks(12), 1, 1) });
  wb(1.5, 0.06, 0.7, 2.2, 0.78, -1.95, wood, M); for (const [x, z] of [[1.5, -2.25], [2.9, -2.25], [1.5, -1.65], [2.9, -1.65]]) add(new THREE.BoxGeometry(0.06, 0.78, 0.06), col('#5a3a22'), x, 0.39, z, M);
  add(new THREE.CylinderGeometry(0.1, 0.12, 0.03, 16), col('#2a2a30'), 2.7, 0.83, -2.1, M); add(new THREE.CylinderGeometry(0.012, 0.012, 0.45, 8), col('#2a2a30'), 2.7, 1.05, -2.1, M);
  const shade_ = add(new THREE.ConeGeometry(0.16, 0.18, 16, 1, true), col('#f2b530'), 2.6, 1.26, -2.05, M); shade_.rotation.z = 0.6;
  add(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff2c0' }), 2.56, 1.2, -2.05, M, { cast: false });
  add(new THREE.SphereGeometry(0.16, 16, 12), col('#3a8ad0'), 1.75, 1.03, -2.1, M); add(new THREE.CylinderGeometry(0.02, 0.06, 0.08, 8), col('#c8a040'), 1.75, 0.85, -2.1, M);
  for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(0.28, 0.05, 0.2), col(['#d23a32', '#2bb3a3', '#f2b530', '#6b4fa8'][i]), 2.15, 0.835 + i * 0.05, -1.9, M);
  // bookshelf left
  wb(0.4, 2.2, 1.4, -2.95, 1.1, -1.6, wood, M);
  for (let s = 0; s < 4; s++) { add(new THREE.BoxGeometry(0.42, 0.04, 1.42), col('#4a3020'), -2.93, 0.35 + s * 0.52, -1.6, M);
    for (let b = 0; b < 8; b++) add(new THREE.BoxGeometry(0.26, 0.3 + (b * 7 % 5) * 0.03, 0.12), col(['#d23a32', '#2bb3a3', '#f2b530', '#e0703a', '#3a6ab0', '#6b4fa8'][(b + s) % 6]), -2.88, 0.55 + s * 0.52, -2.15 + b * 0.15, M); }
  // window (night city) right top + rug
  add(new THREE.BoxGeometry(0.06, 1.1, 1.3), col('#5a3a22'), 3.12, 1.85, 0.2, M);
  const nightWin = (() => { const [c, g] = cv(256, 256), r = P.rng(9); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0c1430'); gr.addColorStop(1, '#2a3a70'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 8; i++) { const x = i * 34, h = 60 + r() * 120; g.fillStyle = '#141c38'; g.fillRect(x, 256 - h, 30, h); g.fillStyle = '#ffd86a'; for (let k = 0; k < 12; k++) if (r() < 0.5) g.fillRect(x + 4 + (k % 3) * 9, 256 - h + 8 + Math.floor(k / 3) * 16, 5, 7); }
    g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(190, 50, 22, 0, 7); g.fill(); g.strokeStyle = '#5a3a22'; g.lineWidth = 10; g.strokeRect(0, 0, 256, 256); g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke(); return c; })();
  const nw = add(new THREE.PlaneGeometry(1.2, 1.0), new THREE.MeshBasicMaterial({ map: K.tx(nightWin) }), 3.08, 1.85, 0.2, M, { cast: false, recv: false }); nw.rotation.y = -Math.PI / 2;
  const rug = flat(2.4, 1.6, col('#b8482e'), 0, 0.03, -0.3, M); rug.material.polygonOffset = true; rug.material.polygonOffsetFactor = -2;
  const rug2 = flat(2.0, 1.2, col('#e0703a'), 0, 0.045, -0.3, M); rug2.material.polygonOffset = true; rug2.material.polygonOffsetFactor = -4;
  L('markas', '#ffd890', 6, 7, 2.5, 1.5, -1.6); L('markas', '#a8c0ff', 3, 9, -1, 2.6, 1.5); L('markas', '#fff0d8', 2.5, 8, 0, 2.2, 1.0);
  // ======================= LAB GELITIK =======================
  const B = mkZone('lab', LB);
  flat(7, 6, toon({ map: K.tx(K.tiles('#e8eef0', '#dde6ea', 8, 33), 3, 3) }), 0, 0, 0.5, B);
  const labW = toon({ map: K.tx(K.wall('#eef6f6', '#2bb3a3', 34, 46), 3, 1) });
  wb(7, 3, 0.14, 0, 1.5, -2.57, labW, B); wb(0.14, 3, 6, -3.5, 1.5, 0.5, labW, B); wb(0.14, 3, 6, 3.5, 1.5, 0.5, labW, B);
  add(new THREE.PlaneGeometry(7, 6), col('#f6f8f8'), 0, 3, 0.5, B, { cast: false }).rotation.x = Math.PI / 2;
  wb(2.2, 0.06, 0.9, 0, 0.82, -1.25, col('#f4f6f8'), B); add(new THREE.BoxGeometry(2.1, 0.78, 0.8), col('#9fb6c2'), 0, 0.39, -1.25, B);
  // lever box (left)
  add(new THREE.BoxGeometry(0.34, 0.16, 0.3), col('#3a4a6a'), -0.62, 0.93, -1.15, B);
  const lev = new THREE.Group(); lev.position.set(-0.62, 1.0, -1.15); B.add(lev);
  add(new THREE.CylinderGeometry(0.018, 0.018, 0.26, 8), col('#c8ccd2'), 0, 0.13, 0, lev); add(new THREE.SphereGeometry(0.05, 12, 10), col('#e0362f'), 0, 0.27, 0, lev);
  // cable from lever box to robot
  const cab = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.45, 0.88, -1.3), new THREE.Vector3(-0.1, 0.86, -1.55), new THREE.Vector3(0.3, 0.86, -1.55), new THREE.Vector3(0.62, 0.9, -1.45)]);
  add(new THREE.TubeGeometry(cab, 24, 0.015, 6), col('#2a2a30'), 0, 0, 0, B);
  // robot arm (right): base at (0.62,-1.3), upper arm 0.35 up, forearm 0.5 angled down 0.6 rad; yaw sweeps sponge over the palm pad
  add(new THREE.CylinderGeometry(0.14, 0.16, 0.1, 16), col('#e8ecf0'), 0.62, 0.9, -1.3, B);
  const rb = new THREE.Group(); rb.position.set(0.62, 0.95, -1.3); B.add(rb);
  add(new THREE.BoxGeometry(0.09, 0.35, 0.09), col('#f2f4f6'), 0, 0.175, 0, rb);
  const elbow = new THREE.Group(); elbow.position.set(0, 0.35, 0); rb.add(elbow); add(new THREE.SphereGeometry(0.07, 12, 10), col('#2bb3a3'), 0, 0, 0, elbow);
  const fore = new THREE.Group(); elbow.add(fore); fore.rotation.z = 0.6; add(new THREE.BoxGeometry(0.5, 0.07, 0.07), col('#f2f4f6'), -0.25, 0, 0, fore);
  add(new THREE.BoxGeometry(0.12, 0.06, 0.1), col('#f8d84a'), -0.5, -0.05, 0, fore);
  add(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: '#2bf0a0' }), 0.06, 0.05, 0.05, rb, { cast: false });
  // palm rest (where the hand lies) + cartoon hand lying palm-up
  add(new THREE.BoxGeometry(0.36, 0.04, 0.3), col('#3a8ad0'), 0.27, 0.87, -1.1, B);
  const palm = add(new THREE.SphereGeometry(0.07, 14, 10), col('#ffffff'), 0.25, 0.92, -1.06, B); palm.scale.set(1.1, 0.45, 1.2);
  for (let i = 0; i < 4; i++) { const fg = add(new THREE.CapsuleGeometry(0.018, 0.07, 4, 8), col('#ffffff'), 0.17 - 0.0 + 0.0, 0.92, -1.12 + i * 0.035, B); fg.rotation.z = Math.PI / 2; fg.position.x = 0.15; }
  add(new THREE.CylinderGeometry(0.045, 0.05, 0.3, 10), col('#e0703a'), 0.42, 0.92, -1.04, B).rotation.z = Math.PI / 2;
  // shelves, monitors, flask props
  wb(3, 0.05, 0.4, -1.4, 1.75, -2.35, col('#d8e0e4'), B); for (let i = 0; i < 6; i++) add(new THREE.CylinderGeometry(0.06, 0.08, 0.2, 10), col(['#7ad0e0', '#f2b530', '#e0703a', '#8fd9bf', '#d0a0f0', '#7ad0e0'][i]), -2.6 + i * 0.45, 1.88, -2.35, B);
  add(new THREE.BoxGeometry(0.7, 0.45, 0.05), col('#1e2433'), 1.9, 1.6, -2.45, B); add(new THREE.PlaneGeometry(0.62, 0.37), new THREE.MeshBasicMaterial({ color: '#2bb3a3' }), 1.9, 1.6, -2.42, B, { cast: false });
  L('lab', '#ffffff', 5, 9, 0, 2.6, 0); L('lab', '#e8fff8', 2, 8, 0, 1.8, 2);
  // ======================= GUNUNG PADANG =======================
  const G = mkZone('bukit', GP);
  const grassM = toon({ map: K.tx(P.grass(21), 8, 8) });
  flat(60, 40, grassM, 0, -0.02, 6, G);
  // stepped terraces rising toward -z
  const terr = [[0, -3, 14, 6], [0.9, -8.5, 12, 5], [1.8, -13, 10, 4], [2.6, -17, 8, 4], [3.4, -21, 6, 4]];
  terr.forEach(([y, z, w, d], i) => { add(tbox(w, Math.max(0.6, y + 0.6) , d, 2), toon({ map: K.tx(P.grass(30 + i), 3, 2) }), 0, (y + 0.6) / 2 - 0.3 + 0.0, z, G);
    if (i) add(tbox(w + 0.1, 0.6, 0.3, 1), toon({ map: K.tx(P.stone(40 + i, 30, 8, 46), 3, 1) }), 0, y - 0.0, z + d / 2 - 0.05, G); });
  // hexagonal andesite columns (lying + stacked), deterministic
  const andes = toon({ color: '#5a5e66' }), andes2 = toon({ color: '#6e737c' });
  const rr = P.rng(77); const colGeo = new THREE.CylinderGeometry(0.17, 0.17, 1, 6);
  const placeCol = (x, y, z, len, lying, ry) => { const m = add(colGeo, rr() < 0.5 ? andes : andes2, x, y, z, G); m.scale.set(1, len, 1); if (lying) { m.rotation.z = Math.PI / 2; m.rotation.y = ry; } else m.rotation.y = ry; return m; };
  for (let i = 0; i < 26; i++) { const x = -5.5 + rr() * 11, z = -1.2 - rr() * 3.4; if (Math.abs(x) < 0.9 && z > -2.2) continue; placeCol(x, 0.3 + 0.17, z, 0.9 + rr() * 0.9, true, rr() * 3); }
  for (let i = 0; i < 14; i++) { const x = -4.5 + rr() * 9, z = -2.6 - rr() * 1.6, ln = 0.8 + rr() * 0.8; if (Math.abs(x) < 1.2) continue; placeCol(x, 0.3 + ln / 2, z, ln, false, rr()); }
  for (let i = 0; i < 30; i++) { const t = terr[1 + (i % 3)]; const x = -t[2] / 2 + 1 + rr() * (t[2] - 2), z = t[1] - t[3] / 2 + 0.6 + rr() * (t[3] - 1.2), ln = 0.8 + rr() * 0.9, ly = i % 3 !== 0; placeCol(x, t[0] + 0.3 + (ly ? 0.17 : ln / 2), z, ln, ly, rr() * 3); }
  // trees + far misty mountains
  for (const [x, z, r] of [[-9, -6, 1.8], [9, -7, 2.2], [-7, -15, 1.6], [7, -16, 1.8], [-12, 2, 2], [12, 1, 2.4], [0, -26, 2.2]]) { add(new THREE.CylinderGeometry(0.18, 0.25, 2.2, 8), col('#6a4a2e'), x, 1.1, z, G); add(new THREE.SphereGeometry(r, 12, 10), col('#3f8a44'), x, 2.2 + r * 0.6, z, G); }
  for (const [x, z, r, h] of [[-40, -70, 26, 22], [10, -80, 30, 28], [50, -65, 24, 20], [-70, -40, 20, 14]]) add(new THREE.ConeGeometry(r, h, 10), col('#7a9a96'), x, h / 2 - 1, z, G);
  const mistC = (() => { const [c, g] = cv(256, 128); const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 128); return c; })();
  const mists = []; for (const [x, y, z, w] of [[-10, 3, -30, 60], [15, 5, -45, 70], [0, 1.5, -24, 50]]) { const m = add(new THREE.PlaneGeometry(w, 6), new THREE.MeshBasicMaterial({ map: K.tx(mistC), transparent: true, depthWrite: false, opacity: 0.8 }), x, y, z, G, { cast: false, recv: false }); m.userData.ndSkip = true; mists.push(m); }
  // ======================= ATAP GEDUNG =======================
  const A = mkZone('atap', RF);
  flat(8.4, 6.4, toon({ map: K.tx(K.tiles('#7a7e88', '#70747e', 6, 51), 3, 3) }), 0, 0, 0, A);
  wb(8.4, 0.9, 0.2, 0, 0.45, -3.2, col('#8a8e98'), A); wb(0.2, 0.9, 6.4, -4.2, 0.45, 0, col('#8a8e98'), A); wb(0.2, 0.9, 6.4, 4.2, 0.45, 0, col('#8a8e98'), A);
  add(new THREE.CylinderGeometry(0.7, 0.7, 1.6, 20), col('#4a8ac8'), -3.0, 1.4, -2.0, A); for (const [x, z] of [[-3.4, -2.4], [-2.6, -2.4], [-3.4, -1.6], [-2.6, -1.6]]) add(new THREE.BoxGeometry(0.08, 0.6, 0.08), col('#3a3e48'), x, 0.3, z, A);
  add(new THREE.BoxGeometry(1.2, 0.8, 0.9), col('#9aa0aa'), 3.1, 0.4, 1.8, A); // AC box
  for (let i = 0; i < 3; i++) { add(new THREE.BoxGeometry(0.04, 0.04, 2.0), col('#c8ccd2'), 3.8, 1.2, -1 + i * 0.01, A); }
  // city skyline (boxes with lit windows) below parapet, far
  const winTex = (seed) => { const [c, g] = cv(128, 256), r = P.rng(seed); g.fillStyle = '#1a2240'; g.fillRect(0, 0, 128, 256); for (let y = 8; y < 250; y += 18) for (let x = 8; x < 120; x += 18) if (r() < 0.45) { g.fillStyle = r() < 0.8 ? '#ffd86a' : '#bfe3ff'; g.fillRect(x, y, 8, 10); } return c; };
  const rC = P.rng(13); for (let i = 0; i < 26; i++) { const a = -Math.PI * 0.95 + i * (Math.PI * 0.9 / 25), d = 40 + rC() * 30, h = 10 + rC() * 30, w = 6 + rC() * 8;
    const x = Math.cos(a) * d, z = Math.sin(a) * d; if (z > -15) continue; const m = add(new THREE.BoxGeometry(w, h, w), toon({ map: K.tx(winTex(100 + i), 1, 2), emissive: '#202a50', emissiveIntensity: 0.2 }), x, h / 2 - 30, z, A); }
  const moonC = (() => { const [c, g] = cv(512, 512); const gr = g.createRadialGradient(256, 256, 150, 256, 256, 256); gr.addColorStop(0, 'rgba(255,248,220,0.5)'); gr.addColorStop(1, 'rgba(255,248,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
    g.fillStyle = '#fff6dc'; g.beginPath(); g.arc(256, 256, 160, 0, 7); g.fill(); const r = P.rng(3); for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(190,180,160,${0.3 + r() * 0.3})`; g.beginPath(); g.arc(256 + (r() - 0.5) * 220, 256 + (r() - 0.5) * 220, 10 + r() * 30, 0, 7); g.fill(); }
    g.save(); g.beginPath(); g.arc(256, 256, 160, 0, 7); g.clip(); g.restore(); return c; })();
  const moonMat = new THREE.MeshBasicMaterial({ map: K.tx(moonC), transparent: true, depthWrite: false, fog: false });
  const moon = add(new THREE.PlaneGeometry(1, 1), moonMat, 0, 30, -120, A, { cast: false, recv: false }); moon.userData.ndSkip = true;
  L('atap', '#9ab0ff', 3, 12, 0, 3, 2); L('atap', '#ffd890', 2, 6, 3.5, 2, -2);
  // ======================= PANTAI MALAM =======================
  const T = mkZone('pantai', PT);
  const sand = toon({ map: K.tx(P.dirt(55), 8, 8), color: '#d8c8a0' });
  flat(80, 14, sand, 0, 0.05, 5, T);
  const sea = add(new THREE.PlaneGeometry(200, 200), waterMat, 0, 0.09, -100, T, { cast: false }); sea.rotation.x = -Math.PI / 2; // world z of front edge = -100 + 100 = 0 (moved via state)
  const foamC = (() => { const [c, g] = cv(256, 32); g.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(i * 7, 16, 9, 6, 0, 0, 7); g.fill(); } return c; })();
  const foam = add(new THREE.PlaneGeometry(40, 0.5), new THREE.MeshBasicMaterial({ map: K.tx(foamC, 6, 1), transparent: true, depthWrite: false }), 0, 0.115, 0, T, { cast: false, recv: false }); foam.rotation.x = -Math.PI / 2; foam.userData.ndSkip = true;
  const wet = add(new THREE.PlaneGeometry(40, 3), new THREE.MeshBasicMaterial({ color: '#8a7a5e', transparent: true, opacity: 0.55, depthWrite: false }), 0, 0.1, 0, T, { cast: false, recv: false }); wet.rotation.x = -Math.PI / 2; wet.userData.ndSkip = true;
  const moon2 = add(new THREE.PlaneGeometry(1, 1), moonMat, 0, 20, -150, T, { cast: false, recv: false }); moon2.scale.set(36, 36, 1); moon2.userData.ndSkip = true;
  for (const [x, z] of [[-6, 3], [7, 4]]) { add(new THREE.CylinderGeometry(0.12, 0.2, 4, 8), col('#6a4a2e'), x, 2, z, T); for (let k = 0; k < 5; k++) { const lf = add(new THREE.BoxGeometry(2, 0.05, 0.4), col('#2f6a3a'), x + Math.cos(k * 1.26) * 0.9, 3.9, z + Math.sin(k * 1.26) * 0.9, T); lf.rotation.y = -k * 1.26; lf.rotation.z = -0.3; } }
  L('pantai', '#9ab0ff', 3, 14, 0, 4, 3);
  // ======================= DESA 1876 =======================
  const D = mkZone('desa', DS);
  flat(80, 50, toon({ map: K.tx(P.grass(61), 12, 8), color: '#c8d8a0' }), 0, -0.02, 0, D);
  const road = flat(80, 3.2, toon({ map: K.tx(P.dirt(62), 16, 1) }), 0, 0.02, 0.4, D); road.material.polygonOffset = true; road.material.polygonOffsetFactor = -2;
  const plankH = toon({ map: K.tx(P.planks(63, 1), 2, 1) });
  const house = (x, z, w, h, d, roofC, par = D) => { wb(w, h, d, x, h / 2, z, plankH, par);
    const rf = new THREE.Mesh(new THREE.CylinderGeometry(0.01, w * 0.62, d + 0.3, 3, 1), col(roofC)); rf.rotation.z = Math.PI / 2; rf.rotation.y = Math.PI / 2; rf.scale.set(1, 1, 0.55); rf.position.set(x, h + w * 0.17, z); rf.castShadow = true; par.add(rf);
    add(new THREE.BoxGeometry(0.5, 0.9, 0.04), col('#4a3020'), x, 0.45, z + d / 2 + 0.02, par);
    for (const k of [-1, 1]) { add(new THREE.BoxGeometry(0.45, 0.45, 0.04), col('#cfe4ee'), x + k * w * 0.3, h * 0.6, z + d / 2 + 0.02, par); } };
  house(-4.5, -4.5, 3.2, 2.4, 2.6, '#7a3a2a'); house(4.2, -5.5, 3.6, 2.6, 3, '#5a4a3a'); house(-12, -7, 5, 3.4, 4, '#8a3a2a'); house(12, -8, 4, 3, 3, '#6a3a2a');
  // fence (split rail) along road back side
  for (let i = -14; i <= 14; i++) add(new THREE.BoxGeometry(0.1, 1.0, 0.1), col('#8a6a4a'), i * 1.2, 0.5, -1.8, D);
  for (const y of [0.45, 0.85]) add(new THREE.BoxGeometry(34, 0.07, 0.06), col('#9a7a5a'), 0, y, -1.8, D);
  for (const [x, z, r] of [[-8, -12, 2.4], [8, -14, 2.8], [0, -18, 2.6], [-18, -10, 2.4], [18, -12, 2.4]]) { add(new THREE.CylinderGeometry(0.2, 0.3, 2.4, 8), col('#6a4a2e'), x, 1.2, z, D); add(new THREE.SphereGeometry(r, 12, 10), col('#5a9a4a'), x, 2.4 + r * 0.6, z, D); }
  for (const [x, z, r, h] of [[-30, -50, 18, 10], [20, -55, 22, 12]]) add(new THREE.ConeGeometry(r, h, 10), col('#8aaa80'), x, h / 2 - 1, z, D);
  // umbrella (3D) — handle + red canopy
  const umb = new THREE.Group(); D.add(umb);
  add(new THREE.CylinderGeometry(0.012, 0.012, 1.05, 8), col('#2a2a30'), 0, 0.52, 0, umb);
  const can = add(new THREE.ConeGeometry(0.72, 0.28, 12, 1, true), toon({ color: '#d23a32', side: THREE.DoubleSide }), 0, 1.1, 0, umb);
  add(new THREE.SphereGeometry(0.025, 8, 6), col('#2a2a30'), 0, 1.25, 0, umb);
  // cartoon meat chunks: rounded pink blocks with a pale stripe (no gore)
  const meatM = toon({ color: '#e87a8a' }), fatM = toon({ color: '#ffe0e4' });
  const chunks = []; const rM = P.rng(99);
  const mG = new THREE.SphereGeometry(1, 12, 8); for (let i = 0; i < 46; i++) { const g = new THREE.Group(); add(mG, meatM, 0, 0, 0, g).scale.set(0.075, 0.04, 0.06); add(mG, fatM, 0.035, 0.012, 0, g).scale.set(0.03, 0.03, 0.05); D.add(g);
    chunks.push({ g, x: -5 + rM() * 10, z: -3 + rM() * 6.5, ph: rM(), spin: rM() * 6, sp: 2.2 + rM() * 1.2 }); }
  const ground = chunks.slice(0, 22).map((c, i) => { const g = c.g.clone(); D.add(g); g.position.set(-4 + rM() * 8, 0.06, -1.4 + rM() * 4); g.rotation.y = rM() * 6; return g; });
  L('desa', '#fff4dc', 0.5, 14, 0, 3, 4);
  // ======================= state =======================
  const zones = Object.keys(Z);
  return { state(S, f) {
    const z = S.zone || 'markas';
    for (const n of zones) { const on = n === z; Z[n].g.visible = on; for (const [l, i] of Z[n].lights) { l.visible = on; l.intensity = on ? i : 0; } }
    if (z === 'lab') { lev.rotation.x = -0.6 + 1.2 * (S.lever ?? 0); const r = S.rob ?? 0; rb.rotation.y = 0.2 + 0.55 * r; }
    if (z === 'bukit') { const k = S.mist ?? 0.6; mists.forEach((m, i) => { m.material.opacity = k * 0.8; m.position.x = [-10, 15, 0][i] + Math.sin(f * 0.004 + i) * 3; }); }
    moonMat.color.set(S.moonCol || '#ffffff'); // moonCol (20 Des 2026): tint bulan, default putih
    if (z === 'atap') { const mx = S.moonX ?? 0, my = S.moonY ?? 30, ms = S.moonS ?? 34; moon.position.set(mx, my, -120); moon.scale.set(ms, ms, 1); }
    if (z === 'pantai') { const t = S.tide ?? 2.2; sea.position.z = -100 + t; foam.position.z = t - 0.05; foam.position.x = Math.sin(f * 0.05) * 0.4; wet.position.z = t + 1.2; }
    if (z === 'desa') { const u = S.umb; umb.visible = !!(u && u.on); if (u && u.on) { umb.position.set(u.x, u.y ?? 0.95, u.z); umb.scale.setScalar(u.s ?? 1); }
      const m = S.meat || { on: 0 }; const dens = m.k ?? 1;
      chunks.forEach((c, i) => { const vis = m.on && i < chunks.length * dens; c.g.visible = !!vis; if (!vis) return;
        const per = 3.0 / c.sp * 4; const t = ((f / 30) / per + c.ph) % 1; const y = 9 - t * 9.2;
        c.g.position.set(c.x, Math.max(0.06, y), c.z); c.g.rotation.set(c.spin + f * 0.08, c.spin * 2 + f * 0.05, 0);
        if (u && u.on && Math.hypot(c.x - u.x, c.z - u.z) < 0.7 && y < 2.1 + 0.25) c.g.visible = false; });
      ground.forEach((g) => { g.visible = !!m.on; }); }
  } };
}
const clamp01 = (x) => Math.max(0, Math.min(1, x));
