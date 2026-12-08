// Bau Hujan Itu Bukan Bau Air (53.65 s, 1609 f). World: world_hujan.js
import { build, ch, card, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { aromaSwirl, strepto, springtail, bottle, bottleHand, ratio } from './props_hujan.js';
const TOTAL = 1609;
LIGHTS.hujan = { sky: '#c8d4e0', ground: '#6a6a5a', hemi: 1.25, sun: '#e8eef4', sunI: 0.6, az: 60, el: 60, fog: '#9aa8b8', fogNear: 18, fogFar: 90, skyTop: '#6a7a90', skyHor: '#a8b4c4', sat: 1.02, vig: 0.25 };
LIGHTS.macro = { sky: '#ffe8c8', ground: '#5a3a2a', hemi: 1.2, sun: '#fff0d8', sunI: 1.0, az: 50, el: 55, fog: '#6a4a34', fogNear: 6, fogFar: 32, skyTop: '#2a1e18', skyHor: '#6a4a34', sat: 1.1, vig: 0.32, shadowExt: 8 };
LIGHTS.lab = { sky: '#fff0d8', ground: '#8a7058', hemi: 1.2, sun: '#ffe8c0', sunI: 0.4, az: 40, el: 65, fog: '#c8b8a0', fogNear: 20, fogFar: 70, skyTop: '#101528', skyHor: '#1c2240', sat: 0.8, vig: 0.36, gain: '#fff0dc' };
LIGHTS.dusk = { sky: '#ffc9a0', ground: '#7a4a3a', hemi: 1.05, sun: '#ff9a5a', sunI: 1.5, az: 210, el: 16, fog: '#e89a7a', fogNear: 20, fogFar: 120, skyTop: '#4a4a90', skyHor: '#ffa070', sat: 1.1, vig: 0.3, shadowExt: 10 };
const MX = 60, LX = 120, KX = 180;
const bima = (f, ps = {}, o = {}) => ch('bima', f, 0, 0.3, -0.6, { expr: 'smile', ...ps }, { s: 0.74, seed: 5, ...o });
const sniff = (f, a, b) => (f > a && f < b ? 1 : undefined);
const swirl = (f, x = 0.36, y = 0.4, s = 0.5) => { const ph = q((f % 90) / 90, 2); return hudCard(f, 'sw' + ph, (g, dw) => aromaSwirl(g, dw, ph), 0, 0, x, y, s, 0.8, { noPop: true }); };
// springtail card on the macro ground
const st = (key, x, z, s, ph, spores = 0, chew = 0, flip = true) => card('st' + key + q(ph, 1) + spores + q(chew, 1), (g, dw) => springtail(g, dw / 2, 880, dw / 520, ph, spores, chew), x, 0.0, z, s, { asp: 1.2, flip });
const TAILS = [[0, -0.4, 0.0], [1, 0.7, 0.25], [2, -1.5, 0.5]];
const tailsAt = (f) => TAILS.map(([i, z, d]) => { const k = M.smooth(ramp(f, 1107 + i * 12, 1185 + i * 10)); const x = lerp(MX + 5.5, MX + 1.0 + d, k); const moving = k > 0.01 && k < 0.99;
  return st(i, x, z, 0.4, moving ? (f / 22) % 1 : 0); });
const W0 = { rain: 1 }, NEAR = { rain: 1, rainBand: [0.15, 0.85] };
const shots = [
  // 1 hook: Bima sniffs the rain; the aroma carries little bacteria
  { f0: 0, lift: 0.14, light: 'hujan', dof: { cinf: 7 }, world: () => ({ ...NEAR }),
    cam: [{ u: 0, pos: [1.2, 1.5, 2.6], look: [0, 1.38, -0.6], fov: 36 }, { u: 1, pos: [1.05, 1.5, 2.3], look: [0, 1.38, -0.6], fov: 35 }],
    actors: (lf, f) => [bima(f, { blink: sniff(f, 0, 60) ?? (f < 75 ? undefined : 0), expr: f < 66 ? 'smile' : 'shock', look: [0.3, 0] })],
    hud: (lf, f) => [swirl(f), hudText(f, 'BUKAN\nBAU AIR', 66, 105, 0.74, { size: 130 })] },
  // 2 macro: the real maker is bacteria
  { f0: 105, light: 'macro', dof: { cinf: 5 }, world: () => ({ aroma: 0.6 }),
    cam: [{ u: 0, pos: [MX + 2.8, 1.35, 3.4], look: [MX, 0.45, -0.6], fov: 44 }, { u: 1, pos: [MX + 1.9, 1.1, 2.5], look: [MX, 0.4, -0.6], fov: 43 }],
    hud: (lf, f) => [hudText(f, 'BAKTERI', 166, 200, 0.72, { size: 140, col: '#7affc8' })] },
  // 3 rain on dry soil: petrichor
  { f0: 200, light: 'hujan', dof: { cinf: 4 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [1.7, 0.9, 6.0], look: [0, 0.75, 0.6], fov: 44 }, { u: 1, pos: [1.5, 0.85, 5.6], look: [0, 0.75, 0.6], fov: 43 }],
    actors: (lf, f) => [bima(f, { expr: 'smile', blink: sniff(f, 230, 268), look: [0.3, 0] })],
    hud: (lf, f) => [hudText(f, 'PETRICHOR', 270, 305, 0.72, { size: 140, col: '#d8a8ff' })] },
  // 4 1964 lab: two Australian researchers
  { f0: 305, flash: true, light: 'lab', dof: { cinf: 4 }, world: () => ({}),
    cam: [{ u: 0, pos: [LX + 0.3, 1.6, 4.3], look: [LX, 1.25, -1.0], fov: 44 }, { u: 1, pos: [LX + 0.25, 1.58, 3.9], look: [LX, 1.25, -1.0], fov: 43 }],
    actors: (lf, f) => [ch('pnl1', f, LX - 0.6, 0, -0.35, { expr: 'smile', look: [0.4, 0.4], R: 'reach' }, { s: 0.74, seed: 3 }), ch('pnl2', f, LX + 0.6, 0, -0.35, { expr: 'skeptic', look: [-0.4, 0.4], L: 'chin' }, { s: 0.74, seed: 6 })],
    hud: (lf, f) => [hudText(f, '1964', 344, 472, 0.72, { size: 180, col: '#ffffff' }), hudText(f, 'AUSTRALIA', 442, 472, 0.56, { size: 95, col: '#ffe81a' })] },
  // 5 macro close: geosmin from Streptomyces
  { f0: 472, light: 'macro', dof: { cinf: 8 }, world: () => ({ aroma: 1 }),
    cam: [{ u: 0, pos: [MX + 0.95, 0.75, 1.7], look: [MX, 0.35, -0.6], fov: 40 }, { u: 1, pos: [MX + 0.8, 0.7, 1.45], look: [MX, 0.35, -0.6], fov: 39 }],
    hud: (lf, f) => [hudText(f, 'GEOSMIN', 508, 556, 0.72, { size: 150, col: '#d8a8ff' }), hudCard(f, 'strep', (g, dw) => strepto(g, dw), 560, 620, 0, 0.4, 0.82, 0.85)] },
  // 6 a raindrop hits the dry soil, aroma bubbles burst into the air
  { f0: 620, light: 'macro', dof: { cinf: 3 }, world: (lf, f) => ({ aroma: 0.3, drop: { y: f < 652 ? 3.3 - 2.8 * Math.pow(ramp(f, 622, 652), 2) : 0, splash: M.easeOut(ramp(f, 652, 700)), bub: M.smooth(ramp(f, 672, 742)) } }),
    cam: [{ u: 0, pos: [MX + 3.0, 1.5, 5.6], look: [MX, 1.0, 1.5], fov: 46 }, { u: 1, pos: [MX + 2.8, 1.6, 5.2], look: [MX, 1.3, 1.5], fov: 45 }] },
  // 7 CU Bima's nose: 100 parts per trillion
  { f0: 742, lift: 0.2, light: 'hujan', dof: { cinf: 10 }, world: () => ({ rain: 0 }),
    cam: [{ u: 0, pos: [0.85, 1.48, 1.3], look: [0, 1.45, -0.6], fov: 30 }, { u: 1, pos: [0.8, 1.48, 1.15], look: [0, 1.46, -0.6], fov: 29 }],
    actors: (lf, f) => [bima(f, { expr: f < 845 ? 'smile' : 'shock', blink: sniff(f, 752, 800), look: [0.2, 0] })],
    hud: (lf, f) => [swirl(f, 0.4, 0.45, 0.42), hudCard(f, 'ratio', (g, dw) => ratio(g, dw), 848, 925, 0, -0.2, 0.55, 1.0)] },
  // 8 "But that smell isn't for us."
  { f0: 925, light: 'hujan', dof: { cinf: 5 }, world: () => ({ ...NEAR, rain: 0.7 }),
    cam: [{ u: 0, pos: [1.7, 1.5, 3.4], look: [0, 1.15, -0.6], fov: 38 }, { u: 1, pos: [1.55, 1.48, 3.2], look: [0, 1.15, -0.6], fov: 37 }],
    actors: (lf, f) => [bima(f, { expr: 'skeptic', look: [0.4, 0], L: f > 940 ? 'shrug' : 'hang', R: f > 940 ? 'shrug' : 'hang' })],
    hud: (lf, f) => [hudText(f, 'BUKAN\nUNTUK KITA', 955, 1010, 0.74, { size: 120 })] },
  // 9 macro: 2020 study, springtails are called in
  { f0: 1010, flash: true, light: 'macro', dof: { cinf: 4 }, world: () => ({ aroma: 1 }),
    cam: [{ u: 0, pos: [MX + 3.0, 1.05, 3.1], look: [MX + 0.6, 0.35, -0.4], fov: 44 }, { u: 1, pos: [MX + 2.6, 0.95, 2.7], look: [MX + 0.8, 0.32, -0.4], fov: 43 }],
    actors: (lf, f) => tailsAt(f),
    hud: (lf, f) => [hudText(f, '2020', 1046, 1100, 0.72, { size: 170, col: '#ffffff' }), hudText(f, 'SPRINGTAIL', 1150, 1188, 0.72, { size: 130, col: '#b8b0ff' })] },
  // 10 CU a springtail munches bacteria; spores stick and travel
  { f0: 1188, light: 'macro', dof: { cinf: 8 }, world: () => ({ aroma: 0.6 }),
    cam: [{ u: 0, pos: [MX + 1.6, 0.55, 1.4], look: [MX + 1.0, 0.32, -0.4], fov: 36 }, { u: 1, pos: [MX + 1.75, 0.55, 1.35], look: [MX + 1.2, 0.32, -0.4], fov: 35 }],
    actors: (lf, f) => { const k = M.smooth(ramp(f, 1262, 1305)); const x = lerp(MX + 1.0, MX + 2.4, k); const spores = Math.round(8 * ramp(f, 1250, 1262)) + Math.round(4 * k);
      return [st('m', x, -0.4, 0.4, k > 0.01 && k < 0.99 ? (f / 22) % 1 : 0, spores, k < 0.01 ? q(0.5 + 0.5 * Math.sin(f * 0.21), 1) : 0, k > 0.01 ? false : true)]; } },
  // 11 Kannauj, India: earth-scented perfume
  { f0: 1305, flash: true, light: 'dusk', dof: { cinf: 3 }, world: () => ({ steam: 1 }),
    cam: [{ u: 0, pos: [KX + 2.6, 2.3, 7.8], look: [KX + 0.4, 1.0, -0.4], fov: 44 }, { u: 1, pos: [KX + 2.3, 2.2, 7.2], look: [KX + 0.4, 1.0, -0.4], fov: 43 }],
    actors: (lf, f) => [ch('attar', f, KX + 1.3, 0, 2.0, { expr: 'smile', look: [-0.5, 0.2], R: f > 1395 ? 'hold' : 'hang', propR: f > 1395 ? bottleHand : null }, { s: 0.74, seed: 8 })],
    hud: (lf, f) => [hudText(f, 'KANNAUJ, INDIA', 1318, 1395, 0.72, { size: 105, col: '#ffffff' }), hudCard(f, 'btl', (g, dw) => bottle(g, dw), 1400, 1438, 0, 0.42, 0.6, 0.8)] },
  // 12 question: would you wear bacteria perfume?
  { f0: 1438, lift: 0.12, light: 'hujan', dof: { cinf: 6 }, world: () => ({ ...NEAR, rain: 0.8 }),
    cam: [{ u: 0, pos: [1.1, 1.5, 2.7], look: [0, 1.32, -0.6], fov: 36 }, { u: 1, pos: [1.0, 1.5, 2.45], look: [0, 1.32, -0.6], fov: 35 }],
    actors: (lf, f) => [bima(f, { expr: 'skeptic', look: [0.3, -0.2], R: 'hold', propR: bottleHand })],
    hud: (lf, f) => [hudText(f, 'MAU ATAU\nTIDAK?', 1446, 1535, 0.72, { size: 125 })] },
  // 13 end card over the rainy yard
  { f0: 1535, light: 'hujan', dof: { cinf: 0 }, world: () => ({ ...W0, rainAt: [0, 0] }),
    cam: [{ u: 0, pos: [4.5, 3.4, 9.5], look: [0, 1.2, 0], fov: 46 }, { u: 1, pos: [4.1, 3.2, 8.8], look: [0, 1.2, 0], fov: 46 }],
    actors: (lf, f) => [bima(f, { expr: 'smile' })],
    hud: (lf, f) => [hudCard(f, 'logo3', (g, dw) => logo(g, dw, ''), 1541, 0, 0, 0.55, 0.5, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
