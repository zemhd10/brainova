// Buku Ronda – Part 1 (60.47 s, 1814 f). World: world_ronda.js (LOCKED for part 1-2)
import { build, ch, card, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { torchHand, penHand, kentHand, coverRule, glare, breath } from './props_ronda.js';
import { rings } from './props_bv.js';
const TOTAL = 1814;
LIGHTS.ronda = { sky: '#6a78b0', ground: '#1e2030', hemi: 0.75, sun: '#8a9ad8', sunI: 0.35, az: 120, el: 50, fog: '#121a30', fogNear: 10, fogFar: 70, skyTop: '#03061a', skyHor: '#18224a', stars: 1, sat: 0.98, vig: 0.42 };
LIGHTS.rondaW = { ...LIGHTS.ronda, hemi: 0.9, fogNear: 16, fogFar: 110 };
LIGHTS.dark = { ...LIGHTS.ronda, hemi: 0.45, sunI: 0.15, vig: 0.55, gain: '#dfe4ff' };
// locked cast
const AX = 0.6, AZ = 3.2, BX = 0.15, BZ = 1.75, IX = 0.85, IZ = 4.35;
const arka = (f, x, y, z, ps = {}, o = {}) => ch('arka', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.76, seed: 3, ...o });
const bapak = (f, x, y, z, ps = {}, o = {}) => ch('bapak', f, x, y, z, { expr: 'frown', ...ps }, { s: 0.73, seed: 9, ...o });
const seno = (f, x, y, z, ps = {}, o = {}) => ch('seno', f, x, y, z, { expr: 'smile', ...ps }, { s: 0.74, seed: 6, ...o });
const ikut = (f, x, y, z, ps = {}, o = {}) => ch('ikut', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.76, seed: 11, tint: '#4a5266', ...o });
const torchAtArka = { from: [BX + 0.25, 1.25, BZ + 0.1], to: [AX, 1.45, AZ] };
const W0 = { bulb: 1, neon: 1, mist: 1 };
const shots = [
  // 1 hook: torch straight in Arka's face
  { f0: 0, light: 'ronda', dof: { cinf: 7 }, world: () => ({ ...W0, torch: { ...torchAtArka, cone: false } }),
    cam: [{ u: 0, pos: [0.45, 1.5, 1.3], look: [AX, 1.38, AZ], fov: 36 }, { u: 1, pos: [0.47, 1.5, 1.45], look: [AX, 1.39, AZ], fov: 35 }],
    actors: (lf, f) => [arka(f, AX, 0.04, AZ, { expr: 'shock', look: [0, -0.2], L: 'shock' })],
    hud: (lf, f) => [hudCard(f, 'glare', (g, dw) => glare(g, dw, 0.75), 0, 50, -0.18, 0.75, 0.9, 1, { noPop: true }), hudText(f, 'SAMPEYAN\nSIAPA?', 2, 50, 0.6, { size: 125 })] },
  // 2 Bapak behind the beam, cold face
  { f0: 48, lift: 0.18, light: 'ronda', dof: { cinf: 8 }, world: () => ({ ...W0, torch: { ...torchAtArka, cone: false } }),
    cam: [{ u: 0, pos: [1.15, 1.45, 3.95], look: [BX, 1.3, BZ], fov: 36 }, { u: 1, pos: [1.05, 1.43, 3.75], look: [BX, 1.32, BZ], fov: 35 }],
    actors: (lf, f) => [bapak(f, BX, 0.04, BZ, { expr: lf < 60 ? 'frown' : 'skeptic', R: 'hold', propR: torchHand, look: [0.4, 0] })] },
  // 3 wide: village mouth, pos ronda, sawah; Arka walks in
  { f0: 160, light: 'rondaW', dof: { cinf: 0 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-5.5, 3.4, 9.5], look: [0.3, 1.0, 1.5], fov: 44 }, { u: 1, pos: [-4.6, 2.9, 8.4], look: [0.4, 1.0, 1.6], fov: 42 }],
    actors: (lf, f) => { const t = M.smooth(ramp(lf, 0, 170)); return [arka(f, lerp(4.2, AX, t), 0.04, AZ, { expr: 'neutral', step: t < 1 ? lf / 22 : null, look: [-0.5, 0] }),
      bapak(f, BX, 0.04, BZ, { R: 'hold', propR: torchHand }), seno(f, -0.65, 0.0, 0.25, { expr: 'smile', sit: true })]; },
    hud: (lf, f) => [hudText(f, 'JAM 02.00', 236, 360, 0.7, { size: 130, col: '#ffffff' })] },
  // 4 "Pak, ini aku. Arka."
  { f0: 360, lift: 0.18, light: 'ronda', dof: { cinf: 7 }, world: () => ({ ...W0, torch: { ...torchAtArka, cone: false } }),
    cam: [{ u: 0, pos: [0.2, 1.45, 5.45], look: [AX, 1.3, AZ], fov: 36 }, { u: 1, pos: [0.25, 1.45, 5.25], look: [AX, 1.32, AZ], fov: 35 }],
    actors: (lf, f) => [arka(f, AX, 0.04, AZ, { expr: lf < 30 ? 'smile' : 'grin', L: lf > 18 ? 'thumb' : 'hang', talk: (f > 366 && f < 374) || (f > 382 && f < 434), look: [-0.4, 0] }),
      bapak(f, BX, 0.04, BZ, { expr: 'frown', R: 'point', propR: torchHand, look: [0.3, 0] })],
    hud: (lf, f) => [hudText(f, 'INI AKU', 386, 0, 0.7, { size: 135, col: '#ffffff' })] },
  // 5 Bapak doesn't answer, pretends to write in the buku ronda
  { f0: 455, light: 'ronda', dof: { cinf: 6 }, world: () => ({ ...W0, book: lf2(455) }),
    cam: [{ u: 0, pos: [1.1, 1.8, 3.1], look: [-0.3, 0.9, 0.85], fov: 40 }, { u: 1, pos: [0.95, 1.72, 2.85], look: [-0.3, 0.9, 0.85], fov: 39 }],
    actors: (lf, f) => [bapak(f, -0.2, 0.04, 1.2, { expr: 'frown', look: [-0.3, 0.8], R: lf > 40 ? 'hold' : 'hang', propR: lf > 40 ? penHand : null, headTilt: -4 })] },
  // 6 inside cover: Kakek's rule (insert)
  { f0: 580, light: 'ronda', dof: { cinf: 10 }, world: () => ({ ...W0, book: 1 }),
    cam: [{ u: 0, pos: [-0.35, 1.25, 1.35], look: [-0.35, 0.57, 0.3], fov: 40 }, { u: 1, pos: [-0.35, 1.15, 1.2], look: [-0.35, 0.57, 0.3], fov: 38 }],
    hud: (lf, f) => [hudCard(f, 'cover' + q(ramp(f, 600, 790), 1), (g, dw) => coverRule(g, dw, q(ramp(f, 600, 790), 1)), 582, 0, 0, 0.15, 1.2, 0.8),
      hudText(f, 'JANGAN SEBUT\nNAMA', 750, 0, 0.78, { size: 115 })] },
  // 7 Mas Seno smiles, "Lho, Ar..."
  { f0: 830, lift: 0.15, light: 'ronda', dof: { cinf: 7 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [0.0, 1.25, 2.85], look: [-0.65, 1.0, 0.25], fov: 38 }, { u: 1, pos: [-0.05, 1.23, 2.65], look: [-0.65, 1.02, 0.25], fov: 37 }],
    actors: (lf, f) => [seno(f, -0.65, 0.0, 0.25, { sit: true, expr: f < 885 ? 'neutral' : 'grin', R: f > 920 ? 'wave' : 'hang', talk: f > 924 && f < 962, look: [0.6, 0] })] },
  // 8 Bapak hits the kentongan, drowning the name
  { f0: 960, light: 'ronda', dof: { cinf: 4 }, world: (lf) => ({ ...W0, kent: ramp(lf, 2, 98) }),
    cam: [{ u: 0, pos: [2.6, 1.55, 3.6], look: [1.25, 1.3, 1.05], fov: 40 }, { u: 1, pos: [2.5, 1.5, 3.35], look: [1.25, 1.3, 1.05], fov: 38 }],
    actors: (lf, f) => { const hit = (lf % 16) < 7; return [bapak(f, 1.45, 0.04, 1.45, { expr: 'determined', R: hit ? 'up' : 'reach', propR: kentHand, L: 'hold', propL: torchHand, look: [-0.4, -0.3] }),
      seno(f, -0.65, 0.0, 0.25, { expr: 'shock', sit: true })]; },
    hud: (lf, f) => [hudText(f, 'DUNG! DUNG!', 975, 0, 0.72, { size: 135, col: '#ffd890' }), hudCard(f, 'rg' + q((f % 24) / 24, 1), (g, dw) => rings(g, dw, q((f % 24) / 24, 1), '#ffe6b0'), 972, 1060, 0.2, 0.3, 0.8, 1, { noPop: true })] },
  // 9 two-shot: Bapak whispers without looking at me
  { f0: 1060, light: 'ronda', dof: { cinf: 6 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [1.35, 1.55, 4.3], look: [0.4, 1.35, 2.3], fov: 38 }, { u: 1, pos: [1.25, 1.52, 4.05], look: [0.4, 1.35, 2.3], fov: 36 }],
    actors: (lf, f) => [arka(f, AX, 0.04, AZ, { expr: 'worry', look: [-0.5, 0] }), bapak(f, 0.35, 0.04, 2.45, { expr: 'worry', talk: f > 1072 && f < 1117 ? false : false, look: [0.7, -0.1], R: 'hold', propR: torchHand })] },
  // 10 CU Bapak: "Jangan noleh. Dari sawah tadi... Pakai jaketmu."
  { f0: 1140, lift: 0.2, light: 'ronda', dof: { cinf: 10 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-0.3, 1.5, 4.4], look: [0.35, 1.4, 2.45], fov: 34 }, { u: 1, pos: [-0.27, 1.5, 4.2], look: [0.35, 1.42, 2.45], fov: 33 }],
    actors: (lf, f) => [bapak(f, 0.35, 0.04, 2.45, { expr: 'worry', look: [0.8, -0.1], talk: (f > 1142 && f < 1156) || (f > 1181 && f < 1251), R: 'hold', propR: torchHand })],
    hud: (lf, f) => [hudText(f, 'JANGAN NOLEH', 1144, 0, 0.74, { size: 125 })] },
  // 11 CU Arka, a dark green shoulder blurred behind him
  { f0: 1270, lift: 0.2, light: 'dark', dof: { cinf: 11 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [0.4, 1.5, 1.35], look: [AX, 1.4, AZ], fov: 34 }, { u: 1, pos: [0.4, 1.5, 1.5], look: [AX, 1.41, AZ], fov: 33 }],
    actors: (lf, f) => [arka(f, AX, 0.04, AZ, { expr: 'scared', look: [0, 0.1], sweat: lf > 20 }), ikut(f, IX + 0.3, 0.04, IZ, { L: 'hang' })],
    hud: (lf, f) => [hudText(f, 'PAKAI JAKETMU', 1274, 1306, 0.74, { size: 120, col: '#ffffff' }), hudText(f, 'MUKANYA\nBELUM JADI', 1308, 0, 0.72, { size: 120 })] },
  // 12 torch goes down: two pairs of sandals
  { f0: 1362, light: 'dark', dof: { cinf: 6 }, world: (lf) => ({ ...W0, sandals: 2, sandalA: [AX, 0.045, AZ + 0.05], sandalB: [AX + 0.06, 0.045, AZ + 0.8],
      torch: { cone: false, i: 5, from: [BX + 0.25, 1.2, BZ + 0.1], to: [lerp(AX, 0.64, M.smooth(ramp(lf, 0, 40))), lerp(1.3, 0.0, M.smooth(ramp(lf, 0, 40))), lerp(AZ, 3.65, M.smooth(ramp(lf, 0, 60)))] } }),
    cam: [{ u: 0, pos: [0.85, 1.25, 2.3], look: [0.64, 0.05, 3.6], fov: 40 }, { u: 1, pos: [0.82, 1.0, 2.55], look: [0.64, 0.05, 3.62], fov: 37 }],
    hud: (lf, f) => [hudText(f, 'DUA PASANG', 1423, 1476, 0.72, { size: 130, col: '#ffffff' }), hudText(f, 'SATU MILIKKU', 1478, 0, 0.72, { size: 125, col: '#ffffff' })] },
  // 13 the other one waits behind me, faceless, half in shadow
  { f0: 1522, light: 'dark', dof: { cinf: 5 }, world: () => ({ ...W0, sandals: 2, sandalA: [AX, 0.045, AZ + 0.05], sandalB: [AX + 0.06, 0.045, AZ + 0.8], torch: { cone: false, i: 5, from: [BX + 0.25, 1.2, BZ + 0.1], to: [0.75, 0.0, 3.8] } }),
    cam: [{ u: 0, pos: [-0.6, 1.3, 1.4], look: [0.8, 1.25, 4.0], fov: 38 }, { u: 1, pos: [-0.5, 1.32, 1.6], look: [0.8, 1.3, 4.0], fov: 35 }],
    actors: (lf, f) => [arka(f, AX, 0.04, AZ, { expr: 'scared', look: [-0.3, 0] }), ikut(f, IX, 0.04, IZ, { headTilt: 4 })],
    hud: (lf, f) => [hudText(f, 'MENUNGGU\nNAMA', 1562, 0, 0.74, { size: 120 })] },
  // 14 question: Arka frozen, breath mist
  { f0: 1632, lift: 0.18, light: 'dark', dof: { cinf: 9 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [0.5, 1.45, 1.4], look: [AX + 0.05, 1.35, AZ], fov: 36 }, { u: 1, pos: [0.5, 1.45, 1.55], look: [AX + 0.05, 1.37, AZ], fov: 35 }],
    actors: (lf, f) => { const k = q(((lf + 10) % 45) / 45, 2); return [arka(f, AX, 0.04, AZ, { expr: 'scared', look: [0, 0] }), ikut(f, IX + 0.1, 0.04, IZ + 0.3),
      card('br' + k, (g, dw) => breath(g, dw, k), AX + 0.12, 0.82, AZ - 0.1, 0.25, { asp: 1, order: 4 })]; },
    hud: (lf, f) => [hudText(f, 'DIAM ATAU\nNOLEH?', 1640, 1746, 0.72, { size: 125 })] },
  // 15 end card over the pos ronda wide
  { f0: 1746, light: 'rondaW', dof: { cinf: 0 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-3.5, 2.8, 10.5], look: [0, 1.3, 2.0], fov: 46 }, { u: 1, pos: [-3.2, 2.7, 9.8], look: [0, 1.3, 2.0], fov: 44 }],
    actors: (lf, f) => [arka(f, AX, 0.04, AZ, { expr: 'scared' }), bapak(f, BX, 0.04, BZ, { R: 'hold', propR: torchHand }), ikut(f, IX, 0.04, IZ)],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1748, 0, 0, 0.55, 0.62, 1.6)] },
];
function lf2(f0) { return 1; }
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
