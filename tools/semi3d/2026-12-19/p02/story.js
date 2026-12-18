// Orang Dewasa Setinggi Anak TK Pernah Hidup di Flores? (49.89 s, 1497 f). Brainova × Arka. World: world_flores.js (markas + luar gua + dalam gua Liang Bua, ilustratif).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { walk } from './motion.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen, pencilHand } from './arka.js';
import { floresFig, ruler, mapFlores, digCard, skulls, feet, tools, speciesCard, threeQ, raftCard, shrinkCard, fadeCard, timeline50 } from './props_flores.js';
import { LU, GU, PIT } from './world.js';
const TOTAL = 1497;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.luar = { sky: '#dff0ff', ground: '#6a8a50', hemi: 1.15, sun: '#fff2d8', sunI: 1.6, az: 50, el: 50, fog: '#cfe4ee', fogNear: 30, fogFar: 140, skyTop: '#5f9ad8', skyHor: '#d8ecf6', sat: 1.08, vig: 0.22, shadowExt: 14 };
LIGHTS.gua = { sky: '#ffe6c0', ground: '#5a4430', hemi: 0.95, sun: '#ffe0b0', sunI: 0.35, az: 20, el: 60, fog: '#3a2e22', fogNear: 8, fogFar: 26, skyTop: '#2a2018', skyHor: '#3a2e22', sat: 1.05, vig: 0.36 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 40) => q((f / per) % 1, 2);
const MKW = { zone: 'markas' }, LUW = { zone: 'luar' }, GUW = { zone: 'gua' };
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
const CAM_M = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }];
const CAM_B = [{ u: 0, pos: [0.5, 1.5, 1.6], look: [0.55, 1.55, -2.4], fov: 50 }, { u: 1, pos: [0.48, 1.5, 1.35], look: [0.55, 1.55, -2.4], fov: 49 }];
const CAM_H = [{ u: 0, pos: [0.05, 1.15, 2.7], look: [0.0, 0.95, -0.6], fov: 48 }, { u: 1, pos: [0.04, 1.13, 2.45], look: [0.0, 0.95, -0.6], fov: 47 }];
// hook line-up (frame 0 + loop): Arka | small figure | 1 m ruler
const lineup = (f, ps) => [arkM(f, ps, { x: -0.42, z: -0.55 }), card('fig', floresFig(1), 0.2, 0, -0.5, 0.501, { asp: 0.5, blob: true, shadow: true }), card('ruler', ruler, 0.55, 0, -0.6, 0.6, { asp: 0.22, shadow: true })];
const KAGET = { ...POSE.kaget, tuft: 1, look: [0.5, 0.4] };
const SP = {
  gali1: { skin: '#b07a52', hair: 'short', hairCol: '#1a1414', top: 'tee', col: '#c8a870', pads: '#e8d8b0', pants: '#5a5048', shoes: '#3a2a22' },
  gali2: { skin: '#f1d2b8', hair: 'bun', hairCol: '#8a6a4a', top: 'tee', col: '#7aa0c8', pads: '#cfe0f0', pants: '#4a4a52', shoes: '#2e2e36' },
};
const gx = (x) => GU[0] + PIT[0] + x, gz = (z) => GU[2] + PIT[2] + z;
const diggers = (f) => [ch('gali1', f, gx(-0.55), 0, gz(-1.15), { expr: 'determined', L: 'hold', R: 'hold', look: [0.6, 0.7], tilt: 10, headTilt: 8 }, { s: 0.72, seed: 4, spec: SP.gali1 }),
  ch('gali2', f, gx(0.6), 0, gz(-1.25), { expr: 'curious', L: 'hold', R: 'point', look: [-0.6, 0.7], tilt: -8, headTilt: -6 }, { s: 0.7, seed: 9, spec: SP.gali2 })];
const shots = [
  // 1 hook (frame 0): Arka shocked next to a small figure and a 1 m ruler
  { f0: 0, light: 'markas', dof: { cinf: 4 }, world: () => MKW, cam: CAM_H,
    actors: (lf, f) => lineup(f, f < 148 ? KAGET : { ...POSE.menjelaskan, R: 'point', look: [0.5, 0.3] }),
    hud: (lf, f) => [hudText(f, 'SETINGGI ANAK TK?!', -9, 100, 0.86, { size: 100, col: '#ffe81a' }), hudText(f, 'PERNAH HIDUP DI INDONESIA', 100, 148, 0.88, { size: 66, col: '#ffffff' }),
      hudText(f, 'BUKAN DONGENG', 150, 204, 0.86, { size: 100, col: '#ffe81a' })] },
  // 2a "Aku telusuri kasusnya sampai ke sebuah gua di Flores," map pin
  { f0: 204, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, { ...POSE.penasaran, R: 'point', propR: torchHand(0.15, 1) }, { x: -0.3 })],
    hud: (lf, f) => [D(f, 'map' + er(f, 236, 262), mapFlores(er(f, 236, 262)), 207, { y: 0.4, s: 0.95, asp: 0.9 })] },
  // 2b "namanya Liang Bua." walking toward the cave mouth (from behind)
  { f0: 289, flash: true, light: 'luar', dof: { cinf: 3 }, world: () => LUW,
    cam: [{ u: 0, pos: [LU[0] + 0.3, 1.5, 5.6], look: [LU[0], 2.2, -6], fov: 50 }, { u: 1, pos: [LU[0] + 0.25, 1.5, 5.0], look: [LU[0], 2.2, -6], fov: 49 }],
    actors: (lf, f) => { const w = walk(f, 289, 0.8, 0.5); return [arka(f, LU[0] - 0.1, 2.6 - w.dist, { back: true, step: w.phase, L: 'walk', R: 'walk' })]; },
    hud: (lf, f) => [hudText(f, 'LIANG BUA, FLORES', 292, 347, 0.86, { size: 92, col: '#ffe81a' })] },
  // 3a "Tahun dua ribu tiga, tim peneliti Indonesia dan Australia menggali gua itu."
  { f0: 347, flash: true, light: 'gua', dof: { cinf: 5 }, world: () => GUW,
    cam: [{ u: 0, pos: [GU[0] + 0.4, 2.0, 2.4], look: [GU[0] + 0.1, 0.7, -1.6], fov: 50 }, { u: 1, pos: [GU[0] + 0.36, 1.95, 2.1], look: [GU[0] + 0.1, 0.7, -1.6], fov: 49 }],
    actors: (lf, f) => diggers(f),
    hud: (lf, f) => [hudText(f, '2003', 350, 472, 0.86, { size: 150, col: '#ffe81a' }), hudText(f, 'TIM INDONESIA & AUSTRALIA', 380, 472, 0.7, { size: 62, col: '#ffffff' })] },
  // 3b "Mereka menemukan kerangka perempuan dewasa, tingginya sekitar satu meter."
  { f0: 472, flash: true, light: 'gua', dof: { cinf: 8 }, world: () => GUW,
    cam: [{ u: 0, pos: [GU[0] + 0.2, 1.6, 2.0], look: [GU[0] + 0.2, 1.45, -1.0], fov: 50 }, { u: 1, pos: [GU[0] + 0.18, 1.58, 1.8], look: [GU[0] + 0.2, 1.45, -1.0], fov: 49 }],
    actors: (lf, f) => [arka(f, GU[0] + 0.25, 0.1, { ...POSE.mencatat, look: [0.2, 0.5] })],
    hud: (lf, f) => [D(f, 'dig' + er(f, 480, 560), digCard(er(f, 480, 560)), 474, { y: 0.5, s: 0.82, asp: 0.85 }), hudText(f, 'PEREMPUAN DEWASA', 476, 545, 0.92, { size: 80, col: '#ffffff' })] },
  // 4 "Otaknya cuma sekitar sepertiga otak kita. Kakinya besar dan datar. Di gua yang sama, ada alat-alat batu."
  { f0: 591, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, { ...POSE.menjelaskan, look: [0.3, -0.4] }, { x: -0.3 })],
    hud: (lf, f) => [f < 663 ? D(f, 'sk' + er(f, 600, 640), skulls(er(f, 600, 640)), 594, { y: 0.42, s: 0.95, asp: 0.9 }) : null,
      f >= 663 && f < 724 ? D(f, 'ft' + er(f, 665, 690), feet(er(f, 665, 690)), 663, { y: 0.42, s: 0.95, asp: 0.9 }) : null,
      f >= 724 ? D(f, 'tl' + er(f, 752, 790), tools(er(f, 752, 790)), 724, { y: 0.42, s: 0.95, asp: 0.9 }) : null,
      hudText(f, 'OTAK ±1/3 OTAK KITA', 600, 663, 0.93, { size: 72, col: '#ffe81a' })] },
  // 5 "Ilmuwan menamainya spesies manusia baru: Homo floresiensis. Julukannya, hobbit."
  { f0: 815, flash: true, light: 'markas', dof: { cinf: 8 }, world: () => MKW, cam: CAM_B,
    actors: (lf, f) => [arkM(f, f < 939 ? { ...POSE.menjelaskan, look: [0.4, -0.2] } : { expr: 'grin', L: 'hold', propL: notebookOpen, R: 'point', look: [0.4, -0.2] }, { x: 0.2, z: -1.3 })],
    hud: (lf, f) => [D(f, 'spc' + er(f, 940, 955), speciesCard(er(f, 940, 955)), 818, { y: 0.4, s: 1.0, asp: 0.85 })] },
  // 6 "Tapi ada tiga hal yang belum terjawab... Bagaimana...? Kenapa...? Dan kenapa mereka hilang?"
  { f0: 999, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, f < 1203 ? { ...POSE.penasaran, R: 'chin', look: [0.4, -0.4] } : { expr: 'worry', L: 'hold', propL: notebookOpen, R: 'chin', look: [0.4, -0.3] }, { x: -0.3 })],
    hud: (lf, f) => [f < 1074 ? D(f, 'q3' + er(f, 1005, 1050), threeQ(er(f, 1005, 1050)), 1001, { y: 0.42, s: 0.95, asp: 0.9 }) : null,
      f >= 1074 && f < 1150 ? D(f, 'raft' + ph(f), raftCard(ph(f)), 1074, { y: 0.42, s: 0.95, asp: 0.9 }) : null,
      f >= 1150 && f < 1203 ? D(f, 'shr' + er(f, 1153, 1190), shrinkCard(er(f, 1153, 1190)), 1150, { y: 0.42, s: 0.95, asp: 0.9 }) : null,
      f >= 1203 ? D(f, 'fd' + er(f, 1208, 1250), fadeCard(er(f, 1208, 1250)), 1203, { y: 0.42, s: 0.95, asp: 0.9 }) : null] },
  // 7 "Jejak terakhir mereka sekitar lima puluh ribu tahun lalu, kira-kira saat manusia modern mulai datang." outside the cave
  { f0: 1267, flash: true, light: 'luar', dof: { focus: 3.0, cinf: 6 }, world: () => LUW,
    cam: [{ u: 0, pos: [LU[0] + 0.3, 1.6, 5.6], look: [LU[0] - 0.1, 1.15, -6], fov: 46 }, { u: 1, pos: [LU[0] + 0.25, 1.6, 5.3], look: [LU[0] - 0.1, 1.15, -6], fov: 45 }],
    actors: (lf, f) => [arka(f, LU[0] - 0.2, 2.6, { ...POSE.menjelaskan, look: [0.2, -0.3] })],
    hud: (lf, f) => [D(f, 'tl50' + er(f, 1272, 1420), timeline50(er(f, 1272, 1420)), 1269, { y: 0.42, s: 0.95, asp: 0.9 })] },
  // 8 "Follow Brainova, untuk cerita menarik lainnya." loop back to the line-up, Arka waves
  { f0: 1433, flash: true, light: 'markas', dof: { cinf: 4 }, world: () => MKW, cam: CAM_H,
    actors: (lf, f) => lineup(f, { expr: 'smile', L: 'hip', R: 'wave', look: [0, 0] }),
    hud: (lf, f) => [D(f, 'logo', (g, dw) => logo(g, dw), 1435, { y: 0.8, s: 0.36, asp: 1.3 }), hudText(f, 'FOLLOW BRAINOVA', 1440, 0, 0.6, { size: 96, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
