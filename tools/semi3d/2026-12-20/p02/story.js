// Baterai Remote-mu Tahan Berapa Lama? Yang Ini Sejak 1840 (48.62 s, 1459 f). Brainova × Arka. World: world_oxford.js (ruang tamu + markas + lorong lab tua).
import { build, ch, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen, notebookHand, pencilHand } from './arka.js';
import { remoteHand, screwdriverHand, remoteCard, tagCard, mapUK, bellCard, counterCard, earCard, pileQ } from './props_bel.js';
import { RT, OX, BELL } from './world.js';
const TOTAL = 1459;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.ruang = { sky: '#fff0d8', ground: '#6a5a44', hemi: 1.2, sun: '#ffe8c0', sunI: 0.55, az: 50, el: 60, fog: '#3a2e28', fogNear: 16, fogFar: 50, skyTop: '#2a2230', skyHor: '#3a2e28', sat: 1.06, vig: 0.3 };
LIGHTS.oxf = { sky: '#fff2dc', ground: '#6a5038', hemi: 1.2, sun: '#ffe8c4', sunI: 0.55, az: 35, el: 62, fog: '#3a3028', fogNear: 16, fogFar: 50, skyTop: '#2a2420', skyHor: '#3a3028', sat: 1.06, vig: 0.3 };
LIGHTS.oxfT = { ...LIGHTS.oxf, hemi: 0.9, vig: 0.45 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f) => q((f / 30) % 1, 2); // 1-second cycle: two rings per second
const ballAt = (f) => q(-Math.cos(ph(f) * Math.PI * 2), 2);
const RW = { zone: 'ruang', tv: 0 }, MKW = { zone: 'markas' };
const OXW = (f, o = {}) => ({ zone: 'oxford', ball: o.pause ? q(ballAt(f) * (1 - o.pause), 2) : ballAt(f), lamp: o.lamp ?? 0 });
const ox = (x) => OX[0] + x, bx = ox(BELL[0]);
const arkR = (f, ps, o = {}) => arka(f, RT[0] + (o.x ?? 0.35), o.z ?? -0.2, ps, o);
const arkM = (f, ps, o = {}) => arka(f, o.x ?? -0.1, o.z ?? -0.6, ps, o);
const arkO = (f, ps, o = {}) => arka(f, ox(o.x ?? 0.0), o.z ?? -1.5, ps, o);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
const CAM_M = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }];
const CAM_R = [{ u: 0, pos: [RT[0] + 0.45, 1.35, 2.6], look: [RT[0] + 0.65, 1.2, -1.2], fov: 50 }, { u: 1, pos: [RT[0] + 0.45, 1.33, 2.35], look: [RT[0] + 0.65, 1.2, -1.2], fov: 49 }];
// lab corridor: Arka left, cabinet right-behind
const CAM_O = [{ u: 0, pos: [ox(0.6), 1.45, 1.6], look: [ox(0.25), 1.3, -2.0], fov: 50 }, { u: 1, pos: [ox(0.55), 1.43, 1.35], look: [ox(0.25), 1.3, -2.0], fov: 49 }];
const CAM_C = [{ u: 0, pos: [ox(0.45), 1.45, 0.55], look: [ox(0.35), 1.3, -2.2], fov: 46 }, { u: 1, pos: [ox(0.43), 1.44, 0.4], look: [ox(0.35), 1.3, -2.2], fov: 45 }];
const shake = (f) => q(7 * Math.sin((f / 40) * Math.PI * 2), 0); // slow head shake, period 1.33 s
const shots = [
  // 1a hook (frame 0): living room, Arka presses a dead remote at the TV
  { f0: 0, light: 'ruang', dof: { cinf: 4 }, world: () => RW, cam: CAM_R,
    actors: (lf, f) => [arkR(f, f < 60 ? { expr: 'frown', L: 'hip', R: 'point', propR: remoteHand, look: [-0.6, 0], headTilt: -4 } : { expr: 'skeptic', L: 'hold', R: 'hold', propR: remoteHand, look: [0.2, 0.5] })],
    hud: (lf, f) => [hudText(f, 'BATERAIMU TAHAN\nBERAPA LAMA?', -9, 85, 0.84, { size: 90, col: '#ffffff' }), f >= 52 ? D(f, 'rc' + er(f, 56, 80), remoteCard(er(f, 56, 80)), 52, { x: -0.38, y: 0.42, s: 0.62, asp: 0.7 }) : null,
      hudText(f, 'SETAHUN?', 85, 123, 0.86, { size: 120, col: '#ffe81a' })] },
  // 1b "Ada baterai yang masih bekerja sejak tahun 1840." shock + tag
  { f0: 123, flash: true, light: 'ruang', dof: { cinf: 8 }, lift: 0.25, world: () => RW,
    cam: [{ u: 0, pos: [RT[0] + 0.5, 1.4, 1.9], look: [RT[0] + 0.45, 1.5, -0.2], fov: 46 }, { u: 1, pos: [RT[0] + 0.48, 1.38, 1.65], look: [RT[0] + 0.45, 1.5, -0.2], fov: 45 }],
    actors: (lf, f) => [arkR(f, f < 176 ? { expr: 'curious', L: 'hold', R: 'chin', propL: remoteHand, look: [0, -0.4] } : { ...POSE.kaget, propR: undefined, R: 'shock', tuft: 1, look: [0, -0.4] })],
    hud: (lf, f) => [f >= 176 ? D(f, 'tag', tagCard(1), 176, { y: 0.45, s: 0.75, asp: 0.8 }) : null, hudText(f, 'SEJAK 1840?!', 180, 253, 0.88, { size: 110, col: '#ffe81a' })] },
  // 2a "Aku telusuri. Letaknya di laboratorium fisika Universitas Oxford, Inggris." markas + map
  { f0: 253, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, { ...POSE.penasaran, R: 'point', propR: torchHand(0.15, 1) })],
    hud: (lf, f) => [hudText(f, 'AKU TELUSURI', 256, 290, 0.9, { size: 100, col: '#ffffff' }), f >= 287 ? D(f, 'map' + er(f, 300, 330), mapUK(er(f, 300, 330)), 287, { y: 0.42, s: 0.95, asp: 0.9 }) : null,
      hudText(f, 'LAB FISIKA, OXFORD', 300, 397, 0.9, { size: 80, col: '#ffe81a' })] },
  // 2b "Namanya Oxford Electric Bell." old lab corridor, torch on the display cabinet
  { f0: 397, flash: true, light: 'oxf', dof: { cinf: 6 }, world: (lf, f) => OXW(f, { lamp: 1 }), cam: CAM_O,
    actors: (lf, f) => [arkO(f, { ...POSE.penasaran, R: 'point', propR: torchHand(-0.2, 1), look: [0.6, -0.2] })],
    hud: (lf, f) => [hudText(f, 'INGGRIS', 399, 421, 0.9, { size: 110, col: '#ffffff' }), hudText(f, 'OXFORD ELECTRIC BELL', 421, 474, 0.9, { size: 74, col: '#ffe81a' })] },
  // 3a "Dua lonceng kecil, masing-masing di atas tumpukan baterai kering." device close-up card with labels
  { f0: 474, flash: true, light: 'oxf', dof: { cinf: 10 }, lift: 0.22, world: (lf, f) => OXW(f, { lamp: 1 }), cam: CAM_C,
    actors: (lf, f) => [arkO(f, POSE.mencatat, { x: 0.15, z: -1.3 })],
    hud: (lf, f) => [D(f, 'bc' + ph(f) + '_' + er(f, 480, 500), bellCard(ph(f), { labels: er(f, 480, 500), glass: true }), 476, { y: 0.4, s: 0.95 }), hudText(f, '2 LONCENG + 2 BATERAI', 480, 575, 0.9, { size: 70, col: '#ffe81a' })] },
  // 3b "Di antaranya, bola logam sekecil empat milimeter bolak-balik memukul keduanya, dua kali tiap detik."
  { f0: 575, light: 'oxf', dof: { cinf: 10 }, lift: 0.22, world: (lf, f) => OXW(f, { lamp: 1 }),
    cam: [{ u: 0, pos: [ox(0.43), 1.44, 0.4], look: [ox(0.35), 1.3, -2.2], fov: 45 }, { u: 1, pos: [ox(0.41), 1.43, 0.25], look: [ox(0.35), 1.3, -2.2], fov: 44 }],
    actors: (lf, f) => [arkO(f, f < 742 ? POSE.mencatat : { ...POSE.menjelaskan, look: [0.5, -0.3] }, { x: 0.15, z: -1.3 })],
    hud: (lf, f) => [D(f, 'bm' + ph(f) + '_' + er(f, 640, 660), bellCard(ph(f), { mm: er(f, 640, 660) }), 575, { y: 0.4, s: 0.95, noPop: true }),
      hudText(f, 'BOLA LOGAM 4 MM', 613, 742, 0.9, { size: 84, col: '#ffffff' }), hudText(f, '2× TIAP DETIK', 742, 794, 0.9, { size: 110, col: '#ffe81a' })] },
  // 4a "Perkiraannya, sudah sekitar sepuluh miliar kali berdenting."
  { f0: 794, flash: true, light: 'oxf', dof: { cinf: 6 }, world: (lf, f) => OXW(f), cam: CAM_O,
    actors: (lf, f) => [arkO(f, f < 860 ? { expr: 'curious', L: 'hold', R: 'chin', propL: notebookOpen, look: [0.5, -0.4] } : { ...POSE.kaget, tuft: 1, look: [0.3, -0.4] })],
    hud: (lf, f) => [D(f, 'cn' + q(er(f, 815, 880), 1), counterCard(q(er(f, 815, 880), 1)), 797, { y: 0.42, s: 0.9 }), hudText(f, '±10 MILIAR DENTING', 823, 909, 0.9, { size: 90, col: '#ffe81a' })] },
  // 4b "Selain jeda singkat saat udara lembap, ia tidak pernah berhenti."
  { f0: 909, light: 'oxf', dof: { cinf: 10 }, lift: 0.22, world: (lf, f) => OXW(f, { pause: q(Math.min(er(f, 912, 924), 1 - er(f, 956, 968)), 2) }), cam: CAM_C,
    actors: (lf, f) => [arkO(f, f < 967 ? { expr: 'worry', L: 'hold', R: 'chin', propL: notebookOpen, look: [0.5, -0.4] } : { expr: 'grin', L: 'hold', R: 'point', propL: notebookOpen, look: [0.5, -0.3] }, { x: 0.15, z: -1.3 })],
    hud: (lf, f) => { const pz = q(Math.min(er(f, 912, 924), 1 - er(f, 956, 968)), 2); const pos = q(ballAt(f) * (1 - pz), 2);
      return [D(f, 'bp' + pos + '_' + pz, bellCard(ph(f), { pos, pause: pz > 0 ? pz : 0 }), 911, { y: 0.4, s: 0.95 }), hudText(f, 'JEDA SAAT LEMBAP', 912, 967, 0.9, { size: 90, col: '#ffffff' }), hudText(f, 'TIDAK PERNAH BERHENTI', 967, 1024, 0.9, { size: 76, col: '#ffe81a' })]; } },
  // 5 "Tapi suaranya hampir tidak terdengar, karena tertutup dua lapis kaca." Arka puts his ear to the glass
  { f0: 1024, flash: true, light: 'oxf', dof: { cinf: 8 }, lift: 0.22, world: (lf, f) => OXW(f),
    cam: [{ u: 0, pos: [ox(0.3), 1.5, 0.9], look: [ox(0.15), 1.4, -2.0], fov: 48 }, { u: 1, pos: [ox(0.28), 1.49, 0.7], look: [ox(0.15), 1.4, -2.0], fov: 47 }],
    actors: (lf, f) => [arkO(f, { expr: f < 1081 ? 'curious' : 'worry', L: 'hang', R: 'ear', look: [0.7, 0], tilt: -6, headTilt: -10, blink: 0.5 }, { x: 0.0, z: -1.6 })],
    hud: (lf, f) => [hudText(f, 'HAMPIR TAK TERDENGAR', 1027, 1081, 0.9, { size: 78, col: '#ffffff' }), f >= 1060 ? D(f, 'ear' + er(f, 1066, 1120), earCard(er(f, 1066, 1120)), 1060, { y: 0.45, s: 0.85 }) : null,
      hudText(f, 'DUA LAPIS KACA', 1081, 1137, 0.9, { size: 100, col: '#ffe81a' })] },
  // 6a "Dan misteri terbesarnya: tidak ada yang tahu persis isi baterainya."
  { f0: 1137, flash: true, light: 'oxfT', dof: { cinf: 8 }, world: (lf, f) => OXW(f, { lamp: 1 }), cam: CAM_O,
    actors: (lf, f) => [arkO(f, { ...POSE.penasaran, R: 'point', propR: torchHand(-0.2, 1), look: [0.6, -0.3] })],
    hud: (lf, f) => [D(f, 'pq' + er(f, 1196, 1230), pileQ(er(f, 1196, 1230)), 1140, { y: 0.42, s: 0.88 }), hudText(f, 'MISTERI TERBESAR', 1140, 1196, 0.9, { size: 90, col: '#ffffff' }),
      hudText(f, 'ISINYA MISTERI', 1196, 1279, 0.9, { size: 100, col: '#ffe81a' })] },
  // 6b "Membongkarnya bisa merusak eksperimen ini." screwdriver up, then no
  { f0: 1279, light: 'oxfT', dof: { cinf: 8 }, lift: 0.22, world: (lf, f) => OXW(f, { lamp: 1 }),
    cam: [{ u: 0, pos: [ox(0.2), 1.45, 0.9], look: [ox(0.05), 1.4, -2.0], fov: 48 }, { u: 1, pos: [ox(0.18), 1.44, 0.7], look: [ox(0.05), 1.4, -2.0], fov: 47 }],
    actors: (lf, f) => [arkO(f, f < 1312 ? { expr: 'grin', L: 'hip', R: 'up', propR: screwdriverHand, look: [0.5, -0.4] } : { expr: 'worry', L: 'hang', R: 'hold', propR: screwdriverHand, look: [0, 0], headTilt: shake(f) }, { x: 0.0, z: -1.5 })],
    hud: (lf, f) => [hudText(f, 'JANGAN DIBONGKAR', 1290, 1360, 0.9, { size: 96, col: '#ff6a3a' })] },
  // 7 "Menurutmu, kapan bel ini akhirnya berhenti? Tulis komentarmu." loop: ball keeps swinging behind Arka
  { f0: 1360, flash: true, light: 'oxf', dof: { cinf: 4 }, world: (lf, f) => OXW(f, { lamp: 1 }), cam: CAM_O,
    actors: (lf, f) => [arkO(f, f < 1437 ? { ...POSE.menjelaskan, R: 'point', look: [0.4, -0.2] } : { expr: 'grin', L: 'hold', R: 'thumb', propL: notebookOpen, look: [0, 0] })],
    hud: (lf, f) => [D(f, 'bl' + ph(f), bellCard(ph(f)), 1362, { x: 0.3, y: 0.5, s: 0.5 }), hudText(f, 'KAPAN BERHENTI?', 1383, 1437, 0.88, { size: 100, col: '#ffe81a' }),
      hudText(f, 'TULIS DI KOMENTAR', 1437, 0, 0.88, { size: 86, col: '#ffffff' }), hudText(f, 'FOLLOW BRAINOVA', 1437, 0, 0.76, { size: 86, col: '#ffe81a' }), f >= 1437 ? D(f, 'logo', (g, dw) => logo(g, dw), 1437, { x: -0.3, y: 0.55, s: 0.4, asp: 1.3 }) : null] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
