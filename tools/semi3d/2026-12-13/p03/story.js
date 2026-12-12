// Cukur Bulu Bikin Tebal? Itu Mitos (48.64 s, 1459 f). World: world_cukur.js (kamar mandi + teras). Tokoh generik pria muda berkaus hijau (cukur).
import { build, ch, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { razorMitos, razorHand, hairSection, trial, sameThree, tips, sunFade } from './props_cukur.js';
import { twoChoices } from './props_ojol.js';
import { TR } from './world.js';
const TOTAL = 1459;
LIGHTS.mandi = { sky: '#ffffff', ground: '#b8c8d0', hemi: 1.3, sun: '#ffffff', sunI: 0.45, az: 40, el: 70, fog: '#e0eef2', fogNear: 20, fogFar: 60, skyTop: '#dfefff', skyHor: '#eef6fa', sat: 1.06, vig: 0.22 };
LIGHTS.mandiT = { ...LIGHTS.mandi, hemi: 1.05, vig: 0.36, sat: 0.98 };
LIGHTS.teras = { sky: '#cfe8ff', ground: '#8a9a70', hemi: 1.15, sun: '#fff2d0', sunI: 1.8, az: 120, el: 50, fog: '#d8ecf8', fogNear: 40, fogFar: 160, skyTop: '#4a90e0', skyHor: '#d8ecf8', sat: 1.1, vig: 0.2, shadowExt: 12 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const BA = { zone: 'bath' };
const man = (f, ps = {}, o = {}, x = 0, z = -0.95) => ch('cukur', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.74, seed: 5, ...o });
const MED = [{ u: 0, pos: [0.35, 1.48, 1.6], look: [0, 1.15, -1.0], fov: 46 }, { u: 1, pos: [0.3, 1.46, 1.4], look: [0, 1.15, -1.0], fov: 45 }];
const CU = [{ u: 0, pos: [0.2, 1.38, 0.75], look: [0, 1.28, -0.95], fov: 38 }, { u: 1, pos: [0.18, 1.37, 0.6], look: [0, 1.28, -0.95], fov: 37 }];
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, 0, o.y ?? 0.2, o.s || 1.08, 1.0, { noPop: o.noPop });
const shots = [
  // 1 hook: razor + MITOS stamp (frame 0); man with shaving foam behind
  { f0: 0, light: 'mandiT', dof: { cinf: 10 }, world: () => BA, cam: CU,
    actors: (lf, f) => [man(f, { expr: 'skeptic', foam: 1, R: 'chin', propR: razorHand, look: [0.2, 0.2] })],
    hud: (lf, f) => [D(f, 'rm' + q(f < 82 ? 1 : M.back(ramp(f, 82, 94)), 2), razorMitos(f < 82 ? 1 : q(M.back(ramp(f, 82, 94)), 2)), 0, { noPop: true, y: 0.5, s: 0.85 }),
      hudText(f, 'LEBIH TEBAL?', 0, 80, 0.86, { size: 110, col: '#ffffff' })] },
  // 2 "Coba ingat kumis atau bulu kaki yang baru dicukur." shaving in front of the mirror, foam wiped off
  { f0: 155, light: 'mandi', dof: { cinf: 4 }, world: () => BA, cam: MED,
    actors: (lf, f) => [man(f, { expr: 'smile', foam: q(1 - er(f, 185, 235), 1), R: 'chin', propR: razorHand, look: [0.1, 0.1] })],
    hud: (lf, f) => [hudText(f, 'BARU DICUKUR', 196, 242, 0.84, { size: 110, col: '#ffffff' })] },
  // 3 "Dua hari kemudian, terasa kasar dan kelihatan lebih gelap." stubble
  { f0: 244, flash: true, light: 'mandi', dof: { cinf: 7 }, world: () => BA, cam: CU,
    actors: (lf, f) => [man(f, { expr: f < 300 ? 'neutral' : 'skeptic', stubble: q(0.5 + 0.5 * er(f, 250, 300), 1), R: f > 274 ? 'chin' : 'hang', look: [0.1, 0.3] })],
    hud: (lf, f) => [hudText(f, '+2 HARI', 246, 290, 0.86, { size: 140, col: '#ffe81a' }), hudText(f, 'KASAR', 286, 314, 0.86, { size: 130, col: '#ffffff' }), hudText(f, 'GELAP', 314, 340, 0.86, { size: 130, col: '#c8c8d8' })] },
  // 4 "Wajar kalau kita curiga."
  { f0: 340, light: 'mandi', dof: { cinf: 4 }, world: () => BA, cam: MED,
    actors: (lf, f) => [man(f, { expr: 'skeptic', stubble: 1, L: 'cross', R: 'cross', look: [0.3, 0.1], headTilt: 6 })],
    hud: (lf, f) => [hudText(f, 'CURIGA?', 345, 414, 0.84, { size: 130, col: '#ffe81a' })] },
  // 5 "Tapi pisau cukur cuma memotong bagian rambut yang sudah mati, di atas kulit."
  { f0: 416, light: 'mandiT', dof: { cinf: 12 }, world: () => BA, cam: CU,
    actors: (lf, f) => [man(f, { expr: 'neutral', stubble: 1 })],
    hud: (lf, f) => [D(f, 'hs' + er(f, 446, 520) + (f >= 505 ? 1 : 0), (g, dw) => hairSection(g, dw, { cut: er(f, 446, 520), razorOn: f < 524, labels: f >= 505 ? 1 : 0 }), 417),
      hudText(f, 'DI ATAS KULIT', 529, 577, 0.92, { size: 100, col: '#ffffff' })] },
  // 6 "Bagian yang hidup di bawah kulit tidak tersentuh."
  { f0: 579, light: 'mandiT', dof: { cinf: 12 }, world: () => BA, cam: CU,
    actors: (lf, f) => [man(f, { expr: 'smile', stubble: 1 })],
    hud: (lf, f) => [D(f, 'hs2' + er(f, 590, 612), (g, dw) => hairSection(g, dw, { cut: 1, live: er(f, 590, 612), labels: f >= 595 ? 2 : 1 }), 579, { noPop: true }),
      hudText(f, 'TIDAK TERSENTUH', 625, 682, 0.92, { size: 90, col: '#7cff9a' })] },
  // 7 "Sejak tahun 1928, uji klinis sudah menunjukkan mencukur tidak memengaruhi pertumbuhan rambut."
  { f0: 684, light: 'mandiT', dof: { cinf: 12 }, world: () => BA, cam: MED,
    actors: (lf, f) => [man(f, { expr: 'neutral', stubble: 1, look: [0.2, 0.3] })],
    hud: (lf, f) => [D(f, 'tr' + er(f, 790, 840), (g, dw) => trial(g, dw, er(f, 790, 840)), 686)] },
  // 8 "Tebalnya, warnanya, dan kecepatannya tetap."
  { f0: 887, light: 'mandiT', dof: { cinf: 12 }, world: () => BA, cam: MED,
    actors: (lf, f) => [man(f, { expr: 'smile', stubble: 1, look: [0.2, 0.3] })],
    hud: (lf, f) => [D(f, 's3' + (f < 897 ? 1 : f < 922 ? 2 : 3), (g, dw) => sameThree(g, dw, f < 897 ? 1 : f < 922 ? 2 : 3), 888), hudText(f, 'TETAP', 958, 1000, 0.92, { size: 140, col: '#7cff9a' })] },
  // 9 "Lalu kenapa terasa kasar?"
  { f0: 1003, light: 'mandi', dof: { cinf: 6 }, world: () => BA, cam: CU,
    actors: (lf, f) => [man(f, { expr: 'skeptic', stubble: 1, R: 'head', look: [0.3, 0.3], headTilt: -8 })],
    hud: (lf, f) => [hudText(f, 'KENAPA KASAR?', 1010, 1064, 0.86, { size: 100, col: '#ffe81a' })] },
  // 10 tapered vs blunt tips
  { f0: 1066, light: 'mandiT', dof: { cinf: 12 }, world: () => BA, cam: CU,
    actors: (lf, f) => [man(f, { expr: 'neutral', stubble: 1 })],
    hud: (lf, f) => [D(f, 'tp' + (f < 1168 ? 1 : 2), (g, dw) => tips(g, dw, f < 1168 ? 1 : 2), 1067)] },
  // 11 "Dan rambut baru belum sempat pudar kena matahari." sunny terrace + sun-fade card
  { f0: 1241, flash: true, light: 'teras', dof: { cinf: 6 }, world: () => ({ zone: 'teras' }),
    cam: [{ u: 0, pos: [TR[0] + 0.6, 1.45, 2.4], look: [TR[0], 1.2, -0.9], fov: 44 }, { u: 1, pos: [TR[0] + 0.5, 1.43, 2.1], look: [TR[0], 1.2, -0.9], fov: 42 }],
    actors: (lf, f) => [man(f, { expr: 'smile', stubble: 1, R: 'up', look: [0.4, -0.6] }, {}, TR[0], -0.9)],
    hud: (lf, f) => [D(f, 'sf', (g, dw) => sunFade(g, dw, 1), 1262, { y: 0.5, s: 0.85 })] },
  // 12 "Jadi, kamu tim cukur, atau tim biarkan? Tulis komentarmu."
  { f0: 1339, light: 'mandi', dof: { cinf: 4 }, world: () => BA, cam: MED,
    actors: (lf, f) => [man(f, { expr: 'grin', stubble: 1, L: 'hip', R: 'point' })],
    hud: (lf, f) => [hudCard(f, 'ch3', (g, dw) => twoChoices(g, dw, 'TIM CUKUR', 'TIM BIARKAN', '#2f9ad8', '#2fa860'), 1341, 0, 0, 0.36, 0.62, 1.0),
      hudText(f, 'FOLLOW BRAINOVA', 1428, 0, 0.88, { size: 100, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
