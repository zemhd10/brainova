// Danau Penuh Ubur-Ubur yang Nggak Nyengat, Ada di Indonesia (38.65 s, 1160 f). Brainova × Arka. World: world_kakaban.js (danau ubur-ubur + markas).
import { build, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo, followLogo } from './props_bv.js';
import { arka, POSE, notebookOpen, notebookHand, pencilHand, torchHand } from './arka.js';
import { mapCard, atolCard, payauCard, fourCard, islandCard, stingCard } from './props_kakaban.js';
import { DN, JETTY } from './world.js';
const TOTAL = 1160;
LIGHTS.danau = { sky: '#d8f0ff', ground: '#6a8a60', hemi: 1.2, sun: '#fff4dc', sunI: 1.9, az: 60, el: 58, fog: '#cfe6e4', fogNear: 45, fogFar: 220, skyTop: '#4a9ae0', skyHor: '#d6eef0', sat: 1.1, vig: 0.2, shadowExt: 12 };
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 90) => q((f / per) % 1, 2);
const DX = DN[0];
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.42, o.s || 0.9, o.asp || 1.0, { noPop: o.noPop });
// Arka floating (water at chest height), snorkel mask on; or standing on the jetty
const arkF = (f, ps, o = {}) => arka(f, DX + (o.x ?? 0), o.z ?? 0, { mask: true, ...ps }, { y: -0.74, blob: false, ...o });
const arkJ = (f, ps, o = {}) => arka(f, DX + JETTY[0] + (o.x ?? 0), JETTY[2] + (o.z ?? 0), ps, { y: JETTY[1], ...o });
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const W = (o = {}) => () => ({ zone: 'danau', ...o });
// cameras
const CAM_F = [{ u: 0, pos: [DX + 0.15, 0.55, 2.4], look: [DX, 0.3, -0.2], fov: 50 }, { u: 1, pos: [DX + 0.1, 0.55, 2.15], look: [DX, 0.3, -0.2], fov: 49 }];
const CAM_F2 = [{ u: 0, pos: [DX - 0.25, 0.6, 1.9], look: [DX - 0.05, 0.45, -0.2], fov: 46 }, { u: 1, pos: [DX - 0.22, 0.6, 1.75], look: [DX - 0.05, 0.45, -0.2], fov: 45 }];
const CAM_F6 = [{ u: 0, pos: [DX + 0.15, 0.7, 2.6], look: [DX, 0.75, -0.2], fov: 50 }, { u: 1, pos: [DX + 0.1, 0.7, 2.4], look: [DX, 0.75, -0.2], fov: 49 }];
const CAM_F8 = [{ u: 0, pos: [DX + 0.1, 0.55, 2.2], look: [DX, 0.3, -0.2], fov: 49 }, { u: 1, pos: [DX + 0.12, 0.55, 2.4], look: [DX, 0.3, -0.2], fov: 50 }];
const CAM_JW = [{ u: 0, pos: [DX + 1.5, 1.7, 4.1], look: [DX + 2.7, 2.15, 0.0], fov: 50 }, { u: 1, pos: [DX + 1.55, 1.7, 3.85], look: [DX + 2.7, 2.15, 0.0], fov: 50 }];
const CAM_JT = [{ u: 0, pos: [DX + 1.3, 1.35, 3.3], look: [DX + 2.9, 1.25, 0.2], fov: 46 }, { u: 1, pos: [DX + 1.4, 1.35, 3.05], look: [DX + 2.9, 1.25, 0.2], fov: 45 }];
const CAM_MH = [{ u: 0, pos: [0.2, 1.3, 2.4], look: [0.05, 1.7, -0.6], fov: 50 }, { u: 1, pos: [0.16, 1.3, 2.2], look: [0.05, 1.7, -0.6], fov: 49 }];
const CAM_MHD = [{ u: 0, pos: [0.15, 1.25, 2.6], look: [0.05, 1.85, -0.6], fov: 54 }, { u: 1, pos: [0.12, 1.25, 2.45], look: [0.05, 1.85, -0.6], fov: 53 }];
const shots = [
  // 1 hook: Arka floats among golden jellyfish; one rises to his hand, he startles, then smiles
  { f0: 0, light: 'danau', world: (lf, f) => ({ zone: 'danau', touch: er(f, 100, 128) }), cam: CAM_F,
    actors: (lf, f) => [arkF(f, f < 122 ? { expr: 'curious', L: 'hip', R: 'hip', look: [-0.2, 0.7] } : f < 150 ? { expr: 'shock', L: 'shock', R: 'chin', tuft: 1, look: [-0.4, 0.5] } : { expr: 'smile', L: 'hip', R: 'chin', look: [-0.3, 0.4] })],
    hud: (lf, f) => [hudText(f, 'NGGAK NYENGAT?', -9, 115, 0.74, { size: 100, col: '#ffe81a' }), hudText(f, 'TANPA SAKIT', 150, 185, 0.74, { size: 100, col: '#ffffff' })] },
  // 2 "Aku nemu tempatnya. Danau Kakaban, di Kepulauan Derawan, Berau, Kalimantan Timur." markas map, pin, zoom to the islands
  { f0: 185, flash: true, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MHD,
    actors: (lf, f) => [arkM(f, f < 250 ? { ...POSE.penasaran, R: 'up', look: [0.2, -0.6] } : { ...POSE.mencatat, look: [0.1, 0.4] }, { x: -0.15 })],
    hud: (lf, f) => { const k = er(f, 196, 226), z = er(f, 226, 258); return [D(f, 'mp' + k + '_' + z + '_' + ph(f, 120), mapCard(k, z, ph(f, 120)), 188, { y: 0.38, s: 1.05, asp: 0.9 }),
      hudText(f, 'KAKABAN, KALTIM', 262, 322, 0.94, { size: 80, col: '#ffe81a' })]; } },
  // 3 "Dulu, pulau ini adalah atol, cincin karang di laut. Tekanan geologi pelan-pelan mengangkatnya, sampai lagunanya tertutup dan air lautnya terperangkap."
  { f0: 322, flash: true, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MHD,
    actors: (lf, f) => [arkM(f, { ...POSE.menjelaskan, R: 'up', look: [0.2, -0.6] }, { x: -0.15 })],
    hud: (lf, f) => { const k1 = er(f, 326, 346), k2 = er(f, 414, 468), k3 = er(f, 478, 532); return [D(f, 'at' + k1 + '_' + k2 + '_' + k3 + '_' + ph(f, 90), atolCard(k1, k2, k3, ph(f, 90)), 324, { y: 0.38, s: 1.05, asp: 0.9 }),
      hudText(f, 'ATOL', 330, 412, 0.94, { size: 90, col: '#ffffff' }), hudText(f, 'ATOL TERANGKAT', 414, 556, 0.94, { size: 80, col: '#ffe81a' })]; } },
  // 4 "Air itu bercampur air hujan dan air tanah, jadi payau. Di dalamnya hidup empat jenis ubur-ubur." lake wide from the water, Arka on the boardwalk
  { f0: 556, flash: true, light: 'danau', world: W({ ripple: 0 }), cam: CAM_JW,
    actors: (lf, f) => [arkJ(f, { ...POSE.mencatat, look: [-0.3, 0.3] })],
    hud: (lf, f) => { const k = er(f, 560, 600), mx = er(f, 600, 632), n = q(4 * ramp(f, 652, 706), 1);
      return [f < 646 ? D(f, 'py' + k + '_' + mx + '_' + ph(f, 60), payauCard(k, mx, ph(f, 60)), 558, { y: 0.48, s: 0.86, asp: 0.9 }) : D(f, 'fj' + n + '_' + ph(f, 90), fourCard(n, ph(f, 90)), 646, { y: 0.48, s: 0.86, asp: 0.9 }),
        hudText(f, 'AIR PAYAU', 575, 646, 0.94, { size: 88, col: '#ffe81a' }), hudText(f, '4 JENIS', 660, 728, 0.94, { size: 96, col: '#ffe81a' })]; } },
  // 5 "Dan di danau tertutup itu, mereka nggak punya pemangsa alami." top view, predators bounce off; Arka nods slowly
  { f0: 728, flash: true, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MHD,
    actors: (lf, f) => [arkM(f, { expr: 'smile', L: 'hold', R: 'hang', propL: notebookHand, look: [0.2, -0.5], headTilt: q(5 * Math.sin((f - 728) / 40 * Math.PI * 2), 0) }, { x: -0.15 })],
    hud: (lf, f) => { const k = er(f, 734, 800); return [D(f, 'is' + k + '_' + ph(f, 120), islandCard(k, ph(f, 120)), 730, { y: 0.38, s: 1.05, asp: 0.9 }),
      hudText(f, 'TANPA PEMANGSA', 760, 818, 0.94, { size: 80, col: '#ffe81a' })]; } },
  // 6 "Lama-lama, sengat mereka jadi sangat lemah, sampai nggak terasa di kulit manusia." Arka floats, jelly at his hand, calm; meter drops red → green
  { f0: 818, flash: true, light: 'danau', world: W({ touch: 1 }), cam: CAM_F6,
    actors: (lf, f) => [arkF(f, f < 880 ? { expr: 'curious', L: 'hip', R: 'hip', look: [-0.4, 0.6] } : { expr: 'smile', L: 'hip', R: 'chin', look: [-0.3, 0.5] })],
    hud: (lf, f) => { const k = er(f, 830, 916); return [D(f, 'st' + k + '_' + ph(f, 60), stingCard(k, ph(f, 60)), 820, { y: 0.76, s: 0.42, asp: 0.9 }),
      hudText(f, 'SENGAT MELEMAH', 870, 931, 0.45, { size: 72, col: '#ffe81a' })]; } },
  // 7 "Jadi danau ini bukan kolam ajaib. Ini hasil ribuan generasi hidup tanpa musuh." Arka on the boardwalk closes his notebook
  { f0: 931, flash: true, light: 'danau', world: W({ ripple: 0 }), cam: CAM_JT,
    actors: (lf, f) => [arkJ(f, f < 995 ? { ...POSE.mencatat, look: [-0.3, 0.4] } : { ...POSE.menjelaskan, propL: notebookHand, L: 'hold', R: 'point', look: [-0.4, 0.3] })],
    hud: (lf, f) => [hudText(f, 'BUKAN\nKOLAM AJAIB', 936, 995, 0.74, { size: 92, col: '#ffffff' }), hudText(f, 'RIBUAN GENERASI\nTANPA MUSUH', 998, 1090, 0.74, { size: 80, col: '#ffe81a' })] },
  // 8 loop: back to the floating frame, Arka turns to camera; logo
  { f0: 1090, flash: true, light: 'danau', lift: 0.14, world: W({ touch: 0 }), cam: CAM_F8,
    actors: (lf, f) => [arkF(f, f < 1108 ? { expr: 'curious', L: 'hip', R: 'hip', look: [-0.2, 0.6] } : { expr: 'smile', L: 'hip', R: 'point', look: [0, 0] })],
    hud: (lf, f) => [hudText(f, 'BERANI?', 1094, 1160, 0.64, { size: 120, col: '#ffe81a' }), D(f, 'flogo', (g, dw) => followLogo(g, dw), 1112, { y: 0.82, s: 0.32, asp: 1.3 })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
