// Bersin Gara-Gara Kena Matahari? Itu Warisan Orang Tua (49.99 s, 1500 f). Brainova × Arka. World: world_bersin.js (trotoar terik + markas).
import { build, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo, followLogo } from './props_bv.js';
import { arka, POSE, notebookOpen, notebookHand, pencilHand, torchHand, nbClosed } from './arka.js';
import { glareCard, hachih, familyCard, caseCard, crowdCard, achooCard, treeCard, nerveCard, tunnelCard } from './props_bersin.js';
import { mixHex } from './props_kelimutu.js';
import { JL } from './world.js';
const TOTAL = 1500;
LIGHTS.jalan = { sky: '#d8ecff', ground: '#c8b8a0', hemi: 1.2, sun: '#fff4dc', sunI: 2.1, az: 12, el: 66, fog: '#d8ecfa', fogNear: 45, fogFar: 260, skyTop: '#3f8fe0', skyHor: '#d4ecfa', sat: 1.1, vig: 0.18, shadowExt: 12 };
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 90) => q((f / per) % 1, 2);
const JX = JL[0];
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.42, o.s || 0.9, o.asp || 1.0, { noPop: o.noPop });
// Arka on the sidewalk: shade tint while under the canopy (cards are unlit)
const SHADE = '#a9a2b4';
const arkJ = (f, ps, o = {}) => { const z = o.z ?? 0.5; const sh = Math.max(0, Math.min(1, (-z - 0.7) / 0.5));
  return arka(f, JX + (o.x ?? 0.3), z, ps, { y: 0.12, tint: mixHex('#ffffff', SHADE, sh), ...o }); };
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
// flying notebook card (tumbling up and away during the sneeze)
const nbFly = (f, a, x0, z0) => { const u = ramp(f, a, a + 22); if (u <= 0 || u >= 1) return null; const rot = q(u * 5.5, 1);
  return card('nbF' + rot, (g, dw) => nbClosed(g, dw / 2, 500, 3.2, rot), JX + x0 + 0.5 * u, 0.12 + 1.15 + 0.9 * u - 1.4 * u * u, z0 + 0.15, 0.13, { asp: 1, fog: true }); };
// cameras
const CAM_J1 = [{ u: 0, pos: [JX + 0.05, 1.45, 4.6], look: [JX + 0.3, 1.35, -1.0], fov: 50 }, { u: 1, pos: [JX + 0.1, 1.4, 4.0], look: [JX + 0.3, 1.3, -0.4], fov: 50, ease: 'smooth' }];
const CAM_J2 = [{ u: 0, pos: [JX - 0.55, 1.45, 2.5], look: [JX + 0.3, 1.45, 0.4], fov: 46 }, { u: 1, pos: [JX - 0.5, 1.45, 2.3], look: [JX + 0.3, 1.45, 0.4], fov: 45 }];
const CAM_J7 = [{ u: 0, pos: [JX + 0.1, 1.4, 4.0], look: [JX + 0.3, 1.3, -0.4], fov: 50 }, { u: 1, pos: [JX + 0.12, 1.4, 3.6], look: [JX + 0.3, 1.32, -0.3], fov: 49 }];
const CAM_MH = [{ u: 0, pos: [0.2, 1.3, 2.4], look: [0.05, 1.7, -0.6], fov: 50 }, { u: 1, pos: [0.16, 1.3, 2.2], look: [0.05, 1.7, -0.6], fov: 49 }];
const CAM_MHD = [{ u: 0, pos: [0.15, 1.25, 2.6], look: [0.05, 1.85, -0.6], fov: 54 }, { u: 1, pos: [0.12, 1.25, 2.45], look: [0.05, 1.85, -0.6], fov: 53 }];
const CAM_MC = [{ u: 0, pos: [0.35, 1.45, 1.75], look: [0.0, 1.55, -0.6], fov: 46 }, { u: 1, pos: [0.3, 1.45, 1.6], look: [0.0, 1.55, -0.6], fov: 45 }];
// walk: from under the canopy (z -1.9) into the sun (z 0.45), frames 18..96
const WALK0 = 18, WALK1 = 96, Z0 = -1.9, Z1 = 0.45;
const walkZ = (f) => Z0 + (Z1 - Z0) * M.smooth(ramp(f, WALK0, WALK1));
const SNZ = 128; // sneeze frame ("bersin")
const shots = [
  // 1a hook: Arka steps out of the shaded arcade into the blazing sidewalk, squints, sneezes HACHIH!
  { f0: 0, light: 'jalan', world: () => ({ zone: 'jalan' }), cam: CAM_J1,
    actors: (lf, f) => { const z = walkZ(f), walking = f > WALK0 && f < WALK1; const stepPh = walking ? q((z - Z0) / 1.2, 2) : null;
      let ps; if (f < WALK0) ps = { ...POSE.penasaran, R: 'hang', L: 'hold', propL: notebookHand, look: [0.2, 0.2] };
      else if (f < 100) ps = { expr: 'neutral', L: 'walk', R: 'walk', step: stepPh, look: [0, -0.3] };
      else if (f < SNZ) ps = { expr: 'squint', L: 'hold', R: [40, -160], propL: notebookHand, tilt: -3, headTilt: 6 };
      else if (f < SNZ + 26) ps = { expr: 'sneeze', L: 'shock', R: 'chin', tilt: 9, headTilt: -8, tuft: 1 };
      else ps = { expr: 'smile', L: 'hip', R: 'chin', look: [0.2, 0], tuft: 0 };
      return [arkJ(f, ps, { z }), nbFly(f, SNZ, 0.3, z)]; },
    hud: (lf, f) => [hudText(f, 'BERSIN KENA\nMATAHARI?', -9, 120, 0.7, { size: 96, col: '#ffe81a' }), f >= 78 ? D(f, 'gl' + er(f, 78, 112) + '_' + ph(f, 180), glareCard(er(f, 78, 112), ph(f, 180)), 78, { y: 0, s: 2, asp: 0.5625, noPop: true }) : null,
      D(f, 'hc', hachih(1), SNZ - 1, { t1: 172, y: 0.55, s: 0.62, asp: 1.3 })] },
  // 1b "Hidungmu nggak salah. Kemungkinan itu warisan dari orang tuamu." closer, Arka rubs his nose and grins; two family frames float in
  { f0: 175, light: 'jalan', world: () => ({ zone: 'jalan' }), cam: CAM_J2,
    actors: (lf, f) => [arkJ(f, f < 228 ? { expr: 'smile', L: 'hip', R: 'chin', look: [-0.2, 0] } : { ...POSE.penasaran, R: 'up', look: [0.1, -0.6] }, { z: Z1 })],
    hud: (lf, f) => [D(f, 'gl1_' + ph(f, 180), glareCard(0.75, ph(f, 180)), 175, { y: 0, s: 2, asp: 0.5625, noPop: true }),
      hudText(f, 'NGGAK SALAH', 180, 228, 0.78, { size: 96, col: '#ffffff' }),
      D(f, 'fam' + er(f, 232, 262) + '_' + ph(f, 120), familyCard(er(f, 232, 262), ph(f, 120)), 232, { y: 0.5, s: 0.9, asp: 1.0 }), hudText(f, 'WARISAN?', 250, 301, 0.93, { size: 92, col: '#ffe81a' })] },
  // 2a "Aku cek. Namanya refleks bersin fotik." markas, case card on the board
  { f0: 301, flash: true, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MH,
    actors: (lf, f) => [arkM(f, f < 330 ? { ...POSE.penasaran, look: [0.2, -0.5], R: 'up' } : { ...POSE.mencatat })],
    hud: (lf, f) => [D(f, 'cs' + er(f, 322, 336), caseCard(er(f, 322, 336)), 322, { y: 0.45, s: 0.8, asp: 1.0, noPop: true })] },
  // 2b "Diperkirakan delapan belas sampai tiga puluh lima persen orang mengalaminya." crowd icons, a third light up and sneeze
  { f0: 400, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MHD,
    actors: (lf, f) => [arkM(f, { ...POSE.penasaran, R: 'up', look: [0.2, -0.6] }, { x: -0.15 })],
    hud: (lf, f) => { const k = er(f, 402, 440), lt = er(f, 445, 500); return [D(f, 'cr' + k + '_' + lt + '_' + ph(f, 120), crowdCard(k, lt, ph(f, 120)), 402, { y: 0.38, s: 1.05, asp: 0.9 }),
      hudText(f, '18–35% ORANG', 470, 533, 0.94, { size: 88, col: '#ffe81a' })]; } },
  // 3 "Para ilmuwan menamainya sindrom ACHOO, singkatan bahasa Inggris yang bunyinya mirip suara bersin." letters pop, then burst; Arka laughs
  { f0: 533, flash: true, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MHD,
    actors: (lf, f) => [arkM(f, f < 688 ? { ...POSE.menjelaskan, R: 'up', look: [0.2, -0.6] } : { ...POSE.tertawa, headTilt: q(5 * Math.sin((f - 688) / 36 * Math.PI * 2), 0) }, { x: -0.15 })],
    hud: (lf, f) => { const n = q(5 * ramp(f, 578, 615), 1), b = er(f, 684, 706); return [D(f, 'ac' + n + '_' + b + '_' + ph(f, 120), achooCard(n, b, ph(f, 120)), 540, { y: 0.38, s: 1.05, asp: 0.9 }),
      hudText(f, 'SINDROM ACHOO', 560, 723, 0.94, { size: 84, col: '#ffe81a' })]; } },
  // 4 "Sifat ini diturunkan secara dominan. Kalau salah satu orang tuamu punya, peluangmu ikut punya sekitar lima puluh persen."
  { f0: 723, flash: true, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MHD,
    actors: (lf, f) => [arkM(f, { ...POSE.menjelaskan, R: 'up', look: [0.2, -0.6] }, { x: -0.15 })],
    hud: (lf, f) => { const k1 = er(f, 728, 800), k2 = er(f, 868, 892); return [D(f, 'tr' + k1 + '_' + k2 + '_' + ph(f, 120), treeCard(k1, k2, ph(f, 120)), 726, { y: 0.38, s: 1.05, asp: 0.9 }),
      hudText(f, 'SIFAT DOMINAN', 745, 860, 0.94, { size: 84, col: '#ffffff' }), hudText(f, 'PELUANG ±50%', 870, 948, 0.94, { size: 84, col: '#ffe81a' })]; } },
  // 5a "Kenapa cahaya bisa bikin bersin? Belum ada yang tahu pasti." close on Arka, torch up, puzzled
  { f0: 948, flash: true, light: 'markas', lift: 0.18, world: () => ({ zone: 'markas' }), cam: CAM_MC,
    actors: (lf, f) => [arkM(f, f < 1008 ? { ...POSE.penasaran, R: 'reach', propR: torchHand(-0.4, 1), look: [0.4, -0.2] } : { expr: 'bored', L: 'hip', R: 'shrug', look: [0, 0] })],
    hud: (lf, f) => [hudText(f, 'KENAPA?', 955, 1008, 0.62, { size: 120, col: '#ffe81a' }), hudText(f, 'BELUM ADA\nYANG TAHU PASTI', 1010, 1052, 0.62, { size: 84, col: '#ffffff' })] },
  // 5b "Dugaan terkuat, sinyal saraf di sekitar mata dan hidung saling nyasar." transparent head diagram, spark jumps lanes, DUGAAN stamp
  { f0: 1052, flash: true, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MHD,
    actors: (lf, f) => [arkM(f, { ...POSE.penasaran, R: 'reach', propR: torchHand(-0.9, 1), look: [0.3, -0.6] }, { x: -0.15 })],
    hud: (lf, f) => { const k = er(f, 1080, 1120), sp = er(f, 1138, 1156), st = er(f, 1058, 1068); return [D(f, 'nv' + k + '_' + sp + '_' + st + '_' + ph(f, 120), nerveCard(k, sp, st, ph(f, 120)), 1054, { y: 0.38, s: 1.05, asp: 0.9 }),
      hudText(f, 'SINYAL NYASAR?', 1150, 1190, 0.94, { size: 84, col: '#ffe81a' })]; } },
  // 6a "Tapi ini bisa berbahaya." Arka shocked in the markas
  { f0: 1190, flash: true, light: 'markas', lift: 0.18, world: () => ({ zone: 'markas' }), cam: CAM_MC,
    actors: (lf, f) => [arkM(f, { ...POSE.kaget, tuft: 1 })],
    hud: (lf, f) => [hudText(f, 'BERBAHAYA!', 1194, 1236, 0.62, { size: 110, col: '#ff5a4a' })] },
  // 6b "Bayangin menyetir keluar dari terowongan, silau, lalu bersin." car leaves the tunnel, whiteout, sneeze in the passenger seat
  { f0: 1236, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MHD,
    hud: (lf, f) => { const t = q(M.smooth(ramp(f, 1240, 1376)) * 0.8 + 0.05 * ramp(f, 1240, 1376), 3), w = q(Math.max(0, er(f, 1312, 1322) * 0.85 - er(f, 1336, 1362) * 0.6), 2), sn = er(f, 1338, 1348);
      return [D(f, 'tn' + t + '_' + w + '_' + sn + '_' + ph(f, 30), tunnelCard(t, w, sn, ph(f, 30)), 1236, { y: 0.2, s: 1.6, asp: 0.66 }),
        hudText(f, 'HATI-HATI\nDI JALAN', 1348, 1383, 0.88, { size: 90, col: '#ffe81a' })]; } },
  // 7 loop: back on the blazing sidewalk, Arka holds back a sneeze and turns to the camera; logo
  { f0: 1383, flash: true, light: 'jalan', world: () => ({ zone: 'jalan' }), cam: CAM_J7,
    actors: (lf, f) => [arkJ(f, f < 1440 ? { expr: 'squint', L: 'hip', R: [40, -160], tilt: -3, headTilt: 6 } : { expr: 'smile', L: 'hip', R: 'point', look: [0, 0] }, { z: Z1 })],
    hud: (lf, f) => [D(f, 'gl2_' + ph(f, 180), glareCard(0.85, ph(f, 180)), 1383, { y: 0, s: 2, asp: 0.5625, noPop: true }),
      hudText(f, 'TULIS\nKOMENTARMU', 1409, 1500, 0.5, { size: 90, col: '#ffe81a' }), D(f, 'flogo', (g, dw) => followLogo(g, dw), 1440, { y: 0.8, s: 0.34, asp: 1.3 })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
