// Buku Ronda – Part 2 (66.87 s, 2006 f). World: world_ronda.js (LOCKED, same design as part 1)
import { build, ch, card, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { torchHand, penHand, namesPage, glare, breath } from './props_ronda.js';
import { ell, fillStroke } from './chars.js';
const TOTAL = 2006;
LIGHTS.ronda = { sky: '#6a78b0', ground: '#1e2030', hemi: 0.75, sun: '#8a9ad8', sunI: 0.35, az: 120, el: 50, fog: '#121a30', fogNear: 10, fogFar: 70, skyTop: '#03061a', skyHor: '#18224a', stars: 1, sat: 0.98, vig: 0.42 };
LIGHTS.rondaW = { ...LIGHTS.ronda, hemi: 0.9, fogNear: 16, fogFar: 110 };
LIGHTS.dark = { ...LIGHTS.ronda, hemi: 0.45, sunI: 0.15, vig: 0.55, gain: '#dfe4ff' };
LIGHTS.flash = { ...LIGHTS.ronda, sat: 0.3, gain: '#f0e0c8', vig: 0.6 };
const AX = 0.6, AZ = 3.2, BX = 0.15, BZ = 1.75, IX = 0.85, IZ = 4.35;
const arka = (f, x, y, z, ps = {}, o = {}) => ch('arka', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.76, seed: 3, ...o });
const bapak = (f, x, y, z, ps = {}, o = {}) => ch('bapak', f, x, y, z, { expr: 'frown', ...ps }, { s: 0.73, seed: 9, ...o });
const seno = (f, x, y, z, ps = {}, o = {}) => ch('seno', f, x, y, z, { expr: 'worry', sit: true, ...ps }, { s: 0.74, seed: 6, ...o });
const ikut = (f, x, y, z, ps = {}, o = {}) => ch('ikut', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.76, seed: 11, tint: '#5a6276', ...o });
const laila = (f, x, y, z, ps = {}, o = {}) => ch('laila', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.56, seed: 4, ...o });
const handCard = (x, y, z) => card('hand', (g, dw) => { ell(g, dw / 2, 500, 150, 110); fillStroke(g, '#b98258', 14); g.strokeStyle = '#2a2030'; g.lineWidth = 10; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(dw / 2 - 120, 500 + i * 50); g.lineTo(dw / 2 + 40, 500 + i * 50); g.stroke(); } }, x, y, z, 0.1, { asp: 1, order: 5 });
const W0 = { bulb: 1, neon: 1, mist: 1 };
const OLD = ['Sarji', 'Wakidi', 'Rohmat', 'Sutini', 'Paimin', 'Darto', 'Giyem'];
const shots = [
  // 1 hook: Laila runs from the house, shouting
  { f0: 0, light: 'rondaW', dof: { cinf: 3 }, world: () => W0,
    cam: [{ u: 0, pos: [-3.6, 1.3, 6.3], look: [-6.3, 0.85, 2.5], fov: 38 }, { u: 1, pos: [0.2, 1.3, 5.9], look: [-1.8, 0.85, 2.4], fov: 38 }],
    actors: (lf, f) => { const t = ramp(lf, 0, 115); return [laila(f, lerp(-6.5, -1.4, t), 0.04, 2.5, { expr: 'grin', talk: lf > 60, L: 'run', R: 'run', step: lf / 12 }),
      bapak(f, BX, 0.04, BZ, { expr: 'shock', R: 'hold', propR: torchHand, look: [-0.6, 0] }), arka(f, AX, 0.04, AZ, { expr: 'shock', look: [-0.6, 0] }), seno(f, -0.65, 0.0, 0.25)]; },
    hud: (lf, f) => [hudText(f, 'MAS AR…', 76, 112, 0.7, { size: 140 })] },
  // 2 Bapak clamps her mouth just in time
  { f0: 112, light: 'ronda', dof: { cinf: 6 }, world: () => W0,
    cam: [{ u: 0, pos: [-0.3, 1.25, 5.0], look: [-0.7, 1.05, 2.1], fov: 38 }, { u: 1, pos: [-0.33, 1.23, 4.8], look: [-0.7, 1.07, 2.1], fov: 37 }],
    actors: (lf, f) => [laila(f, -0.95, 0.04, 2.2, { expr: 'shock', look: [0.4, 0] }), bapak(f, -0.45, 0.04, 2.0, { expr: 'determined', L: 'reach', look: [-0.6, 0] }), lf > 3 ? handCard(-0.88, 0.68, 2.42) : null],
    hud: (lf, f) => [hudText(f, 'TEPAT WAKTU', 140, 0, 0.72, { size: 125, col: '#ffffff' })] },
  // 3 flashback: torch in my face
  { f0: 195, light: 'flash', flash: true, dof: { cinf: 6 }, world: () => ({ ...W0, torch: { from: [BX + 0.25, 1.25, BZ + 0.1], to: [AX, 1.45, AZ], cone: false } }),
    cam: [{ u: 0, pos: [0.45, 1.5, 1.3], look: [AX, 1.38, AZ], fov: 36 }, { u: 1, pos: [0.47, 1.5, 1.5], look: [AX, 1.39, AZ], fov: 35 }],
    actors: (lf, f) => [arka(f, AX, 0.04, AZ, { expr: 'shock', L: 'shock' })],
    hud: (lf, f) => [hudCard(f, 'glare', (g, dw) => glare(g, dw, 0.6), 195, 290, -0.18, 0.75, 0.9, 1, { noPop: true }), hudText(f, 'SEBELUMNYA', 198, 0, 0.72, { size: 125, col: '#ffffff' })] },
  // 4 flashback: someone followed me from the sawah, in my jacket
  { f0: 290, light: 'flash', dof: { cinf: 0 }, world: () => W0,
    cam: [{ u: 0, pos: [-1.0, 1.5, 3.0], look: [-3.5, 1.0, 9.0], fov: 40 }, { u: 1, pos: [-1.2, 1.45, 3.4], look: [-3.5, 1.0, 8.5], fov: 38 }],
    actors: (lf, f) => [ikut(f, -3.5, 0.1, lerp(11, 7.0, ramp(lf, 0, 165)), { step: lf / 20 })],
    hud: (lf, f) => [hudText(f, 'JAKETKU', 355, 398, 0.72, { size: 130, col: '#ffffff' }), hudText(f, 'MENUNGGU\nNAMAKU', 400, 0, 0.72, { size: 120, col: '#ffffff' })] },
  // 5 now: it stands right behind me, breath copying mine
  { f0: 455, lift: 0.15, light: 'dark', dof: { cinf: 8 }, world: () => W0,
    cam: [{ u: 0, pos: [0.0, 1.45, 0.75], look: [0.4, 1.35, 3.8], fov: 36 }, { u: 1, pos: [0.02, 1.45, 0.95], look: [0.4, 1.37, 3.8], fov: 35 }],
    actors: (lf, f) => { const k = q(((lf) % 40) / 40, 2); return [arka(f, AX, 0.04, AZ, { expr: 'scared', look: [-0.2, 0], sweat: true }), ikut(f, 0.15, 0.04, IZ - 0.2, { headTilt: 3 }, { tint: '#6c7488' }),
      lf > 95 ? card('b1' + k, (g, dw) => breath(g, dw, k), AX + 0.1, 0.82, AZ - 0.1, 0.25, { asp: 1, order: 4 }) : null,
      lf > 95 ? card('b2' + k, (g, dw) => breath(g, dw, k), 0.25, 0.82, IZ - 0.3, 0.25, { asp: 1, order: 4, tint: '#9aa4b8' }) : null]; },
    hud: (lf, f) => [hudText(f, 'DI BELAKANGKU', 462, 0, 0.74, { size: 120 })] },
  // 6 the old pages: full of crossed-out names
  { f0: 600, light: 'ronda', dof: { cinf: 10 }, world: () => ({ ...W0, book: 1 }),
    cam: [{ u: 0, pos: [-0.35, 1.25, 1.35], look: [-0.35, 0.57, 0.3], fov: 40 }, { u: 1, pos: [-0.35, 1.15, 1.2], look: [-0.35, 0.57, 0.3], fov: 38 }],
    hud: (lf, f) => [hudCard(f, 'old' + q(ramp(f, 670, 725) * 7, 1), (g, dw) => namesPage(g, dw, OLD, q(ramp(f, 670, 725) * 7, 1), { old: true }), 610, 0, 0, 0.15, 1.2, 0.8),
      hudText(f, 'PENUH NAMA\nDICORET', 672, 0, 0.78, { size: 110 })] },
  // 7 whisper: one name, one person
  { f0: 740, lift: 0.18, light: 'ronda', dof: { cinf: 7 }, world: () => W0,
    cam: [{ u: 0, pos: [-0.9, 1.5, 4.9], look: [0.4, 1.35, 2.9], fov: 36 }, { u: 1, pos: [-0.8, 1.48, 4.65], look: [0.4, 1.37, 2.9], fov: 34 }],
    actors: (lf, f) => [arka(f, AX, 0.04, AZ, { expr: 'worry', look: [-0.3, 0] }), bapak(f, 0.1, 0.04, 2.85, { expr: 'worry', look: [0.8, -0.1], headTilt: 6, talk: (f > 750 && f < 797) || (f > 834 && f < 899) })],
    hud: (lf, f) => [hudText(f, 'SATU NAMA,\nSATU ORANG', 752, 830, 0.74, { size: 115 }), hudText(f, 'YANG MENJAWAB\nDULUAN', 836, 0, 0.74, { size: 110, col: '#ffffff' })] },
  // 8 Bapak turns to the sawah and shouts
  { f0: 920, light: 'rondaW', dof: { cinf: 0 }, world: (lf) => ({ ...W0, mist: 1 - 0.5 * ramp(lf, 100, 140) }),
    cam: [{ u: 0, pos: [-1.6, 1.0, 1.0], look: [0.3, 1.4, 6.5], fov: 44 }, { u: 1, pos: [-1.4, 0.95, 1.3], look: [0.3, 1.5, 6.5], fov: 42 }],
    actors: (lf, f) => [bapak(f, 0.2, 0.04, 4.9, { expr: lf > 90 ? 'shock' : 'determined', L: lf > 85 ? 'chin' : 'hang', R: lf > 85 ? 'chin' : 'hang', talk: (f > 1018 && f < 1032) || (f > 1046 && f < 1058) })],
    hud: (lf, f) => [hudText(f, 'ARKA!', 1018, 1046, 0.72, { size: 160 }), hudText(f, 'PULANG!', 1046, 0, 0.72, { size: 160 })] },
  // 9 behind me, something answers
  { f0: 1080, lift: 0.18, light: 'dark', dof: { cinf: 9 }, world: () => W0,
    cam: [{ u: 0, pos: [0.4, 1.5, 1.35], look: [AX, 1.4, AZ], fov: 34 }, { u: 1, pos: [0.4, 1.5, 1.55], look: [AX, 1.41, AZ], fov: 33 }],
    actors: (lf, f) => [arka(f, AX, 0.04, AZ, { expr: lf > 60 ? 'shock' : 'scared', sweat: true }), ikut(f, IX + 0.2, 0.04, IZ, { talk: f > 1144 && f < 1155 })],
    hud: (lf, f) => [hudText(f, '"IYA, PAK."', 1146, 0, 0.74, { size: 130, col: '#ffffff' })] },
  // 10 it walks into the sawah, with my voice
  { f0: 1175, light: 'rondaW', dof: { cinf: 0 }, world: () => W0,
    cam: [{ u: 0, pos: [1.6, 1.7, 2.5], look: [-3.2, 0.9, 10.0], fov: 40 }, { u: 1, pos: [1.4, 1.75, 2.7], look: [-3.4, 0.9, 13.0], fov: 38 }],
    actors: (lf, f) => { const t = ramp(lf, 0, 125); return [ikut(f, lerp(-1.5, -3.5, M.smooth(ramp(lf, 0, 30))), 0.1, lerp(5.2, 14, t), { step: lf / 20 }, { alpha: q(1 - 0.6 * ramp(lf, 70, 125), 2) }),
      arka(f, AX, 0.04, AZ, { expr: 'scared', look: [-0.4, 0.2] })]; },
    hud: (lf, f) => [hudText(f, 'DENGAN SUARAKU', 1255, 0, 0.72, { size: 115, col: '#ffffff' })] },
  // 11 Bapak holds my shoulders: your name is Bayu
  { f0: 1300, lift: 0.18, light: 'ronda', dof: { cinf: 7 }, world: () => W0,
    cam: [{ u: 0, pos: [1.45, 1.6, 4.7], look: [0.1, 1.3, 2.6], fov: 38 }, { u: 1, pos: [1.38, 1.58, 4.5], look: [0.1, 1.32, 2.6], fov: 37 }],
    actors: (lf, f) => [arka(f, 0.95, 0.04, AZ + 0.15, { expr: 'sad', look: [-0.5, 0] }), bapak(f, 0.1, 0.04, 2.6, { expr: 'sad', L: 'hang', R: 'reach', look: [0.6, 0], talk: (f > 1363 && f < 1412) })],
    hud: (lf, f) => [hudText(f, 'NAMAMU\nBAYU', 1394, 0, 0.74, { size: 130 })] },
  // 12 Arka struck out
  { f0: 1440, light: 'ronda', dof: { cinf: 10 }, world: () => ({ ...W0, book: 1 }),
    cam: [{ u: 0, pos: [-0.35, 1.25, 1.35], look: [-0.35, 0.57, 0.3], fov: 40 }, { u: 1, pos: [-0.35, 1.15, 1.2], look: [-0.35, 0.57, 0.3], fov: 38 }],
    hud: (lf, f) => [hudCard(f, 'arka' + q(ramp(f, 1480, 1505), 1), (g, dw) => namesPage(g, dw, ['Wagino', 'Sumi', 'Arka'], 2 + q(ramp(f, 1480, 1505), 1)), 1442, 0, 0, 0.15, 1.2, 0.8)] },
  // 13 the first page: Bapak's real name, crossed out by Kakek, 1986
  { f0: 1525, light: 'flash', dof: { cinf: 10 }, world: () => ({ ...W0, book: 1 }),
    cam: [{ u: 0, pos: [-0.3, 1.2, 1.3], look: [-0.35, 0.57, 0.3], fov: 40 }, { u: 1, pos: [-0.3, 1.1, 1.15], look: [-0.35, 0.57, 0.3], fov: 38 }],
    hud: (lf, f) => [hudCard(f, 'first' + q(ramp(f, 1690, 1725), 1), (g, dw) => namesPage(g, dw, ['Suryo'], 1, { old: true, year: '1986', finger: q(ramp(f, 1690, 1725), 1) }), 1527, 0, 0, 0.15, 1.2, 0.8),
      hudText(f, 'HALAMAN\nPERTAMA', 1536, 1625, 0.8, { size: 105, col: '#ffffff' }), hudText(f, '40 TAHUN LALU', 1630, 1705, 0.8, { size: 110, col: '#ffffff' }), hudText(f, 'NAMA ASLI\nBAPAK', 1708, 0, 0.8, { size: 115 })] },
  // 14 so who is Bapak really?
  { f0: 1745, lift: 0.18, light: 'dark', dof: { cinf: 8 }, world: () => W0,
    cam: [{ u: 0, pos: [0.15, 1.5, 3.95], look: [0.0, 1.35, 1.65], fov: 36 }, { u: 1, pos: [0.15, 1.48, 3.7], look: [0.0, 1.37, 1.65], fov: 34 }],
    actors: (lf, f) => [bapak(f, 0.0, 0.04, 1.65, { expr: 'skeptic', look: [0, 0], R: 'hold', propR: torchHand })],
    hud: (lf, f) => [hudText(f, 'BAPAK\nSIAPA?', 1788, 0, 0.74, { size: 135 })] },
  // 15 question: far view, a figure at the end of the pematang turns
  { f0: 1840, light: 'rondaW', dof: { cinf: 0 }, world: () => W0,
    cam: [{ u: 0, pos: [3.5, 3.0, -1.5], look: [-2.5, 0.8, 14.0], fov: 44 }, { u: 1, pos: [3.2, 2.9, -1.0], look: [-2.6, 0.8, 14.0], fov: 42 }],
    actors: (lf, f) => [arka(f, AX, 0.04, AZ, { expr: 'sad' }), bapak(f, BX, 0.04, BZ, { R: 'hold', propR: torchHand }), ikut(f, -3.5, 0.1, 15, { headTilt: q(Math.min(1, lf / 40) * 8, 0) }, { alpha: 0.7 })],
    hud: (lf, f) => [hudText(f, 'NAMA BARU\nATAU LAMA?', 1848, 1940, 0.72, { size: 120 }), hudCard(f, 'logo', (g, dw) => logo(g, dw), 1940, 0, 0, 0.55, 0.5, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
