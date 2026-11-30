// Bayanganku Telat – Part 1: Setengah Detik (64.02 s, 1921 f). World: world_laras.js (LOCKED for ep 1-3)
import { build, ch, card, sec, ramp, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { hudText, hudCard, stopwatch, calendar, chart, gorengan, stopwatchHand, rings, puff, logo, recScreen, speedBadge } from './props_bv.js';
import { wallShadow, groundShadow } from './lag.js';
const TOTAL = 1921;
LIGHTS.terrace = { sky: '#9aa4d8', ground: '#3a3048', hemi: 1.0, sun: '#ffd9a0', sunI: 0.55, az: 80, el: 60, fog: '#1b2244', fogNear: 20, fogFar: 90, skyTop: '#0a0e28', skyHor: '#2c3466', stars: 1, sat: 1.06, vig: 0.3 };
LIGHTS.campus = { sky: '#d8ecff', ground: '#7a8a5a', hemi: 1.2, sun: '#fff4dc', sunI: 1.7, az: 100, el: 55, fog: '#cfe4f4', fogNear: 40, fogFar: 260, skyTop: '#4d8fd6', skyHor: '#d6eaf6', sat: 1.08, vig: 0.2, shadowExt: 16 };
LIGHTS.gang = { sky: '#7f8cc8', ground: '#2e2846', hemi: 0.8, sun: '#a9b8ff', sunI: 0.35, az: 120, el: 60, fog: '#121735', fogNear: 10, fogFar: 60, skyTop: '#04061a', skyHor: '#1a2048', stars: 1, sat: 1.0, vig: 0.42 };
LIGHTS.gangCold = { ...LIGHTS.gang, hemi: 0.65, sat: 0.85, gain: '#dfe6ff', vig: 0.5 };
const qa = (a) => Math.round(a / 5) * 5;
// slow dance arms (period 2 s)
const dance = (f) => { const w = f * Math.PI * 2 / 60; return { L: [qa(110 + 50 * Math.sin(w)), qa(60 + 60 * Math.sin(w + 0.8))], R: [qa(110 - 50 * Math.sin(w)), qa(60 - 60 * Math.sin(w + 0.8))], tilt: q(3 * Math.sin(w), 0), expr: 'grin' }; };
const jumpY = (f, f0, d = 18) => (f >= f0 && f < f0 + d ? 0.45 * Math.sin(Math.PI * (f - f0) / d) : 0);
const jumpPs = (f, f0, d = 18) => (f >= f0 && f < f0 + d ? { L: 'up', R: 'up', expr: 'grin' } : { L: 'hang', R: 'hang', expr: 'smile' });
const LZ = -0.9, LX = -0.1; // Laras spot on the terrace; wall at z=-2.0
const shots = [
  // 1 hook: Laras dances under the terrace lamp, her wall shadow follows 15 f late
  { f0: 0, light: 'terrace', dof: { cinf: 6 }, world: () => ({ rec: 1 }),
    cam: [{ u: 0, pos: [0.35, 1.3, 4.0], look: [0.3, 1.2, -1.3], fov: 46 }, { u: 1, pos: [0.3, 1.3, 3.3], look: [0.3, 1.25, -1.3], fov: 44 }],
    actors: (lf, f) => [ch('laras', f, LX, 0, LZ, dance(f), { shadow: false }), wallShadow('laras', f - 15, 0.68, 0.06, -1.955, dance(f - 15), { s: 0.84 })] },
  // 2a the phone on the mini tripod, recording in slow motion
  { f0: 178, light: 'terrace', dof: { cinf: 12 }, world: () => ({ rec: 1 }),
    cam: [{ u: 0, pos: [1.45, 0.82, 2.55], look: [0.9, 0.7, 1.55], fov: 38 }, { u: 1, pos: [1.3, 0.8, 2.35], look: [0.9, 0.7, 1.55], fov: 36 }],
    actors: (lf, f) => [ch('laras', f, LX, 0, LZ, dance(f), { shadow: false })],
    hud: (lf, f) => [hudCard(f, 'rec' + (Math.floor(f / 15) % 2), (g, dw) => recScreen(g, dw, { blink: Math.floor(f / 15) % 2 === 0, sec: 3 }), 188, 0, 0, 0.3, 1.05, 0.62), hudText(f, 'SLOW MOTION', 255, 0, 0.82, { size: 140 })] },
  // 2b wide: dancing under the lamp, camera tilts up to the lamp on "lampu teras"
  { f0: 252, light: 'terrace', dof: { cinf: 4 }, world: () => ({ rec: 1 }),
    cam: [{ u: 0, pos: [0.4, 1.2, 3.3], look: [0.1, 1.1, -1.2], fov: 44 }, { u: 0.5, pos: [0.3, 1.3, 3.1], look: [-0.2, 1.6, -1.5], fov: 44 }, { u: 1, pos: [0.2, 1.5, 2.6], look: [-0.6, 2.2, -1.8], fov: 42 }],
    actors: (lf, f) => [ch('laras', f, LX, 0, LZ, dance(f), { shadow: false }), wallShadow('laras', f - 15, 0.68, 0.06, -1.955, dance(f - 15), { s: 0.84 })] },
  // 3 slow-mo replay: hands come down, the shadow's hands stay up (0.25x => 60 f late)
  { f0: 338, light: 'terrace', dof: { cinf: 5 }, world: () => ({ rec: 1 }),
    cam: [{ u: 0, pos: [0.3, 1.4, 3.3], look: [0.3, 1.35, -1.5], fov: 44 }, { u: 1, pos: [0.32, 1.45, 2.8], look: [0.35, 1.45, -1.6], fov: 42 }],
    actors: (lf, f) => { const arm = (t) => { const k = M.smooth(ramp(t, 342, 372)); return { L: [qa(lerp(160, 10, k)), qa(lerp(170, 4, k))], R: [qa(lerp(160, 10, k)), qa(lerp(170, 4, k))], expr: t > 360 ? 'neutral' : 'grin' }; };
      return [ch('laras', f, LX, 0, LZ, arm(f), { shadow: false }), wallShadow('laras', f - 72, 0.68, 0.06, -1.955, arm(f - 72), { s: 0.84 })]; },
    hud: (lf, f) => [hudCard(f, 'spd', (g, dw) => speedBadge(g, dw, '▶ 0,25x'), 340, 0, 0, 0.82, 0.2, 2.2, { noPop: true }), hudText(f, 'MASIH TERANGKAT', 395, 0, 0.6, { size: 130, col: '#ffffff' })] },
  // 4 campus: Haikal with gorengan, "Paling efek kamera"
  { f0: 459, light: 'campus', dof: { cinf: 7 },
    cam: [{ u: 0, pos: [58.4, 1.35, 7.0], look: [58.0, 1.05, 3.0], fov: 40 }, { u: 1, pos: [58.3, 1.35, 6.4], look: [58.0, 1.05, 3.0], fov: 39 }],
    actors: (lf, f) => [ch('haikal', f, 57.6, 0, 2.95, { expr: f < 500 ? 'grin' : 'skeptic', talk: f > 463 && f < 495, R: 'chin', propR: null, L: 'hold' , propL: gorengan }),
      ch('laras', f, 58.45, 0, 3.15, { expr: 'worry', R: 'phone', phone: true, look: [-0.6, 0] }, { seed: 5 })] },
  // 5 stopwatch + jump on the field (sun shadow lags 15 f)
  { f0: 562, light: 'campus', dof: { cinf: 3 },
    cam: [{ u: 0, pos: [60.6, 2.7, 10.2], look: [60.2, 0.5, 4.9], fov: 44 }, { u: 1, pos: [60.55, 2.6, 9.6], look: [60.2, 0.55, 4.9], fov: 44 }],
    actors: (lf, f) => { const P = (t) => ({ ...jumpPs(t, 612), ...jumpPs(t, 660).L === 'up' ? jumpPs(t, 660) : {} }); const Y = (t) => jumpY(t, 612) + jumpY(t, 660);
      return [ch('haikal', f, 59.45, 0, 6.3, { expr: 'smile', R: 'hold', propL: stopwatchHand, L: 'hold', look: [0.6, 0] }, { s: 0.75 }),
        ch('laras', f, 60.3, Y(f), 5.4, P(f), { shadow: false, blob: false }),
        groundShadow('laras', f - 15, 60.3, 0.16, 5.4 - Y(f - 15) * 0.9, P(f - 15), { dir: -1.0, s: 0.75, alpha: 0.45 })]; },
    hud: (lf, f) => [hudCard(f, 'sw' + Math.floor(f / 2), (g, dw) => stopwatch(g, dw, (f - 566) / 30), 568, 712, -0.28, 0.6, 0.42, 1)] },
  // 5b insert: 0,50 s
  { f0: 712, light: 'campus', dof: { cinf: 16 },
    cam: [{ u: 0, pos: [60.7, 2.0, 8.6], look: [60.4, 0.5, 5.0], fov: 42 }, { u: 1, pos: [60.65, 1.95, 8.2], look: [60.4, 0.5, 5.0], fov: 42 }],
    actors: (lf, f) => [ch('laras', f, 60.3, 0, 5.4, { expr: 'worry', look: [0.4, 0.6] }, { shadow: false }), groundShadow('laras', f - 15, 60.3, 0.16, 5.4, { expr: 'worry' }, { dir: -1.0, s: 0.75, alpha: 0.45 })],
    hud: (lf, f) => [hudCard(f, 'sw050', (g, dw) => stopwatch(g, dw, 0.5, { col: '#ffe81a' }), 712, 0, 0.3, 0.45, 0.55, 1), hudText(f, '0,5 DETIK', 716, 0, 0.84, { size: 150 })] },
  // 6 calendar + numbers grow
  { f0: 768, light: 'campus', dof: { cinf: 18 },
    cam: [{ u: 0, pos: [58.2, 1.3, 5.6], look: [57.8, 1.0, 2.6], fov: 40 }, { u: 1, pos: [58.1, 1.3, 5.2], look: [57.8, 1.0, 2.6], fov: 40 }],
    actors: (lf, f) => [ch('haikal', f, 57.6, 0, 2.95, { expr: 'skeptic', L: 'hold', propL: stopwatchHand })],
    hud: (lf, f) => [f < 858 ? hudCard(f, 'cal2', (g, dw) => calendar(g, dw, 'SELASA', '2'), 771, 858, -0.24, 0.42, 0.62, 1) : hudCard(f, 'cal3', (g, dw) => calendar(g, dw, 'RABU', '3'), 858, 924, -0.24, 0.42, 0.62, 1),
      f < 858 ? hudCard(f, 'sw070', (g, dw) => stopwatch(g, dw, 0.7, { col: '#ffe81a' }), 797, 858, 0.26, 0.42, 0.6, 1) : hudCard(f, 'sw090', (g, dw) => stopwatch(g, dw, 0.9, { col: '#ff8a5a' }), 882, 924, 0.26, 0.42, 0.6, 1),
      f >= 924 ? hudCard(f, 'ch' + q(ramp(f, 924, 990), 2), (g, dw) => chart(g, dw, [0.5, 0.7, 0.9], M.smooth(ramp(f, 924, 990)), ['0,5', '0,7', '0,9']), 924, 0, 0, 0.35, 0.95, 1.05) : null,
      hudText(f, '0,7 → 0,9', 800, 924, 0.85, { size: 140 }), hudText(f, 'SELALU NAIK', 967, 0, 0.88, { size: 130 })] },
  // 7 Haikal stops joking; gorengan stops in front of his mouth
  { f0: 1017, lift: 0.22, light: 'campus', dof: { cinf: 10 },
    cam: [{ u: 0, pos: [57.9, 1.62, 4.7], look: [57.6, 1.5, 2.95], fov: 38 }, { u: 1, pos: [57.8, 1.6, 4.1], look: [57.6, 1.52, 2.95], fov: 36 }],
    actors: (lf, f) => [ch('haikal', f, 57.6, 0, 2.95, { expr: f < 1045 ? 'neutral' : 'worry', L: f < 1035 ? 'hold' : 'chin', propL: gorengan, talk: f > 1072 && f < 1138 })],
    hud: (lf, f) => [hudText(f, 'KALAU 1 DETIK?', 1078, 0, 0.7, { size: 140 })] },
  // 8 night alley: Laras walks home, stops under the street lamp
  { f0: 1170, light: 'gang', dof: { cinf: 3 },
    cam: [{ u: 0, pos: [180.3, 1.5, 3.5], look: [180.0, 1.1, -8], fov: 44 }, { u: 1, pos: [180.2, 1.45, 0.8], look: [180.0, 1.0, -6], fov: 42 }],
    actors: (lf, f) => { const z = lerp(-18, -5.6, M.smooth(ramp(f, 1170, 1262))); const walking = f < 1262; const st = walking ? ((f - 1170) / 30 * 1.1 / 1.4) : null;
      return [ch('laras', f, 180.0, 0, z, { expr: walking ? 'neutral' : 'worry', step: st, L: walking ? 'walk' : 'hang', R: walking ? 'walk' : 'hang' }, { shadow: false }),
        groundShadow('laras', f - 15, 180.0, 0.05, lerp(-18, -5.6, M.smooth(ramp(f - 15, 1170, 1262))), { step: f - 15 < 1262 ? ((f - 15 - 1170) / 30 * 1.1 / 1.4) : null, L: f - 15 < 1262 ? 'walk' : 'hang', R: f - 15 < 1262 ? 'walk' : 'hang' }, { dir: Math.PI - 0.25, s: 0.75, alpha: 0.5 })]; },
    hud: (lf, f) => [hudText(f, 'DIAM TOTAL', 1281, 0, 0.7, { size: 150, col: '#ffffff' })] },
  // 9 low close: her feet still; the shadow takes one more step
  { f0: 1334, light: 'gang', dof: { cinf: 9 },
    cam: [{ u: 0, pos: [180.9, 0.55, -3.4], look: [180.0, 0.25, -5.2], fov: 44 }, { u: 1, pos: [180.8, 0.6, -3.7], look: [180.0, 0.22, -5.1], fov: 42 }],
    actors: (lf, f) => [ch('laras', f, 180.0, 0, -5.6, { expr: 'worry' }, { shadow: false }),
      groundShadow('laras', f, 180.0, 0.05, -5.6 + 0.35 * M.smooth(ramp(f, 1345, 1385)), { step: f >= 1345 && f < 1385 ? (f - 1345) / 80 : null }, { dir: Math.PI - 0.25, s: 0.75, alpha: 0.55 })] },
  // 10 her pale face, whisper "Halo?", silence
  { f0: 1426, light: 'gangCold', dof: { cinf: 10 },
    cam: [{ u: 0, pos: [180.2, 1.55, -3.2], look: [180.0, 1.4, -5.6], fov: 38 }, { u: 1, pos: [180.15, 1.55, -3.6], look: [180.0, 1.42, -5.6], fov: 36 }],
    actors: (lf, f) => [ch('laras', f, 180.0, 0, -5.6, { expr: f < 1468 ? 'scared' : 'worry', talk: f >= 1470 && f < 1480, look: [0, 0.3] }, { shadow: false, tint: '#e6ecff' }),
      f >= 1474 && f < 1520 ? card('pf' + q(ramp(f, 1474, 1520), 1), (g, dw) => puff(g, dw, ramp(f, 1474, 1520)), 180.08, 1.48, -5.45, 0.12, { asp: 1, alpha: q(1 - ramp(f, 1500, 1520), 2) }) : null] },
  // 11 the voice comes from the shadow (sound rings on the asphalt)
  { f0: 1533, light: 'gangCold', dof: { cinf: 6 },
    cam: [{ u: 0, pos: [180.6, 1.1, -1.6], look: [180.0, 0.6, -5.2], fov: 42 }, { u: 1, pos: [180.45, 1.0, -2.3], look: [180.0, 0.55, -4.9], fov: 40, roll: 3 }],
    actors: (lf, f) => [ch('laras', f, 180.0, 0, -5.6, { expr: f > 1688 ? 'shock' : 'scared', L: f > 1688 ? 'shock' : 'hang', R: f > 1688 ? 'shock' : 'hang' }, { shadow: false, tint: '#e6ecff' }),
      groundShadow('laras', f, 180.0, 0.05, -5.25, {}, { dir: Math.PI - 0.25, s: 0.75, alpha: 0.6 }),
      f >= 1684 ? card('rg' + q(((f - 1684) / 24) % 1, 2), (g, dw) => rings(g, dw, ((f - 1684) / 24) % 1), 179.8, 0.09, -4.4, 0.9, { asp: 1, face: [-Math.PI / 2, 0, 0], alpha: q(1 - ramp(f, 1700, 1721) * 0.6, 2) }) : null],
    hud: (lf, f) => [hudText(f, 'SUARANYA SENDIRI', 1621, 0, 0.82, { size: 125, col: '#ffffff' }), hudText(f, '"HALO?"', 1684, 0, 0.64, { size: 150, col: '#bfe3ff' })] },
  // 12 overhead: Laras faces her shadow; question + BRAINOVA
  { f0: 1721, light: 'gangCold', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [180.4, 4.4, -2.6], look: [180.0, 0.3, -5.0], fov: 42 }, { u: 1, pos: [180.3, 5.2, -2.4], look: [180.0, 0.3, -5.0], fov: 44 }],
    actors: (lf, f) => [ch('laras', f, 180.0, 0, -5.6, { expr: 'scared', look: [0, 0.8] }, { shadow: false, tint: '#e6ecff' }), groundShadow('laras', f, 180.0, 0.05, -5.3, {}, { dir: Math.PI - 0.25, s: 0.75, alpha: 0.6 })],
    hud: (lf, f) => [hudText(f, 'DIAM\nATAU LARI?', 1767, 1833, 0.6, { size: 150 }), hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1833, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots, { world: () => ({ tripod: true }) });
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
