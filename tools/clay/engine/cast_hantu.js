// Kampung Ngeri — hantu tambahan (desain 6 Des 2026). Sama seperti cast.js: tiap builder mengembalikan THREE.Group menghadap +z,
// kaki/dasar di y=0. Desain terkunci setelah disetujui pengguna: pakai ulang, jangan didesain ulang per episode.
//   gombel — Mbah Gombel (wewe gombel): nenek jangkung bungkuk, rambut uban mekar, kebaya ungu tua, jarik batik, tangan panjang
//   banas  — Banas (banaspati): bola api kecil melayang, pipi merah, lidah api di kepala, memancarkan cahaya hangat
//   pepet  — Pepet (babi ngepet): babi hitam gemuk, moncong merah muda, kantong koin di punggung, ekor keriting
//   yaya   — Yaya (kuyang): kepala melayang bersanggul, anting emas, di bawahnya ekor cahaya hijau pucat (bukan organ)
//   jeje   — Jeje (jenglot): makhluk mungil cokelat keriput, rambut hitam sampai tanah, dua taring kecil, kuku panjang
import { makeClay } from './clay.js';

export function makeHantu(api) {
  const { THREE } = api; const K = makeClay(api); const { mesh, limb, eye, closedEye, smile, blush, cap, tor, lump, sph, toonOf } = K;
  const tex = (draw, rep = [1, 1]) => { const c = document.createElement('canvas'); c.width = c.height = 256; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); return t; };
  // batik parang sederhana: garis miring bergelombang krem di atas cokelat soga
  const batik = (a, b) => tex((g) => { g.fillStyle = a; g.fillRect(0, 0, 256, 256); g.strokeStyle = b; g.lineWidth = 9; g.lineCap = 'round';
    for (let k = -256; k < 512; k += 48) { g.beginPath(); for (let t = 0; t <= 256; t += 8) { const x = k + t + 7 * Math.sin(t * 0.12), y = t; t ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    g.fillStyle = b; for (let k = -256; k < 512; k += 48) for (let t = 24; t < 256; t += 48) { g.beginPath(); g.arc(k + t + 24, t, 5, 0, 7); g.fill(); } }, [3, 2]);
  const ex = (o) => o.expr || 'smile';
  const mouth = (P, e, x, y, z, s = 1, lips) => {
    if (e === 'sleep') mesh(sph(0.022 * s, 12, 0), '#4a1e26', P, x, y, z - 0.005, 1, 1.2, 0.5);
    else if (e === 'grin') { mesh(sph(0.045 * s, 16, 0), '#5a2232', P, x, y + 0.005, z - 0.01, 1.2, 0.6, 0.4); mesh(new THREE.BoxGeometry(0.022 * s, 0.02 * s, 0.01), '#ffffff', P, x - 0.012 * s, y + 0.022 * s, z + 0.012); }
    else if (e === 'shock') mesh(sph(0.032 * s, 16, 0), '#4a1a24', P, x, y, z - 0.006, 0.9, 1.25, 0.45);
    else if (e === 'flat') { const fl = mesh(cap(0.008 * s, 0.045 * s, 0.001), '#3a1e24', P, x, y + 0.012, z + 0.004); fl.rotation.z = Math.PI / 2; }
    else if (lips) mesh(sph(0.03 * s, 14, 0), lips, P, x, y + 0.005, z - 0.002, 1.3, 0.55, 0.4);
    else smile(P, x, y + 0.012, z + 0.005, 0.03 * s); };
  const eyes = (P, o, y, z, dx = 0.07, s = 1.05, pupil = '#2a1e3a', ring) => { for (const k of [-1, 1]) {
    if (ring) mesh(sph(0.05 * s, 14, 0), ring, P, k * dx, y - 0.005, z - 0.025, 1.1, 1, 0.3);
    if (ex(o) === 'sleep') closedEye(P, k * dx, y, z + 0.005, s); else eye(P, k * dx, y, z - 0.01, s * (ex(o) === 'shock' ? 1.18 : 1), o.look || [0, 0], pupil); } };
  const brows = (P, o, y, z, dx, col, tilt) => { for (const k of [-1, 1]) { const sh = ex(o) === 'shock';
    const b = mesh(cap(0.01, 0.05, 0.001), col, P, k * dx, y + (sh ? 0.025 : 0), z); b.rotation.z = Math.PI / 2 + k * (sh ? -0.3 : tilt); } };

  // ── Mbah Gombel (wewe gombel) ──────────────────────────────────────────────────────────────
  function gombel(o = {}) {
    const G = new THREE.Group(); const SK = '#c9c2d2', HAIR = '#e4e0da', HAIR2 = '#cbc6c0', KEB = '#5e3a55', JARIK = batik('#7a4a2a', '#e9d6b0');
    // jarik (kain batik) sampai mata kaki
    const prof = [[0.001, 0.05], [0.2, 0.05], [0.22, 0.12], [0.2, 0.4], [0.19, 0.6], [0.16, 0.66], [0.001, 0.67]].map(([r, y]) => new THREE.Vector2(r, y));
    const jg = lump(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(30), 48), 0.01, 7, 4); mesh(jg, toonOf({ map: JARIK }), G);
    for (const s of [-1, 1]) mesh(sph(0.065, 14, 0.004), SK, G, s * 0.08, 0.04, 0.14, 0.85, 0.45, 1.4);             // kaki telanjang
    // badan atas membungkuk ke depan
    const U = new THREE.Group(); U.position.set(0, 0.64, 0); U.rotation.x = 0.38; G.add(U);
    mesh(cap(0.17, 0.26, 0.01, 4), KEB, U, 0, 0.26, 0, 1.12, 1, 0.85);                                                 // kebaya
    mesh(sph(0.09, 18, 0.004), '#e9dccb', U, 0, 0.36, 0.11, 1, 1.1, 0.5);                                              // kutang/dalaman krem
    for (const s of [-1, 1]) { const l = mesh(cap(0.03, 0.2, 0.003), '#7e4f6e', U, s * 0.065, 0.33, 0.135); l.rotation.z = -s * 0.42; }   // kerah kebaya V
    mesh(sph(0.028, 10, 0.002), '#d9a441', U, 0, 0.24, 0.165);                                                           // bros
    // lengan panjang menjuntai ke depan, jari panjang
    const arm = o.arms || 'reach';
    for (const s of [-1, 1]) { const S = [s * 0.2, 0.44, 0]; mesh(sph(0.07, 14, 0.004), KEB, U, ...S);
      const E = arm === 'up' ? [s * 0.34, 0.66, 0.06] : [s * 0.26, 0.2, 0.2], Hn = arm === 'up' ? [s * 0.38, 0.92, 0.12] : [s * 0.18, 0.02, 0.48];
      limb(U, S, E, 0.042, KEB); limb(U, E, Hn, 0.036, SK); mesh(sph(0.05, 14, 0.004), SK, U, ...Hn, 1, 0.8, 1.1);
      for (let f = -1; f <= 1; f++) { const tip = arm === 'up' ? [Hn[0] + f * 0.025, Hn[1] + 0.12, Hn[2] + 0.02] : [Hn[0] + f * 0.03, Hn[1] - 0.06, Hn[2] + 0.12];
        limb(U, Hn, tip, 0.012, SK); mesh(sph(0.012, 8, 0), '#6a5a70', U, ...tip); } }
    limb(U, [0, 0.5, 0], [0, 0.58, 0.02], 0.055, SK);
    // kepala (tegak kembali walau badan bungkuk)
    const H = new THREE.Group(); H.position.set(0, 0.58, 0.03); H.rotation.x = -0.32 + (o.headTilt ?? 0); H.rotation.y = o.headTurn ?? 0; U.add(H);
    mesh(sph(0.2, 40, 0.006, 6), SK, H, 0, 0.18, 0, 1, 1.02, 0.95);
    // rambut uban mekar berantakan + sanggul kendor
    for (let i = 0; i < 11; i++) { const a = -2.6 + i * 0.52, r = 0.2; const hz = mesh(sph(0.11 + 0.025 * Math.sin(i * 2.1), 18, 0.012, i), i % 2 ? HAIR : HAIR2, H, Math.sin(a) * r * 1.05, 0.26 + 0.07 * Math.cos(a * 1.3), -0.06 + Math.cos(a) * r * 0.5); }
    mesh(sph(0.21, 32, 0.012, 3), HAIR, H, 0, 0.27, -0.06, 1.08, 0.82, 1.0);
    mesh(sph(0.1, 20, 0.014, 5), HAIR2, H, 0.04, 0.44, -0.12, 1.1, 0.9, 1);                                            // sanggul miring
    for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { const st = mesh(cap(0.04, 0.12, 0.01, k + s), HAIR2, H, s * (0.19 + k * 0.03), 0.12 - k * 0.06, -0.08 - k * 0.04); st.rotation.z = s * (0.6 + k * 0.3); }
    const fz = 0.18, EY = 0.2;
    eyes(H, o, EY, fz, 0.07, 1.12, '#2a1a2a', '#8f7aa3'); brows(H, o, EY + 0.072, fz - 0.012, 0.07, '#bdb7b0', 0.3);
    for (const s of [-1, 1]) { blush(H, s * 0.12, EY - 0.07, fz - 0.04); const w = mesh(cap(0.004, 0.03, 0.001), '#a89ab0', H, s * 0.135, EY - 0.01, fz - 0.03); w.rotation.z = Math.PI / 2 + s * 0.4; }
    mesh(sph(0.035, 14, 0.002), SK, H, 0, EY - 0.04, fz + 0.02, 1, 1.15, 1);                                           // hidung agak panjang
    if (ex(o) === 'grin' || !o.expr) { mesh(sph(0.045, 16, 0), '#4a1e2c', H, 0, EY - 0.115, fz - 0.01, 1.25, 0.55, 0.4);
      mesh(new THREE.BoxGeometry(0.018, 0.024, 0.01), '#f6efd8', H, 0.012, EY - 0.1, fz + 0.012); }                       // satu gigi
    else mouth(H, ex(o), 0, EY - 0.12, fz);
    G.scale.setScalar(o.scale ?? 1.12);
    return G;
  }

  // ── Banas (banaspati) ───────────────────────────────────────────────────────────────────────
  function banas(o = {}) {
    const G = new THREE.Group(); const B = new THREE.Group(); B.position.y = o.low ? 0.15 : 0.42; G.add(B);
    const fire = toonOf({ color: '#ff7a1e', emissive: '#ff4a08', emissiveIntensity: 0.55, roughness: 0.6 });
    const fire2 = toonOf({ color: '#ffc23a', emissive: '#ff9a10', emissiveIntensity: 0.6, roughness: 0.6 });
    const prof = [[0.001, 0], [0.18, 0.02], [0.29, 0.14], [0.31, 0.3], [0.26, 0.46], [0.17, 0.6], [0.08, 0.74], [0.001, 0.86]].map(([r, y]) => new THREE.Vector2(r, y));
    const bg = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40), 48);
    { const p = bg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z);
        const k = 1 + (y > 0.4 ? 0.12 * Math.sin(a * 5 + y * 9) * (y - 0.4) * 2.2 : 0); p.setXYZ(i, x * k + 0.05 * Math.pow(Math.max(0, y - 0.5), 2) * 4, y, z * k); } }
    lump(bg, 0.014, 7, 2); mesh(bg, fire, B);
    // lidah api di kepala & samping
    for (const [x, y, z, r, h, rz, m] of [[0.0, 0.82, -0.02, 0.07, 0.3, 0.12, fire], [-0.13, 0.66, -0.04, 0.06, 0.24, 0.55, fire2], [0.14, 0.62, -0.03, 0.06, 0.22, -0.5, fire2], [-0.05, 0.92, 0, 0.04, 0.18, -0.3, fire2]]) {
      const c = mesh(lump(new THREE.ConeGeometry(r, h, 12), 0.006), m, B, x, y + h * 0.35, z); c.rotation.z = rz; }
    mesh(sph(0.2, 24, 0.008), fire2, B, 0, 0.26, 0.12, 1.2, 1.05, 0.7);                                                  // perut lebih terang
    // tangan api mungil
    for (const s of [-1, 1]) { const h = mesh(sph(0.075, 14, 0.008), fire2, B, s * 0.33, 0.22, 0.06, 0.8, 1.1, 0.8); h.rotation.z = s * 0.6;
      const t = mesh(lump(new THREE.ConeGeometry(0.04, 0.12, 10), 0.004), fire2, B, s * 0.38, 0.3, 0.06); t.rotation.z = -s * 0.5; }
    const F = new THREE.Group(); F.position.set(0, 0.36, 0.27); B.add(F);
    for (const s of [-1, 1]) { if (ex(o) === 'sleep') closedEye(F, s * 0.085, 0.02, 0.01, 1.2); else eye(F, s * 0.085, 0.02, 0, 1.35 * (ex(o) === 'shock' ? 1.15 : 1), o.look || [0, 0], '#3a1206');
      mesh(sph(0.035, 12, 0), '#e02a1a', F, s * 0.15, -0.05, -0.01, 1.3, 0.75, 0.3); }
    if (ex(o) === 'smile' || ex(o) === 'grin') { const m = mesh(new THREE.SphereGeometry(0.075, 24, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), toonOf({ color: '#6a1206', side: THREE.DoubleSide }), F, 0, -0.07, 0.02, 1.25, 0.9, 0.5);
      mesh(sph(0.032, 12, 0), '#f05a3a', F, 0, -0.12, 0.045, 1.4, 0.45, 0.4); }
    else mouth(F, ex(o), 0, -0.1, 0.03, 1.3);
    const L = new THREE.PointLight(o.redGlow ? '#ff3a1e' : '#ff9a3a', o.light ?? 1.6, 3.2, 1.6); L.position.set(0, 0.4, 0.35); B.add(L);
    // redGlow: true — opsi per shot (sejak ep21): sebelum wujudnya terungkap Banas hanya gumpalan cahaya merah tanpa wajah; desain bawaan tidak berubah.
    if (o.redGlow) { F.visible = false; const red = toonOf({ color: '#8a1206', emissive: '#e0200a', emissiveIntensity: 0.85, roughness: 0.7 }), red2 = toonOf({ color: '#b02a0a', emissive: '#ff4a14', emissiveIntensity: 0.9, roughness: 0.7 });
      B.traverse((m) => { if (m.isMesh) m.material = m.material === fire2 ? red2 : red; }); }
    G.userData.flame = B; return G;
  }

  // ── Pepet (babi ngepet) ─────────────────────────────────────────────────────────────────────
  function pepet(o = {}) {
    const G = new THREE.Group(); const SK = '#3e3a44', SK2 = '#55505c', SNOUT = '#e7a2ac', HOOF = '#1e1c22';
    mesh(sph(0.3, 40, 0.01, 3), SK, G, 0, 0.42, -0.02, 1.0, 0.86, 1.3);
    for (const [x, z] of [[-0.15, 0.2], [0.15, 0.2], [-0.15, -0.24], [0.15, -0.24]]) { limb(G, [x, 0.3, z], [x * 1.05, 0.08, z], 0.07, SK); mesh(sph(0.07, 12, 0.003), HOOF, G, x * 1.05, 0.05, z + 0.01, 1, 0.6, 1.1); }
    // kepala
    const H = new THREE.Group(); H.position.set(0, 0.56, 0.36); H.rotation.y = o.headTurn ?? 0; H.rotation.z = o.headTilt ?? 0; G.add(H);
    mesh(sph(0.23, 36, 0.008, 6), SK2, H, 0, 0, 0, 1.05, 0.95, 0.95);
    const sn = mesh(lump(new THREE.CylinderGeometry(0.1, 0.11, 0.1, 28), 0.004), SNOUT, H, 0, -0.04, 0.22); sn.rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) { mesh(sph(0.022, 10, 0), '#5a2a32', H, s * 0.035, -0.035, 0.275, 1, 1.3, 0.4);
      const e = mesh(lump(new THREE.ConeGeometry(0.08, 0.16, 14), 0.005), SK2, H, s * 0.15, 0.17, -0.02); e.rotation.z = -s * 0.7; e.rotation.x = 0.5;
      mesh(lump(new THREE.ConeGeometry(0.05, 0.1, 12), 0.003), SNOUT, H, s * 0.152, 0.165, 0.0).rotation.set(0.5, 0, -s * 0.7);
      blush(H, s * 0.15, -0.06, 0.16); }
    // redEyes: true — opsi per shot (mata merah menyala di malam gelap); desain bawaan tetap pupil hitam
    const RED = o.redEyes ? new THREE.MeshBasicMaterial({ color: '#ff2a18' }) : null;
    if (o.redEyes) { const rl = new THREE.PointLight('#ff3a20', 0.18, 0.45, 2); rl.position.set(0, 0.12, 0.42); H.add(rl); }
    for (const s of [-1, 1]) { if (ex(o) === 'sleep') closedEye(H, s * 0.08, 0.06, 0.2); else eye(H, s * 0.08, 0.065, 0.19, 0.95 * (ex(o) === 'shock' ? 1.18 : 1), o.look || [0.3, 0], o.redEyes ? RED : '#1a1414');
      const b = mesh(cap(0.01, 0.045, 0.001), '#1a1820', H, s * 0.08, 0.13 + (ex(o) === 'shock' ? 0.02 : 0), 0.2); b.rotation.z = Math.PI / 2 + s * (ex(o) === 'shock' ? -0.3 : 0.4); }
    mouth(H, ex(o) === 'smile' ? 'grin' : ex(o), 0.03, -0.14, 0.2, 0.9);
    // kantong koin diikat di punggung
    const bag = mesh(sph(0.13, 24, 0.012, 2), '#b98f58', G, 0, 0.74, -0.08, 1, 0.9, 1);
    const tie = mesh(lump(tor(0.06, 0.018), 0.003), '#7a5a32', G, 0, 0.86, -0.08); tie.rotation.x = Math.PI / 2;
    const st = mesh(lump(tor(0.29, 0.016, Math.PI), 0.003), '#7a5a32', G, 0, 0.45, -0.06, 1, 1.05, 1.2); st.rotation.y = Math.PI / 2;
    for (const [x, y, z] of [[0.03, 0.9, -0.07], [-0.04, 0.89, -0.1]]) { const c = mesh(lump(new THREE.CylinderGeometry(0.04, 0.04, 0.012, 20), 0.001), toonOf({ color: '#e8b830', roughness: 0.35, metalness: 0.4 }), G, x, y, z); c.rotation.set(1.2, 0.3, 0.4); }
    const tl = mesh(lump(tor(0.05, 0.016, Math.PI * 1.6), 0.003), SK2, G, 0, 0.5, -0.43); tl.rotation.y = Math.PI / 2;            // ekor keriting
    G.scale.setScalar(o.scale ?? 1);
    return G;
  }

  // ── Yaya (kuyang) ───────────────────────────────────────────────────────────────────────────
  function yaya(o = {}) {
    const G = new THREE.Group(); const SK = '#f0dccb', HAIR = '#1a1418';
    // redGlow: true — opsi per shot (cahaya merah samar sebelum wujudnya terungkap, sejak ep20); desain bawaan tetap ekor hijau pucat.
    // Ekor & butiran memakai MeshBasicMaterial supaya tetap menyala bila dipadu shade: true (kepala jadi siluet).
    const wisp = o.redGlow ? new THREE.MeshBasicMaterial({ color: '#ff3a2a', transparent: true, opacity: 0.85 })
      : toonOf({ color: '#c8f5d6', emissive: '#7fe0a8', emissiveIntensity: 0.55, transparent: true, opacity: 0.82, roughness: 0.5 });
    const H = new THREE.Group(); H.position.y = o.low ? 0.75 : 1.15; G.add(H);
    // ekor cahaya: kerucut lembut berpilin ke bawah
    const prof = [[0.001, -0.62], [0.03, -0.5], [0.07, -0.32], [0.1, -0.14], [0.11, 0.0], [0.001, 0.02]].map(([r, y]) => new THREE.Vector2(r, y));
    const wg = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(30), 32);
    { const p = wg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) + 0.08 * Math.sin(y * 7)); } }
    lump(wg, 0.008, 6, 3); mesh(wg, wisp, H, 0, -0.04, 0);
    for (let i = 0; i < 6; i++) mesh(sph(0.022, 10, 0), o.redGlow ? new THREE.MeshBasicMaterial({ color: '#ff7a5a' }) : toonOf({ color: '#e8fff0', emissive: '#a8f0c4', emissiveIntensity: 0.8 }), H, 0.16 * Math.sin(i * 2.4), -0.2 - i * 0.08, 0.1 * Math.cos(i * 2.4));
    // kepala, rambut, sanggul
    mesh(sph(0.21, 40, 0.005, 6), SK, H, 0, 0.18, 0, 1, 0.98, 0.95);
    mesh(sph(0.22, 32, 0.006), HAIR, H, 0, 0.23, -0.05, 1.04, 0.98, 0.98);
    mesh(sph(0.11, 22, 0.008, 4), HAIR, H, 0, 0.34, -0.2, 1.1, 1, 1);
    const pin = mesh(cap(0.008, 0.2, 0.001), '#d9a441', H, 0.02, 0.38, -0.21); pin.rotation.z = 1.1;
    mesh(sph(0.02, 10, 0), '#e04a6a', H, 0.12, 0.43, -0.2);                                                             // bunga di sanggul
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const lk = mesh(cap(0.03, 0.3 + k * 0.08, 0.006, s + k), HAIR, H, s * (0.1 + k * 0.05), -0.08 - k * 0.04, -0.14 - k * 0.03);
      lk.rotation.z = s * (0.12 + k * 0.1); lk.rotation.x = 0.55 + k * 0.1; }                                                                  // helai rambut melambai ke belakang
    for (const s of [-1, 1]) {
      const ear = mesh(lump(tor(0.025, 0.007), 0.001), toonOf({ color: '#e0b030', roughness: 0.3, metalness: 0.5 }), H, s * 0.205, 0.08, 0.02); ear.rotation.y = Math.PI / 2; }
    const fz = 0.19, EY = 0.2;
    eyes(H, o, EY, fz, 0.072, 1.15, '#1e3a2a', '#b7dcc6'); brows(H, o, EY + 0.075, fz - 0.012, 0.072, HAIR, -0.15);
    for (const s of [-1, 1]) { blush(H, s * 0.12, EY - 0.07, fz - 0.04); const la = mesh(cap(0.006, 0.025, 0.001), HAIR, H, s * 0.11, EY + 0.04, fz - 0.005); la.rotation.z = Math.PI / 2 + s * 0.7; }
    mesh(sph(0.026, 12, 0.002), SK, H, 0, EY - 0.045, fz + 0.016);
    mouth(H, ex(o), 0, EY - 0.12, fz, 1, '#c75a6a');
    const L = new THREE.PointLight(o.redGlow ? '#ff3a28' : '#9ff0c0', o.light ?? 0.9, 2.2, 1.6); L.position.set(0, -0.3, 0.25); H.add(L);
    G.userData.head = H; return G;
  }

  // ── Jeje (jenglot) ──────────────────────────────────────────────────────────────────────────
  function jeje(o = {}) {
    const G = new THREE.Group(); const SK = '#7a5440', HAIR = '#141016';
    // rambut panjang menutupi punggung sampai tanah
    const prof = [[0.001, 0.0], [0.24, 0.01], [0.21, 0.2], [0.17, 0.42], [0.15, 0.56], [0.001, 0.6]].map(([r, y]) => new THREE.Vector2(r, y));
    const hg = lump(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(24), 40, Math.PI * 0.55, Math.PI * 0.9), 0.012, 9, 7);
    mesh(hg, toonOf({ color: HAIR, side: THREE.DoubleSide }), G, 0, 0, -0.02);
    // badan kurus keriput
    mesh(cap(0.08, 0.14, 0.012, 3), SK, G, 0, 0.3, 0.02, 1, 1, 0.85);
    for (const s of [-1, 1]) { limb(G, [s * 0.05, 0.2, 0.02], [s * 0.07, 0.04, 0.05], 0.035, SK); mesh(sph(0.04, 10, 0.004), SK, G, s * 0.07, 0.025, 0.08, 1, 0.5, 1.4);
      const S = [s * 0.09, 0.38, 0.02], E = [s * 0.15, 0.27, 0.08], Hn = [s * 0.1, 0.2, 0.18]; limb(G, S, E, 0.026, SK); limb(G, E, Hn, 0.024, SK); mesh(sph(0.03, 10, 0.003), SK, G, ...Hn);
      for (let f = -1; f <= 1; f++) { const tip = [Hn[0] + f * 0.018, Hn[1] - 0.02, Hn[2] + 0.08]; limb(G, Hn, tip, 0.006, '#e8e0c8'); } }               // kuku panjang
    // kepala besar (proporsi boneka)
    const H = new THREE.Group(); H.position.set(0, 0.42, 0.02); H.rotation.z = o.headTilt ?? 0.08; H.rotation.y = o.headTurn ?? 0; G.add(H);
    // redEyes: true — opsi per shot (mata merah menyala di malam gelap, sejak ep12); desain bawaan tetap pupil cokelat-emas
    const RED = o.redEyes ? new THREE.MeshBasicMaterial({ color: '#ff2a18' }) : null;
    if (o.redEyes) { const rl = new THREE.PointLight('#ff3a20', 0.16, 0.4, 2); rl.position.set(0, 0.15, 0.3); H.add(rl); }
    mesh(sph(0.16, 36, 0.014, 6), SK, H, 0, 0.14, 0, 1, 1, 0.95);
    mesh(sph(0.17, 28, 0.01), HAIR, H, 0, 0.19, -0.04, 1.05, 0.95, 0.95);
    for (const s of [-1, 1]) { const lk = mesh(cap(0.035, 0.34, 0.01, s + 4), HAIR, H, s * 0.13, -0.06, 0.02); lk.rotation.z = s * 0.12;
      for (let k = 0; k < 2; k++) { const w = mesh(cap(0.003, 0.03, 0.001), '#5a3a2c', H, s * 0.1, 0.08 - k * 0.025, 0.13); w.rotation.z = Math.PI / 2 + s * 0.3; } }
    const fz = 0.145, EY = 0.15;
    for (const s of [-1, 1]) { if (ex(o) === 'sleep') closedEye(H, s * 0.058, EY, fz, 0.9); else eye(H, s * 0.058, EY, fz - 0.01, 1.05 * (ex(o) === 'shock' ? 1.15 : 1), o.look || [0, 0], o.redEyes ? RED : '#8a5a10');
      const b = mesh(cap(0.008, 0.04, 0.001), '#2a1810', H, s * 0.058, EY + 0.06 + (ex(o) === 'shock' ? 0.02 : 0), fz - 0.01); b.rotation.z = Math.PI / 2 + s * (ex(o) === 'shock' ? -0.3 : 0.35);
      const fg = mesh(lump(new THREE.ConeGeometry(0.012, 0.035, 8), 0.001), '#f6f1e4', H, s * 0.022, EY - 0.1, fz + 0.005); fg.rotation.x = Math.PI; }   // dua taring
    mesh(sph(0.02, 10, 0.002), SK, H, 0, EY - 0.04, fz + 0.01);
    if (ex(o) === 'shock') mouth(H, 'shock', 0, EY - 0.085, fz, 0.8);
    else { const m = mesh(tor(0.03, 0.006, Math.PI * 0.8), '#2a1010', H, 0, EY - 0.075, fz + 0.003); m.rotation.z = Math.PI + Math.PI * 0.1; }
    G.scale.setScalar(o.scale ?? 1);
    return G;
  }

  return { gombel, banas, pepet, yaya, jeje };
}
