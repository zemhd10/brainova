// Minum Es Kecepatan, Kenapa yang Sakit Malah Kepala? (41.01 s, 1230 f). Brainova × Arka. World: world_arka.js (markas + lab).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen, notebookHand } from './arka.js';
import { SIP, glassSip, glassHold, glassUp, glassWater, bolt, throb, casePin, mouthSection, flowMonitor, headVessel, stopwatch60, iceIcons } from './props_esteh.js';
import { LB } from './world.js';
const TOTAL = 1230;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.lab = { sky: '#ffffff', ground: '#b8c8d0', hemi: 1.3, sun: '#ffffff', sunI: 0.5, az: 30, el: 70, fog: '#e8f4f4', fogNear: 20, fogFar: 60, skyTop: '#dfefff', skyHor: '#eef6fa', sat: 1.06, vig: 0.22 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const MKW = { zone: 'markas' };
const AX = 0, AZ = -0.6;
const ark = (f, ps, o = {}) => arka(f, o.x ?? AX, o.z ?? AZ, ps, o);
const MED = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0, 1.08, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0, 1.08, -0.6], fov: 45 }];
const CU = [{ u: 0, pos: [0.2, 1.32, 1.15], look: [0, 1.22, -0.6], fov: 40 }, { u: 1, pos: [0.16, 1.32, 0.95], look: [0, 1.22, -0.6], fov: 39 }];
const CUr = [{ u: 0, pos: [0.16, 1.32, 0.95], look: [0, 1.22, -0.6], fov: 39 }, { u: 1, pos: [0.2, 1.32, 1.15], look: [0, 1.22, -0.6], fov: 40 }];
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
// bolt on Arka's forehead (3D card), a = alpha, p = pop 0..1
const boltC = (a = 1, p = 1) => (a > 0.01 ? card('bolt', bolt, 0.2, 1.36, -0.42, 0.1 * p, { asp: 0.8, alpha: a }) : null);
const throbC = (f) => { const k = q(0.5 + 0.5 * Math.sin(f * 0.2), 1); return card('th' + k, throb(k), 0, 0.68, -0.75, 0.5, { asp: 1.4 }); };
const labW = { zone: 'lab', lever: 0, rob: 0 };
const L = (x) => LB[0] + x;
const vol = (f, name, x, seed) => ch(name, f, L(x), 0, -0.15, { expr: f % 90 < 60 ? 'neutral' : 'smile', L: 'hang', R: SIP, propR: glassWater, look: [0, 0.2] }, { s: 0.74, seed });
const shots = [
  // 1 hook (frame 0): CU sipping iced tea; bolt + shut eyes on "Tapi kenapa"
  { f0: 0, light: 'markas', dof: { cinf: 6 }, world: () => MKW, cam: CU,
    actors: (lf, f) => [ark(f, f < 64 ? { expr: 'smile', L: 'hip', R: SIP, propR: glassSip, blink: 0.5, look: [0.1, 0.3] } : { expr: 'frown', blink: 1, L: 'hip', R: SIP, propR: glassSip, headTilt: -5, tuft: 1 }),
      f >= 64 ? boltC(1, er(f, 64, 70)) : null],
    hud: (lf, f) => [hudText(f, 'MULUT YANG DINGIN...', -9, 64, 0.84, { size: 100, col: '#7ad8ff' }), hudText(f, 'KEPALA YANG SAKIT?', 64, 155, 0.84, { size: 100, col: '#ffe81a' })] },
  // 2 "Minum es teh kecepatan, lalu dahi rasanya seperti ditusuk. Pernah, kan?"
  { f0: 155, light: 'markas', dof: { cinf: 4 }, world: () => MKW, cam: MED,
    actors: (lf, f) => [ark(f, f < 195 ? { expr: 'grin', L: 'hip', R: SIP, propR: glassSip, look: [0, 0.3] } : { expr: 'shock', L: 'hold', propL: glassHold, R: 'head', tuft: 1, look: [0, -0.2] }),
      f >= 203 ? boltC(1, er(f, 203, 209)) : null, f >= 203 ? throbC(f) : null],
    hud: (lf, f) => [hudText(f, 'ES TEH, CEPAT-CEPAT', 157, 203, 0.84, { size: 90, col: '#ffffff' }), hudText(f, 'DAHI SEPERTI DITUSUK!', 203, 256, 0.84, { size: 90, col: '#ff7a8a' }), hudText(f, 'PERNAH, KAN?', 256, 288, 0.84, { size: 120, col: '#ffe81a' })] },
  // 3 "Aku cari tahu, ternyata ini pernah diteliti."
  { f0: 288, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CU,
    actors: (lf, f) => [ark(f, { ...POSE.penasaran, L: 'hold', propL: notebookOpen, R: 'point', propR: torchHand(-0.3, er(f, 292, 300)) })],
    hud: (lf, f) => [D(f, 'cp' + er(f, 316, 328), casePin(er(f, 316, 328)), 290, { y: 0.5, s: 0.8 })] },
  // 4 "Tahun 2012, peneliti di Amerika menyuruh sekelompok relawan menyedot air es, tepat ke langit-langit mulut."
  { f0: 366, flash: true, light: 'lab', dof: { cinf: 2 }, world: () => labW,
    cam: [{ u: 0, pos: [L(0.35), 1.55, 4.5], look: [L(0.35), 1.05, -0.5], fov: 50 }, { u: 1, pos: [L(0.3), 1.5, 4.1], look: [L(0.3), 1.05, -0.5], fov: 49 }],
    actors: (lf, f) => [vol(f, 'pen1', -0.85, 3), vol(f, 'teman2', -0.12, 5), vol(f, 'teman1', 0.6, 8),
      ch('peneliti', f, L(-1.35), 0, -1.6, { expr: 'smile', L: 'hold', R: 'point', look: [0.5, 0] }, { s: 0.75, seed: 2 }),
      ark(f, POSE.mencatat, { x: L(1.25), z: 0.6 })],
    hud: (lf, f) => [hudText(f, '2012: UJI AIR ES', 368, 503, 0.86, { size: 110, col: '#ffe81a' }), hudText(f, 'AMERIKA', 409, 503, 0.72, { size: 80, col: '#ffffff' }),
      D(f, 'ms' + er(f, 506, 528), mouthSection(er(f, 506, 528)), 503, { y: 0.4, s: 0.9 })] },
  // 5 "Selama itu, aliran darah di kepala mereka dipantau."
  { f0: 559, light: 'lab', dof: { cinf: 8 }, world: () => labW,
    cam: [{ u: 0, pos: [L(0.9), 1.45, 0.9], look: [L(1.7), 1.35, -2.0], fov: 46 }, { u: 1, pos: [L(0.95), 1.45, 0.7], look: [L(1.7), 1.35, -2.0], fov: 45 }],
    actors: (lf, f) => [ark(f, { expr: 'curious', L: 'hip', R: 'point', propR: torchHand(-0.4, 1), look: [0.6, -0.3], headTilt: -5 }, { x: L(1.3), z: -1.75 })],
    hud: (lf, f) => [D(f, 'fm' + q((f * 0.05) % 2, 2), flowMonitor(q((f * 0.05) % 2, 2), 0), 561, { y: 0.42, s: 0.7, asp: 1.0, noPop: f > 575 }),
      hudText(f, 'ALIRAN DARAH DIPANTAU', 583, 647, 0.86, { size: 85, col: '#ffe81a' })] },
  // 6a "Hasilnya bikin aku kaget."
  { f0: 647, flash: true, light: 'markas', dof: { cinf: 4 }, world: () => MKW, cam: MED,
    actors: (lf, f) => [ark(f, f < 690 ? { ...POSE.penasaran, L: 'hold', propL: notebookOpen } : POSE.kaget)],
    hud: (lf, f) => [hudText(f, 'HASILNYA...', 649, 693, 0.84, { size: 120, col: '#ffffff' }), hudText(f, 'BIKIN KAGET!', 693, 727, 0.84, { size: 120, col: '#ffe81a' })] },
  // 6b "Tepat sebelum rasa sakit datang, satu pembuluh darah besar di kepala tiba-tiba melebar. Darah membanjir masuk."
  { f0: 727, light: 'markasT', dof: { cinf: 14 }, world: () => MKW, cam: [{ u: 0, pos: [0.6, 1.4, 2.2], look: [0.2, 1.2, -0.6], fov: 46 }, { u: 1, pos: [0.5, 1.38, 1.9], look: [0.2, 1.2, -0.6], fov: 45 }],
    actors: (lf, f) => [ark(f, f < 841 ? { ...POSE.penasaran, L: 'hold', propL: notebookOpen } : POSE.kaget, { x: 0.55 })],
    hud: (lf, f) => { const k = er(f, 836, 856), fl = er(f, 866, 880), ph = f >= 866 ? q(((f - 866) * 0.04) % 1, 2) : 0;
      return [D(f, 'hv' + k + '_' + fl + '_' + ph, headVessel(k, fl, ph), 729, { y: 0.2, s: 1.05, asp: 0.95 }),
        hudText(f, 'SEBELUM SAKIT DATANG', 729, 777, 0.86, { size: 80, col: '#ffffff' }), hudText(f, 'PEMBULUH DARAH', 785, 868, 0.86, { size: 100, col: '#ffffff' }), hudText(f, 'MELEBAR!', 841, 868, 0.72, { size: 110, col: '#ffe81a' }),
        hudText(f, 'DARAH MEMBANJIR!', 868, 921, 0.86, { size: 100, col: '#ff7a8a' })]; } },
  // 7 "Untungnya, rasa sakit ini biasanya hilang dalam waktu kurang dari semenit."
  { f0: 921, flash: true, light: 'markas', dof: { cinf: 6 }, world: () => MKW, cam: CU,
    actors: (lf, f) => [ark(f, f < 975 ? { expr: 'worry', L: 'hold', propL: glassHold, R: 'head', blink: 0.3 } : { expr: 'smile', L: 'hold', propL: glassHold, R: 'belly', look: [0, -0.1] }), boltC(q(1 - ramp(f, 960, 1005), 2), 1)],
    hud: (lf, f) => { const sec = q(Math.min(38, 38 * M.smooth(ramp(f, 925, 1005))), 0);
      return [D(f, 'sw' + sec + (f >= 1008 ? 'd' : ''), stopwatch60(sec, f >= 1008), 923, { y: 0.5, s: 0.62 }), hudText(f, '< 1 MENIT', 992, 1035, 0.86, { size: 120, col: '#7dffb0' })]; } },
  // 8 "Cara mencegahnya juga gampang: minum pelan-pelan."
  { f0: 1035, light: 'markas', dof: { cinf: 4 }, world: () => MKW, cam: MED,
    actors: (lf, f) => [ark(f, f < 1083 ? { ...POSE.menjelaskan, R: 'point' } : { expr: 'smile', L: 'hold', propL: notebookOpen, R: SIP, propR: glassSip, blink: 0.55, look: [0.1, 0.3] })],
    hud: (lf, f) => [hudText(f, 'CARA MENCEGAH:', 1037, 1083, 0.84, { size: 100, col: '#ffffff' }), hudText(f, 'MINUM PELAN-PELAN', 1083, 1132, 0.84, { size: 100, col: '#ffe81a' })] },
  // 9 "Kamu paling sering kena gara-gara es apa? Tulis komentarmu." (loop back to the hook CU)
  { f0: 1132, flash: true, light: 'markas', dof: { cinf: 6 }, world: () => MKW, cam: CUr,
    actors: (lf, f) => [ark(f, f < 1180 ? { expr: 'grin', L: 'hip', R: 'up', propR: glassUp, look: [0, -0.1] } : { expr: 'smile', L: 'hip', R: SIP, propR: glassSip, blink: 0.5, look: [0.1, 0.3] })],
    hud: (lf, f) => [f < 1205 ? D(f, 'ic' + q(f * 0.06, 1), iceIcons(q(f * 0.06, 1)), 1134, { y: 0.5, s: 0.75, asp: 1.1, noPop: f > 1150 }) : D(f, 'logo', (g, dw) => logo(g, dw), 1205, { y: 0.5, s: 0.55, asp: 1.3 }),
      hudText(f, 'GARA-GARA ES APA?', 1134, 1205, 0.86, { size: 100, col: '#ffe81a' }), hudText(f, 'FOLLOW BRAINOVA', 1205, 0, 0.86, { size: 100, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
