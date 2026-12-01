// Patok yang Pulang – Part 1 (66.56 s, 1997 f). World: world_desa.js (LOCKED for part 1-2)
import { build, ch, card, ramp, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { tapeHand, meterBadge } from './props_patok.js';
const TOTAL = 1997;
LIGHTS.desaDay = { sky: '#e6f2ff', ground: '#7a6a4a', hemi: 1.2, sun: '#fff1d6', sunI: 1.6, az: 60, el: 40, fog: '#d8e8f0', fogNear: 30, fogFar: 160, skyTop: '#5d9ee0', skyHor: '#e8eef0', sat: 1.08, vig: 0.22, shadowExt: 14 };
LIGHTS.desaDusk = { sky: '#ffcf9a', ground: '#5a4038', hemi: 0.95, sun: '#ff9a50', sunI: 1.2, az: 200, el: 12, fog: '#d08a6a', fogNear: 20, fogFar: 120, skyTop: '#4a4a8a', skyHor: '#ff9a62', sat: 1.1, vig: 0.3, shadowExt: 14 };
LIGHTS.desaNight = { sky: '#6a78b8', ground: '#22203a', hemi: 0.6, sun: '#8a9aff', sunI: 0.3, az: 120, el: 55, fog: '#10142e', fogNear: 10, fogFar: 60, skyTop: '#03051a', skyHor: '#151c44', stars: 1, sat: 1.0, vig: 0.4 };
LIGHTS.roomNight = { sky: '#9a8ab8', ground: '#3a2a2a', hemi: 0.75, sun: '#8a9aff', sunI: 0.2, az: 120, el: 55, fog: '#1a1428', fogNear: 10, fogFar: 40, skyTop: '#03051a', skyHor: '#151c44', stars: 1, sat: 1.0, vig: 0.36 };
LIGHTS.roomCold = { ...LIGHTS.roomNight, hemi: 0.6, sat: 0.85, gain: '#e2e6ff', vig: 0.48 };
const PX = -2.6;
const lamp1 = { lamps: 1 };
const sitK = (f, ps = {}) => ch('kakek', f, 2.0, 0.18, -2.55, { sit: true, expr: 'frown', L: 'belly', R: 'belly', ...ps }, { seed: 4 });
const wulan = (f, x, y, z, ps = {}, o = {}) => ch('wulan', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.62, seed: 3, ...o });
const wave = (f) => ({ R: [140, Math.round((150 + 20 * Math.sin(f * Math.PI * 2 / 45)) / 5) * 5], expr: 'smile' });
const badge = (f, txt, t0, t1, col, strikeAt) => hudCard(f, 'mb' + txt + col + (strikeAt ? q(ramp(f, strikeAt, strikeAt + 10), 1) : ''), (g, dw) => meterBadge(g, dw, txt, col, strikeAt ? M.smooth(ramp(f, strikeAt, strikeAt + 10)) : 0), t0, t1, 0, 0.6, 0.5, 1.5);
const shots = [
  // 1 hook: the patok right in front of Kakek's back room — 3 M
  { f0: 0, light: 'desaDay', dof: { cinf: 5 }, world: () => ({ patokZ: 2.0 }),
    cam: [{ u: 0, pos: [PX + 0.5, 1.15, 4.0], look: [PX - 0.2, 0.55, 0.0], fov: 46 }, { u: 1, pos: [PX + 0.45, 1.1, 3.6], look: [PX - 0.2, 0.55, 0.0], fov: 44 }],
    hud: (lf, f) => [badge(f, '3 M', 34, 0, '#ffe81a', 120)] },
  // 2 this morning: two
  { f0: 164, light: 'desaDay', dof: { cinf: 5 }, world: () => ({ patokZ: 1.0 }),
    cam: [{ u: 0, pos: [PX + 0.5, 1.1, 3.6], look: [PX - 0.2, 0.5, -0.4], fov: 46 }, { u: 1, pos: [PX + 0.45, 1.08, 3.2], look: [PX - 0.2, 0.5, -0.4], fov: 44 }],
    hud: (lf, f) => [badge(f, '2 M', 190, 0, '#ff5a4a')] },
  // 3 Wulan on holiday at Kakek Sastro's house in the village
  { f0: 241, light: 'desaDay', dof: { cinf: 0 }, world: () => ({ patokZ: 1.0 }),
    cam: [{ u: 0, pos: [PX + 0.4, 3.4, 7.6], look: [-0.4, 0.9, -1.8], fov: 44 }, { u: 1, pos: [PX + 0.5, 3.0, 6.6], look: [-0.4, 0.9, -1.8], fov: 42 }],
    actors: (lf, f) => [wulan(f, -1.7, 0, 1.7, f > 262 ? wave(f) : { expr: 'smile' }), sitK(f, { expr: 'neutral' })],
    hud: (lf, f) => [hudText(f, 'RUMAH KAKEK SASTRO', 262, 0, 0.72, { size: 120, col: '#ffffff' })] },
  // 4 the patok: small cement tugu, faded red paint, mossy
  { f0: 333, light: 'desaDay', dof: { cinf: 12 }, world: () => ({ patokZ: 1.0 }),
    cam: [{ u: 0, pos: [PX + 1.5, 0.9, 2.9], look: [PX, 0.45, 1.0], fov: 36 }, { u: 1, pos: [PX - 1.0, 1.0, 3.0], look: [PX, 0.48, 1.0], fov: 34, path: [[PX + 0.3, 0.95, 3.4]] }],
    hud: (lf, f) => [hudText(f, 'CAT MERAH PUDAR', 407, 0, 0.72, { size: 120, col: '#ffffff' })] },
  // 4b at the edge of the cassava garden
  { f0: 449, light: 'desaDay', dof: { cinf: 4 }, world: () => ({ patokZ: 1.0 }),
    cam: [{ u: 0, pos: [PX + 0.5, 0.9, -0.55], look: [PX + 0.4, 0.6, 5.0], fov: 46 }, { u: 1, pos: [PX + 0.45, 1.25, -0.6], look: [PX + 0.6, 0.7, 6.0], fov: 46 }] },
  // 5 Wulan measures with a sewing tape: exactly 2 m
  { f0: 521, light: 'desaDay', dof: { cinf: 3 }, world: (lf) => ({ patokZ: 1.0, tape: 2.0 * M.smooth(ramp(lf, 10, 70)) }),
    cam: [{ u: 0, pos: [PX + 4.6, 1.4, 1.3], look: [PX + 0.3, 0.5, 0.0], fov: 40 }, { u: 1, pos: [PX + 4.2, 1.35, 1.1], look: [PX + 0.3, 0.5, 0.0], fov: 40 }],
    actors: (lf, f) => [wulan(f, PX + 0.55, 0, lerp(1.0, -0.5, M.smooth(ramp(lf, 10, 70))), { expr: lf > 60 ? 'worry' : 'neutral', L: 'hold', propL: tapeHand, step: lf > 10 && lf < 70 ? (lf - 10) / 45 : null })],
    hud: (lf, f) => [hudText(f, '2,00 M PERSIS', 590, 0, 0.66, { size: 130 })] },
  // 5b she photographs it (flash)
  { f0: 628, light: 'desaDay', dof: { cinf: 8 }, flash: true, world: () => ({ patokZ: 1.0, tape: 2.0 }),
    cam: [{ u: 0, pos: [PX + 2.7, 1.2, 1.7], look: [PX + 0.5, 0.6, 1.25], fov: 44 }, { u: 1, pos: [PX + 2.6, 1.18, 1.65], look: [PX + 0.5, 0.6, 1.25], fov: 42 }],
    actors: (lf, f) => [wulan(f, PX + 1.05, 0, 1.6, { expr: 'worry', R: 'phone', phone: true, look: [-0.5, 0.4] })] },
  // 6 next day: 1 m
  { f0: 676, light: 'desaDay', dof: { cinf: 5 }, world: () => ({ patokZ: 0.0 }),
    cam: [{ u: 0, pos: [PX + 0.5, 1.05, 3.3], look: [PX - 0.2, 0.5, -1.0], fov: 46 }, { u: 1, pos: [PX + 0.45, 1.02, 2.9], look: [PX - 0.2, 0.5, -1.0], fov: 44 }],
    hud: (lf, f) => [badge(f, '1 M', 700, 0, '#ff3a3a')] },
  // 7 no digging marks; the grass is neat, as if it grew there
  { f0: 751, light: 'desaDay', dof: { cinf: 14 }, world: () => ({ patokZ: 0.0 }),
    cam: [{ u: 0, pos: [PX + 1.1, 0.38, 1.35], look: [PX, 0.18, 0.0], fov: 36 }, { u: 1, pos: [PX + 0.85, 0.36, 1.05], look: [PX, 0.2, 0.0], fov: 34 }],
    hud: (lf, f) => [hudText(f, 'TANPA BEKAS GALIAN', 755, 858, 0.66, { size: 115, col: '#ffffff' }), hudText(f, 'SEPERTI TUMBUH?', 870, 0, 0.66, { size: 125 })] },
  // 8 Kakek: "Jangan disentuh. Jangan diukur lagi."
  { f0: 951, lift: 0.22, light: 'desaDay', dof: { cinf: 10 }, world: () => ({ patokZ: 0.0 }),
    cam: [{ u: 0, pos: [1.2, 1.55, -0.15], look: [1.0, 1.5, -2.0], fov: 38 }, { u: 1, pos: [1.15, 1.55, -0.55], look: [1.0, 1.52, -2.0], fov: 36 }],
    actors: (lf, f) => [ch('kakek', f, 1.0, 0.3, -2.0, { expr: 'frown', talk: (f > 990 && f < 1012) || (f > 1019 && f < 1056), R: f > 1019 ? 'point' : 'hang' }, { seed: 4 })],
    hud: (lf, f) => [hudText(f, '"JANGAN DIUKUR\nLAGI."', 1019, 0, 0.66, { size: 115, col: '#ffffff' })] },
  // 9 before maghrib Kakek locks every door
  { f0: 1086, light: 'desaDusk', dof: { cinf: 6 }, world: () => ({ patokZ: 0.0 }),
    cam: [{ u: 0, pos: [3.4, 1.4, -0.6], look: [2.5, 1.1, -3.9], fov: 42 }, { u: 1, pos: [3.2, 1.35, -1.0], look: [2.5, 1.1, -3.9], fov: 40 }],
    actors: (lf, f) => [ch('kakek', f, 2.4, 0.3, -3.6, { expr: 'worry', L: f > 1130 ? 'reach' : 'hang' }, { seed: 4 })],
    hud: (lf, f) => [hudText(f, 'SEBELUM MAGHRIB', 1092, 0, 0.72, { size: 120, col: '#ffd9a0' })] },
  // 10 all night in the chair, facing the garden
  { f0: 1178, light: 'desaNight', dof: { cinf: 3 }, world: () => ({ patokZ: 0.0, ...lamp1 }),
    cam: [{ u: 0, pos: [2.5, 1.25, 1.6], look: [2.0, 1.0, -2.6], fov: 40 }, { u: 1, pos: [3.0, 1.45, 3.4], look: [0.8, 0.85, -1.8], fov: 44 }],
    actors: (lf, f) => [sitK(f, { expr: 'worry', look: [0, 0.3] })] },
  // 11 third night: Wulan asleep, then wakes up
  { f0: 1283, light: 'roomNight', dof: { cinf: 0 }, world: () => ({ patokZ: 0.0, ...lamp1 }),
    cam: [{ u: 0, pos: [-2.4, 2.45, -2.1], look: [-2.85, 0.55, -3.0], fov: 46 }, { u: 1, pos: [-2.45, 2.4, -2.3], look: [-2.85, 0.55, -3.05], fov: 44 }],
    actors: (lf, f) => [{ ...wulan(f, -2.85, 0.62, -2.15, { expr: f < 1317 ? 'sleep' : 'worry', look: [0, -0.5] }), face: [-Math.PI / 2, 0, 0], shadow: false, blobOn: false }],
    hud: (lf, f) => [hudText(f, 'MALAM KETIGA', 1287, 0, 0.72, { size: 125, col: '#ffffff' })] },
  // 12 the room smells of wet soil
  { f0: 1359, light: 'roomNight', dof: { cinf: 8 }, world: () => ({ patokZ: 0.0, ...lamp1 }),
    cam: [{ u: 0, pos: [-1.3, 1.3, -1.6], look: [-2.85, 1.0, -3.2], fov: 42 }, { u: 1, pos: [-1.45, 1.28, -1.75], look: [-2.85, 1.0, -3.2], fov: 40 }],
    actors: (lf, f) => [wulan(f, -2.85, 0.1, -3.25, { sit: true, expr: 'worry', L: 'chin', look: [0.4, 0] }, { blob: false })],
    hud: (lf, f) => [hudText(f, 'BAU TANAH BASAH', 1370, 0, 0.72, { size: 120, col: '#cfe3b0' })] },
  // 13 at the foot of the bed: the patok
  { f0: 1434, light: 'roomCold', dof: { cinf: 6 }, world: () => ({ patokZ: -1.6, patokY: 0.15, fresh: 1, ...lamp1 }),
    cam: [{ u: 0, pos: [-1.15, 1.35, -3.35], look: [PX, 0.45, -1.6], fov: 44 }, { u: 1, pos: [-1.3, 1.2, -3.0], look: [PX, 0.5, -1.6], fov: 40 }] },
  // 13b fresh red paint, still wet
  { f0: 1534, light: 'roomCold', dof: { cinf: 12 }, world: () => ({ patokZ: -1.6, patokY: 0.15, fresh: 1, ...lamp1 }),
    cam: [{ u: 0, pos: [-1.6, 0.95, -1.25], look: [PX, 0.55, -1.6], fov: 40 }, { u: 1, pos: [-1.75, 0.92, -1.3], look: [PX, 0.57, -1.6], fov: 38 }],
    hud: (lf, f) => [hudText(f, 'MASIH BASAH', 1571, 0, 0.68, { size: 130, col: '#ff5a4a' })] },
  // 14 the writing that used to be under moss
  { f0: 1611, light: 'roomCold', dof: { cinf: 10 }, world: (lf) => ({ patokZ: -1.6, patokY: 0.15, fresh: 1, moss: lf < 40, ...lamp1 }),
    cam: [{ u: 0, pos: [PX + 1.5, 0.62, -1.5], look: [PX, 0.4, -1.6], fov: 36 }, { u: 1, pos: [PX + 1.2, 0.58, -1.55], look: [PX, 0.4, -1.6], fov: 34 }],
    hud: (lf, f) => [hudText(f, '"TANAH SUMIRAH"', 1705, 0, 0.66, { size: 130, col: '#ffffff' })] },
  // 15 question: pull it out... or move out?
  { f0: 1765, light: 'roomCold', dof: { cinf: 3 }, world: () => ({ patokZ: -1.6, patokY: 0.15, fresh: 1, moss: false, ...lamp1 }),
    cam: [{ u: 0, pos: [-1.0, 1.4, -3.75], look: [-2.2, 0.65, -1.7], fov: 54 }, { u: 1, pos: [-1.05, 1.42, -3.6], look: [-2.2, 0.65, -1.7], fov: 52 }],
    actors: (lf, f) => [wulan(f, -1.58, 0.15, -1.77, { expr: 'scared', L: 'shock', R: 'shock', look: [-0.6, 0.4] })],
    hud: (lf, f) => [hudText(f, 'CABUT\nATAU PINDAH?', 1830, 1918, 0.74, { size: 135 })] },
  // 16 end card
  { f0: 1918, light: 'roomCold', dof: { cinf: 6 }, world: () => ({ patokZ: -1.6, patokY: 0.15, fresh: 1, moss: false, ...lamp1 }),
    cam: [{ u: 0, pos: [-1.4, 1.0, -1.25], look: [PX, 0.5, -1.6], fov: 42 }, { u: 1, pos: [-1.5, 0.98, -1.3], look: [PX, 0.5, -1.6], fov: 40 }],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1918, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
