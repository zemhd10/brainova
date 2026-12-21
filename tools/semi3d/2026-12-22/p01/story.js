// Awan di Atas Rumahmu Beratnya Setengah Juta Kilo? (54.58 s, 1638 f). Brainova × Arka. World: world_awan.js (markas + atap rumah siang AW).
import { build, ch, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, notebookOpen, pencilHand, notebookHand } from './arka.js';
import { scaleCard, cubeCard, kmCard, mathCard, dropsCard, updraftCard, layerCard, mergeCard } from './props_awan.js';
import { AW, CLOUD } from './world.js';
const TOTAL = 1638;
LIGHTS.siang = { sky: '#dff0ff', ground: '#8a9a70', hemi: 1.2, sun: '#fff4dc', sunI: 1.7, az: 50, el: 55, fog: '#cfe4f6', fogNear: 90, fogFar: 700, skyTop: '#3f8ee0', skyHor: '#cfe8fa', sat: 1.1, vig: 0.18, shadowExt: 10 };
LIGHTS.mendung = { sky: '#c8d0dc', ground: '#5a6470', hemi: 1.05, sun: '#e0e6ee', sunI: 0.6, az: 50, el: 60, fog: '#a8b4c4', fogNear: 40, fogFar: 380, skyTop: '#6a7a90', skyHor: '#aab6c6', sat: 0.95, vig: 0.26, shadowExt: 10 };
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 90) => q((f / per) % 1, 2);
const AX = AW[0];
const SKY = { zone: 'langit' };
const arkA = (f, ps, o = {}) => arka(f, AX + (o.x ?? 0), o.z ?? -0.6, ps, o);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.42, o.s || 0.9, o.asp || 1.0, { noPop: o.noPop });
const LOOKUP = [0.2, -0.7];
// cameras (zone langit): low behind-front camera, cloud above the rooftops
const CAM_HOOK = [{ u: 0, pos: [AX + 0.3, 1.1, 2.7], look: [AX + 0.1, 3.4, -12], fov: 54 }, { u: 1, pos: [AX + 0.28, 1.1, 2.45], look: [AX + 0.1, 3.4, -12], fov: 53 }];
const CAM_MID = [{ u: 0, pos: [AX + 0.25, 1.35, 2.2], look: [AX + 0.05, 2.4, -8], fov: 48 }, { u: 1, pos: [AX + 0.22, 1.35, 1.95], look: [AX + 0.05, 2.4, -8], fov: 47 }];
const CAM_CU = [{ u: 0, pos: [AX + 0.12, 1.45, 1.6], look: [AX + 0.05, 1.8, -6], fov: 44 }, { u: 1, pos: [AX + 0.1, 1.45, 1.4], look: [AX + 0.05, 1.8, -6], fov: 43 }];
const CAM_WIDE = [{ u: 0, pos: [AX + 0.8, 1.2, 3.2], look: [AX, 9, -30], fov: 56 }, { u: 1, pos: [AX + 1.4, 1.0, 5.2], look: [AX, 12, -30], fov: 62 }];
const CAM_HUD = [{ u: 0, pos: [AX + 0.15, 1.25, 2.3], look: [AX + 0.0, 1.6, -6], fov: 50 }, { u: 1, pos: [AX + 0.12, 1.25, 2.1], look: [AX + 0.0, 1.6, -6], fov: 49 }];
const CAM_M = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }];
const scaleK = (f) => q(0.08 + 0.92 * M.back(ramp(f, 66, 100)), 2);
const shots = [
  // 1 hook (frame 0): cloud over the rooftops, hanging scale, Arka shocked from "beratnya"
  { f0: 0, light: 'siang', world: () => SKY, cam: CAM_HOOK,
    actors: (lf, f) => [arkA(f, f < 60 ? { ...POSE.penasaran, R: 'up', look: LOOKUP } : { ...POSE.kaget, tuft: 1, look: LOOKUP }, { x: 0 })],
    hud: (lf, f) => [D(f, 'sc' + scaleK(f) + '_' + ph(f, 120), scaleCard(scaleK(f), ph(f, 120)), -9, { x: 0.28, y: 0.12, s: 0.62, asp: 0.75, noPop: true }),
      hudText(f, 'SETENGAH\nJUTA KILO?', -9, 143, 0.8, { size: 110, col: '#ffe81a' })] },
  // 2 "Aku nggak percaya. Jadi aku hitung sendiri."
  { f0: 143, flash: true, light: 'siang', lift: 0.32, world: () => SKY, cam: CAM_CU,
    actors: (lf, f) => [arkA(f, f < 187 ? { ...POSE.datar, expr: 'skeptic' } : { ...POSE.mencatat }, { x: 0 })],
    hud: (lf, f) => [hudText(f, 'NGGAK PERCAYA!', 146, 187, 0.82, { size: 100, col: '#ffffff' }), hudText(f, 'AKU HITUNG\nSENDIRI', 190, 286, 0.8, { size: 110, col: '#ffe81a' })] },
  // 3 "Menurut badan survei geologi Amerika, satu meter kubik awan kumulus berisi kira-kira setengah gram air."
  { f0: 286, flash: true, light: 'siang', world: () => SKY, cam: CAM_HUD,
    actors: (lf, f) => [arkA(f, f < 440 ? { ...POSE.mencatat } : { ...POSE.penasaran, R: 'up', look: [0.3, -0.5] }, { x: 0 })],
    hud: (lf, f) => [D(f, 'cc' + er(f, 445, 470) + '_' + ph(f), cubeCard(er(f, 445, 470), ph(f)), 290, { y: 0.4, s: 0.95 }),
      hudText(f, '1 m³ = ½ GRAM AIR', 455, 509, 0.9, { size: 84, col: '#ffe81a' })] },
  // 4a "Kecil, kan?" Arka shrugs
  { f0: 509, flash: true, light: 'siang', lift: 0.32, world: () => SKY, cam: CAM_CU,
    actors: (lf, f) => [arkA(f, { expr: 'smile', L: 'shrug', R: 'shrug', look: [0, 0] }, { x: 0 })],
    hud: (lf, f) => [hudText(f, 'KECIL, KAN?', 511, 545, 0.82, { size: 110, col: '#ffffff' })] },
  // 4b "Tapi awan setinggi dan selebar satu kilometer, isinya satu miliar meter kubik." camera pulls back, the cube grows around the cloud
  { f0: 545, light: 'siang', world: (lf, f) => ({ ...SKY, cube: { s: q(2 + 58 * M.smooth(ramp(f, 560, 640)), 1), a: 1, at: f < 560 ? [AX - 0.3, 2.4, -3.2] : undefined } }), cam: CAM_WIDE,
    actors: (lf, f) => [arkA(f, { ...POSE.penasaran, R: 'up', look: LOOKUP }, { x: 0.2, z: -0.3 })],
    hud: (lf, f) => [D(f, 'km' + er(f, 560, 620) + '_' + ph(f), kmCard(er(f, 560, 620), ph(f)), 548, { x: 0.3, y: 0.62, s: 0.5 }), hudText(f, '1 MILIAR m³', 630, 703, 0.88, { size: 110, col: '#ffe81a' })] },
  // 5 "Hasilnya, sekitar lima ratus ribu kilo air, melayang di atas kepalamu." notebook math
  { f0: 703, flash: true, light: 'siang', world: () => SKY, cam: CAM_HUD,
    actors: (lf, f) => [arkA(f, f < 790 ? { ...POSE.menjelaskan, look: [0.2, -0.3] } : { ...POSE.menjelaskan, R: 'up', look: LOOKUP }, { x: 0 })],
    hud: (lf, f) => { const k = q(0.34 * er(f, 706, 722) + 0.33 * er(f, 724, 744) + 0.33 * er(f, 748, 770), 2);
      return [D(f, 'mc' + k + '_' + ph(f), mathCard(k, ph(f)), 706, { y: 0.4, s: 0.95 }), hudText(f, '±500.000 KG', 760, 854, 0.9, { size: 110, col: '#ffe81a' })]; } },
  // 6 "Terus, kenapa nggak jatuh?" Arka turns to camera, curious; calm cloud behind
  { f0: 854, flash: true, light: 'siang', lift: 0.12, world: () => SKY, cam: CAM_MID,
    actors: (lf, f) => [arkA(f, { ...POSE.penasaran, R: 'chin', look: [0, 0] }, { x: 0 })],
    hud: (lf, f) => [hudText(f, 'KENAPA\nNGGAK JATUH?', 868, 924, 0.8, { size: 110, col: '#ffe81a' })] },
  // 7a "Airnya terpecah jadi tetes yang sekitar sejuta kali lebih kecil dari tetes hujan."
  { f0: 924, flash: true, light: 'siang', world: () => SKY, cam: CAM_HUD,
    actors: (lf, f) => [arkA(f, f < 1000 ? { ...POSE.menjelaskan } : { ...POSE.kaget, tuft: 1, look: [0.3, -0.5] }, { x: 0 })],
    hud: (lf, f) => [D(f, 'dc' + er(f, 940, 1040) + '_' + ph(f), dropsCard(er(f, 940, 1040), ph(f)), 927, { y: 0.4, s: 0.95 }), hudText(f, 'SEJUTA KALI\nLEBIH KECIL', 1000, 1081, 0.88, { size: 90, col: '#ffe81a' })] },
  // 7b "Saking kecilnya, jatuhnya pelan sekali, dan udara hangat yang naik terus menahannya."
  { f0: 1081, flash: true, light: 'siang', world: () => SKY, cam: CAM_HUD,
    actors: (lf, f) => [arkA(f, f < 1175 ? { ...POSE.mencatat } : { ...POSE.menjelaskan, R: 'up', look: [0.3, -0.5] }, { x: 0 })],
    hud: (lf, f) => [D(f, 'ud' + er(f, 1175, 1200) + '_' + ph(f, 60), updraftCard(er(f, 1175, 1200), ph(f, 60)), 1084, { y: 0.4, s: 0.95 }),
      hudText(f, 'PELAN SEKALI', 1127, 1175, 0.9, { size: 100, col: '#ffffff' }), hudText(f, 'UDARA HANGAT NAIK', 1185, 1255, 0.9, { size: 84, col: '#ffe81a' })] },
  // 8 "Udara di dalam awan juga lebih ringan dari udara kering di bawahnya."
  { f0: 1255, flash: true, light: 'siang', world: () => SKY, cam: CAM_HUD,
    actors: (lf, f) => [arkA(f, { ...POSE.mencatat }, { x: 0 })],
    hud: (lf, f) => [D(f, 'lc' + er(f, 1290, 1320) + '_' + ph(f), layerCard(er(f, 1290, 1320), ph(f)), 1258, { y: 0.4, s: 0.95 }), hudText(f, 'LEBIH RINGAN', 1300, 1380, 0.9, { size: 110, col: '#ffe81a' })] },
  // 9a "Awan baru jatuh kalau tetesnya bergabung dan jadi berat."
  { f0: 1380, flash: true, light: 'mendung', world: () => ({ ...SKY, cloudCol: '#c8ced8', cloudCol2: '#a8b0bc' }), cam: CAM_HUD,
    actors: (lf, f) => [arkA(f, { ...POSE.penasaran, R: 'up', look: [0.3, -0.5] }, { x: 0 })],
    hud: (lf, f) => [D(f, 'mg' + er(f, 1385, 1470) + '_' + ph(f), mergeCard(er(f, 1385, 1470), ph(f)), 1383, { y: 0.4, s: 0.95 })] },
  // 9b "Itulah hujan." rain on the rooftop, Arka laughing
  { f0: 1470, flash: true, light: 'mendung', lift: 0.15, world: () => ({ ...SKY, cloudCol: '#b8c0cc', cloudCol2: '#98a2b0', rain: 1, rainBand: [-7, -1.4] }), cam: CAM_MID,
    actors: (lf, f) => [arkA(f, { ...POSE.tertawa }, { x: 0 })],
    hud: (lf, f) => [hudText(f, 'ITULAH HUJAN', 1487, 1534, 0.84, { size: 120, col: '#ffe81a' })] },
  // 10 loop: cloud over the rooftops again (no scale), Arka points to the sky; logo
  { f0: 1534, flash: true, light: 'siang', world: () => SKY, cam: CAM_HOOK,
    actors: (lf, f) => [arkA(f, f < 1600 ? { ...POSE.menjelaskan, R: 'up', look: LOOKUP } : { ...POSE.menjelaskan, look: [0, 0] }, { x: 0 })],
    hud: (lf, f) => [hudText(f, 'AWANMU\nHARI INI?', 1537, 1610, 0.8, { size: 110, col: '#ffe81a' }),
      hudText(f, 'FOLLOW BRAINOVA', 1610, 0, 0.84, { size: 100, col: '#ffe81a' }), D(f, 'logo', (g, dw) => logo(g, dw), 1612, { y: 0.55, s: 0.36, asp: 1.3 })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
