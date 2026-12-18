// HP Getar di Saku, Dicek Ternyata Tidak Ada Apa-apa? (46.97 s, 1410 f). Brainova × Arka. World: world_getar.js (markas + lorong RS + ruang kuliah).
import { build, ch, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen, pencilHand } from './arka.js';
import { pocketCard, lockScreen, phoneQ, nameCard, barChart, students, brainRadar, misread, relaxCard, toggleCard, causeCard } from './props_getar.js';
import { RS, KL, KL_ROW } from './world.js';
const TOTAL = 1410;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.rs = { sky: '#ffffff', ground: '#c8d8d0', hemi: 1.35, sun: '#ffffff', sunI: 0.45, az: 30, el: 70, fog: '#e4f0ea', fogNear: 10, fogFar: 40, skyTop: '#e4f0ea', skyHor: '#e4f0ea', sat: 1.04, vig: 0.24 };
LIGHTS.kelas = { sky: '#fff6e8', ground: '#8a8070', hemi: 1.3, sun: '#fff0d8', sunI: 0.6, az: 120, el: 55, fog: '#efe8dc', fogNear: 14, fogFar: 50, skyTop: '#efe8dc', skyHor: '#efe8dc', sat: 1.05, vig: 0.24 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 18) => q((f / per) % 1, 2);
const MKW = { zone: 'markas' }, RSW = { zone: 'rs' }, KLW = { zone: 'kelas' };
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
const FULL = (f, key, fn) => ({ key, draw: fn, asp: 0.5625, x: 0, y: 0, s: 2.0, alpha: 1, rot: 0 });
const CAM_M = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }];
const CAM_B = [{ u: 0, pos: [0.5, 1.5, 1.6], look: [0.55, 1.55, -2.4], fov: 50 }, { u: 1, pos: [0.48, 1.5, 1.35], look: [0.55, 1.55, -2.4], fov: 49 }];
const PH = { expr: 'curious', L: 'hang', R: 'phone', phone: true, look: [0.3, 0.5] };
const staff = [['doc', -0.45, -1.4, 448], ['peneliti', 0.5, -2.9, 478], ['tht', -0.45, -4.4, 508], ['pnl2', 0.5, -5.9, 538]];
const studs = [['teman1', -1.2, 1], ['teman2', 0.6, 1], ['rio', -0.3, 2], ['dafa', 1.5, 2], ['fadil', -1.6, 3], ['cukur', 0.9, 3]];
const shots = [
  // 1a hook (frame 0): pocket close-up buzzing
  { f0: 0, light: 'markas', world: () => MKW, cam: CAM_M, actors: () => [],
    hud: (lf, f) => [FULL(f, 'pk' + ph(f), pocketCard(ph(f), 1)), hudText(f, 'BZZT...', -9, 46, 0.82, { size: 120, col: '#ffe81a' })] },
  // 1b "Kamu cek. Tidak ada notifikasi apa pun." Arka looks at an empty lock screen
  { f0: 46, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, f < 88 ? PH : { ...PH, expr: 'skeptic' }, { x: -0.3 })],
    hud: (lf, f) => [D(f, 'ls' + er(f, 70, 82), lockScreen(er(f, 70, 82)), 50, { y: 0.42, s: 0.95, asp: 0.6 }), hudText(f, 'KOSONG?', 72, 137, 0.9, { size: 110, col: '#ffe81a' })] },
  // 2a "Aku kira HP-ku yang rusak. Jadi aku selidiki." torch on the phone
  { f0: 137, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, { ...POSE.penasaran, R: 'point', propR: torchHand(0.15, 1) }, { x: -0.35 })],
    hud: (lf, f) => [D(f, 'pq' + er(f, 180, 200), phoneQ(er(f, 180, 200)), 140, { x: 0.2, y: 0.5, s: 0.75, asp: 0.8 }), hudText(f, 'HP-KU RUSAK?', 141, 220, 0.9, { size: 96, col: '#ffffff' })] },
  // 2b "Ternyata yang aneh bukan HP-nya." torch turns onto his own head (comedy)
  { f0: 220, light: 'markasT', dof: { cinf: 10 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.0, 1.5, 1.8], look: [-0.15, 1.55, -0.6], fov: 44 }, { u: 1, pos: [-0.02, 1.5, 1.55], look: [-0.15, 1.55, -0.6], fov: 43 }],
    actors: (lf, f) => [arkM(f, f < 240 ? { expr: 'curious', L: 'hip', R: 'up', propR: torchHand(2.5, 1), look: [-0.3, -0.5] } : { expr: 'shock', L: 'shock', R: 'up', propR: torchHand(2.5, 1), tuft: 1, look: [0, 0] }, { x: -0.15 })],
    hud: (lf, f) => [hudText(f, 'BUKAN HP-NYA', 244, 295, 0.86, { size: 110, col: '#ffe81a' })] },
  // 3 "Ini ada namanya: getaran hantu, atau phantom vibration." case card on the cork board
  { f0: 295, flash: true, light: 'markas', dof: { cinf: 8 }, world: () => MKW, cam: CAM_B,
    actors: (lf, f) => [arkM(f, { ...POSE.menjelaskan, look: [0.4, -0.2] }, { x: 0.2, z: -1.3 })],
    hud: (lf, f) => [D(f, 'nc' + er(f, 376, 390) + '_' + ph(f, 30), nameCard(er(f, 376, 390), ph(f, 30)), 300, { y: 0.4, s: 1.0, asp: 0.9 })] },
  // 4a "Satu penelitian di rumah sakit Amerika menemukan," staff pat their pockets one by one
  { f0: 428, flash: true, light: 'rs', dof: { cinf: 6 }, world: () => RSW,
    cam: [{ u: 0, pos: [RS[0] + 0.1, 1.55, 2.4], look: [RS[0], 1.15, -3.5], fov: 50 }, { u: 1, pos: [RS[0] + 0.08, 1.52, 1.9], look: [RS[0], 1.15, -3.5], fov: 49 }],
    actors: (lf, f) => staff.map(([n, x, z, t], i) => ch(n, f, RS[0] + x, 0, z, f < t ? { expr: 'neutral', L: 'hang', R: 'hang', look: [i % 2 ? -0.3 : 0.3, 0] } : { expr: 'curious', L: 'hang', R: 'pocket', look: [0, 0.6], headTilt: i % 2 ? 6 : -6 }, { s: 0.74, seed: 3 + i })),
    hud: (lf, f) => [hudText(f, 'RUMAH SAKIT DI AS', 432, 499, 0.88, { size: 90, col: '#ffffff' }), D(f, 'bc' + er(f, 505, 575), barChart(er(f, 505, 575)), 499, { y: 0.42, s: 0.95, asp: 0.85 }),
      hudText(f, '68% STAF', 560, 601, 0.92, { size: 100, col: '#ffe81a' })] },
  // 5 "Di penelitian lain pada mahasiswa, angkanya hampir sembilan dari sepuluh." lecture hall + 10 icons
  { f0: 601, flash: true, light: 'kelas', dof: { cinf: 6 }, world: () => KLW,
    cam: [{ u: 0, pos: [KL[0] + 0.25, 1.55, 3.7], look: [KL[0] - 0.05, 1.35, -1.5], fov: 52 }, { u: 1, pos: [KL[0] + 0.22, 1.53, 3.45], look: [KL[0] - 0.05, 1.35, -1.5], fov: 51 }],
    actors: (lf, f) => [...studs.map(([n, x, r], i) => { const R = KL_ROW(r); return ch(n, f, KL[0] + x, R.y, R.z - 0.25, { expr: f > 660 + i * 8 ? 'curious' : 'neutral', L: 'hang', R: f > 660 + i * 8 && i !== 3 ? 'pocket' : 'hang', sit: true, look: [0, 0.3] }, { s: 0.72, seed: 11 + i }); }),
      arka(f, KL[0] - 0.1, 1.35, { ...POSE.menjelaskan, look: [0.4, -0.2] })],
    hud: (lf, f) => [D(f, 'st' + er(f, 650, 705) + '_' + ph(f), students(er(f, 650, 705), ph(f)), 604, { y: 0.5, s: 0.85, asp: 0.9 }), hudText(f, '±9 DARI 10', 690, 731, 0.93, { size: 90, col: '#ffe81a' })] },
  // 6a "Dugaan peneliti, otakmu sudah terlatih menunggu getaran."
  { f0: 731, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, { ...POSE.menjelaskan, R: 'up', look: [0.2, -0.5] }, { x: -0.3 })],
    hud: (lf, f) => [D(f, 'br' + ph(f, 45), brainRadar(ph(f, 45)), 734, { y: 0.42, s: 0.95, asp: 0.9 }), hudText(f, 'DUGAAN PENELITI', 734, 790, 0.92, { size: 80, col: '#ffffff' })] },
  // 6b "Jadi gesekan baju atau kedutan otot kecil langsung ditebak sebagai notifikasi."
  { f0: 824, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }, { u: 1, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }],
    actors: (lf, f) => [arkM(f, f < 918 ? { ...POSE.menjelaskan, look: [0.3, -0.4] } : { expr: 'grin', L: 'hold', propL: notebookOpen, R: 'point', look: [0.2, 0] }, { x: -0.3 })],
    hud: (lf, f) => [D(f, 'mr' + er(f, 830, 935) + '_' + ph(f, 30), misread(er(f, 830, 935), ph(f, 30)), 827, { y: 0.42, s: 0.95, asp: 0.9 }), hudText(f, 'OTAK SALAH TEBAK', 905, 963, 0.92, { size: 86, col: '#ffe81a' })] },
  // 7a "Yang bikin aku lega, kebanyakan orang tidak merasa terganggu."
  { f0: 963, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, f < 1000 ? { expr: 'smile', L: 'belly', R: 'belly', look: [0.2, 0] } : { expr: 'laugh', L: 'hip', R: 'thumb', look: [0.2, -0.1] }, { x: -0.3 })],
    hud: (lf, f) => [D(f, 'rx' + er(f, 1000, 1030), relaxCard(er(f, 1000, 1030)), 967, { y: 0.42, s: 0.9, asp: 0.9 })] },
  // 7b "Dan cara yang paling sering berhasil di penelitian itu sederhana: matikan mode getar."
  { f0: 1074, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }, { u: 1, pos: [0.33, 1.37, 2.25], look: [0.1, 1.45, -0.6], fov: 46 }],
    actors: (lf, f) => [arkM(f, f < 1165 ? POSE.mencatat : { expr: 'smile', L: 'hang', R: 'phone', phone: true, look: [0.3, 0.5] }, { x: -0.3 })],
    hud: (lf, f) => [D(f, 'tg' + er(f, 1168, 1182), toggleCard(er(f, 1168, 1182)), 1078, { y: 0.4, s: 0.95, asp: 0.68 }), hudText(f, 'CARA PALING SERING BERHASIL', 1080, 1165, 0.93, { size: 64, col: '#ffffff' }),
      hudText(f, 'MATIKAN MODE GETAR', 1167, 1224, 0.93, { size: 80, col: '#ffe81a' })] },
  // 8 "Penyebab pastinya masih diteliti."
  { f0: 1224, flash: true, light: 'markasT', dof: { cinf: 8 }, world: () => MKW, cam: CAM_B,
    actors: (lf, f) => [arkM(f, { ...POSE.penasaran, look: [0.4, -0.3] }, { x: 0.2, z: -1.3 })],
    hud: (lf, f) => [D(f, 'cc' + er(f, 1240, 1255), causeCard(er(f, 1240, 1255)), 1227, { y: 0.4, s: 0.95, asp: 0.85 }), hudText(f, 'MASIH DITELITI', 1250, 1294, 0.92, { size: 96, col: '#ffe81a' })] },
  // 9a "Kapan terakhir HP-mu getar, padahal tidak ada apa-apa?" Arka turns to camera, eyebrow raised
  { f0: 1294, flash: true, light: 'markas', dof: { cinf: 12 }, lift: 0.2, world: () => MKW,
    cam: [{ u: 0, pos: [0.05, 1.5, 1.6], look: [-0.25, 1.5, -0.6], fov: 42 }, { u: 1, pos: [0.03, 1.5, 1.4], look: [-0.25, 1.5, -0.6], fov: 41 }],
    actors: (lf, f) => [arkM(f, f < 1310 ? { expr: 'curious', L: 'hang', R: 'phone', phone: true, look: [0.4, 0.4] } : { expr: 'curious', L: 'hip', R: 'phone', phone: true, look: [0, 0], headTilt: -8 }, { x: -0.25 })],
    hud: (lf, f) => [hudText(f, 'KAPAN TERAKHIR?', 1298, 1360, 0.86, { size: 100, col: '#ffe81a' })] },
  // 9b "Tulis komentarmu." loop back to the buzzing pocket + BRAINOVA
  { f0: 1360, flash: true, light: 'markas', world: () => MKW, cam: CAM_M, actors: () => [],
    hud: (lf, f) => [FULL(f, 'pk' + ph(f), pocketCard(ph(f), 1)), hudText(f, 'TULIS KOMENTARMU', 1362, 0, 0.86, { size: 86, col: '#ffffff' }),
      D(f, 'logo', (g, dw) => logo(g, dw), 1366, { y: 0.62, s: 0.42, asp: 1.3 }), hudText(f, 'FOLLOW BRAINOVA', 1374, 0, 0.4, { size: 96, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
