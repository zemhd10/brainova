// Kenapa Kamu Tidak Bisa Menggelitik Diri Sendiri? (45.12 s, 1354 f). Brainova × Arka. World: world_arka.js (markas + lab).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, notebook } from './props_bv.js';
import { twoChoices } from './props_ojol.js';
import { arka, POSE, torchHand, notebookOpen, notebookHand } from './arka.js';
import { headCard, predictCard, meterCard, delayCard, popCard, friendHand } from './props_gelitik.js';
import { LB } from './world.js';
const TOTAL = 1354;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.lab = { sky: '#ffffff', ground: '#b8c8d0', hemi: 1.3, sun: '#ffffff', sunI: 0.5, az: 30, el: 70, fog: '#e8f4f4', fogNear: 20, fogFar: 60, skyTop: '#dfefff', skyHor: '#eef6fa', sat: 1.06, vig: 0.22 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const MKW = { zone: 'markas' };
const AX = 0, AZ = -0.6;
const ark = (f, ps, o = {}) => arka(f, o.x ?? AX, o.z ?? AZ, ps, o);
const MED = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0, 1.08, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0, 1.08, -0.6], fov: 45 }];
const CU = [{ u: 0, pos: [0.2, 1.32, 1.15], look: [0, 1.22, -0.6], fov: 40 }, { u: 1, pos: [0.16, 1.32, 0.95], look: [0, 1.22, -0.6], fov: 39 }];
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
// tickle-self pose (flat face): right arm up, left hand reaching the right armpit
const SELF = { expr: 'bored', L: [-60, -140], R: 'up', blink: 0.4, look: [0.15, 0] };
const LX = (x) => [LB[0] + x, 0, 0];
const labW = (lever, rob) => ({ zone: 'lab', lever, rob });
const shots = [
  // 1 hook: tickling himself, flat face (frame 0)
  { f0: 0, light: 'markas', dof: { cinf: 4 }, world: () => MKW, cam: MED,
    actors: (lf, f) => [ark(f, SELF)],
    hud: (lf, f) => [hudText(f, 'KOK NGGAK GELI?', 0, 186, 0.84, { size: 110, col: '#ffe81a' }), hudText(f, 'SENDIRI', 8, 92, 0.66, { size: 90, col: '#ffffff' })] },
  // 2 "Padahal kalau temanmu yang menggelitik, kamu bisa teriak." friend's hand -> laughing
  { f0: 94, light: 'markas', dof: { cinf: 4 }, world: () => MKW, cam: [{ u: 0, pos: [0.6, 1.36, 2.2], look: [0.25, 1.08, -0.6], fov: 47 }, { u: 1, pos: [0.5, 1.35, 1.95], look: [0.25, 1.08, -0.6], fov: 46 }],
    actors: (lf, f) => [ark(f, f < 112 ? { expr: 'shock', L: 'shock', R: 'shock' } : { expr: 'laugh', L: 'belly', R: 'belly', tilt: 3 * Math.sin(f * 0.18), headTilt: 5 * Math.sin(f * 0.18) }),
      card('fh' + q(Math.sin(f * 0.2), 1), friendHand(Math.sin(f * 0.2)), 0.5 - 0.1 * er(f, 94, 106), 0.66, -0.45, 0.56, { asp: 1.4 })],
    hud: (lf, f) => [hudText(f, 'KOK NGGAK GELI?', 0, 186, 0.84, { size: 110, col: '#ffe81a' }), hudText(f, 'TEMAN = TERIAK!', 140, 186, 0.66, { size: 90, col: '#ffffff' })] },
  // 3 "Aku penasaran, jadi aku selidiki." curious pose, torch + notebook
  { f0: 186, light: 'markasT', dof: { cinf: 8 }, world: () => MKW, cam: CU,
    actors: (lf, f) => [ark(f, f < 222 ? { ...POSE.penasaran, propL: notebookHand, L: 'hold', R: 'point', propR: torchHand(-0.25, er(f, 200, 210)) } : { ...POSE.penasaran, expr: 'smile', L: 'hold', propL: notebookOpen, R: 'point', propR: torchHand(-0.25, 1) })],
    hud: (lf, f) => [hudText(f, 'KASUS: GELI', 196, 268, 0.84, { size: 120, col: '#ffe81a' })] },
  // 4 "Ternyata pelakunya ada di bagian belakang kepalamu: otak kecil." head diagram, cerebellum lights up
  { f0: 268, light: 'markasT', dof: { cinf: 12 }, world: () => MKW, cam: CU,
    actors: (lf, f) => [ark(f, { ...POSE.penasaran, R: 'point', propR: torchHand(-0.6, 1) })],
    hud: (lf, f) => [D(f, 'hd' + er(f, 355, 372) + (f >= 360 ? 'L' : ''), headCard(er(f, 355, 372), f >= 360), 270), hudText(f, 'OTAK KECIL', 360, 400, 0.88, { size: 120, col: '#7ad8ff' })] },
  // 5 "Setiap kali kamu bergerak, otak kecil sudah menebak ... otak meredam rasanya duluan." prediction diagram, Arka takes notes
  { f0: 400, light: 'markasT', dof: { cinf: 12 }, world: () => MKW, cam: MED,
    actors: (lf, f) => [ark(f, POSE.mencatat)],
    hud: (lf, f) => [D(f, 'pr' + er(f, 415, 447) + '_' + er(f, 460, 535) + '_' + er(f, 593, 632), predictCard({ move: er(f, 415, 447), bubble: er(f, 460, 535), knob: er(f, 593, 632) }), 401),
      hudText(f, 'OTAK MENEBAK DULUAN', 458, 650, 0.88, { size: 80, col: '#ffe81a' })] },
  // 6 "Peneliti di London mengujinya dengan robot." lab wide, researcher silhouette
  { f0: 650, flash: true, light: 'lab', dof: { cinf: 3 }, world: () => labW(0, 0),
    cam: [{ u: 0, pos: [LB[0] + 0.5, 1.7, 3.0], look: [LB[0] + 0.2, 1.0, -1.2], fov: 50 }, { u: 1, pos: [LB[0] + 0.4, 1.65, 2.6], look: [LB[0] + 0.2, 1.0, -1.2], fov: 48 }],
    actors: (lf, f) => [ark(f, { expr: 'curious', L: 'hang', R: 'chin', look: [0.4, 0] }, { x: LB[0] - 0.12, z: -0.55 }),
      ch('peneliti', f, LB[0] + 0.95, 0, -2.0, { expr: 'smile', L: 'hold', R: 'point' }, { s: 0.76, seed: 3, tint: '#8fa0bc' })],
    hud: (lf, f) => [hudText(f, 'UJI ROBOT', 668, 742, 0.86, { size: 130, col: '#ffe81a' }), hudText(f, 'LONDON', 690, 742, 0.7, { size: 80, col: '#ffffff' })] },
  // 7 "Kamu menggerakkan tuas, lalu robot yang mengusap telapak tanganmu." table close: lever + robot in sync
  { f0: 742, light: 'lab', dof: { cinf: 6 }, world: (lf, f) => labW(er(f, 745, 772), q(0.5 - 0.5 * Math.cos(Math.max(0, f - 781) * 0.13), 2)),
    cam: [{ u: 0, pos: [LB[0] + 0.15, 1.45, 0.75], look: [LB[0] + 0.15, 1.0, -1.25], fov: 46 }, { u: 1, pos: [LB[0] + 0.1, 1.42, 0.6], look: [LB[0] + 0.15, 1.0, -1.25], fov: 45 }],
    actors: (lf, f) => [ark(f, { expr: 'smile', L: 'reach', R: 'hold', look: [0, 0.5] }, { x: LB[0] - 0.18, z: -1.95 })],
    hud: (lf, f) => [hudText(f, 'TUAS', 745, 781, 0.86, { size: 110, col: '#ffffff' }), hudText(f, 'ROBOT MENGUSAP', 781, 847, 0.86, { size: 100, col: '#ffe81a' })] },
  // 8 "Kalau robotnya bergerak tepat bersamaan, rasanya biasa saja." bored/yawn, meter low
  { f0: 847, light: 'lab', dof: { cinf: 6 }, world: (lf, f) => { const s = q(0.5 - 0.5 * Math.cos(f * 0.13), 2); return labW(s, s); },
    cam: [{ u: 0, pos: [LB[0] + 0.25, 1.45, 0.9], look: [LB[0] + 0.12, 1.05, -1.6], fov: 44 }, { u: 1, pos: [LB[0] + 0.2, 1.43, 0.75], look: [LB[0] + 0.12, 1.05, -1.6], fov: 43 }],
    actors: (lf, f) => [ark(f, f > 905 ? { expr: 'bored', L: 'reach', R: 'mouth', blink: 0.45 } : { expr: 'neutral', L: 'reach', R: 'hold' }, { x: LB[0] - 0.18, z: -1.95 })],
    hud: (lf, f) => [D(f, 'm1', meterCard(0.14), 852, { x: 0.36, y: 0.32, s: 0.62, asp: 0.45 }), hudText(f, 'BERSAMAAN = BIASA', 860, 965, 0.86, { size: 90, col: '#ffe81a' })] },
  // 9 "Tapi kalau gerakannya ditunda sepersekian detik, sentuhannya mulai terasa geli. Tebakan otakmu meleset."
  { f0: 965, light: 'lab', dof: { cinf: 6 }, world: (lf, f) => labW(q(0.5 - 0.5 * Math.cos(f * 0.13), 2), q(0.5 - 0.5 * Math.cos((f - 7) * 0.13), 2)),
    cam: [{ u: 0, pos: [LB[0] + 0.25, 1.45, 0.9], look: [LB[0] + 0.12, 1.05, -1.6], fov: 44 }, { u: 1, pos: [LB[0] + 0.15, 1.42, 0.7], look: [LB[0] + 0.12, 1.1, -1.6], fov: 42 }],
    actors: (lf, f) => [ark(f, f < 1034 ? { expr: 'curious', L: 'reach', R: 'hold' } : f < 1052 ? { expr: 'shock', L: 'reach', R: 'shock' } : { expr: 'laugh', L: 'reach', R: 'belly', tilt: 3 * Math.sin(f * 0.18), headTilt: 5 * Math.sin(f * 0.18) }, { x: LB[0] - 0.18, z: -1.95 })],
    hud: (lf, f) => [D(f, 'dl' + q(ramp(f, 968, 1025), 2), delayCard(q(ramp(f, 968, 1025), 2)), 966, { t1: 1034, x: 0.3, y: 0.5, s: 0.56, asp: 0.75 }),
      D(f, 'm2' + er(f, 1036, 1074), meterCard(0.14 + 0.82 * er(f, 1036, 1074)), 1034, { x: 0.36, y: 0.32, s: 0.62, asp: 0.45, noPop: true, t1: 1091 }),
      D(f, 'pp' + q(ramp(f, 1091, 1106), 2), popCard(q(ramp(f, 1091, 1106), 2)), 1091, { y: 0.4, s: 0.6, asp: 1.2 }),
      hudText(f, 'DITUNDA', 968, 1034, 0.86, { size: 110, col: '#ffffff' }), hudText(f, 'GELI!', 1040, 1091, 0.86, { size: 150, col: '#ffe81a' }), hudText(f, 'TEBAKAN MELESET', 1108, 1146, 0.86, { size: 90, col: '#ffe81a' })] },
  // 10 "Jadi geli itu bukan soal sentuhannya, tapi soal kejutan." explaining pose, notebook card
  { f0: 1146, flash: true, light: 'markas', dof: { cinf: 6 }, world: () => MKW, cam: MED,
    actors: (lf, f) => [ark(f, POSE.menjelaskan)],
    hud: (lf, f) => [D(f, 'nb' + (f >= 1212 ? 2 : 1), (g, dw) => notebook(g, dw, f >= 1212 ? ['BUKAN SENTUHAN', { t: '= KEJUTAN!', col: '#e0362f' }] : ['BUKAN SENTUHAN'], 1), 1150, { y: 0.56, s: 0.46, asp: 1.0 }),
      hudText(f, 'GELI = KEJUTAN', 1212, 1252, 0.86, { size: 110, col: '#ffe81a' })] },
  // 11 "Kamu tim gampang geli, atau tim kebal? Tulis komentarmu." loop back to frame 0 pose
  { f0: 1252, light: 'markas', dof: { cinf: 4 }, world: () => MKW, cam: [{ u: 0, pos: [0.3, 1.45, 2.3], look: [0, 1.32, -0.6], fov: 50 }, { u: 0.45, pos: [0.32, 1.42, 2.3], look: [0, 1.2, -0.6], fov: 48 }, { u: 1, pos: [0.35, 1.38, 2.3], look: [0, 1.08, -0.6], fov: 46 }],
    actors: (lf, f) => [ark(f, f < 1300 ? { expr: 'grin', L: 'hip', R: 'point' } : SELF)],
    hud: (lf, f) => [hudCard(f, 'ch', (g, dw) => twoChoices(g, dw, 'GAMPANG GELI', 'KEBAL', '#e0703a', '#2bb3a3'), 1258, 0, 0, 0.6, 0.6, 1.0),
      hudText(f, 'FOLLOW BRAINOVA', 1322, 0, 0.88, { size: 100, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
