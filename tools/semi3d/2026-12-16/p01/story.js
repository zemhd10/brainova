// Bulan Makin Jauh dari Kita (44.09 s, 1323 f). Brainova × Arka. World: world_arka.js (atap gedung malam + markas + pantai malam).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, stopwatchHand } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen, notebookHand } from './arka.js';
import { moonSurface, laser, ruler, tideCard, tapeCard, driftArrow } from './props_bulan.js';
import { RF, PT } from './world.js';
const TOTAL = 1323;
LIGHTS.atap = { sky: '#8a9ad8', ground: '#2e2846', hemi: 1.15, sun: '#b8c8ff', sunI: 0.9, az: 200, el: 40, fog: '#1b2244', fogNear: 40, fogFar: 160, skyTop: '#060a22', skyHor: '#2a3463', stars: 1, sat: 1.06, vig: 0.3, shadowExt: 8 };
LIGHTS.pantai = { ...LIGHTS.atap, fogNear: 60, fogFar: 260, waterDeep: '#0e2a50', waterShal: '#2a5a8a', glint: '#d8e8ff', shadowExt: 8 };
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const X = RF[0], AZ = 0.6;
const ATAP = (ms) => ({ zone: 'atap', moonX: -6, moonY: 34, moonS: ms });
const MKW = { zone: 'markas' };
const ark = (f, ps, o = {}) => arka(f, o.x ?? X, o.z ?? AZ, ps, o);
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
const ROOF = [{ u: 0, pos: [X + 0.9, 1.0, 3.6], look: [X - 0.6, 2.9, -6], fov: 52 }, { u: 1, pos: [X + 0.8, 1.0, 3.3], look: [X - 0.6, 2.9, -6], fov: 51 }];
const MKMED = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0, 1.5, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0, 1.5, -0.6], fov: 45 }];
const POINTM = { expr: 'curious', L: 'hip', R: 'up', look: [-0.5, -0.8], headTilt: -4 };
const shots = [
  // 1 hook: rooftop, pointing at the full moon; it drifts a little farther
  { f0: 0, light: 'atap', dof: { cinf: 0 }, world: (lf, f) => ATAP(q(34 - 2.5 * er(f, 49, 100), 2)), cam: ROOF,
    actors: (lf, f) => [ark(f, f < 147 ? POINTM : { expr: 'determined', L: 'hip', R: 'point', look: [0.3, 0] })],
    hud: (lf, f) => [D(f, 'da' + er(f, 52, 90), driftArrow(er(f, 52, 90)), 52, { noPop: true, y: 0.5, s: 0.7, asp: 0.9, t1: 147 }),
      hudText(f, 'BULAN MAKIN JAUH?', 0, 189, 0.88, { size: 100, col: '#ffe81a' }), hudText(f, 'SUDAH DIUKUR', 150, 189, 0.72, { size: 90, col: '#ffffff' })] },
  // 2 "Aku cari tahu caranya."
  { f0: 189, light: 'atap', dof: { cinf: 8 }, world: () => ATAP(31.5),
    cam: [{ u: 0, pos: [X + 0.25, 1.4, AZ + 1.25], look: [X, 1.25, AZ], fov: 42 }, { u: 1, pos: [X + 0.2, 1.4, AZ + 1.05], look: [X, 1.25, AZ], fov: 41 }],
    actors: (lf, f) => [ark(f, { ...POSE.penasaran, L: 'hold', propL: notebookOpen, R: 'point', propR: torchHand(-0.4, 1) })],
    hud: (lf, f) => [hudText(f, 'CARANYA?', 192, 243, 0.86, { size: 130, col: '#ffe81a' })] },
  // 3 "Tahun 1969, astronaut Apollo 11 meninggalkan cermin khusus di permukaan Bulan."
  { f0: 243, flash: true, light: 'markasT', dof: { cinf: 12 }, world: () => MKW, cam: MKMED,
    actors: (lf, f) => [arkM(f, POSE.mencatat)],
    hud: (lf, f) => [D(f, 'ms' + er(f, 330, 396), moonSurface(er(f, 330, 396)), 245, { y: 0.32, s: 0.95 }), hudText(f, '1969: CERMIN DI BULAN', 300, 416, 0.88, { size: 80, col: '#ffe81a' })] },
  // 4 "Sampai sekarang, ilmuwan menembakkan laser ... lalu menghitung berapa lama cahayanya kembali."
  { f0: 416, light: 'markasT', dof: { cinf: 12 }, world: () => MKW, cam: MKMED,
    actors: (lf, f) => [arkM(f, { expr: f < 526 ? 'curious' : 'smile', L: 'hip', R: f < 526 ? 'point' : 'hold', propR: f < 526 ? null : stopwatchHand, look: [0.2, -0.4] })],
    hud: (lf, f) => { const t = f < 444 ? 0 : q(((f - 444) / 75) % 1, 2); return [D(f, 'lz' + t + (f >= 526 ? 'T' : ''), laser(t, { time: f >= 526 }), 417, { y: 0.32, s: 0.95 }), hudText(f, 'LASER BOLAK-BALIK', 444, 617, 0.88, { size: 90, col: '#7dffb0' })]; } },
  // 5 "Hasilnya: Bulan menjauh sekitar 3,8 cm setiap tahun."
  { f0: 617, light: 'markas', dof: { cinf: 12 }, world: () => MKW, cam: MKMED,
    actors: (lf, f) => [arkM(f, POSE.menjelaskan)],
    hud: (lf, f) => [D(f, 'ru' + er(f, 650, 700), ruler(er(f, 650, 700)), 618, { y: 0.32, s: 0.95 }), hudText(f, 'HASILNYA:', 619, 645, 0.88, { size: 110, col: '#ffffff' }), hudText(f, '±3,8 CM / TAHUN', 650, 754, 0.88, { size: 100, col: '#ffe81a' })] },
  // 6 "Pelakunya ternyata air laut kita sendiri." beach at night, tide rises to his shoes -> shocked
  { f0: 754, flash: true, light: 'pantai', dof: { cinf: 3 }, world: (lf, f) => ({ zone: 'pantai', tide: q(-0.4 + 1.7 * er(f, 760, 815), 3) }),
    cam: [{ u: 0, pos: [PT[0] + 1.2, 1.25, 4.6], look: [PT[0] - 0.2, 1.0, 0.0], fov: 48 }, { u: 1, pos: [PT[0] + 0.9, 1.2, 4.1], look: [PT[0] - 0.2, 1.0, 0.0], fov: 47 }],
    actors: (lf, f) => [arka(f, PT[0], 1.6, f < 800 ? { expr: 'smile', L: 'hip', R: 'hang', look: [-0.3, 0.2] } : POSE.kaget, { y: 0.05 })],
    hud: (lf, f) => [hudText(f, 'AIR LAUT?!', 800, 831, 0.88, { size: 130, col: '#ffe81a' })] },
  // 7 "Pasang surut yang ditarik Bulan, pelan-pelan ikut mendorong Bulan menjauh." tide diagram
  { f0: 831, light: 'pantai', dof: { cinf: 10 }, world: () => ({ zone: 'pantai', tide: 1.3 }),
    cam: [{ u: 0, pos: [PT[0] + 0.9, 1.3, 4.0], look: [PT[0] - 0.2, 1.6, 0.0], fov: 47 }, { u: 1, pos: [PT[0] + 0.8, 1.3, 3.7], look: [PT[0] - 0.2, 1.6, 0.0], fov: 46 }],
    actors: (lf, f) => [arka(f, PT[0], 1.6, { expr: 'curious', L: 'hip', R: 'up', look: [-0.3, -0.6] }, { y: 0.05 })],
    hud: (lf, f) => [D(f, 'td' + er(f, 885, 935), tideCard(er(f, 885, 935)), 832, { y: 0.4, s: 0.82 }), hudText(f, 'PELAKUNYA: PASANG SURUT', 835, 957, 0.9, { size: 72, col: '#ffe81a' })] },
  // 8 "Kelihatannya kecil. Tapi sejak cermin itu dipasang, Bulan sudah menjauh lebih dari dua meter." tape measure taller than Arka
  { f0: 957, flash: true, light: 'markas', dof: { cinf: 3 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.15, 1.3, 2.7], look: [0.25, 1.3, -0.6], fov: 50 }, { u: 1, pos: [0.15, 1.4, 3.4], look: [0.25, 1.55, -0.6], fov: 54 }],
    actors: (lf, f) => [arkM(f, f < 994 ? { expr: 'skeptic', L: 'hip', R: 'thumb' } : f < 1080 ? { expr: 'determined', L: 'hold', R: 'reach' } : { expr: 'shock', L: 'shock', R: 'reach', look: [0.4, -0.7] }, { x: -0.2 }),
      card('tp' + er(f, 1000, 1080), tapeCard(er(f, 1000, 1080)), 0.62, 0, -0.55, 1.25, { asp: 0.36 })],
    hud: (lf, f) => [hudText(f, 'KECIL?', 960, 994, 0.88, { size: 130, col: '#ffffff' }), hudText(f, '1969 → SEKARANG', 1000, 1131, 0.88, { size: 90, col: '#ffe81a' }), hudText(f, 'LEBIH DARI 2 METER', 1050, 1131, 0.76, { size: 80, col: '#ffffff' })] },
  // 9 "Nanti malam, coba lihat Bulan. Dia sedang pergi pelan-pelan. Follow Brainova..." back to the rooftop, waving -> pointing (loop)
  { f0: 1131, flash: true, light: 'atap', dof: { cinf: 0 }, world: (lf, f) => ATAP(q(31.5 + 2.5 * er(f, 1280, 1322), 2)),
    cam: [{ u: 0, pos: [X + 0.7, 1.0, 3.0], look: [X - 0.6, 2.9, -6], fov: 50 }, { u: 1, pos: [X + 0.9, 1.0, 3.6], look: [X - 0.6, 2.9, -6], fov: 52 }],
    actors: (lf, f) => [ark(f, f < 1280 ? { expr: 'smile', L: 'hip', R: 'wave', look: [-0.5, -0.8], t: f } : POINTM)],
    hud: (lf, f) => [hudText(f, 'DIA SEDANG PERGI', 1190, 1255, 0.88, { size: 100, col: '#ffe81a' }), hudText(f, 'FOLLOW BRAINOVA', 1255, 0, 0.88, { size: 100, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
