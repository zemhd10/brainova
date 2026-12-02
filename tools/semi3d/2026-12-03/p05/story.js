// Paus 52 Hertz (54.19 s, 1626 f). World: world_paus.js. Last shot loops back to the first composition.
import { build, ch, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard } from './props_bv.js';
import { pacificMap, waveCard, freqBars, routeMap, guesses, qmark, endCard } from './props_paus.js';
const TOTAL = 1626;
const HYD = [25, 0, 4];
LIGHTS.deep = { sky: '#3a7ab0', ground: '#0a1a30', hemi: 1.05, sun: '#a8d8ff', sunI: 0.8, az: 90, el: 80, fog: '#0e3a66', fogNear: 12, fogFar: 120, skyTop: '#2a6aa0', skyHor: '#0e3a66', sat: 1.05, vig: 0.4, shadowExt: 20 };
LIGHTS.deepDark = { ...LIGHTS.deep, hemi: 0.8, fog: '#0a2c56', skyTop: '#1a4a7a', skyHor: '#0a2c56', fogFar: 100, vig: 0.46 };
LIGHTS.room89 = { sky: '#e8dcc0', ground: '#4a4a40', hemi: 0.9, sun: '#ffe0b0', sunI: 0.3, az: 60, el: 70, fog: '#2a2a24', fogNear: 15, fogFar: 50, skyTop: '#101528', skyHor: '#1c2240', sat: 0.98, vig: 0.36 };
LIGHTS.lab = { sky: '#fff4e0', ground: '#a08a70', hemi: 1.3, sun: '#fff0d8', sunI: 0.4, az: 40, el: 70, fog: '#e8dcc8', fogNear: 25, fogFar: 80, skyTop: '#101528', skyHor: '#1c2240', sat: 1.05, vig: 0.24 };
const navy = (f, ps = {}) => ch('navy', f, 200.0, -0.05, -1.35, { sit: true, expr: 'neutral', ...ps }, { s: 0.72, seed: 3, blob: false });
const watkins = (f, x, z, ps = {}) => ch('watkins', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.75, seed: 7 });
const W0 = [0, 8, 0, -1.15];
const shots = [
  // 1 hook: one whale singing, the rings fade with no reply
  { f0: 0, light: 'deep', dof: { cinf: 0 }, world: () => ({ whale: W0, rings: 1 }),
    cam: [{ u: 0, pos: [-2, 9.6, 19], look: [1.5, 8.2, 1.0], fov: 58 }, { u: 1, pos: [-1.6, 9.7, 18], look: [1.5, 8.2, 1.0], fov: 57 }],
    hud: (lf, f) => [hudText(f, 'TAK PERNAH\nDIJAWAB', 123, 0, 0.74, { size: 125 })] },
  // 2 1989: a US Navy underwater microphone
  { f0: 223, light: 'deep', dof: { cinf: 6 }, world: () => ({ whale: null }),
    cam: [{ u: 0, pos: [HYD[0] + 2.4, 2.2, HYD[2] + 3.0], look: [HYD[0], 1.5, HYD[2]], fov: 42 }, { u: 1, pos: [HYD[0] + 2.0, 2.0, HYD[2] + 2.5], look: [HYD[0], 1.55, HYD[2]], fov: 40 }],
    hud: (lf, f) => [hudText(f, '1989', 226, 0, 0.74, { size: 200 })] },
  // 2b map: North Pacific
  { f0: 301, light: 'deep', dof: { cinf: 14 }, world: () => ({ whale: null }),
    cam: [{ u: 0, pos: [HYD[0] + 2.0, 2.0, HYD[2] + 2.5], look: [HYD[0], 1.55, HYD[2]], fov: 40 }, { u: 1, pos: [HYD[0] + 1.9, 1.95, HYD[2] + 2.3], look: [HYD[0], 1.55, HYD[2]], fov: 39 }],
    hud: (lf, f) => [hudCard(f, 'map' + q(ramp(f, 310, 380), 1), (g, dw) => pacificMap(g, dw, ramp(f, 310, 380)), 304, 0, 0, 0.15, 1.05, 0.8)] },
  // 2c the listening room: a strange sound
  { f0: 400, light: 'room89', dof: { cinf: 4 }, world: () => ({ whale: null }),
    cam: [{ u: 0, pos: [201.2, 1.5, 0.9], look: [199.8, 1.1, -2.0], fov: 46 }, { u: 1, pos: [201.0, 1.45, 0.6], look: [199.8, 1.1, -2.0], fov: 44 }],
    actors: (lf, f) => [navy(f, { expr: lf > 20 ? 'shock' : 'neutral', L: 'ear', look: [0.3, 0.2] })],
    hud: (lf, f) => [hudText(f, 'SUARA ANEH', 410, 0, 0.74, { size: 125 })] },
  // 3 a whale's voice... at about 52 hertz
  { f0: 476, light: 'room89', dof: { cinf: 12 }, world: () => ({ whale: null }),
    cam: [{ u: 0, pos: [200.4, 1.4, 0.2], look: [200.0, 1.2, -2.2], fov: 42 }, { u: 1, pos: [200.35, 1.38, 0.0], look: [200.0, 1.2, -2.2], fov: 40 }],
    actors: (lf, f) => [navy(f, { expr: 'shock', L: 'ear' })],
    hud: (lf, f) => [hudCard(f, 'wave' + (f % 30), (g, dw) => waveCard(g, dw, (f % 30) / 30 * Math.PI * 2, f >= 548 ? '52 Hz' : ''), 480, 0, 0, 0.15, 1.05, 0.8)] },
  // 4 blue and fin whales sing much lower
  { f0: 615, light: 'deep', dof: { cinf: 0 }, world: () => ({ whale: null, blue: [-6, 9, -6, 0.2], fin: [4, 5, 4, 0.15] }),
    cam: [{ u: 0, pos: [-2, 6, 26], look: [0, 7.5, 0], fov: 50 }, { u: 1, pos: [-1, 6.2, 24], look: [0.5, 7.5, 0], fov: 48 }],
    hud: (lf, f) => [hudCard(f, 'bars' + q(ramp(f, 646, 720), 2), (g, dw) => freqBars(g, dw, ramp(f, 646, 720)), 640, 0, 0, 0.12, 1.05, 0.8), hudText(f, 'LEBIH RENDAH', 700, 0, 0.84, { size: 110 })] },
  // 5 scientist William Watkins (Woods Hole) tracked it for twelve years
  { f0: 767, light: 'lab', dof: { cinf: 3 }, world: () => ({ whale: null }),
    cam: [{ u: 0, pos: [241.2, 1.6, 2.4], look: [240.1, 1.4, -2.2], fov: 46 }, { u: 1, pos: [241.0, 1.55, 2.0], look: [240.15, 1.45, -2.2], fov: 44 }],
    actors: (lf, f) => [watkins(f, 239.7, -1.9, { expr: 'determined', R: lf > 40 ? 'point' : 'hang', look: [0.5, 0] })],
    hud: (lf, f) => [hudText(f, 'WILLIAM WATKINS', 772, 868, 0.74, { size: 105, col: '#ffffff' }), hudText(f, '12 TAHUN', 868, 0, 0.74, { size: 145 })] },
  // 5b the route matches no known whale
  { f0: 923, light: 'lab', dof: { cinf: 12 }, world: () => ({ whale: null }),
    cam: [{ u: 0, pos: [240.5, 1.7, -0.5], look: [240.4, 1.7, -2.9], fov: 44 }, { u: 1, pos: [240.5, 1.7, -0.75], look: [240.4, 1.7, -2.9], fov: 42 }],
    hud: (lf, f) => [hudCard(f, 'route' + q(ramp(f, 930, 1010), 1), (g, dw) => routeMap(g, dw, ramp(f, 930, 1010)), 926, 0, 0, 0.15, 1.05, 0.8)] },
  // 6 never seen: a dark silhouette with a question mark
  { f0: 1039, light: 'deepDark', dof: { cinf: 0 }, world: () => ({ whale: [0, 8, 0, -1.0], silhouette: true }),
    cam: [{ u: 0, pos: [3, 9.6, 19], look: [1, 8.2, 0], fov: 58 }, { u: 1, pos: [3, 9.7, 18], look: [1, 8.2, 0], fov: 57 }],
    hud: (lf, f) => [hudText(f, 'BELUM PERNAH\nTERLIHAT', 1042, 1112, 0.74, { size: 115, col: '#ffffff' }), hudCard(f, 'q', qmark, 1112, 0, 0, 0.1, 0.6, 0.8), hudText(f, 'JENISNYA?', 1141, 0, 0.74, { size: 125 })] },
  // 6b guesses: hybrid, or a whale with a malformation
  { f0: 1201, light: 'deepDark', dof: { cinf: 10 }, world: () => ({ whale: [0, 8, 0, -1.0], silhouette: true }),
    cam: [{ u: 0, pos: [3, 9.7, 18], look: [1, 8.2, 0], fov: 57 }, { u: 1, pos: [3, 9.7, 17.5], look: [1, 8.2, 0], fov: 56 }],
    hud: (lf, f) => [hudCard(f, 'gs' + (f >= 1254 ? 1 : 0), (g, dw) => guesses(g, dw, f >= 1254 ? 1 : 0), 1203, 0, 0, 0.15, 1.05, 0.8)] },
  // 7 the loneliest whale in the world: camera pulls far away
  { f0: 1314, light: 'deep', dof: { cinf: 0 }, world: () => ({ whale: W0, rings: 0.6 }),
    cam: [{ u: 0, pos: [-1.6, 9.7, 18], look: [1.5, 8.2, 1.0], fov: 57 }, { u: 1, pos: [-14, 18, 55], look: [2, 7.5, 0], fov: 50, ease: 'smooth' }],
    hud: (lf, f) => [hudText(f, 'PALING\nKESEPIAN', 1360, 0, 0.74, { size: 130 })] },
  // 8 alone, or ignored? -> loops back to the hook composition
  { f0: 1449, light: 'deep', dof: { cinf: 0 }, world: () => ({ whale: W0, rings: 1 }),
    cam: [{ u: 0, pos: [-14, 18, 55], look: [2, 7.5, 0], fov: 50 }, { u: 0.75, pos: [-2.1, 9.6, 19.5], look: [1.5, 8.2, 1.0], fov: 58 }, { u: 1, pos: [-2, 9.6, 19], look: [1.5, 8.2, 1.0], fov: 58 }],
    hud: (lf, f) => [hudText(f, 'SENDIRI ATAU\nDIABAIKAN?', 1452, 1590, 0.74, { size: 115 }), hudCard(f, 'end', endCard, 1592, 0, 0, 0.5, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
