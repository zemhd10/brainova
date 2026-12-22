// Kampungeri locked clay cast. Every builder returns a THREE.Group facing +z, feet on y=0 (pose 'stand')
// or hips on y=0 (pose 'sit', place the group at seat height). Designs live in SPEC: reuse, never redesign per episode.
import { makeClay } from './clay.js';
export const SPEC = {
  wiryo: { skin: '#e7bf98', top: 'tee', topCol: '#f1ede4', pants: '#3f5040', shoes: '#6b4a32', hat: 'peci', mustache: true, sarung: ['#8a2f2f', '#d9a441'], brow: '#2a2226' },
  bimo: { skin: '#f0caa6', top: 'jacket', topCol: '#d08a34', inner: '#2b2b33', pants: '#2f3a5a', shoes: '#efefef', hat: 'kupluk', hatCol: '#2f5e8a', brow: '#2a2226' },
  ningsih: { skin: '#e9c09a', top: 'dress', topCol: '#3f7f5a', flower: '#f2d27a', hat: 'hijab', hatCol: '#8a2f45', shoes: '#6b3a2a', plump: 1.12, brow: '#3a2420' },
  kunti: { skin: '#ebe6f0', top: 'dress', topCol: '#f4f2ee', hat: 'longhair', hatCol: '#16141c', float: true, lips: '#b8283a', ring: '#a89ab8', brow: '#16141c', tall: 1.08 },
  ucil:  { skin: '#aebb9c', top: 'none', pants: '#f2efe6', shoeless: true, hat: 'bald', ears: 'pointy', kid: true, brow: '#5a6450', browTilt: 0.35 },
};
export function makeCast(api) {
  const { THREE } = api; const K = makeClay(api); const { mesh, limb, eye, closedEye, smile, blush, cap, tor, M, lump, sph, toonOf, vn } = K;
  const tex = (draw, rep = [1, 1]) => { const c = document.createElement('canvas'); c.width = c.height = 256; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); return t; };
  const checker = (a, b) => tex((g) => { g.fillStyle = a; g.fillRect(0, 0, 256, 256); g.fillStyle = b; g.globalAlpha = 0.75; for (let i = 0; i < 256; i += 64) { g.fillRect(i, 0, 20, 256); g.fillRect(0, i, 256, 20); } }, [2, 4]);
  const floral = (a, b) => tex((g) => { g.fillStyle = a; g.fillRect(0, 0, 256, 256); let s = 5; const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    for (let i = 0; i < 26; i++) { const x = r() * 256, y = r() * 256; g.fillStyle = b; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + Math.cos(k * 1.26) * 9, y + Math.sin(k * 1.26) * 9, 6, 0, 7); g.fill(); } g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } }, [3, 3]);
  const ARM = { hang: [[0.25, 0.18, 0.0], [0.26, -0.02, 0.04]], lap: [[0.23, 0.2, 0.06], [0.1, 0.1, 0.2]], front: [[0.24, 0.19, 0.08], [0.06, 0.1, 0.19]],
    phone: [[0.23, 0.2, 0.1], [0.07, 0.3, 0.22]], up: [[0.33, 0.52, 0.02], [0.37, 0.74, 0.04]], reach: [[0.2, 0.34, 0.2], [0.16, 0.33, 0.41]], coin: [[0.3, 0.42, 0.1], [0.24, 0.62, 0.2]],
    hit: [[0.28, 0.46, 0.12], [0.16, 0.55, 0.34]], carry: [[0.22, 0.24, 0.18], [0.1, 0.3, 0.34]], book: [[0.2, 0.3, 0.2], [0.11, 0.36, 0.38]], belly: [[0.26, 0.2, 0.12], [0.07, 0.2, 0.22]],
    hidung: [[0.29, 0.36, 0.2], [0.05, 0.6, 0.27]],   // hidung: menutup hidung (sejak ep22)
    pinggang: [[0.38, 0.22, -0.04], [0.23, 0.04, 0.05]], kepala: [[0.36, 0.62, 0.02], [0.16, 0.83, 0.0]] };   // tangan di pinggang, garuk kepala (sejak ep23)

  function head(H, sp, o) {
    const SK = sp.skin, ex = o.expr || 'smile', R = 0.2, fz = 0.178; const shock = ex === 'shock';
    mesh(sph(R, 40, 0.005, 6), SK, H, 0, 0.18, 0, 1, 0.96, 0.95);
    if (sp.ears === 'pointy') for (const s of [-1, 1]) { const e = mesh(lump(new THREE.ConeGeometry(0.05, 0.16, 12), 0.004), SK, H, s * 0.21, 0.22, -0.01); e.rotation.z = -s * 1.15; }
    else if (sp.hat !== 'hijab' && sp.hat !== 'longhair') for (const s of [-1, 1]) mesh(sph(0.045, 14, 0.003), SK, H, s * 0.2, 0.18, -0.01, 0.5, 1, 0.8);
    if (sp.hat === 'peci') { mesh(sph(0.19, 24, 0.004), '#2a2226', H, 0, 0.23, -0.04, 1.02, 0.7, 0.92);
      const p = mesh(lump(new THREE.CylinderGeometry(0.148, 0.17, 0.14, 32, 2), 0.004, 8, 2), toonOf({ color: '#1e1d24', roughness: 0.55 }), H, 0, 0.34, -0.01); p.rotation.x = -0.08; }
    if (sp.hat === 'kupluk') { const cupG = new THREE.SphereGeometry(0.212, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.52); mesh(lump(cupG, 0.006), sp.hatCol, H, 0, 0.21, -0.01, 1, 0.95, 1);
      const rim = mesh(lump(tor(0.2, 0.035), 0.004), sp.hatCol, H, 0, 0.215, -0.01); rim.rotation.x = Math.PI / 2; mesh(sph(0.05, 16, 0.006), '#e8e4da', H, 0, 0.43, -0.02); }
    if (sp.hat === 'hijab') { mesh(sph(0.235, 40, 0.006, 3), sp.hatCol, H, 0, 0.2, -0.085, 1.04, 1.06, 0.88);
      const fr = mesh(lump(tor(0.17, 0.03), 0.004), sp.hatCol, H, 0, 0.17, 0.1, 1, 1.12, 1);
      const dr = mesh(lump(new THREE.ConeGeometry(0.3, 0.32, 32, 1, true), 0.008), toonOf({ color: sp.hatCol, side: THREE.DoubleSide }), H, 0, -0.06, -0.02, 1, 1, 0.9); }
    if (sp.hat === 'longhair') { mesh(sph(0.215, 32, 0.006), sp.hatCol, H, 0, 0.22, -0.04, 1.03, 1.0, 0.98);
      mesh(cap(0.2, 0.6, 0.012, 3), sp.hatCol, H, 0, -0.2, -0.1, 1.2, 1, 0.6);
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const st = mesh(cap(0.035, 0.36, 0.006, k + s), sp.hatCol, H, s * (0.13 + k * 0.035), 0.08 - k * 0.04, 0.12 - k * 0.05); st.rotation.z = s * 0.06; } }
    // face
    const EY = 0.2;
    // glowEyes: true | '#warna' — opsi per shot (pupil menyala di gelap, sejak ep17); desain bawaan tetap pupil gelap
    const GLOW = o.glowEyes ? new THREE.MeshBasicMaterial({ color: o.glowEyes === true ? '#f2ff86' : o.glowEyes }) : null;
    if (GLOW) { const gl = new THREE.PointLight(GLOW.color.getStyle(), 0.16, 0.45, 2); gl.position.set(0, EY, 0.32); H.add(gl); }
    for (const s of [-1, 1]) {
      if (sp.ring) mesh(sph(0.05, 14, 0), sp.ring, H, s * 0.07, EY - 0.005, fz - 0.025, 1.1, 1, 0.3);
      if (ex === 'sleep') closedEye(H, s * 0.07, EY, fz + 0.005); else eye(H, s * 0.07, EY, fz - 0.01, (sp.kid ? 1.2 : 1.05) * (shock ? 1.18 : 1), o.look || [0, 0], GLOW || (sp.kid ? '#1a1a14' : '#3a2214'));
      const b = mesh(cap(0.01, 0.05, 0.001), sp.brow, H, s * 0.07, EY + 0.068 + (sp.kid ? 0.01 : 0) + (shock ? 0.025 : 0), fz - 0.012); b.rotation.z = Math.PI / 2 + s * (shock ? -0.3 : (o.brow ?? sp.browTilt ?? -0.1));
      blush(H, s * 0.12, EY - 0.07, fz - 0.04);
      if (sp.mustache) { const mu = mesh(cap(0.022, 0.05, 0.002, 5), '#2a201c', H, s * 0.04, EY - 0.085, fz + 0.012); mu.rotation.z = Math.PI / 2 - s * 0.35; }
    }
    if (!sp.kid) mesh(sph(0.03, 14, 0.002), SK, H, 0, EY - 0.045, fz + 0.016, 1, 0.9, 1);
    else mesh(sph(0.022, 12, 0.002), SK, H, 0, EY - 0.05, fz + 0.01);
    const my = EY - 0.12;
    if (ex === 'sleep') mesh(sph(0.022, 12, 0), '#4a1e26', H, 0, my, fz - 0.005, 1, 1.2, 0.5);
    else if (ex === 'grin') { mesh(sph(0.045, 16, 0), '#5a2232', H, 0, my + 0.005, fz - 0.01, 1.2, 0.6, 0.4); mesh(new THREE.BoxGeometry(0.022, 0.02, 0.01), '#ffffff', H, -0.012, my + 0.022, fz + 0.012); }
    else if (shock) mesh(sph(0.032, 16, 0), '#4a1a24', H, 0, my, fz - 0.006, 0.9, 1.25, 0.45);
    else if (ex === 'flat') { const fl = mesh(cap(0.008, 0.045, 0.001), '#3a1e24', H, 0, my + 0.012, fz + 0.004); fl.rotation.z = Math.PI / 2; }
    else if (sp.lips) { mesh(sph(0.03, 14, 0), sp.lips, H, 0, my + 0.005, fz - 0.002, 1.3, 0.55, 0.4); }
    else smile(H, 0, my + 0.012, fz + 0.005, 0.03);
  }

  function person(name, o = {}) {
    const sp = SPEC[name]; const G = new THREE.Group(); const B = new THREE.Group(); G.add(B);
    const sit = o.pose === 'sit'; const SK = sp.skin; const W = sp.plump || 1;
    if (!sit) B.position.y = sp.float ? 0.62 : 0.45;
    // legs / skirt
    if (sp.top === 'dress') {
      const L0 = sit ? -0.1 : (sp.float ? -0.5 : -0.44);
      const prof = [[0.001, L0], [0.25 * W, L0 + 0.01], [0.27 * W, L0 + 0.05], [0.22 * W, 0.0], [0.2 * W, 0.22], [0.19 * W, 0.38], [0.12, 0.45], [0.001, 0.47]].map(([r, y]) => new THREE.Vector2(r, y));
      const g = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40), 48);
      if (sp.float) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y < -0.2) { const a = Math.atan2(x, z); p.setY(i, y + 0.035 * Math.sin(a * 6)); } } }
      lump(g, 0.012, 7, 2); mesh(g, sp.flower ? toonOf({ map: floral(sp.topCol, sp.flower) }) : sp.topCol, B);
      if (!sp.float && !sit) for (const s of [-1, 1]) mesh(sph(0.065, 14, 0.004), sp.shoes, B, s * 0.09, L0 + 0.02, 0.18, 0.9, 0.45, 1.3);
    } else {
      const thigh = sp.kid ? 0.08 : 0.07;
      for (const s of [-1, 1]) {
        if (sit) { limb(B, [s * 0.1, 0.03, 0], [s * 0.11, 0.03, 0.3], thigh, sp.pants); limb(B, [s * 0.11, 0.03, 0.3], [s * 0.115, -0.27, 0.33], 0.06, sp.pants); mesh(sph(0.07, 16, 0.004), sp.shoes, B, s * 0.115, -0.34, 0.37, 0.85, 0.45, 1.35); }
        else if (sp.kid) { mesh(cap(0.1, 0.06, 0.006), sp.pants, B, s * 0.08, -0.04, 0, 1, 1, 1); limb(B, [s * 0.08, -0.1, 0], [s * 0.09, -0.4, 0.01], 0.055, SK); mesh(sph(0.06, 14, 0.004), SK, B, s * 0.09, -0.43, 0.05, 0.9, 0.5, 1.3); }
        else { limb(B, [s * 0.09, 0.02, 0], [s * 0.1, -0.38, 0.01], thigh, sp.pants); mesh(sph(0.07, 16, 0.004), sp.shoes, B, s * 0.1, -0.41, 0.05, 0.85, 0.45, 1.35); }
      }
    }
    // torso
    if (sp.top === 'tee' || sp.top === 'jacket') mesh(cap(0.17, 0.2, 0.008, 4), sp.topCol, B, 0, 0.27, 0, 1.18 * W, 1, 0.82);
    if (sp.top === 'jacket') { mesh(new THREE.BoxGeometry(0.1, 0.36, 0.02), sp.inner, B, 0, 0.25, 0.14); const z = mesh(new THREE.BoxGeometry(0.01, 0.36, 0.03), '#c9c9c9', B, 0, 0.25, 0.15);
      const hood = mesh(lump(tor(0.15, 0.05), 0.006), sp.topCol, B, 0, 0.44, -0.03); hood.rotation.x = Math.PI / 2 - 0.3; }
    if (sp.top === 'none') { mesh(sph(0.17, 28, 0.006), SK, B, 0, 0.22, 0.01, 1.05, 1.15, 0.95); mesh(sph(0.012, 8, 0), '#7a8668', B, 0, 0.2, 0.17); }
    if (sp.sarung) { const tx = checker(...sp.sarung); const sm = toonOf({ map: tx });
      const sr = mesh(lump(tor(0.17, 0.065), 0.01, 8, 4), sm, B, 0, 0.44, 0.0, 1.12, 1, 0.92); sr.rotation.x = Math.PI / 2 - 0.25;
      const tl = mesh(cap(0.06, 0.22, 0.008, 8), sm, B, 0.11, 0.3, 0.15, 1.3, 1, 0.55); tl.rotation.z = 0.15; }
    // arms
    const long = sp.top === 'jacket' || sp.top === 'dress'; const armCol = long ? sp.topCol : SK; const sleeve = sp.flower ? toonOf({ map: floral(sp.topCol, sp.flower) }) : sp.topCol;
    const poses = [o.L || o.arms || (sit ? 'lap' : 'hang'), o.R || o.arms || (sit ? 'lap' : 'hang')];
    const hands = [];
    let armStart = 0;
    [-1, 1].forEach((s, i) => { armStart = B.children.length; const [e, h] = ARM[poses[i]] || ARM.hang; const S = [s * 0.21, 0.38, 0], E = [s * e[0], e[1], e[2]], Hn = [s * h[0], h[1], h[2]];
      if (sp.top !== 'none') mesh(sph(0.075, 16, 0.004), sleeve, B, s * 0.2, 0.4, 0);
      limb(B, S, E, 0.045, long ? sleeve : armCol); limb(B, E, Hn, 0.042, long ? sleeve : SK);
      mesh(sph(0.05, 16, 0.004), SK, B, ...Hn); hands.push(Hn);
      if (poses[i] === 'phone') { const ph = mesh(new THREE.BoxGeometry(0.06, 0.11, 0.012), '#1d1f2a', B, Hn[0], Hn[1] + 0.05, Hn[2] + 0.03); ph.rotation.x = -0.5;
        const sc = mesh(new THREE.BoxGeometry(0.05, 0.09, 0.002), new THREE.MeshBasicMaterial({ color: '#bfe3ff' }), B, Hn[0], Hn[1] + 0.05, Hn[2] + 0.025); sc.rotation.x = -0.5;
        // torch (opsi per shot, sejak ep22): HP jadi senter — titik lampu di punggung HP + cahaya; director mengatur kedipnya
        if (o.torch) { const led = mesh(sph(0.016, 12, 0), new THREE.MeshBasicMaterial({ color: '#ffffff' }), B, Hn[0], Hn[1] + 0.075, Hn[2] + 0.034); led.userData.torch = true; sc.userData.torch = true; sc.material.userData = {};
          const tl = new THREE.PointLight('#e2ecff', 1.5, 5.5, 1.3); tl.position.set(Hn[0], Hn[1] + 0.12, Hn[2] + 0.34); tl.userData.torch = true; B.add(tl); } }
      if (poses[i] === 'coin') { const c = mesh(lump(new THREE.CylinderGeometry(0.07, 0.07, 0.018, 28), 0.002), toonOf({ color: '#e8b830', roughness: 0.35, metalness: 0.4 }), B, Hn[0], Hn[1] + 0.07, Hn[2]); c.rotation.x = Math.PI / 2; }
    });
    if (o.hold) o.hold(B, hands);
    // garuk (sejak ep22): lengan kanan + benda yang dipegang dipasang di poros bahu, supaya bisa digerakkan naik-turun (userData.armR)
    if (o.garuk) { const pv = new THREE.Group(); pv.position.set(0.21, 0.38, 0); const ms = B.children.slice(armStart); ms.forEach((m) => { m.position.sub(pv.position); pv.add(m); }); B.add(pv); G.userData.armR = pv; }
    limb(B, [0, 0.42, 0], [0, 0.5, 0], 0.06, SK);
    const H = new THREE.Group(); H.position.set(0, 0.5, 0); H.rotation.z = o.headTilt ?? 0; H.rotation.y = o.headTurn ?? 0; H.rotation.x = -(o.headUp ?? 0); B.add(H); head(H, sp, o);   // headUp (rad): mendongak (sejak ep20)
    if (sp.kid) { H.scale.setScalar(1.3); H.position.y = 0.46; G.scale.setScalar(0.7); }
    if (sp.tall) G.scale.setScalar(sp.tall);
    return G;
  }

  // Gendu the genderuwo: big, furry, shy
  function gendu(o = {}) {
    const G = new THREE.Group(); const FUR = '#5a3a26', FUR2 = '#4a2e1e', FACE = '#8a6248';
    const body = lump(new THREE.SphereGeometry(0.55, 48, 36), 0.035, 14, 1); lump(body, 0.012, 34, 4); mesh(body, FUR, G, 0, 0.82, 0, 1, 1.15, 0.85);
    for (let i = 0; i < 40; i++) { const a = i * 2.39996, y = 0.3 + (i % 10) * 0.11, r = 0.5 * Math.sqrt(Math.max(0.05, 1 - Math.pow((y - 0.82) / 0.66, 2)));
      const t = mesh(lump(new THREE.ConeGeometry(0.06, 0.16, 8), 0.01), i % 2 ? FUR : FUR2, G, Math.sin(a) * r, y, Math.cos(a) * r * 0.85); t.lookAt(Math.sin(a) * 3, y + 0.6, Math.cos(a) * 3); t.rotateX(Math.PI / 2); }
    mesh(sph(0.36, 40, 0.02, 2), FUR, G, 0, 1.5, 0.05, 1.05, 0.95, 0.9);
    mesh(sph(0.26, 32, 0.006), FACE, G, 0, 1.45, 0.2, 1.05, 0.9, 0.55);
    for (const s of [-1, 1]) { mesh(sph(0.06, 16, 0), '#ffffff', G, s * 0.1, 1.53, 0.33, 1, 1, 0.5); mesh(sph(0.042, 14, 0), new THREE.MeshBasicMaterial({ color: '#e0302a' }), G, s * 0.1, 1.53, 0.355, 1, 1, 0.5);
      mesh(sph(0.018, 10, 0), '#1a0a08', G, s * 0.1 + 0.006, 1.525, 0.37, 1, 1, 0.5); mesh(sph(0.01, 8, 0), '#ffffff', G, s * 0.1 - 0.012, 1.548, 0.378);
      const b = mesh(cap(0.02, 0.07, 0.003), '#2a1810', G, s * 0.1, 1.63, 0.33); b.rotation.z = Math.PI / 2 - s * 0.35;
      const f = mesh(lump(new THREE.ConeGeometry(0.022, 0.06, 10), 0.002), '#f6f1e4', G, s * 0.045, 1.33, 0.33); f.rotation.x = Math.PI;
      blush(G, s * 0.19, 1.42, 0.31);
      // arms
      limb(G, [s * 0.5, 1.05, 0], [s * 0.66, 0.65, 0.1], 0.13, FUR); limb(G, [s * 0.66, 0.65, 0.1], [s * 0.5, 0.45, 0.32], 0.12, FUR); mesh(sph(0.13, 20, 0.012), FACE, G, s * 0.45, 0.45, 0.36, 1, 0.85, 1);
      limb(G, [s * 0.22, 0.3, 0], [s * 0.25, 0.08, 0.04], 0.14, FUR); mesh(sph(0.14, 18, 0.01), FACE, G, s * 0.25, 0.05, 0.1, 1, 0.5, 1.3); }
    mesh(sph(0.075, 18, 0.004), '#6a4430', G, 0, 1.45, 0.36, 1.2, 0.9, 0.9);
    smile(G, 0, 1.36, 0.355, 0.05, '#2a1010');
    if (o.hold) o.hold(G, [[-0.45, 0.45, 0.36], [0.45, 0.45, 0.36]]);
    return G;
  }
  return { person, gendu, pocong: K.pocong, K, tex };
}
