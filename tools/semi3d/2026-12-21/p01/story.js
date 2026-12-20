// Wajahmu di Kamera Depan Terasa Aneh? Ini Sebabnya (50.00 s, 1500 f). Brainova × Arka. World: world_cermin.js (markas + kamar mandi BT).
import { build, ch, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen, pencilHand } from './arka.js';
import { phoneBack, phoneCam, twoCards, distCard, mirrorCard, voteCard, crowdCard } from './props_cermin.js';
import { BT, MIRROR_Z } from './world.js';
const TOTAL = 1500;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.mandi = { sky: '#ffffff', ground: '#b8c8d0', hemi: 1.3, sun: '#ffffff', sunI: 0.45, az: 40, el: 70, fog: '#e0eef2', fogNear: 20, fogFar: 60, skyTop: '#dfefff', skyHor: '#eef6fa', sat: 1.06, vig: 0.22 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 90) => q((f / per) % 1, 2);
const MKW = { zone: 'markas' }, BTW = { zone: 'bath' };
const BX = BT[0];
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.42, o.s || 0.9, o.asp || 1.0, { noPop: o.noPop });
const FULL = (key, fn) => ({ key, draw: fn, asp: 0.5625, x: 0, y: 0, s: 2.0, alpha: 1, rot: 0 });
const CAM_M = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }];
const CAM_B = [{ u: 0, pos: [0.5, 1.5, 1.6], look: [0.55, 1.55, -2.4], fov: 50 }, { u: 1, pos: [0.48, 1.5, 1.35], look: [0.55, 1.55, -2.4], fov: 49 }];
const CAM_C = [{ u: 0, pos: [0.22, 1.4, 1.55], look: [0.02, 1.5, -0.6], fov: 44 }, { u: 1, pos: [0.18, 1.38, 1.3], look: [0.02, 1.5, -0.6], fov: 43 }];
// bathroom: Arka left of the mirror, his reflection (flipped card, clipped at the mirror's lower edge) inside the mirror
const BATH_W = [{ u: 0, pos: [BX + 0.2, 1.5, 1.9], look: [BX - 0.05, 1.3, -1.5], fov: 46 }, { u: 1, pos: [BX + 0.15, 1.48, 1.6], look: [BX - 0.05, 1.3, -1.5], fov: 45 }];
const BATH_C = [{ u: 0, pos: [BX + 0.1, 1.42, 1.25], look: [BX - 0.05, 1.32, -1.5], fov: 44 }, { u: 1, pos: [BX + 0.08, 1.41, 1.05], look: [BX - 0.05, 1.32, -1.5], fov: 43 }];
const arkB = (f, ps, x = -0.42) => arka(f, BX + x, -1.0, ps);
const RS = 0.5, RY = 0.57, CLIP = 460; // reflection scale / base height / clip row (mirror bottom y=1.15)
const refl = (f, ps) => { const c = ch('arkabv', f, BX + 0.15, RY, MIRROR_Z + 0.03, { expr: 'neutral', ...ps }, { s: RS, seed: 7, flip: true, blob: false, shadow: false, tint: '#d4e6ee', alpha: 0.95 });
  const d0 = c.draw; c.draw = (g) => { g.save(); g.beginPath(); g.rect(0, 0, 600, CLIP); g.clip(); d0(g); g.restore(); }; c.key += '|clip'; c.face = [0, 0, 0]; c.y = RY; return c; };
const LOOKM = { look: [0.7, 0.1] };
const shots = [
  // 1a hook (frame 0): front-camera screen, Arka's face bulged by the close lens
  { f0: 0, light: 'markas', world: () => MKW, cam: CAM_M, actors: () => [],
    hud: (lf, f) => [FULL('pc' + ph(f) + (f >= 92 ? 's' : ''), phoneCam('warp', ph(f), { expr: f >= 92 ? 'shock' : 'skeptic' })),
      hudText(f, 'KAYAK BUKAN AKU?', -9, 172, 0.84, { size: 100, col: '#ffe81a' })] },
  // 1b "Kayak bukan kamu." Arka in the markas, shocked at his phone
  { f0: 100, flash: true, light: 'markas', dof: { cinf: 8 }, lift: 0.18, world: () => MKW, cam: CAM_C,
    actors: (lf, f) => [arkM(f, { expr: 'shock', L: 'shock', R: 'phone', propR: phoneBack, tuft: 1, tilt: 4, look: [0.3, -0.2] })],
    hud: (lf, f) => [hudText(f, 'KAYAK BUKAN AKU?', -9, 172, 0.84, { size: 100, col: '#ffe81a' })] },
  // 2 "Aku juga begitu. Jadi aku selidiki, dan ternyata ada dua penyebab." cork board, two numbered cards
  { f0: 172, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CAM_B,
    actors: (lf, f) => [arkM(f, f < 222 ? { ...POSE.datar, R: 'phone', propR: phoneBack } : f < 300 ? { ...POSE.penasaran, R: 'point', propR: torchHand(-0.4, 1), look: [0.5, -0.3] } : { ...POSE.menjelaskan, look: [0.5, -0.2] }, { x: 0.25, z: -1.25 })],
    hud: (lf, f) => [hudText(f, 'AKU JUGA!', 176, 222, 0.88, { size: 110, col: '#ffffff' }),
      D(f, 'tc' + er(f, 318, 334) + '_' + er(f, 326, 344), twoCards(er(f, 318, 334), er(f, 326, 344)), 232, { x: 0.1, y: 0.4, s: 0.86 }),
      hudText(f, '2 PENYEBAB', 322, 378, 0.9, { size: 110, col: '#ffe81a' })] },
  // 3a "Pertama, jarak. Peneliti di Amerika menemukan,"
  { f0: 378, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, f < 438 ? { ...POSE.menjelaskan, R: 'up', look: [0.1, 0] } : { ...POSE.mencatat }, { x: -0.1 })],
    hud: (lf, f) => [hudText(f, '1. JARAK', 380, 438, 0.82, { size: 150, col: '#ffe81a' }), hudText(f, 'PENELITI DI AMERIKA', 438, 498, 0.82, { size: 80, col: '#ffffff' })] },
  // 3b "foto dari jarak sekitar tiga puluh senti ... 30 persen lebih lebar, dibanding ... satu setengah meter."
  { f0: 498, light: 'markas', dof: { cinf: 10 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }, { u: 1, pos: [0.22, 1.34, 1.8], look: [0.1, 1.45, -0.6], fov: 44 }],
    actors: (lf, f) => [arkM(f, f < 640 ? { ...POSE.penasaran, R: 'point', look: [0.3, -0.6] } : f < 715 ? { ...POSE.kaget, tuft: 1, look: [0.2, -0.5] } : { ...POSE.menjelaskan, look: [0.3, -0.5] }, { x: -0.1 })],
    hud: (lf, f) => { const k = q(0.5 * er(f, 520, 540) + 0.5 * er(f, 712, 732), 2), kf = q(0.5 * er(f, 575, 595) + 0.5 * er(f, 630, 650), 2), hl = er(f, 724, 744);
      return [D(f, 'dc' + k + '_' + kf + '_' + hl, distCard(k, kf, hl), 516, { y: 0.4, s: 0.92 }), hudText(f, 'HIDUNG ±30% LEBIH LEBAR', 640, 777, 0.92, { size: 64, col: '#ffe81a' })]; } },
  // 4a "Kedua, kebiasaan." bathroom: Arka next to the mirror, his reflection inside
  { f0: 777, flash: true, light: 'mandi', dof: { cinf: 4 }, world: () => BTW, cam: BATH_W,
    actors: (lf, f) => [arkB(f, f < 808 ? { expr: 'smile', L: 'hip', R: 'up', ...LOOKM } : { expr: 'curious', L: 'hip', R: 'chin', ...LOOKM }), refl(f, f < 808 ? { expr: 'smile', L: 'hip', R: 'up', look: [0.7, 0.1] } : { expr: 'curious', L: 'hip', R: 'chin', look: [0.7, 0.1] })],
    hud: (lf, f) => [hudText(f, '2. KEBIASAAN', 779, 864, 0.84, { size: 120, col: '#ffe81a' })] },
  // 4b "Setiap hari kamu melihat wajahmu di cermin, yang terbalik kiri dan kanan." mirror card: mole + parting swap sides
  { f0: 864, light: 'mandi', dof: { cinf: 8 }, world: () => BTW, cam: BATH_C,
    actors: (lf, f) => [arkB(f, { ...POSE.penasaran, R: 'point', look: [0.7, 0.2] }, -0.26), refl(f, { ...POSE.penasaran, R: 'point', look: [0.7, 0.2] })],
    hud: (lf, f) => { const k = er(f, 905, 945); return [D(f, 'mc' + k, mirrorCard(k), 866, { y: 0.42, s: 0.9 }), hudText(f, 'CERMIN = TERBALIK', 931, 989, 0.92, { size: 80, col: '#ffe81a' })]; } },
  // 5 "Dalam penelitian tahun 70-an, orang lebih suka foto wajahnya yang terbalik... Tapi teman-temannya justru lebih suka foto aslinya."
  { f0: 989, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CAM_B,
    actors: (lf, f) => [arkM(f, f < 1162 ? POSE.mencatat : { ...POSE.kaget, tuft: 1, look: [0.5, -0.3] }, { x: 0.25, z: -1.25 })],
    hud: (lf, f) => { const st = f < 1051 ? 0 : f < 1170 ? 1 : 2, k = st === 1 ? er(f, 1051, 1066) : st === 2 ? er(f, 1170, 1185) : 1;
      return [D(f, 'vc' + st + '_' + k, voteCard(st, k), 992, { x: 0.1, y: 0.4, s: 0.88 }), hudText(f, 'TAHUN 70-AN', 992, 1051, 0.9, { size: 110, col: '#ffe81a' }),
        hudText(f, 'KAMU: TERBALIK', 1100, 1166, 0.9, { size: 96, col: '#ffffff' }), hudText(f, 'KAMU vs TEMANMU', 1170, 1250, 0.9, { size: 96, col: '#ffe81a' })]; } },
  // 6 "Jadi wajah yang terasa aneh itu, mungkin wajah yang dilihat orang lain setiap hari."
  { f0: 1250, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, f < 1300 ? { ...POSE.kaget, tuft: 1, look: [0.2, -0.4] } : f < 1340 ? { ...POSE.tertawa, look: [0, 0] } : POSE.mencatat, { x: -0.1 })],
    hud: (lf, f) => [D(f, 'cr' + er(f, 1318, 1362), crowdCard(er(f, 1318, 1362)), 1253, { y: 0.42, s: 0.9 }), hudText(f, 'YANG DILIHAT ORANG', 1311, 1390, 0.92, { size: 80, col: '#ffe81a' })] },
  // 7 "Kamu tim cermin, atau tim kamera? Tulis komentarmu." front camera again (loop to frame 0): split CERMIN | KAMERA
  { f0: 1390, light: 'markas', world: () => MKW, cam: CAM_M, actors: () => [],
    hud: (lf, f) => [FULL('ps' + ph(f), phoneCam('split', ph(f))), hudText(f, 'TIM CERMIN / KAMERA?', 1395, 1478, 0.84, { size: 84, col: '#ffe81a' }),
      hudText(f, 'FOLLOW BRAINOVA', 1478, 0, 0.84, { size: 100, col: '#ffe81a' }), D(f, 'logo', (g, dw) => logo(g, dw), 1480, { y: -0.3, s: 0.36, asp: 1.3 })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
