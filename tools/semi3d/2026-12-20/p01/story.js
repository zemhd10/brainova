// Bulan Terbit Kelihatan Raksasa? Coba Foto, Ukurannya Sama (50.44 s, 1513 f). Brainova × Arka. World: world_arka.js (atap gedung malam + markas).
import { build, ch, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { CAST } from './chars.js';
import { arka, POSE, torchHand, notebookOpen, notebookHand } from './arka.js';
import { cameraBack, tubeBack, paperRoll, tubeHand, photoPair, distCard, caseCard, whyCard, brainCard, tubeView } from './props_ilusi.js';
import { mixHex } from './props_langit.js';
import { RF } from './world.js';
const TOTAL = 1513;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.atap = { sky: '#8a9ad8', ground: '#2e2846', hemi: 1.15, sun: '#b8c8ff', sunI: 0.9, az: 200, el: 40, fog: '#1b2244', fogNear: 40, fogFar: 160, skyTop: '#03061a', skyHor: '#2a2a5e', stars: 1, sat: 1.06, vig: 0.3, shadowExt: 8 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const X = RF[0], AZ = 0.6;
const ORANGE = '#ffa860';
const MOONLOW = { zone: 'atap', moonX: 6.5, moonY: 8, moonS: 36, moonCol: ORANGE };
const MKW = { zone: 'markas' };
const MOONW = { ...MOONLOW, moonX: 11.5 };
const ark = (f, ps, o = {}) => arka(f, o.x ?? X + 0.02, o.z ?? AZ, ps, o);
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const BACK = { ...CAST.arkabv, qlogo: null };
const arkB = (f, ps, o = {}) => ch('arkabv', f, o.x ?? X + 0.12, 0, o.z ?? AZ, { expr: 'neutral', back: true, ...ps }, { s: 0.74, seed: 7, spec: BACK });
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
const FULL = (key, fn) => ({ key, draw: fn, asp: 0.5625, x: 0, y: 0, s: 2.0, alpha: 1, rot: 0 });
// rooftop wide: Arka right, giant orange moon low on the left horizon
const ROOF = [{ u: 0, pos: [X + 0.5, 1.05, 3.7], look: [X + 0.3, 2.0, -6], fov: 52 }, { u: 1, pos: [X + 0.45, 1.05, 3.35], look: [X + 0.3, 2.0, -6], fov: 51 }];
const ROOFr = [{ u: 0, pos: [X + 0.45, 1.05, 3.35], look: [X + 0.3, 2.0, -6], fov: 51 }, { u: 1, pos: [X + 0.5, 1.05, 3.7], look: [X + 0.3, 2.0, -6], fov: 52 }];
const CAM_M = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }];
const CAM_B = [{ u: 0, pos: [0.5, 1.5, 1.6], look: [0.55, 1.55, -2.4], fov: 50 }, { u: 1, pos: [0.48, 1.5, 1.35], look: [0.55, 1.55, -2.4], fov: 49 }];
const TORCH = { ...POSE.penasaran, R: 'up', propR: torchHand(-0.9, 1), look: [0.5, -0.4] };
const shots = [
  // 1 hook (frame 0): rooftop, giant orange moon at the horizon; Arka curious, torch toward the moon
  { f0: 0, light: 'atap', dof: { cinf: 0 }, world: () => MOONW, cam: ROOF,
    actors: (lf, f) => [ark(f, f < 102 ? TORCH : { expr: 'skeptic', L: 'hip', R: 'chin', look: [0.5, -0.3] }, { x: X + 0.24 })],
    hud: (lf, f) => [hudText(f, 'BULAN RAKSASA?', -9, 102, 0.86, { size: 110, col: '#ffe81a' }), hudText(f, 'UKURANNYA TIDAK BERUBAH', 102, 187, 0.88, { size: 70, col: '#ffffff' })] },
  // 2a "Aku tidak percaya." closer, skeptic
  { f0: 187, flash: true, light: 'atap', dof: { cinf: 6 }, lift: 0.2, world: () => MOONLOW,
    cam: [{ u: 0, pos: [X + 0.25, 1.3, AZ + 2.3], look: [X + 0.02, 1.6, AZ], fov: 46 }, { u: 1, pos: [X + 0.2, 1.3, AZ + 2.0], look: [X + 0.02, 1.6, AZ], fov: 45 }],
    actors: (lf, f) => [ark(f, { expr: 'skeptic', L: 'cross', R: 'cross', look: [0.2, 0.1], headTilt: -6 }, { z: AZ - 0.3 })],
    hud: (lf, f) => [hudText(f, 'MASA SIH?', 190, 257, 0.86, { size: 120, col: '#ffe81a' })] },
  // 2b "Jadi aku coba cara NASA: foto bulan saat baru terbit, lalu foto lagi saat sudah tinggi." back view with a camera; moon rises (same size)
  { f0: 257, light: 'atap', dof: { cinf: 0 },
    world: (lf, f) => { const k = er(f, 338, 372); return { zone: 'atap', moonX: 6.5 - 3 * k, moonY: 8 + 23 * k, moonS: 36, moonCol: mixHex(ORANGE, '#ffffff', k) }; },
    cam: [{ f: 0, pos: [X + 0.3, 1.25, AZ + 2.3], look: [X + 0.5, 3.0, -6], fov: 54 }, { f: 80, pos: [X + 0.3, 1.2, AZ + 2.15], look: [X + 0.5, 3.0, -6], fov: 54 },
      { f: 118, pos: [X + 0.3, 1.1, AZ + 2.1], look: [X + 0.5, 4.6, -6], fov: 56 }, { f: 169, pos: [X + 0.3, 1.1, AZ + 2.0], look: [X + 0.5, 4.6, -6], fov: 56 }],
    actors: (lf, f) => [arkB(f, f < 300 ? { L: 'hang', R: 'hang' } : { L: 'hang', R: 'spyglass', propR: cameraBack })],
    hud: (lf, f) => [hudText(f, 'CARA NASA: FOTO!', 262, 330, 0.88, { size: 90, col: '#ffe81a' }),
      f >= 318 ? D(f, 'pp1', photoPair(1), 318, { x: 0, y: 0.58, s: 0.8 }) : null,
      hudText(f, 'BEBERAPA JAM KEMUDIAN', 340, 378, 0.88, { size: 62, col: '#ffffff' }),
      f >= 372 ? D(f, 'pp2', photoPair(2), 372, { x: 0, y: 0.58, s: 0.8 }) : null] },
  // 2c "Hasilnya, lebarnya sama." photos compared, Arka shocked
  { f0: 426, flash: true, light: 'atap', dof: { cinf: 8 }, lift: 0.2, world: () => MOONLOW,
    cam: [{ u: 0, pos: [X + 0.1, 1.25, AZ + 2.4], look: [X + 0.02, 1.5, AZ], fov: 48 }, { u: 1, pos: [X + 0.08, 1.25, AZ + 2.15], look: [X + 0.02, 1.5, AZ], fov: 47 }],
    actors: (lf, f) => [ark(f, f < 459 ? { expr: 'curious', L: 'hip', R: 'chin', look: [0, -0.6] } : { ...POSE.kaget, tuft: 1, look: [0, -0.5] }, { z: AZ - 0.3 })],
    hud: (lf, f) => [D(f, 'pp3_' + er(f, 440, 470), photoPair(2, er(f, 440, 470)), 428, { y: 0.45, s: 0.92, noPop: true }), hudText(f, 'LEBARNYA SAMA', 459, 505, 0.9, { size: 100, col: '#ffe81a' })] },
  // 3 "Malah, bulan yang baru terbit sedikit lebih jauh darimu... 1,5 persen lebih kecil." markas, Earth–Moon diagram
  { f0: 505, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, f < 583 ? { ...POSE.penasaran, R: 'point', look: [0.3, -0.5] } : POSE.menjelaskan, { x: -0.1 })],
    hud: (lf, f) => [D(f, 'dc' + er(f, 520, 600) + '_' + er(f, 712, 740), distCard(er(f, 520, 600), er(f, 712, 740)), 508, { y: 0.4, s: 0.92 }),
      hudText(f, 'MALAH LEBIH JAUH', 509, 583, 0.9, { size: 84, col: '#ffffff' }), hudText(f, '+6.400 KM', 583, 709, 0.9, { size: 110, col: '#ffe81a' }),
      hudText(f, '±1,5% LEBIH KECIL', 709, 797, 0.9, { size: 96, col: '#ffe81a' })] },
  // 4 "Ini disebut ilusi bulan. Aristoteles sudah mencatatnya lebih dari dua ribu tahun lalu." cork board case card
  { f0: 797, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CAM_B,
    actors: (lf, f) => [arkM(f, f < 870 ? { ...POSE.penasaran, R: 'point', propR: torchHand(-0.4, 1), look: [0.5, -0.3] } : POSE.mencatat, { x: -0.55, z: -1.1 })],
    hud: (lf, f) => [D(f, 'cc' + er(f, 872, 900), caseCard(er(f, 872, 900)), 800, { x: 0.12, y: 0.42, s: 0.86 }), hudText(f, 'ILUSI BULAN', 800, 870, 0.9, { size: 110, col: '#ffe81a' }),
      hudText(f, '> 2.000 TAHUN LALU', 870, 972, 0.9, { size: 90, col: '#ffe81a' })] },
  // 5a "Penyebabnya? NASA sendiri bilang, kita belum benar-benar tahu."
  { f0: 972, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, f < 1044 ? { expr: 'curious', L: 'hip', R: 'chin', look: [0.3, -0.5] } : { expr: 'worry', L: 'shrug', R: 'shrug', look: [0, 0] }, { x: -0.1 })],
    hud: (lf, f) => [D(f, 'why' + er(f, 1046, 1060), whyCard(er(f, 1046, 1060)), 975, { y: 0.42, s: 0.9 }), hudText(f, 'BELUM BENAR-BENAR TAHU', 1044, 1109, 0.9, { size: 70, col: '#ffffff' })] },
  // 5b "Salah satu dugaan, otak kita salah menebak jarak."
  { f0: 1109, light: 'markasT', dof: { cinf: 10 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }, { u: 1, pos: [0.22, 1.34, 1.8], look: [0.1, 1.45, -0.6], fov: 44 }],
    actors: (lf, f) => [arkM(f, { expr: 'smile', L: 'hold', R: 'head', propL: notebookOpen, look: [0.2, -0.4] }, { x: -0.1 })],
    hud: (lf, f) => [D(f, 'br' + er(f, 1140, 1200), brainCard(er(f, 1140, 1200)), 1111, { y: 0.42, s: 0.9 }), hudText(f, 'OTAK SALAH TEBAK JARAK', 1143, 1217, 0.9, { size: 70, col: '#ffe81a' })] },
  // 6a "Coba sendiri. Gulung kertas jadi tabung," rooftop again, Arka rolls a notebook page
  { f0: 1217, flash: true, light: 'atap', dof: { cinf: 6 }, lift: 0.2, world: () => MOONLOW,
    cam: [{ u: 0, pos: [X + 0.25, 1.3, AZ + 2.3], look: [X + 0.02, 1.6, AZ], fov: 46 }, { u: 1, pos: [X + 0.2, 1.3, AZ + 2.05], look: [X + 0.02, 1.6, AZ], fov: 45 }],
    actors: (lf, f) => [ark(f, f < 1245 ? { expr: 'grin', L: 'hold', R: 'point', propL: notebookHand, look: [0, 0] } : { expr: 'smile', L: 'hold', R: 'hold', propL: paperRoll, look: [0.1, 0.4] }, { z: AZ - 0.3 })],
    hud: (lf, f) => [hudText(f, 'COBA SENDIRI', 1219, 1250, 0.88, { size: 100, col: '#ffffff' }), hudText(f, 'GULUNG KERTAS', 1250, 1290, 0.88, { size: 100, col: '#ffe81a' })] },
  // 6b "lalu intip bulan lewat situ." back view, tube toward the giant moon
  { f0: 1290, light: 'atap', dof: { cinf: 0 }, world: () => MOONLOW,
    cam: [{ u: 0, pos: [X + 0.3, 1.25, AZ + 2.3], look: [X + 0.5, 3.0, -6], fov: 54 }, { u: 1, pos: [X + 0.3, 1.22, AZ + 2.1], look: [X + 0.5, 3.0, -6], fov: 53 }],
    actors: (lf, f) => [arkB(f, { L: 'hang', R: 'spyglass', propR: tubeBack })],
    hud: (lf, f) => [hudText(f, 'INTIP LEWAT TABUNG', 1292, 1356, 0.88, { size: 84, col: '#ffe81a' })] },
  // 6c "Bulan raksasa itu biasanya kembali normal." view through the tube
  { f0: 1356, light: 'atap', world: () => MOONLOW, cam: ROOF, actors: () => [],
    hud: (lf, f) => [FULL('tv' + er(f, 1356, 1376) + '_' + q((f - 1356) / 120, 2), tubeView(er(f, 1356, 1376), q((f - 1356) / 120, 2))), hudText(f, 'KEMBALI NORMAL', 1370, 1446, 0.82, { size: 110, col: '#ffe81a' })] },
  // 7 "Follow Brainova..." back to the wide rooftop with the giant moon (loop to frame 0)
  { f0: 1446, flash: true, light: 'atap', dof: { cinf: 0 }, world: () => MOONW, cam: ROOFr,
    actors: (lf, f) => [ark(f, { expr: 'grin', L: 'hip', R: 'hold', propR: tubeHand, look: [0, 0] }, { x: X + 0.24 })],
    hud: (lf, f) => [D(f, 'logo', (g, dw) => logo(g, dw), 1448, { y: 0.5, s: 0.55, asp: 1.3 }), hudText(f, 'FOLLOW BRAINOVA', 1448, 0, 0.88, { size: 100, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
