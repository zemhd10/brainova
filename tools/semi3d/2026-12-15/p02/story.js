// Benarkah Piramida Tertua di Dunia Ada di Cianjur? (44.98 s, 1349 f). Brainova × Arka. World: world_arka.js (bukit Gunung Padang + markas).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen, notebookHand, notebookChest } from './arka.js';
import { pyrOverlay, journal, section, compare, news, sample, twoCards, tubeHand } from './props_padang.js';
import { GP } from './world.js';
const TOTAL = 1349;
LIGHTS.pagi = { sky: '#e8f4ff', ground: '#7a9a60', hemi: 1.15, sun: '#fff2d8', sunI: 1.7, az: 110, el: 35, fog: '#dfeaf0', fogNear: 30, fogFar: 140, skyTop: '#6aa8e0', skyHor: '#e4eef2', sat: 1.08, vig: 0.22, shadowExt: 14 };
LIGHTS.pagiT = { ...LIGHTS.pagi, hemi: 1.0, vig: 0.34 };
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const X = GP[0], TY = 0.3, AZ = -1.4;
const BK = (lf, f) => ({ zone: 'bukit', mist: 0.7 });
const MKW = { zone: 'markas' };
const ark = (f, ps, o = {}) => arka(f, o.x ?? X, o.z ?? AZ, ps, { y: o.y ?? TY, ...o });
const arkM = (f, ps) => arka(f, 0, -0.6, ps);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
const WIDE = [{ u: 0, pos: [X + 0.4, 1.25, 3.6], look: [X, 2.4, -10], fov: 52 }, { u: 1, pos: [X + 0.3, 1.25, 3.2], look: [X, 2.4, -10], fov: 51 }];
const MKMED = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0, 1.08, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0, 1.08, -0.6], fov: 45 }];
const shots = [
  // 1 hook: hill + faint pyramid + 27.000 TAHUN; Arka curious with torch
  { f0: 0, light: 'pagi', dof: { cinf: 0 }, world: BK, cam: WIDE,
    actors: (lf, f) => [ark(f, { ...POSE.penasaran, R: 'point', propR: torchHand(-0.5, 1) })],
    hud: (lf, f) => [D(f, 'py' + q(0.35 + 0.65 * er(f, 70, 92), 2), pyrOverlay(0.35 + 0.65 * er(f, 70, 92)), 0, { noPop: true, y: 0.42, s: 0.95, asp: 1.0 }),
      hudText(f, 'PIRAMIDA TERTUA?', 0, 143, 0.88, { size: 100, col: '#ffffff' })] },
  // 2 "Aku cek. Ceritanya lebih aneh."
  { f0: 143, light: 'pagiT', dof: { cinf: 8 }, world: BK,
    cam: [{ u: 0, pos: [X + 0.25, 1.55, AZ + 1.5], look: [X, 1.45, AZ], fov: 40 }, { u: 1, pos: [X + 0.2, 1.55, AZ + 1.25], look: [X, 1.45, AZ], fov: 39 }],
    actors: (lf, f) => [ark(f, f < 164 ? { ...POSE.penasaran, L: 'hold', propL: notebookHand } : { expr: 'skeptic', L: 'hold', propL: notebookOpen, R: 'chin', look: [0.3, 0] })],
    hud: (lf, f) => [hudText(f, 'AKU CEK...', 146, 213, 0.86, { size: 120, col: '#ffe81a' })] },
  // 3 "Gunung Padang itu situs batu yang nyata di Cianjur, Jawa Barat." walking along the terrace
  { f0: 213, light: 'pagi', dof: { cinf: 2 }, world: BK,
    cam: [{ u: 0, pos: [X + 2.6, 1.6, 2.2], look: [X + 0.4, 1.0, -2.2], fov: 48 }, { u: 1, pos: [X + 1.2, 1.7, 2.4], look: [X - 0.4, 1.0, -2.2], fov: 48 }],
    actors: (lf, f) => { const t = ramp(f, 213, 305); return [ark(f, { expr: 'smile', L: 'walk', R: 'walk', step: (f * 0.035) % 1, look: [-0.3, 0] }, { x: X + 0.9 - 1.3 * t, z: -1.5 })]; },
    hud: (lf, f) => [hudText(f, 'GUNUNG PADANG', 216, 305, 0.88, { size: 110, col: '#ffe81a' }), hudText(f, 'CIANJUR, JAWA BARAT', 240, 305, 0.74, { size: 80, col: '#ffffff' })] },
  // 4 "Batu-batu panjang bersegi tersusun di puncak bukit." low camera over the hexagonal columns, upward to the top terraces
  { f0: 305, light: 'pagi', dof: { cinf: 0 }, world: BK,
    cam: [{ u: 0, pos: [X - 1.6, 1.0, -0.6], look: [X - 1.0, 0.8, -4.0], fov: 46 }, { u: 1, pos: [X - 1.2, 1.9, -0.4], look: [X, 3.2, -14], fov: 48 }],
    actors: (lf, f) => [ark(f, { expr: 'curious', L: 'hang', R: 'point', look: [0.4, -0.4] }, { x: X + 0.4, z: -1.6 })],
    hud: (lf, f) => [hudText(f, 'BATU BERSEGI', 310, 360, 0.88, { size: 110, col: '#ffe81a' })] },
  // 5 "Tahun 2023, sebuah jurnal internasional memuat penelitian ..." journal page in the markas
  { f0: 360, flash: true, light: 'markasT', dof: { cinf: 12 }, world: () => MKW, cam: MKMED,
    actors: (lf, f) => [arkM(f, { expr: 'curious', L: 'hold', propL: notebookOpen, R: 'point', propR: torchHand(-0.6, 1) })],
    hud: (lf, f) => [D(f, 'jr', journal({}), 362, { y: 0.3, s: 1.0, asp: 0.8 }), hudText(f, '2023', 362, 470, 0.88, { size: 130, col: '#ffe81a' })] },
  // 6 "... bagian terdalamnya dibentuk manusia sampai 27.000 tahun lalu." cross-section
  { f0: 470, light: 'markasT', dof: { cinf: 12 }, world: () => MKW, cam: MKMED,
    actors: (lf, f) => [arkM(f, POSE.mencatat)],
    hud: (lf, f) => [D(f, 'sc' + q(er(f, 472, 560), 1) + (f >= 560 ? 'L' : ''), section(q(er(f, 472, 560), 1), f >= 560), 471, { y: 0.24 }),
      hudText(f, '"DIBUAT 27.000 TH LALU"', 560, 627, 0.88, { size: 80, col: '#ffe81a' })] },
  // 7 "Jauh lebih tua dari piramida Mesir."
  { f0: 627, light: 'markasT', dof: { cinf: 12 }, world: () => MKW, cam: MKMED,
    actors: (lf, f) => [arkM(f, { expr: 'shock', L: 'shock', R: 'shock' })],
    hud: (lf, f) => [D(f, 'cp' + er(f, 630, 680), compare(er(f, 630, 680)), 628, { y: 0.24 }), hudText(f, 'LEBIH TUA DARI PIRAMIDA?', 640, 697, 0.88, { size: 76, col: '#ffffff' })] },
  // 8 "Dunia heboh." news notifications
  { f0: 697, light: 'markas', dof: { cinf: 10 }, world: () => MKW, cam: MKMED,
    actors: (lf, f) => [arkM(f, { expr: 'grin', L: 'hip', R: 'up' })],
    hud: (lf, f) => [D(f, 'nw' + Math.min(4, 1 + Math.floor((f - 697) / 9)), news(Math.min(4, 1 + Math.floor((f - 697) / 9))), 697, { y: 0.3, s: 0.95, noPop: true }), hudText(f, 'DUNIA HEBOH', 700, 742, 0.88, { size: 110, col: '#ffe81a' })] },
  // 9 "Tapi beberapa bulan kemudian, papernya ditarik." stamp DITARIK, Arka shocked
  { f0: 742, light: 'markasT', dof: { cinf: 12 }, world: () => MKW, cam: [{ u: 0, pos: [0.3, 1.36, 1.9], look: [0, 1.5, -0.6], fov: 45 }, { u: 1, pos: [0.25, 1.35, 1.6], look: [0, 1.5, -0.6], fov: 44 }],
    actors: (lf, f) => [arkM(f, f < 790 ? { expr: 'curious', L: 'hold', R: 'chin' } : POSE.kaget)],
    hud: (lf, f) => [D(f, 'js' + q(M.back(ramp(f, 789, 799)), 2), journal({ stamp: f < 789 ? 0 : q(M.back(ramp(f, 789, 799)), 2) }), 743, { y: 0.45, s: 0.8, asp: 0.8 }),
      hudText(f, 'BEBERAPA BULAN KEMUDIAN', 745, 789, 0.88, { size: 70, col: '#ffffff' }), hudText(f, 'DITARIK!', 792, 829, 0.88, { size: 140, col: '#ff5a4a' })] },
  // 10 "Alasannya: yang diukur umurnya ternyata tanah, yang tidak terbukti berhubungan dengan jejak buatan manusia." back on the hill with a soil tube
  { f0: 829, flash: true, light: 'pagiT', dof: { cinf: 8 }, world: BK,
    cam: [{ u: 0, pos: [X + 0.3, 1.45, AZ + 2.7], look: [X, 1.62, AZ], fov: 46 }, { u: 1, pos: [X + 0.25, 1.45, AZ + 2.4], look: [X, 1.62, AZ], fov: 45 }],
    actors: (lf, f) => [ark(f, { expr: f < 903 ? 'curious' : 'skeptic', L: 'hip', R: 'reach', propR: tubeHand, look: [0.5, -0.2] })],
    hud: (lf, f) => [D(f, 'sm' + (f >= 905 ? q(ramp(f, 905, 920), 1) : 0), sample(f >= 905 ? q(ramp(f, 905, 920), 1) : 0), 846, { y: 0.55, s: 0.52, asp: 1.0 }),
      hudText(f, 'ALASANNYA:', 831, 854, 0.88, { size: 110, col: '#ffffff' }), hudText(f, 'YANG DIUKUR: TANAH', 856, 990, 0.88, { size: 84, col: '#ffe81a' })] },
  // 11 "Tanahnya memang tua. Belum tentu bangunannya."
  { f0: 990, light: 'pagiT', dof: { cinf: 10 }, world: BK,
    cam: [{ u: 0, pos: [X - 0.3, 1.45, AZ + 2.7], look: [X, 1.62, AZ], fov: 46 }, { u: 1, pos: [X - 0.25, 1.45, AZ + 2.4], look: [X, 1.62, AZ], fov: 45 }],
    actors: (lf, f) => [ark(f, { expr: 'determined', L: 'hip', R: 'point', look: [0.5, -0.2] })],
    hud: (lf, f) => [D(f, 'tc' + er(f, 1025, 1036), twoCards(er(f, 1025, 1036)), 992, { y: 0.52, s: 0.6, asp: 1.0 }), hudText(f, 'TANAH ≠ BANGUNAN', 1030, 1078, 0.9, { size: 90, col: '#ffe81a' })] },
  // 12 "Jadi Gunung Padang tetap situs batu kuno yang nyata. Yang belum terbukti cuma klaim piramida tertuanya."
  { f0: 1078, light: 'pagi', dof: { cinf: 4 }, world: BK,
    cam: [{ u: 0, pos: [X + 1.0, 1.5, 1.4], look: [X, 1.15, -1.6], fov: 46 }, { u: 1, pos: [X + 0.6, 1.45, 1.1], look: [X, 1.15, -1.6], fov: 45 }],
    actors: (lf, f) => [ark(f, f < 1190 ? POSE.menjelaskan : { expr: 'smile', L: 'hold', propL: notebookChest, R: 'thumb' })],
    hud: (lf, f) => [hudText(f, 'SITUS NYATA ✔', 1080, 1241, 0.88, { size: 100, col: '#7cff9a' }), hudText(f, 'KLAIM: BELUM TERBUKTI', 1152, 1241, 0.74, { size: 76, col: '#ffe81a' })] },
  // 13 "Menurutmu, masih ada rahasia di bawahnya? Tulis komentarmu." back to the opening frame, torch down at the hill
  { f0: 1241, light: 'pagi', dof: { cinf: 0 }, world: BK, cam: [{ u: 0, pos: [X + 0.2, 1.25, 2.9], look: [X, 2.4, -10], fov: 50 }, { u: 1, pos: [X + 0.4, 1.25, 3.6], look: [X, 2.4, -10], fov: 52 }],
    actors: (lf, f) => [ark(f, { ...POSE.penasaran, R: 'point', propR: torchHand(-0.5, 1) })],
    hud: (lf, f) => [D(f, 'py' + q(0.35 * er(f, 1250, 1300), 2), pyrOverlay(0.35 * er(f, 1250, 1300)), 1250, { noPop: true, y: 0.42, s: 0.95, asp: 1.0 }),
      hudText(f, 'ADA RAHASIA?', 1262, 1320, 0.88, { size: 110, col: '#ffe81a' }), hudText(f, 'FOLLOW BRAINOVA', 1320, 0, 0.88, { size: 100, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
