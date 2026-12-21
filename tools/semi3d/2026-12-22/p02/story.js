// Cairan Sekental Madu Ini Pernah Menyapu Satu Kota? (48.01 s, 1441 f). Brainova × Arka. World: world_molase.js (markas + dapur DP + Boston 1919 BS).
import { build, ch, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen, notebookChest } from './arka.js';
import { jarHand, honeyCard, caseMap, heightCard, speedCard, viscCard, verdictCard } from './props_molase.js';
import { DP, BS, TANK } from './world.js';
const TOTAL = 1441;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.dapur = { sky: '#fff6e8', ground: '#b8a890', hemi: 1.3, sun: '#fff0d8', sunI: 0.5, az: 40, el: 65, fog: '#f2eadc', fogNear: 20, fogFar: 60, skyTop: '#bfe0ff', skyHor: '#eef6ff', sat: 1.06, vig: 0.22 };
LIGHTS.boston = { sky: '#e8eef4', ground: '#8a7a6a', hemi: 1.4, sun: '#fff2dc', sunI: 1.3, az: 140, el: 35, fog: '#c8d0dc', fogNear: 50, fogFar: 260, skyTop: '#8aa4c4', skyHor: '#dfe6ee', sat: 0.98, vig: 0.24, shadowExt: 30 };
LIGHTS.bostonDim = { sky: '#b8c0cc', ground: '#5a5048', hemi: 1.25, sun: '#d8dce4', sunI: 0.8, az: 140, el: 30, fog: '#8a929e', fogNear: 25, fogFar: 160, skyTop: '#5a6478', skyHor: '#9aa2ae', sat: 0.75, vig: 0.38, shadowExt: 30 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 90) => q((f / per) % 1, 2);
const DX = DP[0], BX = BS[0];
const KIT = { zone: 'dapur' }, MKW = { zone: 'markas' };
const arkK = (f, ps, o = {}) => arka(f, DX + (o.x ?? 0), o.z ?? -1.0, ps, o);
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.42, o.s || 0.9, o.asp || 1.0, { noPop: o.noPop });
// cameras
const CAM_K = [{ u: 0, pos: [DX + 0.15, 1.4, 1.6], look: [DX + 0.05, 1.55, -2.4], fov: 50 }, { u: 1, pos: [DX + 0.12, 1.4, 1.4], look: [DX + 0.05, 1.55, -2.4], fov: 49 }];
const CAM_KW = [{ u: 0, pos: [DX + 0.3, 1.45, 2.4], look: [DX + 0.0, 1.5, -2.4], fov: 52 }, { u: 1, pos: [DX + 0.25, 1.45, 2.15], look: [DX + 0.0, 1.5, -2.4], fov: 51 }];
const CAM_M = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }];
const CAM_B = [{ u: 0, pos: [0.5, 1.5, 1.6], look: [0.55, 1.55, -2.4], fov: 50 }, { u: 1, pos: [0.48, 1.5, 1.35], look: [0.55, 1.55, -2.4], fov: 49 }];
const CAM_C = [{ u: 0, pos: [0.22, 1.4, 1.55], look: [0.02, 1.5, -0.6], fov: 44 }, { u: 1, pos: [0.18, 1.38, 1.3], look: [0.02, 1.5, -0.6], fov: 43 }];
// Boston: street toward the tank; elevated side view for the wave; low view for the aftermath
const CAM_TANK = [{ u: 0, pos: [BX + 0.4, 2.4, 9], look: [BX - 1.5, 7.0, -45], fov: 54 }, { u: 1, pos: [BX + 0.3, 2.4, 7.6], look: [BX - 1.6, 7.0, -45], fov: 53 }];
const CAM_WAVE = [{ u: 0, pos: [BX + 2.6, 2.0, 18], look: [BX - 0.5, 2.8, -12], fov: 54 }, { u: 1, pos: [BX + 2.4, 2.3, 22], look: [BX - 0.5, 2.8, -6], fov: 56 }];
const CAM_AFT = [{ u: 0, pos: [BX + 0.6, 1.7, 9], look: [BX - 0.6, 1.1, -4], fov: 48 }, { u: 1, pos: [BX + 0.5, 1.7, 8.2], look: [BX - 0.6, 1.1, -4], fov: 47 }];
// molasses timeline (local z of the wave front)
const burstK = (f) => q(M.easeOut(ramp(f, 466, 520)), 2);
const waveAt = (f) => { if (f < 470) return { z: -80, h: 0 };
  const k = ramp(f, 470, 677); return { z: q(-38 + 48 * M.lin(k), 2), h: q(4.6 * Math.min(1, ramp(f, 470, 500)) * (1 - 0.15 * k), 2) }; };
const BW = (f, extra = {}) => ({ zone: 'boston', burst: burstK(f), wave: waveAt(f), ...extra });
// rescuers: generic dark silhouettes wading (back view), slow steps
const RES = { skin: '#3a3040', hair: 'short', hairCol: '#2a2228', top: 'coat', col: '#3a3440', pads: '#4a4450', pants: '#2a2630', shoes: '#1a1a1e' };
const rescuer = (f, x, z, seed) => ch('res' + seed, f, BX + x, 0, z, { expr: 'neutral', back: true, L: 'reach', R: 'hip', step: q(((f + seed * 20) / 50) % 1, 2) }, { s: 0.74, seed, spec: RES, tint: '#6a6270', blob: false, y: 0 });
const shots = [
  // 1a hook (frame 0): kitchen, honey dripping slowly
  { f0: 0, light: 'dapur', world: () => KIT, cam: CAM_K,
    actors: (lf, f) => [arkK(f, { expr: 'smile', L: 'hold', R: 'hip', propL: jarHand, look: [0.2, -0.4] }, { x: 0.05 })],
    hud: (lf, f) => [D(f, 'hc' + ph(f, 120), honeyCard(ph(f, 120)), -9, { y: 0.38, s: 0.95, noPop: true }), hudText(f, '21 KORBAN?!', -9, 204, 0.88, { size: 120, col: '#ffe81a' })] },
  // 1b "Tapi cairan sekental itu pernah menewaskan dua puluh satu orang." a brown wave shadow sweeps the wall, Arka shocked
  { f0: 80, light: 'dapur', world: (lf, f) => ({ ...KIT, shadow: { x: q(-5 + 10 * M.smooth(ramp(f, 110, 190)), 2), a: q(Math.min(er(f, 105, 125), 1 - er(f, 185, 200)), 2) } }), cam: CAM_KW,
    actors: (lf, f) => [arkK(f, f < 140 ? { expr: 'curious', L: 'hold', R: 'hip', propL: jarHand, look: [0.2, -0.2] } : { expr: 'shock', L: 'hold', R: 'shock', propL: jarHand, tuft: 1, tilt: 4, look: [-0.5, -0.3] }, { x: 0.05 })],
    hud: (lf, f) => [hudText(f, '21 KORBAN?!', -9, 204, 0.88, { size: 120, col: '#ffe81a' })] },
  // 2 "Aku selidiki kasusnya. Boston, 15 Januari 1919." cork board: harbour map + date card
  { f0: 204, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CAM_B,
    actors: (lf, f) => [arkM(f, { ...POSE.penasaran, R: 'point', propR: torchHand(-0.4, 1), look: [0.5, -0.3] }, { x: 0.25, z: -1.25 })],
    hud: (lf, f) => [D(f, 'cm' + er(f, 250, 266) + '_' + er(f, 275, 295) + '_' + ph(f), caseMap(er(f, 250, 266), er(f, 275, 295), ph(f)), 208, { x: 0.05, y: 0.4, s: 0.9 }),
      hudText(f, 'BOSTON, 15 JAN 1919', 268, 346, 0.9, { size: 80, col: '#ffe81a' })] },
  // 3 "Tangki raksasa berisi sekitar 8,7 juta liter tetes tebu tiba-tiba jebol."
  { f0: 346, flash: true, light: 'boston', world: (lf, f) => BW(f), cam: CAM_TANK,
    actors: (lf, f) => [arka(f, BX - 2.7, -4, f < 466 ? { ...POSE.mencatat, look: [-0.3, -0.6] } : { ...POSE.kaget, tuft: 1, look: [-0.3, -0.6] })],
    hud: (lf, f) => [hudText(f, '8,7 JUTA LITER', 380, 466, 0.86, { size: 100, col: '#ffe81a' }), hudText(f, 'JEBOL!', 468, 502, 0.86, { size: 140, col: '#ffffff' })] },
  // 4 "Gelombang lengket setinggi lebih dari empat meter menyapu jalanan, lebih dari 50 km/jam."
  { f0: 502, flash: true, light: 'boston', world: (lf, f) => BW(f), cam: CAM_WAVE, actors: () => [],
    hud: (lf, f) => [D(f, 'hg' + er(f, 545, 590), heightCard(er(f, 545, 590)), 540, { x: -0.3, y: 0.5, s: 0.55, asp: 0.8, t1: 606 }),
      D(f, 'sp' + er(f, 612, 650), speedCard(er(f, 612, 650)), 608, { x: 0.28, y: 0.5, s: 0.5 }),
      hudText(f, '4+ METER', 560, 606, 0.88, { size: 110, col: '#ffe81a' }), hudText(f, '50+ KM/JAM', 612, 677, 0.88, { size: 110, col: '#ffe81a' })] },
  // 5 "Yang bikin aku kaget justru setelahnya."
  { f0: 677, flash: true, light: 'markas', dof: { cinf: 8 }, lift: 0.16, world: () => MKW, cam: CAM_C,
    actors: (lf, f) => [arkM(f, { ...POSE.kaget, tuft: 1 })],
    hud: (lf, f) => [hudText(f, 'YANG BIKIN\nKAGET…', 690, 748, 0.82, { size: 110, col: '#ffe81a' })] },
  // 6 "Siang itu cukup hangat... cepat dingin dan makin kental, bisa empat kali lipat atau lebih, menurut peneliti Harvard."
  { f0: 748, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, f < 900 ? { ...POSE.menjelaskan, look: [0.2, -0.5] } : POSE.mencatat, { x: -0.1 })],
    hud: (lf, f) => { const kT = er(f, 820, 880), kV = er(f, 860, 930), kH = er(f, 967, 985);
      return [D(f, 'vc' + kT + '_' + kV + '_' + kH + '_' + ph(f), viscCard(kT, kV, kH, ph(f)), 751, { y: 0.4, s: 0.92 }),
        hudText(f, 'HANGAT ±5°C', 755, 820, 0.9, { size: 100, col: '#ffffff' }), hudText(f, 'DINGIN = MAKIN KENTAL', 850, 1018, 0.9, { size: 76, col: '#ffe81a' })]; } },
  // 7 "Korban terjebak, penolong susah bergerak." aftermath: knee-deep molasses, generic rescuers wading
  { f0: 1018, flash: true, light: 'bostonDim', world: (lf, f) => ({ zone: 'boston', burst: 1, wave: { z: -80, h: 0 }, flood: 0.5 }), cam: CAM_AFT,
    actors: (lf, f) => [rescuer(f, -0.9, 3.4, 1), rescuer(f, 0.7, 1.6, 2), rescuer(f, -2.0, -0.5, 3)],
    hud: (lf, f) => [hudText(f, 'TERJEBAK', 1022, 1108, 0.86, { size: 130, col: '#ffffff' })] },
  // 8 "Enam tahun kemudian, perusahaannya dinyatakan bersalah. Tangkinya terlalu tipis, dan bocor sejak dibangun."
  { f0: 1108, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CAM_B,
    actors: (lf, f) => [arkM(f, f < 1180 ? { ...POSE.menjelaskan, R: 'up', look: [0.5, -0.3] } : { ...POSE.penasaran, R: 'point', look: [0.5, -0.3] }, { x: 0.25, z: -1.25 })],
    hud: (lf, f) => [D(f, 'vd' + er(f, 1136, 1152) + '_' + er(f, 1192, 1210) + '_' + ph(f), verdictCard(er(f, 1136, 1152), er(f, 1192, 1210), ph(f)), 1111, { x: 0.05, y: 0.4, s: 0.92 }),
      hudText(f, 'ENAM TAHUN KEMUDIAN', 1111, 1136, 0.9, { size: 76, col: '#ffffff' }), hudText(f, 'BOCOR SEJAK AWAL', 1200, 1278, 0.9, { size: 90, col: '#ffe81a' })] },
  // 9 loop: "Jadi lain kali menuang madu, ingat Boston." honey again
  { f0: 1278, flash: true, light: 'dapur', world: () => KIT, cam: CAM_K,
    actors: (lf, f) => [arkK(f, f < 1340 ? { expr: 'bored', L: 'hold', R: 'hip', propL: jarHand, look: [0.2, -0.4] } : { expr: 'smile', L: 'hold', R: 'hip', propL: jarHand, look: [0, 0] }, { x: 0.05 })],
    hud: (lf, f) => [D(f, 'hc' + ph(f, 120), honeyCard(ph(f, 120)), 1281, { y: 0.38, s: 0.95 }), hudText(f, 'INGAT BOSTON', 1340, 1379, 0.88, { size: 120, col: '#ffe81a' })] },
  // 10 "Follow Brainova, untuk cerita menarik lainnya."
  { f0: 1379, flash: true, light: 'dapur', lift: 0.1, world: () => KIT, cam: CAM_KW,
    actors: (lf, f) => [arkK(f, { ...POSE.menjelaskan, look: [0, 0] }, { x: 0.05 })],
    hud: (lf, f) => [hudText(f, 'FOLLOW BRAINOVA', 1381, 0, 0.86, { size: 100, col: '#ffe81a' }), D(f, 'logo', (g, dw) => logo(g, dw), 1383, { y: 0.55, s: 0.36, asp: 1.3 })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
