// Jaring Bapak – Part 1 (68.27 s, 2048 f). World: world_pantai.js (LOCKED for part 1-2)
import { build, ch, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { sandalHand, peciHand } from './props_jaring.js';
const TOTAL = 2048;
const FY = 2.1, TX = -4.0, TZ = -6.9;
LIGHTS.pagi = { sky: '#c8d0dc', ground: '#6a6a70', hemi: 1.15, sun: '#f0e6d8', sunI: 0.9, az: 80, el: 22, fog: '#b8c0cc', fogNear: 30, fogFar: 220, skyTop: '#7a8aa8', skyHor: '#d8d4d0', waterDeep: '#3a5a72', waterShal: '#6a8aa0', glint: '#e0e8f0', sat: 0.95, vig: 0.25, shadowExt: 12 };
LIGHTS.malam = { sky: '#7a88c0', ground: '#2a2a40', hemi: 0.8, sun: '#a8b8ff', sunI: 0.6, az: 100, el: 40, fog: '#141a38', fogNear: 15, fogFar: 140, skyTop: '#050820', skyHor: '#1e2a58', stars: 1, waterDeep: '#0e1e3a', waterShal: '#2a4a78', glint: '#5a7ab8', sat: 1.0, vig: 0.4, shadowExt: 14 };
LIGHTS.kolong = { sky: '#6a6a90', ground: '#2a2420', hemi: 0.55, sun: '#8a9aff', sunI: 0.25, az: 100, el: 40, fog: '#120e18', fogNear: 8, fogFar: 40, skyTop: '#050820', skyHor: '#1e2a58', stars: 1, waterDeep: '#0e1e3a', waterShal: '#2a4a78', glint: '#c8d8ff', sat: 1.0, vig: 0.42 };
LIGHTS.kamar = { sky: '#8a8ab8', ground: '#3a2a2a', hemi: 0.6, sun: '#8a9aff', sunI: 0.2, az: 100, el: 40, fog: '#1a1428', fogNear: 10, fogFar: 40, skyTop: '#03051a', skyHor: '#151c44', stars: 1, sat: 0.95, vig: 0.4, gain: '#e6eaff' };
const fajri = (f, x, y, z, ps = {}, o = {}) => ch('fajri', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.62, seed: 5, ...o });
const darsa = (f, x, y, z, ps = {}, o = {}) => ch('darsa', f, x, y, z, { expr: 'frown', ...ps }, { s: 0.75, seed: 8, ...o });
const day = { netSandal: true };
const kol = (extra = {}) => ({ petro: 1, night: true, tinLock: false, ...extra });
const sea = { night: true };
const shots = [
  // 1a hook: the wet sandal in Bapak's net, Fajri's feet in the same sandals
  { f0: 0, light: 'pagi', dof: { cinf: 5 }, world: () => day,
    cam: [{ u: 0, pos: [2.75, 1.5, 3.75], look: [2.95, 0.8, 2.15], fov: 42 }, { u: 1, pos: [2.8, 1.45, 3.55], look: [2.95, 0.82, 2.15], fov: 40 }],
    actors: (lf, f) => [fajri(f, 3.3, 0.05, 2.95, { expr: 'neutral', look: [-0.4, 0.6] })],
    hud: (lf, f) => [hudText(f, 'SANDAL\nYANG SAMA', 40, 0, 0.7, { size: 125 })] },
  // 1b ...but I'm wearing it
  { f0: 112, light: 'pagi', dof: { cinf: 6 }, world: () => day,
    cam: [{ u: 0, pos: [2.7, 1.25, 4.4], look: [3.2, 0.85, 2.9], fov: 42 }, { u: 1, pos: [2.85, 1.2, 4.3], look: [3.3, 0.95, 2.95], fov: 38 }],
    actors: (lf, f) => [fajri(f, 3.3, 0.05, 2.95, { expr: lf > 20 ? 'shock' : 'neutral', look: [-0.5, 0.6], L: lf > 30 ? 'shock' : 'hang' })] },
  // 2 the two sandals side by side
  { f0: 207, light: 'pagi', dof: { cinf: 8 }, world: () => ({ pair: true }),
    cam: [{ u: 0, pos: [0.855, 0.72, 3.25], look: [0.855, 0.05, 2.6], fov: 44 }, { u: 0.6, pos: [0.865, 0.52, 3.02], look: [0.865, 0.05, 2.6], fov: 40 }, { u: 1, pos: [0.87, 0.5, 3.0], look: [0.865, 0.05, 2.6], fov: 39 }],
    hud: (lf, f) => [hudText(f, 'SAMA PERSIS', 210, 296, 0.72, { size: 125, col: '#ffffff' }), hudText(f, 'TALI KAWAT', 300, 362, 0.72, { size: 125, col: '#ffffff' })] },
  // 2b wet + cold (vapor)
  { f0: 362, light: 'pagi', dof: { cinf: 10 }, world: () => ({ pair: true, vapor: true }),
    cam: [{ u: 0, pos: [1.2, 0.42, 3.05], look: [0.92, 0.1, 2.6], fov: 38 }, { u: 1, pos: [1.14, 0.38, 2.98], look: [0.92, 0.1, 2.6], fov: 36 }],
    hud: (lf, f) => [hudText(f, 'BASAH.', 400, 0, 0.72, { size: 130, col: '#bfe6ff' }), hudText(f, 'DINGIN.', 448, 0, 0.58, { size: 130, col: '#bfe6ff' })] },
  // 3 Bapak turns pale: "Fajri, jauhi perahu."
  { f0: 500, light: 'pagi', dof: { cinf: 3 }, world: () => day,
    cam: [{ u: 0, pos: [1.85, 1.4, 6.6], look: [1.9, 0.95, 2.4], fov: 44 }, { u: 1, pos: [1.85, 1.35, 6.2], look: [1.9, 0.95, 2.4], fov: 42 }],
    actors: (lf, f) => [darsa(f, lerp(1.2, 1.55, M.smooth(ramp(lf, 40, 90))), 0.05, 2.55, { expr: lf < 45 ? 'shock' : 'frown', talk: (f > 550 && f < 562) || (f > 584 && f < 602), R: lf > 50 ? 'reach' : 'hang', step: lf > 40 && lf < 90 ? (lf - 40) / 40 : null }),
      fajri(f, lerp(2.5, 2.2, M.smooth(ramp(lf, 85, 120))), 0.05, 2.85, { expr: 'scared', look: [-0.5, 0.2], step: lf > 85 && lf < 120 ? (lf - 85) / 30 : null })],
    hud: (lf, f) => [hudText(f, 'JAUHI PERAHU', 584, 0, 0.72, { size: 125 })] },
  // 4a "Kalau laut menangkap barangmu..."
  { f0: 627, lift: 0.2, light: 'pagi', dof: { cinf: 10 }, world: () => day,
    cam: [{ u: 0, pos: [1.65, 1.5, 4.3], look: [1.5, 1.4, 2.55], fov: 36 }, { u: 1, pos: [1.62, 1.5, 4.0], look: [1.5, 1.42, 2.55], fov: 34 }],
    actors: (lf, f) => [darsa(f, 1.5, 0.05, 2.55, { expr: 'worry', talk: (f > 627 && f < 665), look: [0.3, 0.1] })] },
  // 4b three chalk marks on the house post
  { f0: 685, light: 'pagi', dof: { cinf: 8 }, world: (lf) => ({ ...day, chalk: lf < 8 ? 0 : lf < 28 ? 1 : lf < 48 ? 2 : 3 }),
    cam: [{ u: 0, pos: [-1.5, 1.35, -2.8], look: [-2.0, 1.0, -4.45], fov: 36 }, { u: 1, pos: [-1.58, 1.3, -3.05], look: [-2.0, 1.0, -4.45], fov: 34 }],
    hud: (lf, f) => [hudText(f, '3 MALAM', 700, 0, 0.72, { size: 140 })] },
  // 5a night: Bapak opens the biscuit tin under the house
  { f0: 777, light: 'kolong', dof: { cinf: 4 }, world: (lf) => kol({ tinLid: M.smooth(ramp(lf, 40, 80)) }),
    cam: [{ u: 0, pos: [-3.35, 1.1, -4.4], look: [-4.1, 0.8, -7.0], fov: 50 }, { u: 1, pos: [-3.45, 1.05, -4.8], look: [-4.1, 0.75, -7.0], fov: 48 }],
    actors: (lf, f) => [darsa(f, -4.35, 0.05, -7.45, { expr: 'worry', L: lf > 30 ? 'reach' : 'hang', look: [0.2, 0.6] })],
    hud: (lf, f) => [hudText(f, 'MALAMNYA', 780, 860, 0.72, { size: 115, col: '#ffffff' })] },
  // 5b six wet things, each tagged with a neighbour's name
  { f0: 882, light: 'kolong', dof: { cinf: 0 }, world: () => kol({ tinLid: 1 }),
    cam: [{ u: 0, pos: [-4.0, 0.98, -6.72], look: [TX, 0.12, TZ], fov: 50 }, { u: 0.65, pos: [-4.0, 0.9, -6.74], look: [TX, 0.12, TZ], fov: 48 }, { u: 1, pos: [-4.02, 0.72, -6.78], look: [TX - 0.02, 0.12, TZ - 0.03], fov: 46 }],
    hud: (lf, f) => [hudText(f, '6 BARANG BASAH', 884, 941, 0.72, { size: 115 }), hudText(f, 'SISIR', 941, 976, 0.72, { size: 135, col: '#ffffff' }), hudText(f, 'PECI', 976, 1009, 0.72, { size: 135, col: '#ffffff' }),
      hudText(f, 'GELANG', 1009, 1043, 0.72, { size: 135, col: '#ffffff' }), hudText(f, 'NAMA TETANGGA', 1045, 0, 0.72, { size: 115 })] },
  // 6 "Mereka masih hidup..." Bapak with the wet peci, half in the dark
  { f0: 1109, lift: 0.2, light: 'kolong', dof: { cinf: 9 }, world: () => kol({ tinLid: 1 }),
    cam: [{ u: 0, pos: [-4.0, 1.38, -5.9], look: [-4.35, 1.25, -7.45], fov: 38 }, { u: 1, pos: [-4.05, 1.38, -6.15], look: [-4.35, 1.27, -7.45], fov: 36 }],
    actors: (lf, f) => [darsa(f, -4.35, 0.05, -7.45, { expr: 'sad', L: 'hold', propL: peciHand, talk: (f > 1109 && f < 1134) || (f > 1167 && f < 1242) })],
    hud: (lf, f) => [hudText(f, 'TIDAK\nDIKEMBALIKAN', 1170, 0, 0.72, { size: 120 })] },
  // 7 the sandal goes in, the lid closes, brass padlock clicks
  { f0: 1265, light: 'kolong', dof: { cinf: 6 }, world: (lf) => kol({ items: 'seven', tinLid: 1 - M.smooth(ramp(lf, 50, 72)), tinLock: lf > 76 }),
    cam: [{ u: 0, pos: [-3.5, 0.85, -5.95], look: [TX, 0.13, TZ], fov: 42 }, { u: 1, pos: [-3.58, 0.78, -6.08], look: [TX, 0.13, TZ], fov: 40 }],
    hud: (lf, f) => [hudText(f, 'DIGEMBOK', 1342, 0, 0.72, { size: 125, col: '#ffd890' })] },
  // 8 second night: Fajri wakes up cold
  { f0: 1375, light: 'kamar', dof: { cinf: 0 }, world: () => ({ room: true, night: true }),
    cam: [{ u: 0, pos: [-5.4, FY + 1.3, -6.85], look: [-5.9, FY + 0.1, -7.6], fov: 46 }, { u: 1, pos: [-5.45, FY + 1.22, -6.95], look: [-5.9, FY + 0.1, -7.62], fov: 44 }],
    actors: (lf, f) => [{ ...fajri(f, -5.9, FY + 0.1, -6.45, { expr: f < 1417 ? 'sleep' : 'scared', look: [0, -0.5] }), face: [-Math.PI / 2, 0, 0], shadow: false, blobOn: false }],
    hud: (lf, f) => [hudText(f, 'MALAM KEDUA', 1380, 0, 0.72, { size: 125, col: '#ffffff' })] },
  // 9a knee-deep in the sea
  { f0: 1470, light: 'malam', dof: { cinf: 3 }, world: () => sea,
    cam: [{ u: 0, pos: [1.4, 0.95, 11.8], look: [0.5, 0.55, 8.5], fov: 42 }, { u: 1, pos: [1.3, 0.9, 11.2], look: [0.5, 0.55, 8.5], fov: 40 }],
    actors: (lf, f) => [fajri(f, 0.5, -0.27, 8.5, { expr: 'scared', look: [0, 0.6], L: 'shock' })],
    hud: (lf, f) => [hudText(f, 'SETINGGI LUTUT', 1495, 0, 0.72, { size: 120, col: '#bfe6ff' })] },
  // 9b wide: alone at the water line, the house far behind
  { f0: 1565, light: 'malam', dof: { cinf: 0 }, world: () => sea,
    cam: [{ u: 0, pos: [2.8, 2.7, 17.5], look: [-1.0, 1.3, 2.0], fov: 46 }, { u: 1, pos: [2.6, 2.6, 16.5], look: [-1.0, 1.3, 2.0], fov: 44 }],
    actors: (lf, f) => [fajri(f, 0.5, -0.27, 8.5, { expr: 'scared', look: [0, 0.3] })] },
  // 10 the wet sandal in my hand
  { f0: 1618, light: 'malam', dof: { cinf: 7 }, world: () => sea,
    cam: [{ u: 0, pos: [0.85, 0.72, 10.3], look: [0.5, 0.5, 8.5], fov: 36 }, { u: 1, pos: [0.8, 0.7, 10.0], look: [0.5, 0.5, 8.5], fov: 34 }],
    actors: (lf, f) => [fajri(f, 0.5, -0.27, 8.5, { expr: 'scared', L: 'hold', propL: sandalHand(0), look: [-0.4, 0.6] })] },
  // 11 the tin is still padlocked
  { f0: 1720, light: 'kolong', dof: { cinf: 8 }, world: () => kol({ items: 'seven', tinLock: true }),
    cam: [{ u: 0, pos: [-3.45, 0.75, -5.8], look: [TX, 0.15, TZ], fov: 40 }, { u: 1, pos: [-3.55, 0.65, -6.0], look: [TX, 0.15, TZ], fov: 38 }],
    hud: (lf, f) => [hudText(f, 'MASIH\nTERKUNCI', 1760, 0, 0.72, { size: 125 })] },
  // 12 question: keep it or throw it back?
  { f0: 1821, light: 'malam', dof: { cinf: 5 }, world: () => sea,
    cam: [{ u: 0, pos: [1.7, 0.9, 11.2], look: [0.5, 0.55, 8.5], fov: 40 }, { u: 1, pos: [1.6, 0.88, 10.8], look: [0.5, 0.55, 8.5], fov: 38 }],
    actors: (lf, f) => [fajri(f, 0.5, -0.27, 8.5, { expr: 'worry', L: 'hold', propL: sandalHand(0), look: [0.5, 0.2] })],
    hud: (lf, f) => [hudText(f, 'SIMPAN\nATAU BUANG?', 1826, 1965, 0.72, { size: 125 })] },
  // 13 end card over the moonlit sea
  { f0: 1965, light: 'malam', dof: { cinf: 0 }, world: () => sea,
    cam: [{ u: 0, pos: [0, 1.3, 1.0], look: [-9, 12.5, 50], fov: 50 }, { u: 1, pos: [0, 1.3, 1.6], look: [-9, 12.5, 50], fov: 48 }],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1965, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
