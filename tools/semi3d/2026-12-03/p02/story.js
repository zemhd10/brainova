// Jaring Bapak – Part 2 (64.53 s, 1936 f). World: world_pantai.js (LOCKED, same as part 1)
import { build, ch, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard } from './props_bv.js';
import { followLogo } from './props_patok.js';
import { sandalHand, ankletHand, netHand, watchBack, kling } from './props_jaring.js';
const TOTAL = 1936;
const FY = 2.1, TX = -4.0, TZ = -6.9;
LIGHTS.pagi = { sky: '#c8d0dc', ground: '#6a6a70', hemi: 1.15, sun: '#f0e6d8', sunI: 0.9, az: 80, el: 22, fog: '#b8c0cc', fogNear: 30, fogFar: 220, skyTop: '#7a8aa8', skyHor: '#d8d4d0', waterDeep: '#3a5a72', waterShal: '#6a8aa0', glint: '#e0e8f0', sat: 0.95, vig: 0.25, shadowExt: 12 };
LIGHTS.malam = { sky: '#7a88c0', ground: '#2a2a40', hemi: 0.8, sun: '#a8b8ff', sunI: 0.6, az: 100, el: 40, fog: '#141a38', fogNear: 15, fogFar: 140, skyTop: '#050820', skyHor: '#1e2a58', stars: 1, waterDeep: '#0e1e3a', waterShal: '#2a4a78', glint: '#5a7ab8', sat: 1.0, vig: 0.4, shadowExt: 14 };
LIGHTS.kolong = { sky: '#6a6a90', ground: '#2a2420', hemi: 0.55, sun: '#8a9aff', sunI: 0.25, az: 100, el: 40, fog: '#120e18', fogNear: 8, fogFar: 40, skyTop: '#050820', skyHor: '#1e2a58', stars: 1, waterDeep: '#0e1e3a', waterShal: '#2a4a78', glint: '#c8d8ff', sat: 1.0, vig: 0.42 };
LIGHTS.kamar = { sky: '#8a8ab8', ground: '#3a2a2a', hemi: 0.6, sun: '#8a9aff', sunI: 0.2, az: 100, el: 40, fog: '#1a1428', fogNear: 10, fogFar: 40, skyTop: '#03051a', skyHor: '#151c44', stars: 1, sat: 0.95, vig: 0.4, gain: '#e6eaff' };
LIGHTS.siang = { sky: '#dff0ff', ground: '#8a7a5a', hemi: 1.25, sun: '#fff4dc', sunI: 1.8, az: 60, el: 50, fog: '#cfe4f2', fogNear: 50, fogFar: 300, skyTop: '#4d93dc', skyHor: '#d8ecf8', waterDeep: '#1f6f96', waterShal: '#4fb0c8', glint: '#f0faff', sat: 1.12, vig: 0.18, shadowExt: 12 };
LIGHTS.subuh = { sky: '#d8c8d8', ground: '#5a5060', hemi: 1.0, sun: '#ffc8a0', sunI: 0.9, az: 95, el: 8, fog: '#c8b0c0', fogNear: 30, fogFar: 240, skyTop: '#5a6a9a', skyHor: '#f0c0a8', waterDeep: '#3a4a6a', waterShal: '#a08aa0', glint: '#ffe0d0', sat: 1.0, vig: 0.26, shadowExt: 14 };
const fajri = (f, x, y, z, ps = {}, o = {}) => ch('fajri', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.62, seed: 5, ...o });
const darsa = (f, x, y, z, ps = {}, o = {}) => ch('darsa', f, x, y, z, { expr: 'frown', ...ps }, { s: 0.75, seed: 8, ...o });
const sea = { night: true };
const lying = (f, ps) => ({ ...fajri(f, -5.9, FY + 0.1, -6.45, ps), face: [-Math.PI / 2, 0, 0], shadow: false, blobOn: false });
const PILLOW_ANK = [-5.6, FY + 0.075, -8.05];
const ankArc = (k) => [lerp(-1.35, -0.2, k), 1.15 + Math.sin(k * Math.PI) * 2.6 - k * 1.15, lerp(3.5, 16, k)];
const shots = [
  // 1 hook: knee-deep in the night sea
  { f0: 0, light: 'malam', dof: { cinf: 3 }, world: () => sea,
    cam: [{ u: 0, pos: [1.4, 0.95, 11.6], look: [0.5, 0.55, 8.5], fov: 42 }, { u: 1, pos: [1.3, 0.92, 11.0], look: [0.5, 0.55, 8.5], fov: 40 }],
    actors: (lf, f) => [fajri(f, 0.5, -0.27, 8.5, { expr: 'scared', look: [0, 0.6], L: 'hold', propL: sandalHand(0) })],
    hud: (lf, f) => [hudText(f, '3 MALAM', 6, 60, 0.72, { size: 140 })] },
  // 1b flash memory: the wet sandal in the net
  { f0: 60, light: 'pagi', flash: true, dof: { cinf: 5 }, world: () => ({ netSandal: true }),
    cam: [{ u: 0, pos: [2.75, 1.5, 3.7], look: [2.95, 0.82, 2.15], fov: 40 }, { u: 1, pos: [2.8, 1.42, 3.45], look: [2.95, 0.84, 2.15], fov: 38 }],
    hud: (lf, f) => [hudText(f, 'DIJEMPUT LAUT', 62, 141, 0.72, { size: 120, col: '#bfe6ff' })] },
  // 2 second night, wide: the sea already took me to the knees
  { f0: 141, light: 'malam', flash: true, dof: { cinf: 0 }, world: () => sea,
    cam: [{ u: 0, pos: [2.8, 2.7, 17.5], look: [-1.0, 1.3, 2.0], fov: 46 }, { u: 1, pos: [2.6, 2.6, 16.6], look: [-1.0, 1.3, 2.0], fov: 44 }],
    actors: (lf, f) => [fajri(f, 0.5, -0.27, 8.5, { expr: 'scared' })],
    hud: (lf, f) => [hudText(f, 'MALAM KEDUA', 146, 0, 0.72, { size: 125, col: '#ffffff' })] },
  // 3 Bapak drags me home
  { f0: 237, light: 'malam', dof: { cinf: 2 }, world: () => sea,
    cam: [{ u: 0, pos: [2.9, 1.25, 11.2], look: [0.8, 0.7, 7.9], fov: 44 }, { u: 1, pos: [2.8, 1.25, 10.4], look: [0.8, 0.7, 7.2], fov: 44 }],
    actors: (lf, f) => { const k = M.smooth(ramp(lf, 0, 44)); return [darsa(f, 1.1, -0.33, lerp(8.1, 7.0, k), { expr: 'scared', R: 'reach', step: lf / 30 }), fajri(f, 0.6, -0.27, lerp(8.5, 7.4, k), { expr: 'scared', step: lf / 28 })]; } },
  // 3b black sand on the wooden floor
  { f0: 281, light: 'kamar', dof: { cinf: 9 }, world: () => ({ blackSand: true, room: true, night: true }),
    cam: [{ u: 0, pos: [-3.05, FY + 0.65, -4.2], look: [-3.4, FY + 0.12, -5.05], fov: 40 }, { u: 1, pos: [-3.1, FY + 0.6, -4.35], look: [-3.4, FY + 0.12, -5.05], fov: 38 }],
    actors: (lf, f) => [fajri(f, -3.4, FY, -5.2, { expr: 'worry' })],
    hud: (lf, f) => [hudText(f, 'PASIR HITAM', 290, 0, 0.72, { size: 125, col: '#ffffff' })] },
  // 4 can't sleep: why my sandal? why me?
  { f0: 344, light: 'kamar', dof: { cinf: 0 }, world: () => ({ room: true, night: true }),
    cam: [{ u: 0, pos: [-5.4, FY + 1.3, -6.85], look: [-5.9, FY + 0.1, -7.6], fov: 46 }, { u: 1, pos: [-5.5, FY + 1.15, -7.05], look: [-5.9, FY + 0.1, -7.62], fov: 42 }],
    actors: (lf, f) => [lying(f, { expr: 'worry', look: [0.2, -0.4] })],
    hud: (lf, f) => [hudText(f, 'KENAPA\nSANDALKU?', 383, 424, 0.72, { size: 120, col: '#ffffff' }), hudText(f, 'KENAPA AKU?', 424, 0, 0.72, { size: 130 })] },
  // 5 flashback, bright day: picking up a silver anklet from the sand
  { f0: 479, light: 'siang', flash: true, dof: { cinf: 3 }, world: (lf) => ({ anklet: lf < 82 ? [0.45, 0.11, 3.3] : null }),
    cam: [{ u: 0, pos: [0.9, 1.25, 5.6], look: [0.4, 0.75, 3.1], fov: 42 }, { u: 1, pos: [0.85, 1.2, 5.2], look: [0.4, 0.75, 3.1], fov: 40 }],
    actors: (lf, f) => [fajri(f, 0.25, 0.05, 2.85, { expr: lf > 82 ? 'smile' : 'neutral', look: [0.3, 0.7], L: lf > 60 && lf < 82 ? 'reach' : lf >= 82 ? 'hold' : 'hang', propL: lf >= 82 ? ankletHand : undefined })],
    hud: (lf, f) => [hudText(f, 'SEMINGGU LALU', 514, 0, 0.72, { size: 115, col: '#ffffff' })] },
  // 5b close: silver anklet with a tiny bell
  { f0: 605, light: 'siang', dof: { cinf: 10 }, world: () => ({ anklet: [0.45, 0.11, 3.3], ankSpin: 0 }),
    cam: [{ u: 0, pos: [0.62, 0.32, 3.6], look: [0.45, 0.11, 3.3], fov: 36 }, { u: 1, pos: [0.56, 0.28, 3.52], look: [0.45, 0.11, 3.3], fov: 34 }],
    hud: (lf, f) => [hudText(f, 'GELANG PERAK', 610, 0, 0.72, { size: 125, col: '#ffffff' })] },
  // 5c hidden under the pillow
  { f0: 702, light: 'siang', dof: { cinf: 8 }, world: () => ({ anklet: PILLOW_ANK }),
    cam: [{ u: 0, pos: [-5.2, FY + 0.6, -7.45], look: [-5.75, FY + 0.08, -8.0], fov: 40 }, { u: 1, pos: [-5.28, FY + 0.55, -7.55], look: [-5.75, FY + 0.08, -8.0], fov: 38 }],
    hud: (lf, f) => [hudText(f, 'DI BAWAH BANTAL', 705, 0, 0.72, { size: 115, col: '#ffffff' })] },
  // 6 third night: the bell rings by itself
  { f0: 761, light: 'kamar', dof: { cinf: 8 }, world: () => ({ room: true, night: true, anklet: PILLOW_ANK, ring: 1 }),
    cam: [{ u: 0, pos: [-5.25, FY + 0.5, -7.5], look: [-5.7, FY + 0.08, -8.03], fov: 38 }, { u: 1, pos: [-5.35, FY + 0.42, -7.65], look: [-5.68, FY + 0.08, -8.03], fov: 34 }],
    hud: (lf, f) => [hudText(f, 'MALAM KETIGA', 765, 0, 0.72, { size: 125, col: '#ffffff' }), f >= 840 && f < 920 ? hudCard(f, 'kl' + q((f % 45) / 45, 2), (g, dw) => kling(g, dw, (f % 45) / 45), 840, 920, 0, 0.1, 0.7, 1, { noPop: true }) : null,
      hudText(f, 'KLING… KLING…', 847, 920, 0.48, { size: 120, col: '#dff2ff' })] },
  // 6b a thin sound line flows out the window toward the sea
  { f0: 920, light: 'kamar', dof: { cinf: 0 }, world: (lf) => ({ room: true, night: true, anklet: PILLOW_ANK, ring: 1, soundLine: M.smooth(ramp(lf, 0, 60)) }),
    cam: [{ u: 0, pos: [-6.9, FY + 1.5, -8.7], look: [-5.6, FY + 0.7, -6.3], fov: 50 }, { u: 1, pos: [-6.85, FY + 1.45, -8.6], look: [-5.4, FY + 0.8, -5.8], fov: 50 }],
    hud: (lf, f) => [hudText(f, 'DARI ARAH LAUT', 925, 0, 0.72, { size: 115, col: '#bfe6ff' })] },
  // 7 running to the beach while Bapak sleeps in his chair
  { f0: 994, light: 'malam', dof: { cinf: 0 }, world: () => ({ ...sea, houseLit: true }),
    cam: [{ u: 0, pos: [0.8, 1.6, 4.6], look: [-4.0, 1.8, -4.8], fov: 46 }, { u: 1, pos: [1.2, 1.5, 5.0], look: [-3.0, 1.6, -3.5], fov: 46 }],
    actors: (lf, f) => [darsa(f, -6.4, FY + 0.15, -5.15, { sit: true, expr: 'sleep', L: 'belly', R: 'belly' }), fajri(f, lerp(-2.2, 0.2, ramp(lf, 0, 83)), 0.05, lerp(-2.6, 2.6, ramp(lf, 0, 83)), { expr: 'scared', L: 'run', R: 'run', step: lf / 14 })] },
  // 8 I throw the anklet as far as I can
  { f0: 1077, light: 'malam', dof: { cinf: 0 }, world: (lf) => { const k = ramp(lf, 18, 62); return { ...sea, anklet: lf >= 18 && k < 1 ? ankArc(k) : null, ankGlow: true }; },
    cam: [{ u: 0, pos: [-0.9, 1.2, 0.8], look: [-1.6, 1.3, 6.5], fov: 46 }, { u: 1, pos: [-1.0, 1.25, 0.5], look: [-1.5, 1.6, 7.5], fov: 46 }],
    actors: (lf, f) => [fajri(f, -1.5, 0.05, 3.4, { expr: 'determined', R: lf < 18 ? 'up' : 'point', look: [0.6, 0.4] })] },
  // 9 the waves stop. Silence.
  { f0: 1153, light: 'malam', dof: { cinf: 0 }, world: (lf) => ({ ...sea, calm: lf > 6 }),
    cam: [{ u: 0, pos: [0, 1.4, 1.5], look: [-6, 6, 50], fov: 50 }, { u: 1, pos: [0, 1.35, 2.2], look: [-6, 6, 50], fov: 48 }],
    hud: (lf, f) => [hudText(f, 'SUNYI', 1202, 0, 0.72, { size: 150, col: '#ffffff' })] },
  // 10 the wet sandal dries and crumbles into sand
  { f0: 1235, light: 'malam', dof: { cinf: 7 }, world: () => ({ ...sea, calm: true }),
    cam: [{ u: 0, pos: [0.85, 0.85, 5.3], look: [0.5, 0.72, 3.3], fov: 34 }, { u: 1, pos: [0.8, 0.82, 5.0], look: [0.5, 0.7, 3.3], fov: 32 }],
    actors: (lf, f) => [fajri(f, 0.5, 0.05, 3.3, { expr: lf > 60 ? 'shock' : 'worry', L: 'hold', propL: sandalHand(M.smooth(ramp(lf, 10, 90))), look: [-0.4, 0.6] })] },
  // 11 dawn, alone: the sea doesn't take people, it collects what's owed
  { f0: 1350, light: 'subuh', dof: { cinf: 0 }, world: () => ({ calm: true }),
    cam: [{ u: 0, pos: [5.5, 2.4, 9.0], look: [0.0, 0.8, 3.0], fov: 46 }, { u: 1, pos: [5.0, 2.3, 8.2], look: [0.0, 0.8, 3.0], fov: 44 }],
    actors: (lf, f) => [fajri(f, 0.5, 0.05, 3.3, { expr: 'sad', look: [0.4, 0] })],
    hud: (lf, f) => [hudText(f, 'LAUT MENAGIH', 1403, 0, 0.72, { size: 130 })] },
  // 12 morning: I open Bapak's tin
  { f0: 1471, light: 'pagi', dof: { cinf: 4 }, world: (lf) => ({ items: 'watch', tinLid: M.smooth(ramp(lf, 30, 65)) }),
    cam: [{ u: 0, pos: [-3.35, 1.1, -4.4], look: [-4.1, 0.6, -7.0], fov: 48 }, { u: 1, pos: [-3.45, 1.0, -4.8], look: [-4.1, 0.55, -7.0], fov: 46 }],
    actors: (lf, f) => [fajri(f, -4.35, 0.05, -7.45, { expr: 'worry', L: lf > 25 ? 'reach' : 'hang', look: [0.2, 0.6] })],
    hud: (lf, f) => [hudText(f, 'PAGI ITU', 1474, 1549, 0.72, { size: 120, col: '#ffffff' })] },
  // 12b the bottom item is still wet: an old watch
  { f0: 1549, light: 'pagi', dof: { cinf: 0 }, world: () => ({ items: 'watch', tinLid: 1 }),
    cam: [{ u: 0, pos: [-4.0, 0.98, -6.72], look: [TX, 0.12, TZ], fov: 50 }, { u: 1, pos: [-4.0, 0.74, -6.78], look: [TX, 0.12, TZ - 0.01], fov: 44 }],
    hud: (lf, f) => [hudText(f, 'MASIH BASAH', 1555, 1610, 0.72, { size: 125, col: '#bfe6ff' }), hudText(f, 'JAM TANGAN TUA', 1612, 0, 0.72, { size: 115 })] },
  // 13 "DARSA"
  { f0: 1702, light: 'pagi', dof: { cinf: 12 }, world: () => ({ items: 'watch', tinLid: 1 }),
    cam: [{ u: 0, pos: [-4.0, 0.7, -6.76], look: [TX, 0.12, TZ], fov: 44 }, { u: 1, pos: [-4.0, 0.66, -6.78], look: [TX, 0.12, TZ], fov: 42 }],
    hud: (lf, f) => [hudCard(f, 'watch', (g, dw) => watchBack(g, dw, 1), 1700, 0, 0, 0.12, 1.15, 1)] },
  // 14 ask Bapak, or pretend not to know? He mends the net on the veranda.
  { f0: 1743, light: 'pagi', dof: { cinf: 3 }, world: () => ({}),
    cam: [{ u: 0, pos: [-3.2, 1.3, 0.4], look: [-5.4, 1.9, -5.0], fov: 46 }, { u: 1, pos: [-3.3, 1.3, 0.1], look: [-5.4, 1.95, -5.0], fov: 45 }],
    actors: (lf, f) => [darsa(f, -6.4, FY + 0.15, -5.15, { sit: true, expr: 'neutral', L: 'hold', propL: netHand, R: 'belly', look: [0, 0.6] }), fajri(f, -4.0, 0.05, -1.8, { expr: 'worry', look: [-0.6, 0.3] })],
    hud: (lf, f) => [hudText(f, 'TANYA\nATAU DIAM?', 1746, 1855, 0.72, { size: 125 })] },
  // 15 end card
  { f0: 1855, light: 'pagi', dof: { cinf: 4 }, world: () => ({}),
    cam: [{ u: 0, pos: [-3.8, 1.6, -1.0], look: [-5.7, 2.35, -5.0], fov: 42 }, { u: 1, pos: [-3.9, 1.6, -1.3], look: [-5.7, 2.35, -5.0], fov: 41 }],
    actors: (lf, f) => [darsa(f, -6.4, FY + 0.15, -5.15, { sit: true, expr: 'neutral', L: 'hold', propL: netHand, R: 'belly', look: [0, 0.6] })],
    hud: (lf, f) => [hudCard(f, 'follow', followLogo, 1855, 0, 0, 0.5, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
