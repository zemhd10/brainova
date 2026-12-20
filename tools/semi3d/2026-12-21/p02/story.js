// Danau di Uang Lima Ribu Lama Ini Bisa Ganti Warna Sendiri? (43.19 s, 1296 f). Brainova × Arka. World: world_kelimutu.js (markas + puncak Kelimutu, ilustratif).
import { build, ramp, M, q, LIGHTS } from './slib.js';
import { walk } from './motion.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen } from './arka.js';
import { billHand, billCard, mapCard, yearCard, tubesCard, suspectsCard, mixHex, TOSKA, HIJAU, HITAM, MERAH, COKLAT } from './props_kelimutu.js';
import { KM } from './world.js';
const TOTAL = 1296;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.kawah = { sky: '#eaf4ff', ground: '#8a8a6a', hemi: 1.2, sun: '#fff4dc', sunI: 1.5, az: 120, el: 38, fog: '#dde6ec', fogNear: 70, fogFar: 300, skyTop: '#6aa8e0', skyHor: '#e2ecf2', sat: 1.06, vig: 0.22, shadowExt: 14 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 90) => q((f / per) % 1, 2);
const X = KM[0];
const MKW = { zone: 'markas' };
const mixC = (A, B, t) => A.map((c, i) => mixHex(c, B[i], t));
// palettes (3D lakes + bill picture)
const PA = [TOSKA, HIJAU, COKLAT], PB = [HIJAU, MERAH, TOSKA], PC = [HITAM, TOSKA, HIJAU];
const billCols = (f) => { const t1 = er(f, 66, 82), t2 = er(f, 86, 104); return t2 > 0 ? mixC([HIJAU, MERAH, MERAH], [HITAM, HITAM, MERAH], t2) : mixC(PA, [HIJAU, MERAH, MERAH], t1); };
const KW = (lakes, o = {}) => ({ zone: 'kawah', lakes, mist: 1, ...o });
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const arkK = (f, ps, o = {}) => arka(f, X + (o.x ?? 0), o.z ?? -1.25, ps, o);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.42, o.s || 0.9, o.asp || 1.0, { noPop: o.noPop });
const CAM_M = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }];
const CAM_B = [{ u: 0, pos: [0.5, 1.5, 1.6], look: [0.55, 1.55, -2.4], fov: 50 }, { u: 1, pos: [0.48, 1.5, 1.35], look: [0.55, 1.55, -2.4], fov: 49 }];
// viewpoint: camera on the deck, Arka at the railing, crater lakes below behind him
const RAIL = [{ u: 0, pos: [X + 0.45, 2.3, 1.9], look: [X - 0.1, 0.2, -8], fov: 56 }, { u: 1, pos: [X + 0.4, 2.25, 1.6], look: [X - 0.1, 0.2, -8], fov: 55 }];
const shots = [
  // 1 hook (frame 0): cartoon 5000 note with the three-lake picture, lakes change colour; Arka curious holding the note
  { f0: 0, light: 'markas', dof: { cinf: 8 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, { ...POSE.penasaran, L: 'hold', propL: billHand(PA), R: 'point', propR: torchHand(-0.5, 1), look: [0.3, -0.5] }, { x: -0.1 })],
    hud: (lf, f) => { const c = billCols(f); return [D(f, 'bc' + c.join('') + ph(f), billCard(c, ph(f)), -9, { y: 0.42, s: 0.92 }),
      hudText(f, 'DANAU GANTI WARNA?', -9, 122, 0.9, { size: 88, col: '#ffe81a' }), hudText(f, 'DULU DI UANG 5000', 125, 207, 0.9, { size: 84, col: '#ffffff' })]; } },
  // 2 "Namanya Kelimutu, di puncak gunung di Kabupaten Ende, Flores." misty summit; Arka walks the deck; map with pin
  { f0: 207, flash: true, light: 'kawah', dof: { cinf: 4 }, world: () => KW(PA), cam: [{ u: 0, pos: [X + 0.6, 1.5, 2.8], look: [X - 0.3, 1.0, -4], fov: 52 }, { u: 1, pos: [X + 0.5, 1.48, 2.5], look: [X, 1.0, -4], fov: 51 }],
    actors: (lf, f) => { const w = walk(f, 207, 0.42, 0.36); return [arkK(f, { expr: 'curious', L: 'walk', R: 'point', propR: torchHand(-0.3, 0.6), step: w.phase, look: [0.6, -0.1] }, { x: -1.6 + Math.min(w.dist, 1.55), z: -1.0 })]; },
    hud: (lf, f) => [D(f, 'mp' + er(f, 222, 310), mapCard(er(f, 222, 310)), 210, { y: 0.44, s: 0.86 }), hudText(f, 'KELIMUTU, FLORES', 219, 330, 0.92, { size: 84, col: '#ffe81a' })] },
  // 3a "Aku selidiki. Isinya tiga danau kawah, bersebelahan di gunung yang sama." crane up to the aerial view of the three lakes
  { f0: 330, light: 'kawah', world: () => KW(PA),
    cam: [{ f: 0, pos: [X + 0.4, 1.9, 2.2], look: [X, 0.6, -8], fov: 55 }, { f: 22, pos: [X + 0.4, 2.0, 2.2], look: [X, 0.4, -8], fov: 55 },
      { f: 75, pos: [X + 3, 30, 16], look: [X + 0.5, -8, -46], fov: 58 }, { f: 129, pos: [X + 3.4, 31, 14.5], look: [X + 0.5, -8, -47], fov: 57 }],
    actors: (lf, f) => [arkK(f, f < 352 ? { ...POSE.penasaran, R: 'point', propR: torchHand(-0.4, 0.5) } : { expr: 'shock', L: 'shock', R: 'shock', tuft: 1, look: [0, 0.4] }, { z: -1.2 })],
    hud: (lf, f) => [hudText(f, 'AKU SELIDIKI', 332, 365, 0.86, { size: 100, col: '#ffffff' }), hudText(f, '3 DANAU KAWAH', 376, 459, 0.86, { size: 110, col: '#ffe81a' })] },
  // 3b "Tapi warnanya bisa berbeda satu sama lain, dan dari tahun ke tahun warnanya berganti." Arka at the railing; calendar flips, lakes change
  { f0: 459, flash: true, light: 'kawah', dof: { cinf: 3 }, world: (lf, f) => KW(mixC(PA, PB, er(f, 570, 600))), cam: RAIL,
    actors: (lf, f) => [arkK(f, f < 541 ? { ...POSE.kaget, tuft: 1, look: [0.3, 0.3] } : { ...POSE.menjelaskan, look: [0.3, -0.4] })],
    hud: (lf, f) => [hudText(f, '1 GUNUNG, 3 WARNA', 462, 541, 0.86, { size: 90, col: '#ffe81a' }),
      f >= 541 ? D(f, 'yc' + er(f, 566, 596), yearCard(er(f, 566, 596), mixC(PA, PB, er(f, 570, 600))), 541, { y: 0.44, s: 0.84 }) : null, hudText(f, 'TAHUN KE TAHUN', 546, 624, 0.92, { size: 90, col: '#ffffff' })] },
  // 4 "Peneliti yang mengukur airnya menemukan petunjuk: oksigen. ... hijau. ... merah tua sampai hitam." test tubes
  { f0: 624, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, f < 698 ? POSE.mencatat : f < 872 ? { ...POSE.menjelaskan, look: [0.3, -0.5] } : { ...POSE.kaget, tuft: 1, look: [0.3, -0.5] }, { x: -0.1 })],
    hud: (lf, f) => [hudText(f, 'AIRNYA DIUKUR', 626, 698, 0.86, { size: 100, col: '#ffffff' }), hudText(f, 'PETUNJUK: OKSIGEN', 698, 903, 0.92, { size: 84, col: '#ffe81a' }),
      f >= 728 ? D(f, 'tb' + er(f, 735, 752) + '_' + er(f, 803, 820) + '_' + er(f, 845, 885) + '_' + ph(f, 60), tubesCard(er(f, 735, 752), er(f, 803, 820), er(f, 845, 885), ph(f, 60)), 728, { y: 0.4, s: 0.88 }) : null] },
  // 5 "Tapi Badan Geologi bilang, pemicu perubahannya belum diketahui pasti. Bisa air hujan, suhu, atau gas dari dalam gunung."
  { f0: 903, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW, cam: CAM_B,
    actors: (lf, f) => [arkM(f, f < 974 ? { ...POSE.penasaran, R: 'point', look: [0.5, -0.3] } : { expr: 'worry', L: 'hip', R: 'head', look: [0.4, -0.3] }, { x: 0.25, z: -1.25 })],
    hud: (lf, f) => { const ks = er(f, 974, 994), k1 = er(f, 1028, 1042), k2 = er(f, 1047, 1060), k3 = er(f, 1080, 1094), p = ph(f, 60);
      return [D(f, 'sc' + ks + '_' + k1 + '_' + k2 + '_' + k3 + '_' + p, suspectsCard(ks, k1, k2, k3, p), 906, { x: 0.1, y: 0.4, s: 0.88 }),
        hudText(f, 'KATA BADAN GEOLOGI', 906, 974, 0.9, { size: 80, col: '#ffffff' }), hudText(f, 'BELUM DIKETAHUI PASTI', 974, 1134, 0.9, { size: 76, col: '#ffe81a' })]; } },
  // 6 "Kalau kamu ke sana besok, warnanya kira-kira apa?" railing, lakes cycle colours slowly behind Arka
  { f0: 1134, flash: true, light: 'kawah', dof: { cinf: 3 },
    world: (lf, f) => { const t1 = er(f, 1150, 1176), t2 = er(f, 1188, 1214); return KW(t2 > 0 ? mixC(PB, PC, t2) : mixC(PA, PB, t1)); },
    cam: [{ u: 0, pos: [X + 0.4, 2.1, 1.5], look: [X - 0.1, 0.4, -8], fov: 54 }, { u: 1, pos: [X + 0.35, 2.05, 1.25], look: [X - 0.1, 0.4, -8], fov: 53 }],
    actors: (lf, f) => [arkK(f, f < 1174 ? { expr: 'smile', L: 'hip', R: 'point', look: [0, 0] } : { expr: 'curious', L: 'hip', R: 'chin', look: [0, 0] })],
    hud: (lf, f) => [hudText(f, 'KAMU KE SANA?', 1136, 1174, 0.86, { size: 100, col: '#ffffff' }), hudText(f, 'WARNANYA APA?', 1174, 1222, 0.86, { size: 110, col: '#ffe81a' })] },
  // 7 "Follow Brainova, untuk cerita menarik lainnya." back to the note (loop to frame 0) + logo
  { f0: 1222, flash: true, light: 'markas', dof: { cinf: 8 }, world: () => MKW, cam: CAM_M,
    actors: (lf, f) => [arkM(f, { expr: 'grin', L: 'hold', propL: billHand(PA), R: 'thumb', look: [0, 0] }, { x: -0.1 })],
    hud: (lf, f) => [D(f, 'bcE' + ph(f), billCard(PA, ph(f), true), 1224, { y: 0.42, s: 0.92 }), hudText(f, 'FOLLOW BRAINOVA', 1224, 0, 0.9, { size: 96, col: '#ffe81a' }),
      D(f, 'logo', (g, dw) => logo(g, dw), 1232, { y: 0.12, s: 0.22, asp: 1.3 })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
