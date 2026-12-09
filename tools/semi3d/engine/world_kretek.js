// Fact video "Kretek Jari 50 Tahun" (10 Des 2026). STUDY at origin (warm doctor's study: desk at DK, bookshelf on back wall z=-3,
// x-ray light box on left wall x=-3.95 centre (y 1.6, z -0.6)). MRI room at MR=(60,0,0): scanner bore centre (60, 0.95, -1.2) opening to +z,
// patient bed sliding toward +z, monitor at (61.6, 1.3, 0.2) facing -x+z. STAGE at ST=(120,0,0): stage top y=0.8, curtains at z=-3, podium + trophy.
// state: { zone:'study'|'mri'|'stage', xray 0..1 (light box glow), bed 0..1 (bed into bore), mon 0..1 (monitor image), spot 0..1 }
import { makeKit } from './wkit.js';
import { jointSection } from './props_kretek.js';
export const DK = [0.2, 0, -1.2], MR = [60, 0, 0], ST = [120, 0, 0];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(321);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const wb = (w, h, d, x, y, z, m, par = W) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const wood = (() => { const [c, g] = cv(256, 256); g.fillStyle = '#a8784a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#9a6a3e' : '#b4844e'; g.fillRect(0, i * 32, 256, 30); } g.strokeStyle = 'rgba(60,30,10,.35)'; g.lineWidth = 2; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(256, i * 32); g.stroke(); } return c; })();
  const dark = toon({ color: '#2a2a30' });
  const L = (col, i, d, x, y, z) => { const l = new THREE.PointLight(col, i, d, 1.3); l.position.set(x, y, z); scene.add(l); return l; };
  // ---------- STUDY ----------
  const S0 = new THREE.Group(); W.add(S0);
  flat(8, 6, toon({ map: K.tx(wood, 4, 3) }), 0, 0, 0, S0);
  const cream = toon({ map: K.tx(K.wall('#f0e2c4', '#8a6a4a', 12, 60), 3, 1) });
  wb(8, 3, 0.1, 0, 1.5, -3.05, cream, S0); wb(0.1, 3, 6, -4.05, 1.5, 0, cream, S0); wb(0.1, 3, 6, 4.05, 1.5, 0, cream, S0);
  add(new THREE.PlaneGeometry(8, 6), toon({ color: '#f6eedc' }), 0, 3, 0, S0, { cast: false }).rotation.x = Math.PI / 2;
  // desk
  const deskM = toon({ color: '#7a4a2a' });
  add(new THREE.BoxGeometry(2.0, 0.08, 0.9), deskM, DK[0], 0.78, DK[2], S0); for (const sx of [-0.85, 0.85]) add(new THREE.BoxGeometry(0.3, 0.76, 0.85), deskM, DK[0] + sx, 0.38, DK[2], S0);
  add(new THREE.BoxGeometry(0.5, 0.04, 0.35), toon({ color: '#f4efe4' }), DK[0] - 0.3, 0.84, DK[2] + 0.1, S0);
  add(new THREE.BoxGeometry(0.3, 0.12, 0.22), toon({ color: '#3a6ab0' }), DK[0] + 0.6, 0.88, DK[2] - 0.15, S0); add(new THREE.BoxGeometry(0.28, 0.1, 0.2), toon({ color: '#b03a3a' }), DK[0] + 0.6, 0.99, DK[2] - 0.15, S0);
  add(new THREE.CylinderGeometry(0.1, 0.12, 0.03, 12), dark, DK[0] - 0.75, 0.835, DK[2] - 0.2, S0); add(new THREE.CylinderGeometry(0.012, 0.012, 0.45, 6), dark, DK[0] - 0.75, 1.06, DK[2] - 0.2, S0);
  add(new THREE.SphereGeometry(0.12, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), toon({ color: '#2f7a4a', side: THREE.DoubleSide }), DK[0] - 0.7, 1.28, DK[2] - 0.2, S0).rotation.x = Math.PI;
  // chair
  add(new THREE.BoxGeometry(0.6, 0.08, 0.55), toon({ color: '#5a2a1e' }), DK[0], 0.5, DK[2] - 0.75, S0); add(new THREE.BoxGeometry(0.6, 0.8, 0.08), toon({ color: '#5a2a1e' }), DK[0], 0.95, DK[2] - 1.02, S0);
  // bookshelf
  const shelfM = toon({ color: '#6a3e22' });
  for (const x of [-2.2, 2.4]) { add(new THREE.BoxGeometry(1.4, 2.4, 0.4), shelfM, x, 1.2, -2.8, S0);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(0.11, 0.38 + R() * 0.1, 0.28), toon({ color: ['#b03a3a', '#3a6ab0', '#e0b040', '#3a8a5a', '#8a5aa8'][(i + r) % 5] }), x - 0.55 + i * 0.135, 0.42 + r * 0.55, -2.62, S0, { cast: false }); }
  // diplomas
  for (const [x, t] of [[0.2, 'DIPLOMA'], [-0.6, 'DOKTER']]) add(new THREE.PlaneGeometry(0.5, 0.38), decal(K.textMat(t, 300, 220, '#fffbe8', '#6a4a2a', 'bold 44px serif', false, '#b08a40')), x, 2.1, -2.99, S0, { cast: false });
  // window
  add(new THREE.PlaneGeometry(1.4, 1.2), new THREE.MeshBasicMaterial({ color: '#bfe0ff' }), 4.0, 1.7, 0.4, S0, { cast: false }).rotation.y = -Math.PI / 2;
  for (const dz of [-0.72, 0, 0.72]) add(new THREE.BoxGeometry(0.06, 1.3, 0.06), toon({ color: '#f4f4f0' }), 3.98, 1.7, 0.4 + dz, S0);
  // x-ray light box (left wall)
  add(new THREE.BoxGeometry(0.1, 0.9, 1.3), toon({ color: '#d8dce2' }), -3.95, 1.6, -0.6, S0);
  const xbM = new THREE.MeshBasicMaterial({ color: '#4a5a6a', toneMapped: false });
  add(new THREE.PlaneGeometry(1.15, 0.75), xbM, -3.895, 1.6, -0.6, S0, { cast: false }).rotation.y = Math.PI / 2;
  K.plant(3.4, -2.4, 1.3, S0); K.plant(-3.4, 2.4, 1.3, S0);
  const stL = [L('#ffe2b0', 5, 12, 0, 2.6, 0.5), L('#fff0d8', 3, 10, -2.5, 2.4, -1.2)]; const xL = L('#dfefff', 0, 4, -3.4, 1.6, -0.6);
  // ---------- MRI ----------
  const M0 = new THREE.Group(); M0.position.set(...MR); W.add(M0);
  flat(9, 7, toon({ map: K.tx(K.tiles('#e6ecf2', '#d6dee6', 6, 51), 4, 3) }), 0, 0, 0, M0);
  const mw = toon({ map: K.tx(K.wall('#dceaf4', '#8aa8c0', 31, 26), 3, 1) });
  wb(9, 3, 0.1, 0, 1.5, -3.55, mw, M0); wb(0.1, 3, 7, -4.55, 1.5, 0, mw, M0); wb(0.1, 3, 7, 4.55, 1.5, 0, mw, M0);
  add(new THREE.PlaneGeometry(9, 7), toon({ color: '#eef2f6' }), 0, 3, 0, M0, { cast: false }).rotation.x = Math.PI / 2;
  const scanM = toon({ color: '#f2f4f8' });
  const sh = new THREE.Shape(); sh.moveTo(-1.3, 0); sh.lineTo(1.3, 0); sh.lineTo(1.3, 2.0); sh.quadraticCurveTo(1.3, 2.3, 1.0, 2.3); sh.lineTo(-1.0, 2.3); sh.quadraticCurveTo(-1.3, 2.3, -1.3, 2.0); sh.lineTo(-1.3, 0);
  const hole = new THREE.Path(); hole.absarc(0, 0.95, 0.42, 0, Math.PI * 2, true); sh.holes.push(hole);
  const scan = add(new THREE.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false, curveSegments: 24 }), [scanM, scanM], 0, 0, -1.8, M0);
  add(new THREE.CylinderGeometry(0.42, 0.42, 1.2, 28, 1, true), toon({ color: '#c8d0dc', side: THREE.BackSide }), 0, 0.95, -1.2, M0, { cast: false }).rotation.x = Math.PI / 2;
  add(new THREE.TorusGeometry(0.46, 0.04, 8, 32), toon({ color: '#5a8ac8' }), 0, 0.95, -0.59, M0);
  add(new THREE.BoxGeometry(2.6, 0.08, 0.04), toon({ color: '#5a8ac8' }), 0, 1.75, -0.58, M0, { cast: false });
  const bed = new THREE.Group(); M0.add(bed);
  add(new THREE.BoxGeometry(0.55, 0.12, 2.0), toon({ color: '#e8eef4' }), 0, 0.7, 0, bed); add(new THREE.BoxGeometry(0.5, 0.05, 1.9), toon({ color: '#6a9ad8' }), 0, 0.785, 0, bed);
  add(new THREE.BoxGeometry(0.5, 0.62, 0.5), toon({ color: '#c8d0dc' }), 0, 0.31, 1.1, M0);
  // monitor with joint image
  const [jC, jG] = cv(512, 512); const jT = K.tx(jC); jT.wrapS = jT.wrapT = THREE.ClampToEdgeWrapping; let jK = '';
  const drawJ = (sep) => { const k = sep.toFixed(2); if (k === jK) return; jK = k; jG.setTransform(1, 0, 0, 1, 0, 0); jG.fillStyle = '#05070c'; jG.fillRect(0, 0, 512, 512); jG.save(); jG.filter = 'grayscale(1) contrast(1.2)'; jG.scale(0.512, 0.512); jointSection(jG, 1000, sep, sep > 0.5 ? 1 : 0); jG.restore(); jT.needsUpdate = true; };
  drawJ(0);
  add(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8), dark, 1.9, 0.6, 0.0, M0); const mon = new THREE.Group(); mon.position.set(1.9, 1.45, 0.0); mon.rotation.y = -0.7; M0.add(mon);
  add(new THREE.BoxGeometry(0.75, 0.6, 0.05), dark, 0, 0, 0, mon); add(new THREE.PlaneGeometry(0.66, 0.52), new THREE.MeshBasicMaterial({ map: jT, toneMapped: false }), 0, 0, 0.027, mon, { cast: false });
  add(new THREE.PlaneGeometry(0.9, 0.5), decal(K.textMat('MRI', 300, 160, '#5a8ac8', '#ffffff', 'bold 100px sans-serif')), -2.6, 2.1, -3.49, M0, { cast: false });
  add(new THREE.PlaneGeometry(1.4, 0.5), decal(K.textMat('LAB · KANADA', 560, 200, '#ffffff', '#c0302a', 'bold 80px sans-serif')), 2.4, 2.1, -3.49, M0, { cast: false });
  const mrL = [L('#eef6ff', 6, 14, MR[0], 2.6, 0.5), L('#cfe4ff', 3, 8, MR[0] - 2, 2.2, -2)];
  // ---------- STAGE ----------
  const T0 = new THREE.Group(); T0.position.set(...ST); W.add(T0);
  flat(16, 12, toon({ color: '#2a2230' }), 0, 0, 2, T0);
  add(new THREE.BoxGeometry(8, 0.8, 4), toon({ map: K.tx(wood, 4, 2) }), 0, 0.4, -1.5, T0);
  const curtain = toon({ map: K.tx(K.curtainCanvas('#b02a3a'), 6, 1), color: '#ffffff' });
  wb(10, 5, 0.1, 0, 2.5, -3.6, curtain, T0);
  add(new THREE.PlaneGeometry(4, 0.7), decal(K.textMat('PENGHARGAAN', 1000, 175, '#2a2230', '#ffe14a', 'bold 120px serif')), 0, 3.8, -3.54, T0, { cast: false });
  add(new THREE.BoxGeometry(0.7, 1.1, 0.5), toon({ color: '#5a3a2a' }), 1.3, 1.35, -1.4, T0);
  const gold = toon({ color: '#e8b830' });
  add(new THREE.CylinderGeometry(0.12, 0.16, 0.1, 16), toon({ color: '#3a2a20' }), 1.3, 1.95, -1.4, T0); add(new THREE.CylinderGeometry(0.03, 0.05, 0.25, 10), gold, 1.3, 2.12, -1.4, T0);
  const cup = add(new THREE.SphereGeometry(0.17, 18, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon({ color: '#e8b830', side: THREE.DoubleSide }), 1.3, 2.4, -1.4, T0); cup.rotation.x = Math.PI;
  for (const s of [-1, 1]) add(new THREE.TorusGeometry(0.07, 0.018, 6, 14, Math.PI), gold, 1.3 + s * 0.18, 2.34, -1.4, T0).rotation.z = s * Math.PI / 2;
  const spotM = new THREE.MeshBasicMaterial({ color: '#fff4c8', transparent: true, opacity: 0.12, depthWrite: false });
  const spot = add(new THREE.ConeGeometry(1.0, 4.4, 24, 1, true), spotM, 0, 3.0, -1.0, T0, { cast: false }); spot.userData.ndSkip = true;
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const h = add(new THREE.SphereGeometry(0.26, 10, 8), toon({ color: '#141018' }), -4 + i + (r % 2) * 0.5, 1.0 + r * 0.15, 3.0 + r * 0.9, T0, { cast: false }); h.scale.set(1, 1.2, 1); }
  const sgL = [L('#fff0c8', 9, 9, ST[0], 4.2, -0.6), L('#c06a8a', 2, 14, ST[0] - 3, 3, 2)];
  const Z = { study: [...stL, xL], mri: mrL, stage: sgL };
  return {
    state(S, f) {
      const zone = S.zone || 'study'; for (const k in Z) Z[k].forEach((l) => (l.visible = k === zone));
      const x = S.xray || 0; xbM.color.set('#4a5a6a').lerp(new THREE.Color('#eef6ff'), x); xL.intensity = 4 * x;
      bed.position.z = 0.9 - 1.2 * (S.bed ?? 0.6); drawJ(S.mon ?? 0);
      spotM.opacity = 0.12 * (S.spot ?? 1); sgL[0].intensity = 3 + 6 * (S.spot ?? 1);
    },
  };
}
