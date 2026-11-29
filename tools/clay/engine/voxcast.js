// Kampungeri cast in VOXEL style. Same 7 characters and colours as cast.js (SPEC), rebuilt from cubes.
// Each builder returns a Group (feet at y=0, facing +z) with named pivots: head, armL, armR, legL, legR (for animation).
import { makeVoxel } from './voxel.js';
export function makeVoxCast(api) {
  const { THREE } = api; const X = makeVoxel(api); const { S, part, pivot, V } = X;
  const front = (shape, zmin) => S.and(shape, (x, y, z) => z >= zmin);
  const hsh = (x, y, z) => { const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); };
  const ARM = { hang: [0, 0], front: [-0.55, 0.45], reach: [-1.45, 0], up: [-2.7, -0.15], phone: [-1.15, 0.35], lap: [-1.25, 0.2], hit: [-2.0, 0.2], carry: [-1.2, 0.25], belly: [-0.7, 0.55] };

  // ---------- faces (layers on a head whose front surface is at z = fz) ----------
  function faceLayers(head, o, fz, ey = 0.2, sp = {}) {
    const ex = o.expr || 'smile', L = [], F = (b) => front(S.and(head, b), fz - V * 1.2), dark = sp.pupil || '#1e1622';
    for (const s of [-1, 1]) {
      const x = s * 0.075;
      if (ex === 'sleep') L.push([F(S.box(x, ey - 0.01, fz, 0.04, 0.012, 0.2)), '#2a2026']);
      else { const hy = ex === 'shock' ? 0.064 : 0.048;
        if (ex === 'shock') L.push([F(S.box(x, ey, fz, 0.052, hy + 0.014, 0.2)), '#fbfaf6']);
        L.push([F(S.box(x, ey, fz, 0.034, hy, 0.2)), dark]);
        L.push([F(S.box(x - 0.012, ey + hy - 0.016, fz, 0.012, 0.012, 0.2)), '#ffffff']); }
      L.push([F(S.box(x, ey + (ex === 'shock' ? 0.115 : 0.088), fz, 0.045, 0.012, 0.2)), sp.brow || '#2a2226']);
      if (!sp.noBlush) L.push([F(S.box(s * 0.13, ey - 0.075, fz, 0.03, 0.014, 0.2)), '#f29aa4']);
      if (sp.mustache) L.push([front(S.box(s * 0.045, ey - 0.09, fz, 0.05, 0.02, 0.2), fz - V * 1.4), '#2a201c']);
    }
    const my = ey - 0.125;
    if (ex === 'grin') { L.push([F(S.box(0, my, fz, 0.055, 0.03, 0.2)), '#5a2232']); L.push([F(S.box(-0.012, my + 0.02, fz, 0.014, 0.012, 0.2)), '#ffffff']); }
    else if (ex === 'shock') L.push([F(S.box(0, my - 0.005, fz, 0.026, 0.04, 0.2)), '#4a1a24']);
    else if (ex === 'sleep' || ex === 'flat') L.push([F(S.box(0, my, fz, 0.035, 0.01, 0.2)), '#3a1e24']);
    else if (sp.lips) L.push([F(S.box(0, my, fz, 0.03, 0.016, 0.2)), sp.lips]);
    else { L.push([F(S.box(0, my, fz, 0.035, 0.01, 0.2)), '#3a1e24']); for (const s of [-1, 1]) L.push([F(S.box(s * 0.05, my + 0.018, fz, 0.012, 0.012, 0.2)), '#3a1e24']); }
    return L;
  }

  // ---------- people ----------
  const SP = {
    wiryo:   { skin: '#e7bf98', top: '#f1ede4', pants: '#3f5040', shoes: '#6b4a32', hat: 'peci', mustache: true, sarung: ['#8a2f2f', '#d9a441'], sleeve: 'short' },
    bimo:    { skin: '#f0caa6', top: '#d08a34', inner: '#2b2b33', pants: '#2f3a5a', shoes: '#efefef', hat: 'kupluk', hatCol: '#2f5e8a', sleeve: 'long' },
    ningsih: { skin: '#e9c09a', top: '#3f7f5a', flower: '#f2d27a', hat: 'hijab', hatCol: '#8a2f45', shoes: '#6b3a2a', dress: true, sleeve: 'long', brow: '#3a2420' },
    kunti:   { skin: '#ebe6f0', top: '#f4f2ee', hat: 'longhair', hatCol: '#16141c', dress: true, float: true, sleeve: 'long', lips: '#b8283a', brow: '#16141c', pupil: '#2a1810' },
    ucil:    { skin: '#aebb9c', top: null, pants: '#f2efe6', hat: 'bald', kid: true, sleeve: 'none', brow: '#5a6450', pupil: '#14140e' },
  };
  function person(name, o = {}) {
    const sp = SP[name]; const G = new THREE.Group(); const B = new THREE.Group(); G.add(B); const P = {};
    const sit = o.pose === 'sit'; if (sp.float) B.position.y = 0.16; if (sit) B.position.y = -0.42;
    // legs
    if (!sp.dress) for (const s of [-1, 1]) {
      const legs = sp.kid ? [[S.box(0, -0.2, 0, 0.05, 0.2, 0.055), sp.skin], [S.box(0, -0.06, 0, 0.065, 0.07, 0.07), sp.pants], [S.box(0, -0.39, 0.02, 0.055, 0.025, 0.08), sp.skin]]
        : [[S.box(0, -0.2, 0, 0.06, 0.2, 0.065), sp.pants], [S.box(0, -0.385, 0.02, 0.066, 0.035, 0.09), sp.shoes]];
      const g = pivot(B, s * 0.075, 0.42, 0, part(legs, [-0.08, 0.08, -0.43, 0.02, -0.1, 0.13])); if (sit) g.rotation.x = -PI2; P[s < 0 ? 'legL' : 'legR'] = g; }
    // body
    const bodyL = [];
    if (sp.dress) { const long = sp.float ? 0.42 : 0.4, y0 = sp.float ? 0.16 : 0.03;
      const col = sp.flower ? (x, y, z) => (hsh(Math.floor(x / V), Math.floor(y / V), Math.floor(z / V)) > 0.88 ? sp.flower : sp.top) : sp.top;
      bodyL.push([S.and(S.box(0, (y0 + 0.8) / 2, 0, 0.19, (0.8 - y0) / 2, 0.13, 0.03), (x, y, z) => !sp.float || y > 0.17 + 0.05 * hsh(Math.floor(x / V), 1, Math.floor(z / V))), col]);
      if (!sp.float) for (const s of [-1, 1]) bodyL.push([S.box(s * 0.08, 0.03, 0.12, 0.055, 0.03, 0.04), sp.shoes]); }
    else if (sp.kid) { bodyL.push([S.ell(0, 0.56, 0.01, 0.16, 0.17, 0.14), sp.skin]); bodyL.push([S.box(0, 0.44, 0, 0.14, 0.05, 0.11), sp.pants]); bodyL.push([front(S.box(0, 0.55, 0.14, 0.015, 0.015, 0.1), 0.12), '#7a8668']); }
    else { bodyL.push([S.box(0, 0.6, 0, 0.17, 0.19, 0.115, 0.03), sp.top]);
      if (sp.inner) { bodyL.push([front(S.box(0, 0.6, 0.1, 0.04, 0.19, 0.03), 0.09), sp.inner]); bodyL.push([front(S.box(0, 0.6, 0.11, 0.008, 0.19, 0.03), 0.1), '#cfcfcf']); } }
    if (sp.sarung) { const [a, b] = sp.sarung; const chk = (x, y, z) => ((Math.floor(x / V / 2) + Math.floor(z / V / 2) + Math.floor(y / V / 2)) % 2 ? a : b);
      bodyL.push([S.and(S.box(0, 0.79, 0, 0.21, 0.045, 0.15), S.not(S.box(0, 0.79, 0, 0.11, 0.06, 0.07))), chk]); bodyL.push([S.box(0.09, 0.66, 0.135, 0.05, 0.11, 0.025), chk]); }
    B.add(part(bodyL, [-0.24, 0.24, 0.0, 0.86, -0.2, 0.2]));
    // arms
    for (const s of [-1, 1]) {
      const sleeve = sp.sleeve === 'long' ? (sp.flower ? sp.top : sp.top) : sp.skin;
      const armL = [[S.box(0, -0.16, 0, 0.047, 0.16, 0.05), sleeve], [S.box(0, -0.35, 0.005, 0.05, 0.045, 0.052), sp.skin]];
      if (sp.sleeve === 'short') armL.push([S.box(0, -0.05, 0, 0.056, 0.06, 0.058), sp.top]);
      const g = pivot(B, s * 0.22, 0.77, 0, part(armL, [-0.07, 0.07, -0.41, 0.02, -0.07, 0.07]));
      const pose = ARM[(s < 0 ? o.L : o.R) || o.arms || (sit ? 'lap' : 'hang')] || ARM.hang; g.rotation.x = pose[0]; g.rotation.z = -s * pose[1] * 0.6;
      P[s < 0 ? 'armL' : 'armR'] = g; }
    // head
    const HL = [], fz = sp.hat === 'hijab' ? 0.185 : 0.175, head = S.box(0, 0.19, 0, 0.19, 0.18, 0.175, 0.05);
    HL.push([head, sp.skin]);
    if (sp.hat !== 'hijab' && sp.hat !== 'longhair') for (const s of [-1, 1]) HL.push([S.box(s * 0.2, 0.18, 0, 0.03, 0.045, 0.035), sp.skin]);
    if (sp.hat === 'bald') for (const s of [-1, 1]) { HL.push([S.box(s * 0.225, 0.2, 0, 0.035, 0.04, 0.03), sp.skin]); HL.push([S.box(s * 0.27, 0.245, 0, 0.03, 0.03, 0.025), sp.skin]); HL.push([S.box(s * 0.305, 0.28, 0, 0.02, 0.02, 0.02), sp.skin]); }
    if (sp.hat === 'peci') { HL.push([S.and(S.box(0, 0.25, -0.02, 0.198, 0.08, 0.185), (x, y, z) => z < 0.1 && y > 0.18 && y < 0.31), '#3a2a22']); HL.push([S.box(0, 0.39, -0.005, 0.18, 0.08, 0.17), '#121118']); HL.push([S.box(0, 0.33, -0.005, 0.185, 0.012, 0.175), '#2a2a3a']); }
    if (sp.hat === 'kupluk') { HL.push([S.box(0, 0.33, 0, 0.2, 0.1, 0.185, 0.05), sp.hatCol]); HL.push([S.box(0, 0.25, 0, 0.205, 0.035, 0.19), '#264d72']); HL.push([S.box(0, 0.45, 0, 0.042, 0.042, 0.042), '#e8e4da']); }
    if (sp.hat === 'hijab') { HL.push([S.box(0, 0.18, -0.01, 0.22, 0.225, 0.2, 0.06), sp.hatCol]); HL.push([S.box(0, 0.16, 0.03, 0.155, 0.15, 0.16, 0.04), sp.skin]); HL.push([S.box(0, -0.03, 0, 0.25, 0.07, 0.21, 0.03), sp.hatCol]); }
    if (sp.hat === 'longhair') { HL.push([S.box(0, 0.2, -0.02, 0.205, 0.2, 0.19, 0.05), sp.hatCol]); HL.push([S.box(0, 0.15, 0.05, 0.15, 0.15, 0.135, 0.03), sp.skin]);
      HL.push([S.box(0, -0.2, -0.11, 0.2, 0.3, 0.075), sp.hatCol]); for (const s of [-1, 1]) HL.push([S.box(s * 0.175, -0.02, 0.1, 0.035, 0.2, 0.06), sp.hatCol]); }
    const faceS = sp.hat === 'hijab' ? S.box(0, 0.16, 0.03, 0.155, 0.15, 0.16, 0.04) : sp.hat === 'longhair' ? S.box(0, 0.15, 0.05, 0.15, 0.15, 0.135, 0.03) : head;
    const ffz = sp.hat === 'hijab' ? 0.19 : sp.hat === 'longhair' ? 0.185 : fz;
    HL.push(...faceLayers(faceS, o, ffz, sp.hat === 'longhair' ? 0.16 : sp.hat === 'hijab' ? 0.18 : 0.2, sp));
    const H = pivot(B, 0, 0.82, 0, part(HL, [-0.34, 0.34, -0.52, 0.5, -0.22, 0.22])); H.rotation.y = o.headTurn || 0; H.rotation.z = o.headTilt || 0; P.head = H;
    if (o.hold) o.hold(P);
    if (sp.kid) { H.scale.setScalar(1.35); H.position.y = 0.72; G.scale.setScalar(0.65); }
    G.userData.parts = P; return G;
  }
  const PI2 = Math.PI / 2;

  // ---------- Poci (pocong) ----------
  function pocong(o = {}) {
    const G = new THREE.Group(), CL = '#f3ecdc', T = '#d4c9b2';
    const body = S.ell(0, 0.44, 0, 0.23, 0.42, 0.2), head = S.ell(0, 0.98, 0, 0.27, 0.26, 0.24);
    const L = [[body, (x, y, z) => (hsh(Math.floor(x / V), 0, Math.floor(z / V)) > 0.8 && Math.abs(x) > 0.08 ? '#e6dcc8' : CL)], [head, CL],
      [S.box(0, 0.04, 0, 0.18, 0.045, 0.16), CL], [S.cyl(0, 0, 0.2, 0.74, 0.8), T], [S.cyl(0, 0, 0.17, 0.12, 0.17), T],
      [S.box(0, 1.27, 0, 0.055, 0.045, 0.05), '#e3d9c4']];
    for (const s of [-1, 1]) { L.push([S.box(s * 0.05, 1.34, 0, 0.022, 0.05, 0.02), CL]); L.push([S.box(s * 0.08, 1.41, 0, 0.022, 0.04, 0.02), CL]); }
    const fz = 0.2; const face = S.and(head, S.box(0, 0.97, 0.2, 0.15, 0.16, 0.1));
    L.push([S.and(head, S.box(0, 0.97, 0.2, 0.185, 0.195, 0.08)), '#ddd2bd']); L.push([face, '#dce6cc']);
    L.push(...faceLayers(face, o, fz + 0.01, 1.0, { pupil: '#2a1e3a', brow: '#6a6470' }).map(([f, c]) => [S.and(face, f), c]));
    G.add(part(L, [-0.34, 0.34, 0, 1.48, -0.3, 0.3])); G.userData.parts = {}; return G;
  }
  // ---------- Gendu (genderuwo) ----------
  function gendu(o = {}) {
    const G = new THREE.Group(), FUR = '#5a3a26', FUR2 = '#46301f', FACE = '#8a6248';
    const fur = (cx, cy, cz, rx, ry, rz) => (x, y, z) => { const n = hsh(Math.floor(x / V), Math.floor(y / V), Math.floor(z / V)); return ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2 <= 1 - n * 0.12; };
    const furC = (x, y, z) => (hsh(Math.floor(x / V) + 3, Math.floor(y / V), Math.floor(z / V)) > 0.6 ? FUR2 : FUR);
    const head = fur(0, 1.5, 0.04, 0.36, 0.32, 0.32), faceS = S.ell(0, 1.45, 0.2, 0.26, 0.23, 0.16);
    const L = [[fur(0, 0.85, 0, 0.55, 0.6, 0.44), furC], [head, furC], [faceS, FACE]];
    for (const s of [-1, 1]) { L.push([S.box(s * 0.25, 0.12, 0.02, 0.13, 0.13, 0.14), furC]); L.push([S.box(s * 0.25, 0.03, 0.08, 0.14, 0.035, 0.16), FACE]);
      L.push([front(S.box(s * 0.1, 1.54, 0.3, 0.06, 0.055, 0.2), 0.29), '#ffffff']); L.push([front(S.box(s * 0.1, 1.53, 0.31, 0.035, 0.035, 0.2), 0.3), '#e0302a']);
      L.push([front(S.box(s * 0.1, 1.64, 0.3, 0.06, 0.014, 0.2), 0.28), '#2a1810']); L.push([front(S.box(s * 0.05, 1.33, 0.33, 0.016, 0.03, 0.04), 0.3), '#f6f1e4']);
      L.push([front(S.box(s * 0.19, 1.42, 0.3, 0.035, 0.016, 0.2), 0.26), '#f29aa4']); }
    L.push([S.box(0, 1.45, 0.36, 0.06, 0.045, 0.04), '#6a4430']); L.push([front(S.box(0, 1.36, 0.33, 0.06, 0.012, 0.2), 0.3), '#2a1010']);
    G.add(part(L, [-0.6, 0.6, 0, 1.86, -0.48, 0.48]));
    const P = {};
    for (const s of [-1, 1]) { const g = pivot(G, s * 0.5, 1.12, 0.02, part([[S.box(0, -0.3, 0, 0.12, 0.3, 0.12), furC], [S.box(0, -0.66, 0.02, 0.13, 0.08, 0.13), FACE]], [-0.16, 0.16, -0.76, 0.02, -0.16, 0.16]));
      g.rotation.z = s * 0.12; g.rotation.x = o.carry ? -1.1 : -0.12; P[s < 0 ? 'armL' : 'armR'] = g; }
    if (o.hold) o.hold(P); G.userData.parts = P; return G;
  }
  return { person, pocong, gendu, X };
}
