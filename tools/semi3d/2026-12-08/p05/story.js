// Upsweep: suara Pasifik yang datang mengikuti musim (48.42 s, 1453 f). World: world_upsweep.js (world_paus + volcano)
import { build, ch, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { spectro, months, southMap, split } from './props_upsweep.js';
const TOTAL = 1453;
const HYD = [25, 0, 4], VOL = [-34, 0, -30];
LIGHTS.deep = { sky: '#3a7ab0', ground: '#0a1a30', hemi: 1.05, sun: '#a8d8ff', sunI: 0.8, az: 90, el: 80, fog: '#0e3a66', fogNear: 12, fogFar: 120, skyTop: '#2a6aa0', skyHor: '#0e3a66', sat: 1.05, vig: 0.4, shadowExt: 20 };
LIGHTS.deepDark = { ...LIGHTS.deep, hemi: 0.8, fog: '#0a2c56', skyTop: '#1a4a7a', skyHor: '#0a2c56', fogFar: 100, vig: 0.46 };
LIGHTS.room = { sky: '#e8dcc0', ground: '#4a4a40', hemi: 0.95, sun: '#ffe0b0', sunI: 0.3, az: 60, el: 70, fog: '#2a2a24', fogNear: 15, fogFar: 50, skyTop: '#101528', skyHor: '#1c2240', sat: 1.0, vig: 0.34 };
const navy = (f, ps = {}) => ch('navy', f, 200.0, -0.05, -1.35, { sit: true, expr: 'neutral', ...ps }, { s: 0.72, seed: 3, blob: false });
const W0 = () => ({ whale: null, bubbles: 1 });
const shots = [
  // 1 hook: a rising yellow sound over the dark Pacific; camera sinks
  { f0: 0, light: 'deep', dof: { cinf: 0 }, world: W0,
    cam: [{ u: 0, pos: [-2, 12, 20], look: [0, 9.5, 0], fov: 56 }, { u: 1, pos: [-1.5, 8.5, 17], look: [0.5, 6.5, 0], fov: 54 }],
    hud: (lf, f) => { const k = q(ramp(f, 0, 160), 2); return [hudCard(f, 'sp' + k, (g, dw) => spectro(g, dw, Math.max(0.15, k), 1), 0, 0, 0, 0.12, 0.95, 0.9, { noPop: true }),
      hudText(f, 'SUARA MISTERIUS\nSEJAK 1991', 2, 210, 0.8, { size: 105 }), hudText(f, 'ASALNYA?', 214, 0, 0.8, { size: 130 })]; } },
  // 2 "Namanya Upsweep."
  { f0: 275, light: 'deep', dof: { cinf: 6 }, world: W0,
    cam: [{ u: 0, pos: [-1.5, 8.5, 17], look: [0.5, 6.5, 0], fov: 54 }, { u: 1, pos: [-1.3, 8.2, 16], look: [0.5, 6.4, 0], fov: 53 }],
    hud: (lf, f) => [hudCard(f, 'spT', (g, dw) => spectro(g, dw, 1, 1, 'UPSWEEP'), 279, 0, 0, 0.12, 1.0, 0.9)] },
  // 3a NOAA: Navy's underwater microphone network
  { f0: 330, light: 'deep', dof: { cinf: 6 }, world: W0,
    cam: [{ u: 0, pos: [HYD[0] + 2.4, 2.2, HYD[2] + 3.0], look: [HYD[0], 1.5, HYD[2]], fov: 42 }, { u: 1, pos: [HYD[0] + 2.0, 2.0, HYD[2] + 2.5], look: [HYD[0], 1.55, HYD[2]], fov: 40 }],
    hud: (lf, f) => [hudText(f, 'NOAA', 345, 0, 0.8, { size: 170 }), hudText(f, 'MIKROFON BAWAH LAUT', 400, 0, 0.62, { size: 90, col: '#ffffff' })] },
  // 3b listening station, August 1991
  { f0: 425, light: 'room', dof: { cinf: 4 }, world: W0,
    cam: [{ u: 0, pos: [201.2, 1.5, 0.9], look: [199.8, 1.2, -2.0], fov: 46 }, { u: 1, pos: [201.0, 1.45, 0.6], look: [199.8, 1.2, -2.0], fov: 44 }],
    actors: (lf, f) => [navy(f, { expr: lf > 30 ? 'shock' : 'neutral', L: 'ear', look: [0.3, 0.2] })],
    hud: (lf, f) => [hudText(f, 'AGUSTUS 1991', 470, 0, 0.8, { size: 125, lh: 0.14 })] },
  // 4 the sound: a rising hum, a long row of them
  { f0: 510, light: 'room', dof: { cinf: 12 }, world: W0,
    cam: [{ u: 0, pos: [200.4, 1.4, 0.2], look: [200.0, 1.2, -2.2], fov: 42 }, { u: 1, pos: [200.35, 1.38, 0.0], look: [200.0, 1.2, -2.2], fov: 40 }],
    hud: (lf, f) => { const k = q(ramp(f, 515, 660), 2); return [hudCard(f, 'sp4' + k, (g, dw) => spectro(g, dw, Math.max(0.15, k), 1), 512, 0, 0, 0.12, 1.0, 0.9), hudText(f, 'NAIK... NAIK... NAIK...', 560, 0, 0.84, { size: 95 })]; } },
  // 5 peaks twice a year: spring and autumn
  { f0: 680, light: 'deep', dof: { cinf: 10 }, world: W0,
    cam: [{ u: 0, pos: [-3, 8, 16], look: [0, 6, 0], fov: 52 }, { u: 1, pos: [-2.6, 7.8, 15], look: [0, 6, 0], fov: 51 }],
    hud: (lf, f) => { const k = q(ramp(f, 700, 760), 2); return [hudCard(f, 'mo' + k, (g, dw) => months(g, dw, k), 684, 0, 0, 0.12, 1.0, 0.9), hudText(f, '2× SETAHUN', 703, 0, 0.84, { size: 120 })]; } },
  // 6 source: around 54°S, remote Pacific, near suspected volcanic activity
  { f0: 810, light: 'deepDark', dof: { cinf: 10 }, world: W0,
    cam: [{ u: 0, pos: [-14, 10, 4], look: [-30, 8, -26], fov: 50 }, { u: 1, pos: [-15, 9.6, 2.5], look: [-30, 8, -26], fov: 48 }],
    hud: (lf, f) => { const k = q(ramp(f, 830, 900), 2); return [hudCard(f, 'map' + k, (g, dw) => southMap(g, dw, k), 814, 0, 0, 0.12, 1.0, 0.9)]; } },
  // 7 strongest theory: an underwater volcano — not yet proven
  { f0: 1025, light: 'deepDark', dof: { cinf: 0 }, world: W0,
    cam: [{ u: 0, pos: [-16, 7, 2], look: [-32, 8, -28], fov: 50 }, { u: 1, pos: [-18, 7.5, -1], look: [-33, 8.5, -29], fov: 48 }],
    hud: (lf, f) => [hudText(f, 'GUNUNG API\nBAWAH LAUT?', 1060, 1101, 0.8, { size: 115 }), hudText(f, 'BELUM TERBUKTI', 1101, 0, 0.8, { size: 120, col: '#ff7a5a' })] },
  // 8 and since then, it keeps getting weaker
  { f0: 1150, light: 'deepDark', dof: { cinf: 8 }, world: () => ({ whale: null, bubbles: 1, glow: 0.4 }),
    cam: [{ u: 0, pos: [-18, 7.5, -1], look: [-33, 8.5, -29], fov: 48 }, { u: 1, pos: [-17, 8, 1], look: [-33, 8.5, -29], fov: 50 }],
    hud: (lf, f) => { const a = q(lerp(1, 0.15, M.smooth(ramp(f, 1160, 1230))), 2); return [hudCard(f, 'spw' + a, (g, dw) => spectro(g, dw, 1, a), 1152, 0, 0, 0.12, 1.0, 0.9), hudText(f, 'MAKIN PELAN', 1175, 0, 0.84, { size: 120 })]; } },
  // 9 question: the sea or outer space?
  { f0: 1240, light: 'deep', dof: { cinf: 10 }, world: W0,
    cam: [{ u: 0, pos: [-2, 9.6, 19], look: [1.5, 8.2, 1.0], fov: 58 }, { u: 1, pos: [-1.6, 9.7, 18], look: [1.5, 8.2, 1.0], fov: 57 }],
    hud: (lf, f) => { const k = q(M.smooth(ramp(f, 1330, 1385)), 2); return [hudCard(f, 'sv' + k, (g, dw) => split(g, dw, k), 1244, 0, 0, 0.1, 1.0, 0.95), hudText(f, 'LAUT ATAU\nLUAR ANGKASA?', 1286, 1387, 0.84, { size: 105 })]; } },
  // 10 end card: back over the Pacific with the rising sound (loops to frame 0)
  { f0: 1387, light: 'deep', dof: { cinf: 0 }, world: W0,
    cam: [{ u: 0, pos: [-2, 11, 20], look: [0, 9, 0], fov: 56 }, { u: 1, pos: [-2, 12, 20], look: [0, 9.5, 0], fov: 56 }],
    hud: (lf, f) => [hudCard(f, 'logo', (g, dw) => logo(g, dw, 'FAKTA LAUT'), 1389, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
