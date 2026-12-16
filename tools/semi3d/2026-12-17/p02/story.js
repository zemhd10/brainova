// Monster Frankenstein Lahir Gara-Gara Gunung di Indonesia? (48.49 s, 1455 f). Brainova × Arka. World: world_tambora.js (markas, Tambora, desa salju, Jenewa).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen } from './arka.js';
import { board, mapCard, famine, calSnow, wheatRain, candleRoom, writer } from './props_tambora.js';
import { VL, JN, DS } from './world.js';
const TOTAL = 1455;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.vulk = { sky: '#ffd9b0', ground: '#6a5a48', hemi: 1.1, sun: '#fff0d8', sunI: 1.6, az: 60, el: 35, fog: '#e8c8a8', fogNear: 60, fogFar: 260, skyTop: '#5a7ab0', skyHor: '#f0c8a0', sat: 1.1, vig: 0.25, shadowExt: 40 };
LIGHTS.vulkD = { ...LIGHTS.vulk, sky: '#d8a888', sunI: 1.1, skyTop: '#4a4a68', skyHor: '#c89878', fog: '#b89080', vig: 0.35 };
LIGHTS.snow = { sky: '#e8eef6', ground: '#a0a8b0', hemi: 1.25, sun: '#f0f4ff', sunI: 0.8, az: 120, el: 40, fog: '#d8e0ea', fogNear: 20, fogFar: 120, skyTop: '#8a98b0', skyHor: '#d8e0ea', sat: 0.95, vig: 0.25, shadowExt: 12 };
LIGHTS.jenewa = { sky: '#6a78a8', ground: '#2a3040', hemi: 0.9, sun: '#8a9ad0', sunI: 0.4, az: 120, el: 50, fog: '#1e2638', fogNear: 15, fogFar: 120, skyTop: '#0a0e1c', skyHor: '#1e2638', sat: 1.0, vig: 0.4 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
const MKW = { zone: 'markas' };
const boardC = (k) => card('bd' + k, board(k), 0.8, 1.14, -2.40, 0.44, { asp: 2, face: [0, 0, 0] });
const arkM = (f, ps) => arka(f, -0.1, -0.9, ps);
const BCAM = [{ u: 0, pos: [0.4, 1.5, 2.7], look: [0.45, 1.45, -1.6], fov: 52 }, { u: 1, pos: [0.42, 1.5, 2.4], look: [0.45, 1.45, -1.6], fov: 51 }];
const vulk = (e) => ({ zone: 'volcano', erupt: e });
const VX = VL[0];
const X = DS[0], AZ = 0.4;
const snowW = { zone: 'desa', snow: 1, snowAt: [X, AZ], snowBand: [-2.5, 1.6], meat: { on: 0 } };
const J = (x) => JN[0] + x;
const jenW = (band, at, w = 12) => ({ zone: 'jenewa', rain: 1, rainBand: band, rainAt: [at, 0], rainW: w });
const PEEK = { expr: 'curious', L: 'hip', R: 'point', propR: torchHand(-0.25, 1), look: [-0.8, -0.1], headTilt: 6, tilt: -3 };
const shots = [
  // 1 hook (frame 0): cork board with old book + mountain photo + red string; Arka points the torch
  { f0: 0, light: 'markasT', dof: { cinf: 4 }, world: () => MKW, cam: BCAM,
    actors: (lf, f) => [arkM(f, f < 143 ? { ...POSE.penasaran, R: 'point', propR: torchHand(-0.35, 1), L: 'hold', propL: notebookOpen } : f < 181 ? { expr: 'skeptic', L: 'cross', R: 'chin', look: [0.4, 0] } : { ...POSE.penasaran, R: 'point', propR: torchHand(-0.35, 1) }), boardC(0)],
    hud: (lf, f) => [hudText(f, 'FRANKENSTEIN', -9, 143, 0.86, { size: 110, col: '#ffffff' }), hudText(f, 'GARA-GARA GUNUNG INDONESIA?', 91, 143, 0.74, { size: 70, col: '#ffe81a' }),
      hudText(f, 'NGAWUR?', 143, 181, 0.86, { size: 130, col: '#ff7a8a' }), hudText(f, 'AKU CEK.', 181, 215, 0.86, { size: 130, col: '#ffe81a' })] },
  // 2a "April 1815, Gunung Tambora di Sumbawa..." map pin over the calm volcano
  { f0: 215, flash: true, light: 'vulk', dof: { cinf: 10 }, world: () => vulk(0),
    cam: [{ u: 0, pos: [VX + 6, 5, 46], look: [VX, 7, -12], fov: 48 }, { u: 1, pos: [VX + 4, 5, 42], look: [VX, 7, -12], fov: 48 }],
    actors: () => [],
    hud: (lf, f) => [D(f, 'mp' + er(f, 282, 296), mapCard('pin', er(f, 282, 296)), 217, { y: 0.32, s: 0.85, asp: 1.15 }), hudText(f, 'APRIL 1815', 217, 281, 0.86, { size: 120, col: '#ffffff' })] },
  // 2b "...meletus. Ini letusan gunung api terbesar yang pernah tercatat dalam sejarah."
  { f0: 296, light: 'vulk', dof: { cinf: 0 }, world: (lf, f) => vulk(er(f, 300, 370)),
    cam: [{ u: 0, pos: [VX + 4, 6, 50], look: [VX, 11, -12], fov: 50 }, { u: 1, pos: [VX + 2, 7, 44], look: [VX, 14, -12], fov: 52 }],
    actors: () => [],
    hud: (lf, f) => [hudText(f, 'TAMBORA, 1815', 298, 342, 0.86, { size: 120, col: '#ffe81a' }), hudText(f, 'LETUSAN TERBESAR', 342, 459, 0.86, { size: 110, col: '#ffe81a' }), hudText(f, 'DALAM SEJARAH TERCATAT', 380, 459, 0.75, { size: 70, col: '#ffffff' })] },
  // 3a "Dentumannya terdengar sampai Sumatra, sekitar dua ribu kilometer jauhnya."
  { f0: 459, flash: true, light: 'vulkD', dof: { cinf: 12 }, world: () => vulk(1),
    cam: [{ u: 0, pos: [VX - 3, 6, 44], look: [VX, 14, -12], fov: 52 }, { u: 1, pos: [VX - 2, 6, 46], look: [VX, 14, -12], fov: 52 }],
    actors: () => [],
    hud: (lf, f) => { const k = q(ramp(f, 466, 575), 2); return [D(f, 'ms' + k, mapCard('sound', k), 461, { y: 0.3, s: 0.85, asp: 1.15, noPop: f > 475 }), hudText(f, 'DENTUMAN!', 461, 512, 0.86, { size: 120, col: '#ffffff' }), hudText(f, 'TERDENGAR ±2.000 KM', 512, 588, 0.86, { size: 90, col: '#ffe81a' })]; } },
  // 3b "Puluhan ribu orang meninggal, saat letusan dan dalam kelaparan sesudahnya." (respectful: no victims drawn)
  { f0: 588, flash: true, light: 'markasT', dof: { cinf: 12 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.15, 1.42, 1.65], look: [-0.1, 1.15, -0.9], fov: 44 }, { u: 1, pos: [0.1, 1.4, 1.45], look: [-0.1, 1.15, -0.9], fov: 43 }],
    actors: (lf, f) => [arkM(f, { ...POSE.mencatat, expr: 'sad', look: [0, 0.6], headTilt: 4 })],
    hud: (lf, f) => [D(f, 'fam', famine, 590, { y: 0.42, s: 0.72, asp: 1.1 }), hudText(f, 'PULUHAN RIBU KORBAN', 590, 723, 0.88, { size: 90, col: '#ffffff' })] },
  // 4a "Setahun kemudian, cuaca dunia kacau. Amerika diguyur salju di bulan Juni."
  { f0: 723, flash: true, light: 'snow', dof: { cinf: 3 }, world: () => snowW,
    cam: [{ u: 0, pos: [X + 0.6, 1.35, AZ + 3.2], look: [X + 0.15, 1.4, AZ - 1], fov: 50 }, { u: 1, pos: [X + 0.5, 1.35, AZ + 2.8], look: [X + 0.15, 1.4, AZ - 1], fov: 49 }],
    actors: (lf, f) => [arka(f, X, AZ, f < 804 ? { expr: 'worry', L: 'cross', R: 'cross', look: [0, -0.5] } : POSE.kaget)],
    hud: (lf, f) => [hudText(f, '1816', 725, 777, 0.86, { size: 130, col: '#ffffff' }), hudText(f, 'CUACA DUNIA KACAU', 777, 804, 0.86, { size: 90, col: '#ffffff' }),
      D(f, 'cs' + er(f, 828, 845), calSnow(er(f, 828, 845)), 806, { y: 0.48, s: 0.6 }), hudText(f, 'SALJU DI BULAN JUNI', 806, 868, 0.88, { size: 90, col: '#7ad8ff' })] },
  // 4b "Panen di Eropa gagal."
  { f0: 868, flash: true, light: 'snow', dof: { cinf: 12 }, world: () => snowW,
    cam: [{ u: 0, pos: [X + 0.5, 1.35, AZ + 2.8], look: [X + 0.15, 1.4, AZ - 1], fov: 49 }, { u: 1, pos: [X + 0.4, 1.35, AZ + 2.6], look: [X + 0.15, 1.4, AZ - 1], fov: 48 }],
    actors: (lf, f) => [arka(f, X, AZ, { expr: 'worry', L: 'cross', R: 'chin', look: [0, -0.3] })],
    hud: (lf, f) => [D(f, 'wr' + q((f * 0.02) % 3, 2), wheatRain(q((f * 0.02) % 3, 2)), 870, { y: 0.32, s: 0.85, asp: 1.1, noPop: f > 885 })] },
  // 5a "Di tepi Danau Jenewa, Swiss, hujan dan dingin mengurung sekelompok penulis di dalam rumah." wide over the lake
  { f0: 923, flash: true, light: 'jenewa', dof: { cinf: 0 }, world: () => jenW([-1.5, 6], J(0), 16),
    cam: [{ u: 0, pos: [J(1.5), 2.0, 15], look: [J(-0.5), 2.6, -2], fov: 50 }, { u: 1, pos: [J(1.0), 2.0, 12.5], look: [J(-0.5), 2.6, -2], fov: 49 }],
    actors: () => [],
    hud: (lf, f) => [hudText(f, 'DANAU JENEWA, SWISS', 925, 993, 0.86, { size: 90, col: '#ffffff' }), hudText(f, '1816', 945, 993, 0.75, { size: 80, col: '#ffe81a' }), hudText(f, 'TERKURUNG DI DALAM', 993, 1056, 0.86, { size: 90, col: '#ffe81a' })] },
  // 5b Arka peeks through the lit window (still raining)
  { f0: 1056, light: 'jenewa', dof: { cinf: 6 }, world: () => jenW([-0.85, 0.7], J(2), 7),
    cam: [{ u: 0, pos: [J(3.3), 1.45, 2.5], look: [J(1.7), 1.35, -0.9], fov: 46 }, { u: 1, pos: [J(3.1), 1.45, 2.2], look: [J(1.7), 1.35, -0.9], fov: 45 }],
    actors: (lf, f) => [arka(f, J(2.25), -0.5, PEEK)],
    hud: (lf, f) => [f >= 1079 ? D(f, 'cr' + q((f * 0.03) % 1, 2), candleRoom(q((f * 0.03) % 1, 2)), 1079, { y: 0.45, s: 0.7, asp: 1.0, noPop: f > 1090 }) : null,
      hudText(f, 'MENGUSIR BOSAN...', 1079, 1114, 0.88, { size: 90, col: '#ffffff' }), hudText(f, 'CERITA SERAM!', 1114, 1166, 0.88, { size: 110, col: '#b8f06a' })] },
  // 6 "Salah satunya, Mary Shelley. Dari liburan yang gagal itu, lahirlah Frankenstein."
  { f0: 1166, flash: true, light: 'jenewa', dof: { cinf: 14 }, world: () => jenW([-0.85, 0.7], J(2), 7),
    cam: [{ u: 0, pos: [J(3.1), 1.45, 2.2], look: [J(1.7), 1.35, -0.9], fov: 45 }, { u: 1, pos: [J(2.9), 1.45, 2.0], look: [J(1.7), 1.35, -0.9], fov: 44 }],
    actors: (lf, f) => [arka(f, J(2.25), -0.5, f < 1281 ? PEEK : { ...POSE.kaget, look: [-0.6, -0.2] })],
    hud: (lf, f) => { const k = er(f, 1281, 1312), ph = q((f * 0.03) % 1, 2); return [D(f, 'wt' + k + '_' + ph, writer(k, ph), 1168, { y: 0.32, s: 0.9, asp: 1.05, noPop: f > 1180 }),
      hudText(f, 'MARY SHELLEY', 1189, 1228, 0.88, { size: 110, col: '#ffffff' }), hudText(f, 'LIBURAN GAGAL...', 1228, 1281, 0.88, { size: 100, col: '#ffffff' }), hudText(f, 'LAHIRLAH FRANKENSTEIN!', 1281, 1340, 0.88, { size: 85, col: '#b8f06a' })]; } },
  // 7 "Jadi klaimnya tidak ngawur. Follow Brainova, untuk cerita menarik lainnya." back to the board (loop) + TERBUKTI stamp
  { f0: 1340, flash: true, light: 'markasT', dof: { cinf: 4 }, world: () => MKW, cam: [BCAM[1], BCAM[0]],
    actors: (lf, f) => [arkM(f, f < 1360 ? { ...POSE.menjelaskan } : { expr: 'grin', L: 'hold', propL: notebookOpen, R: 'point', look: [0.4, -0.2] }), boardC(er(f, 1358, 1368))],
    hud: (lf, f) => [hudText(f, 'TIDAK NGAWUR!', 1342, 1366, 0.86, { size: 110, col: '#ffffff' }), hudText(f, 'TERBUKTI!', 1366, 1389, 0.86, { size: 110, col: '#ffe81a' }), f >= 1389 ? D(f, 'logo', (g, dw) => logo(g, dw), 1389, { y: 0.62, s: 0.45, asp: 1.3 }) : null,
      hudText(f, 'FOLLOW BRAINOVA', 1389, 0, 0.86, { size: 100, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
