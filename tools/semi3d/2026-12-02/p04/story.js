// Patok yang Pulang – Part 2 (65.64 s, 1969 f). World: world_desa.js (LOCKED, same as part 1)
import { build, ch, card, ramp, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { CAST } from './chars.js';
import { hudText, hudCard } from './props_bv.js';
import { hammer, brickHand, meterBadge, followLogo } from './props_patok.js';
const TOTAL = 1969;
LIGHTS.desaDay = { sky: '#e6f2ff', ground: '#7a6a4a', hemi: 1.2, sun: '#fff1d6', sunI: 1.6, az: 60, el: 40, fog: '#d8e8f0', fogNear: 30, fogFar: 160, skyTop: '#5d9ee0', skyHor: '#e8eef0', sat: 1.08, vig: 0.22, shadowExt: 14 };
LIGHTS.desaNight = { sky: '#6a78b8', ground: '#22203a', hemi: 0.6, sun: '#8a9aff', sunI: 0.3, az: 120, el: 55, fog: '#10142e', fogNear: 10, fogFar: 60, skyTop: '#03051a', skyHor: '#151c44', stars: 1, sat: 1.0, vig: 0.4 };
LIGHTS.desaDawn = { sky: '#c8b8e0', ground: '#4a3a40', hemi: 0.85, sun: '#ffb880', sunI: 0.8, az: 80, el: 8, fog: '#9a8aa8', fogNear: 20, fogFar: 100, skyTop: '#3a4a8a', skyHor: '#ffb08a', sat: 1.0, vig: 0.32 };
LIGHTS.roomNight = { sky: '#9a8ab8', ground: '#3a2a2a', hemi: 0.75, sun: '#8a9aff', sunI: 0.2, az: 120, el: 55, fog: '#1a1428', fogNear: 10, fogFar: 40, skyTop: '#03051a', skyHor: '#151c44', stars: 1, sat: 1.0, vig: 0.36 };
LIGHTS.roomCold = { ...LIGHTS.roomNight, hemi: 0.6, sat: 0.85, gain: '#e2e6ff', vig: 0.48 };
LIGHTS.roomDay = { sky: '#fff1dc', ground: '#a08a70', hemi: 1.2, sun: '#ffe9c8', sunI: 0.6, az: 60, el: 40, fog: '#e8dcc8', fogNear: 25, fogFar: 80, skyTop: '#8ab8e8', skyHor: '#f0e8d8', sat: 1.0, vig: 0.28 };
LIGHTS.sepia = { ...LIGHTS.desaDay, sat: 0.28, gain: '#ffe0b0', lift: '#1c1008', vig: 0.42, fog: '#e8d8b8', skyTop: '#d8c8a0', skyHor: '#f0e4c8' };
const PX = -2.6, ROOM = { patokZ: -1.6, patokY: 0.15, fresh: 1, moss: false };
const young = { ...CAST.kakek, hairCol: '#2a2420', mous: '#2a2420' };
const kakek = (f, x, y, z, ps = {}, o = {}) => { const a = ch('kakek', f, x, y, z, { expr: 'sad', ...ps }, { seed: 4, ...o }); if (o.spec) a.key = 'Y' + a.key; return a; };
const sitK = (f, ps = {}) => kakek(f, 2.0, 0.18, -2.55, { sit: true, L: 'belly', R: 'belly', ...ps });
const wulan = (f, x, y, z, ps = {}, o = {}) => ch('wulan', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.62, seed: 3, ...o });
const swing = (f, f0) => { const k = 0.5 - 0.5 * Math.cos((f - f0) * Math.PI * 2 / 40); return [Math.round(lerp(40, 150, k) / 5) * 5, Math.round(lerp(-100, -150, k) / 5) * 5]; };
const badge = (f, txt, t0, t1, col) => hudCard(f, 'mb' + txt + col, (g, dw) => meterBadge(g, dw, txt, col), t0, t1, 0, 0.6, 0.5, 1.5);
const shots = [
  // 1 recap: the patok slides closer every night (3 -> 2 -> 1 m)
  { f0: 0, light: 'desaNight', dof: { cinf: 4 }, world: (lf) => ({ patokZ: lerp(2.0, 0.0, M.smooth(ramp(lf, 6, 96))), lamps: 1 }),
    cam: [{ u: 0, pos: [PX + 0.5, 1.1, 3.8], look: [PX - 0.2, 0.5, -0.2], fov: 46 }, { u: 1, pos: [PX + 0.45, 1.05, 3.3], look: [PX - 0.2, 0.5, -0.4], fov: 44 }],
    hud: (lf, f) => [f < 35 ? badge(f, '3 M', 0, 35, '#ffe81a') : f < 70 ? badge(f, '2 M', 35, 70, '#ff8a4a') : badge(f, '1 M', 70, 104, '#ff3a3a')] },
  // 1b last night it stood in Wulan's room
  { f0: 104, light: 'roomCold', dof: { cinf: 6 }, world: () => ({ ...ROOM, lamps: 1 }),
    cam: [{ u: 0, pos: [-1.15, 1.35, -3.35], look: [PX, 0.45, -1.6], fov: 44 }, { u: 1, pos: [-1.3, 1.2, -3.0], look: [PX, 0.5, -1.6], fov: 40 }],
    hud: (lf, f) => [hudText(f, '"TANAH SUMIRAH"', 146, 0, 0.7, { size: 130, col: '#ffffff' })] },
  // 2 that morning Kakek finally talks
  { f0: 224, light: 'desaDay', dof: { cinf: 4 }, world: () => ({ ...ROOM }),
    cam: [{ u: 0, pos: [2.9, 1.3, 0.6], look: [1.7, 0.95, -2.6], fov: 42 }, { u: 1, pos: [2.75, 1.28, 0.2], look: [1.7, 0.95, -2.6], fov: 40 }],
    actors: (lf, f) => [sitK(f, { expr: 'sad', look: [0, 0.4] }), wulan(f, 1.15, 0.3, -2.3, { expr: 'worry', look: [0.6, 0] })] },
  // 3 sepia: forty years ago he moved the patok five meters
  { f0: 311, light: 'sepia', dof: { cinf: 2 }, world: (lf, f) => ({ past: 1, annex: 0, patokZ: lerp(-1.6, 3.4, M.smooth(ramp(f, 357, 413))) }),
    cam: [{ f: 0, pos: [PX + 4.5, 1.5, -0.9], look: [PX, 0.6, -1.4], fov: 46 }, { f: 46, pos: [PX + 4.45, 1.5, -0.85], look: [PX, 0.6, -1.35], fov: 46 }, { f: 102, pos: [PX + 4.5, 1.5, 3.7], look: [PX, 0.6, 3.2], fov: 46 }, { f: 177, pos: [PX + 4.4, 2.5, 3.1], look: [PX - 0.3, 0.6, 3.45], fov: 46 }],
    actors: (lf, f) => { const z = lerp(-1.6, 3.4, M.smooth(ramp(f, 357, 413))); const walking = f > 357 && f < 413;
      return [kakek(f, PX - 0.05, 0, z - 0.45, { expr: 'determined', L: 'reach', step: walking ? (f - 357) / 35 : null }, { spec: young }),
        f > 427 ? ch('mbahsum', f, PX - 0.6, 0, 4.0, { expr: 'sad', look: [-0.6, 0] }, { s: 0.7, seed: 8 }) : null]; },
    hud: (lf, f) => [hudText(f, '40 TAHUN LALU', 315, 386, 0.74, { size: 120, col: '#fff2d0' }), f > 380 ? badge(f, '5 M', 380, 0, '#ffe81a') : null] },
  // 4 sepia: Mbah Sum lived alone next door
  { f0: 488, light: 'sepia', dof: { cinf: 5 }, world: () => ({ past: 1, annex: 0, patokZ: 3.4 }),
    cam: [{ u: 0, pos: [-1.0, 1.3, 13.0], look: [-2.0, 1.0, 15.9], fov: 42 }, { u: 1, pos: [-1.1, 1.3, 13.4], look: [-2.0, 1.0, 15.9], fov: 40 }],
    actors: (lf, f) => [ch('mbahsum', f, -2.0, 0.25, 15.75, { expr: 'sad', L: 'belly', R: 'belly' }, { s: 0.7, seed: 8 })],
    hud: (lf, f) => [hudText(f, 'SENDIRIAN', 492, 586, 0.74, { size: 130, col: '#fff2d0' }), hudText(f, 'TAK ADA YANG\nMEMBELA', 586, 0, 0.72, { size: 115, col: '#fff2d0' })] },
  // 5 sepia: on those five meters he built the back room
  { f0: 653, light: 'sepia', dof: { cinf: 0 }, world: (lf, f) => ({ past: 1, annex: M.smooth(ramp(f, 660, 731)), patokZ: 3.4 }),
    cam: [{ u: 0, pos: [0.9, 2.4, 5.6], look: [-2.0, 1.0, -2.2], fov: 46 }, { u: 1, pos: [0.7, 2.3, 5.0], look: [-2.0, 1.0, -2.2], fov: 44 }],
    actors: (lf, f) => [kakek(f, -0.2, 0, -0.3, { expr: 'neutral', L: swing(f, 653), propL: hammer }, { spec: young })],
    hud: (lf, f) => [hudText(f, 'KAMAR BELAKANG', 690, 0, 0.74, { size: 120, col: '#fff2d0' })] },
  // 5b now: the room where Wulan sleeps
  { f0: 742, light: 'roomNight', dof: { cinf: 0 }, world: () => ({ patokZ: 0.0, lamps: 1 }),
    cam: [{ u: 0, pos: [-2.4, 2.45, -2.1], look: [-2.85, 0.55, -3.0], fov: 46 }, { u: 1, pos: [-2.45, 2.4, -2.3], look: [-2.85, 0.55, -3.05], fov: 44 }],
    actors: (lf, f) => [{ ...wulan(f, -2.85, 0.62, -2.15, { expr: 'sleep', look: [0, -0.5] }), face: [-Math.PI / 2, 0, 0], shadow: false, blobOn: false }] },
  // 6 "It isn't chasing us. It's just going home."
  { f0: 822, lift: 0.22, light: 'desaDay', dof: { cinf: 10 }, world: () => ({ ...ROOM }),
    cam: [{ u: 0, pos: [1.2, 1.55, -0.15], look: [1.0, 1.5, -2.0], fov: 38 }, { u: 1, pos: [1.15, 1.55, -0.55], look: [1.0, 1.52, -2.0], fov: 36 }],
    actors: (lf, f) => [kakek(f, 1.0, 0.3, -2.0, { expr: 'sad', talk: (f > 824 && f < 866) || (f > 917 && f < 942) })],
    hud: (lf, f) => [hudText(f, '"DIA CUMA PULANG."', 916, 0, 0.68, { size: 120, col: '#ffffff' })] },
  // 7 all this time Wulan slept on someone else's land
  { f0: 964, light: 'roomDay', dof: { cinf: 4 }, world: () => ({ ...ROOM }),
    cam: [{ u: 0, pos: [-1.0, 1.4, -3.75], look: [-2.2, 0.65, -1.7], fov: 54 }, { u: 1, pos: [-1.05, 1.42, -3.6], look: [-2.2, 0.65, -1.7], fov: 52 }],
    actors: (lf, f) => [wulan(f, -1.58, 0.15, -1.77, { expr: 'sad', look: [-0.6, 0.5] })],
    hud: (lf, f) => [hudText(f, 'TANAH ORANG LAIN', 990, 0, 0.74, { size: 120, col: '#ffffff' })] },
  // 8 Kakek takes a hammer; that night he tears the room down, brick by brick
  { f0: 1060, light: 'desaNight', dof: { cinf: 3 }, world: (lf, f) => ({ ...ROOM, patokY: 0.15, lamps: 1, demolish: 0.55 * M.smooth(ramp(f, 1128, 1237)) }),
    cam: [{ u: 0, pos: [0.9, 1.45, 2.9], look: [-1.9, 1.1, -1.4], fov: 46 }, { u: 1, pos: [0.7, 1.5, 3.4], look: [-1.9, 1.0, -1.6], fov: 48 }],
    actors: (lf, f) => [kakek(f, -1.3, 0, -0.35, { expr: 'determined', L: f < 1098 ? 'hold' : swing(f, 1098), propL: hammer })],
    hud: (lf, f) => [hudText(f, 'BATA DEMI BATA', 1184, 0, 0.74, { size: 125, col: '#ffffff' })] },
  // 9 Wulan helps until dawn
  { f0: 1237, light: 'desaDawn', dof: { cinf: 3 }, world: (lf, f) => ({ ...ROOM, patokY: 0.15, demolish: lerp(0.55, 0.9, M.smooth(ramp(f, 1237, 1303))), lamps: 0.6 }),
    cam: [{ u: 0, pos: [1.6, 1.4, 3.0], look: [-1.0, 0.9, -1.0], fov: 46 }, { u: 1, pos: [1.5, 1.4, 2.7], look: [-1.0, 0.9, -1.0], fov: 44 }],
    actors: (lf, f) => [kakek(f, -1.4, 0, -0.4, { expr: 'determined', L: swing(f, 1237), propL: hammer }),
      wulan(f, lerp(-0.4, 0.5, M.smooth(ramp(f, 1240, 1300))), 0, 0.2, { expr: 'determined', L: 'hold', propL: brickHand, step: f < 1300 ? (f - 1240) / 40 : null })],
    hud: (lf, f) => [hudText(f, 'SAMPAI SUBUH', 1240, 0, 0.74, { size: 125, col: '#ffe0c0' })] },
  // 10 morning: the back room is open ground; the patok in the middle
  { f0: 1303, light: 'desaDay', dof: { cinf: 0 }, world: () => ({ patokZ: -1.6, patokY: 0.04, moss: false, demolish: 1 }),
    cam: [{ u: 0, pos: [0.9, 3.4, 3.6], look: [-2.0, 0.3, -2.0], fov: 46 }, { u: 1, pos: [0.7, 3.1, 3.0], look: [-2.0, 0.3, -2.0], fov: 44 }],
    hud: (lf, f) => [hudText(f, 'TANAH LAPANG', 1335, 0, 0.74, { size: 125, col: '#ffffff' })] },
  // 10b exactly on the original line
  { f0: 1460, light: 'desaDay', dof: { cinf: 6 }, world: () => ({ patokZ: -1.6, patokY: 0.04, moss: false, demolish: 1, line: 1 }),
    cam: [{ u: 0, pos: [0.9, 0.7, -1.45], look: [PX, 0.35, -1.6], fov: 40 }, { u: 1, pos: [0.4, 0.62, -1.5], look: [PX, 0.35, -1.6], fov: 38 }],
    hud: (lf, f) => [hudText(f, 'GARIS ASLI', 1466, 0, 0.72, { size: 130 })] },
  // 10c and it never moved again
  { f0: 1511, light: 'desaDay', dof: { cinf: 10 }, world: () => ({ patokZ: -1.6, patokY: 0.04, moss: false, demolish: 1, line: 1 }),
    cam: [{ u: 0, pos: [PX + 1.2, 0.75, -0.4], look: [PX, 0.42, -1.6], fov: 40 }, { u: 1, pos: [PX + 1.05, 0.72, -0.55], look: [PX, 0.42, -1.6], fov: 38 }] },
  // 11 on top: a plate of boiled cassava, still warm
  { f0: 1574, light: 'desaDay', dof: { cinf: 12 }, world: () => ({ patokZ: -1.6, patokY: 0.04, moss: false, demolish: 1, line: 1, plate: 1 }),
    cam: [{ u: 0, pos: [PX + 0.75, 1.3, -0.75], look: [PX, 0.9, -1.6], fov: 38 }, { u: 1, pos: [PX + 0.6, 1.25, -0.9], look: [PX, 0.92, -1.6], fov: 36 }],
    hud: (lf, f) => [hudText(f, 'MASIH HANGAT', 1643, 0, 0.74, { size: 125, col: '#ffffff' })] },
  // 11b ...from the direction of Mbah Sum's empty house
  { f0: 1679, light: 'desaDay', dof: { cinf: 3 }, world: () => ({ patokZ: -1.6, patokY: 0.04, moss: false, demolish: 1, line: 1, plate: 1 }),
    cam: [{ u: 0, pos: [PX - 0.25, 1.3, -2.7], look: [PX, 1.0, 1.0], fov: 40 }, { u: 1, pos: [PX - 0.2, 1.4, -2.75], look: [-2.0, 1.3, 16.0], fov: 34 }] },
  // 12 question
  { f0: 1747, light: 'desaDay', dof: { cinf: 3 }, world: () => ({ patokZ: -1.6, patokY: 0.04, moss: false, demolish: 1, line: 1, plate: 1 }),
    cam: [{ u: 0, pos: [-1.0, 1.35, 2.2], look: [-2.4, 0.85, -1.6], fov: 46 }, { u: 1, pos: [-1.05, 1.35, 1.9], look: [-2.4, 0.85, -1.6], fov: 44 }],
    actors: (lf, f) => [kakek(f, -3.35, 0.04, -1.9, { expr: 'sad', look: [0.5, 0.3] }), wulan(f, -1.75, 0.04, -1.85, { expr: 'worry', look: [-0.6, 0.3] })],
    hud: (lf, f) => [hudText(f, 'BONGKAR ATAU\nPERTAHANKAN?', 1790, 1893, 0.72, { size: 115 })] },
  // 13 end card
  { f0: 1893, light: 'desaDay', dof: { cinf: 6 }, world: () => ({ patokZ: -1.6, patokY: 0.04, moss: false, demolish: 1, line: 1, plate: 1 }),
    cam: [{ u: 0, pos: [PX + 1.0, 0.95, -0.5], look: [PX, 0.6, -1.6], fov: 42 }, { u: 1, pos: [PX + 0.9, 0.93, -0.6], look: [PX, 0.6, -1.6], fov: 40 }],
    hud: (lf, f) => [hudCard(f, 'follow', followLogo, 1893, 0, 0, 0.5, 0.7, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return (s._hud ? s._hud(f - s.f0, f) : []).filter(Boolean); };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
