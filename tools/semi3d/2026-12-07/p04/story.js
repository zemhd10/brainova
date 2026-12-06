// Pinjaman Laut – Part 2 (65.91 s, 1977 f). World: world_feri.js (LOCKED, same design as part 1)
import { build, ch, card, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo, rings } from './props_bv.js';
import { mopHand, jacketHug, mopFloor, clock, clasp } from './props_feri.js';
import { torchHand } from './props_ronda.js';
const TOTAL = 1977;
const DY = 4.0, BZ = 3.0, PY = 2.0;
LIGHTS.feri = { sky: '#7a8ab8', ground: '#1e2638', hemi: 0.9, sun: '#a8b8e8', sunI: 0.5, az: 140, el: 45, fog: '#0e1628', fogNear: 30, fogFar: 230, skyTop: '#02040e', skyHor: '#142040', stars: 1, waterDeep: '#05101e', waterShal: '#163050', glint: '#6a8ab8', sat: 0.95, vig: 0.4, shadowExt: 14 };
LIGHTS.feriW = { ...LIGHTS.feri, hemi: 1.1, sunI: 0.7, shadowExt: 30 };
LIGHTS.lorong = { ...LIGHTS.feri, hemi: 0.8, fogNear: 20, fogFar: 120 };
LIGHTS.past = { ...LIGHTS.feri, sat: 0.35, gain: '#e8e0d0', vig: 0.55 };
LIGHTS.sepia = { ...LIGHTS.feri, sat: 0.15, gain: '#f0d8b0', vig: 0.6 };
LIGHTS.dermaga = { ...LIGHTS.feri, hemi: 1.0, sky: '#c8a070', ground: '#2a2420', fogNear: 25, fogFar: 160, sat: 1.0 };
const fadil = (f, x, y, z, ps = {}, o = {}) => ch('fadil', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.75, seed: 2, ...o });
const sinta = (f, x, y, z, ps = {}, o = {}) => ch('sinta', f, x, y, z, { expr: 'worry', ...ps }, { s: 0.7, seed: 7, ...o });
const lukas = (f, x, y, z, ps = {}, o = {}) => ch('lukas', f, x, y, z, { expr: 'frown', ...ps }, { s: 0.72, seed: 13, ...o });
const nenek = (f, x, y, z, ps = {}, o = {}) => ch('nenek', f, x, y, z, { expr: 'sad', ...ps }, { s: 0.66, seed: 17, ...o });
const petugas = (f, x, y, z, ps = {}, o = {}) => ch('petugas', f, x, y, z, { expr: 'smile', ...ps }, { s: 0.74, seed: 19, ...o });
const pen = (n, f, x, y, z, ps = {}, o = {}) => ch(n, f, x, y, z, { expr: 'neutral', sit: true, ...ps }, { s: 0.72, seed: n.length + 20, ...o });
const INV = { alpha: 0.82 };
const SIT = DY - 0.1, FX = -7.55, SX = -8.0;
const lean = { tilt: -11, headTilt: -10 };
const shots = [
  // 1 hook: passengers on the bench turn to me at once, startled
  { f0: 0, light: 'feri', dof: { cinf: 2 }, world: () => ({}),
    cam: [{ u: 0, pos: [-7.55, DY + 1.55, 7.6], look: [-7.55, DY + 1.0, 3.0], fov: 46 }, { u: 1, pos: [-7.55, DY + 1.53, 7.35], look: [-7.55, DY + 1.0, 3.0], fov: 45 }],
    actors: (lf, f) => { const turn = lf > 12; return [pen('pen1', f, -8.3, DY, 4.5, { sit: false, look: turn ? [0.6, -0.2] : [-0.5, 0.4], expr: turn ? 'shock' : 'neutral' }), pen('pen3', f, -6.8, DY, 4.6, { sit: false, look: turn ? [-0.6, -0.2] : [0, 0.5], expr: turn ? 'shock' : 'neutral' }),
      pen('pen2', f, -9.0, SIT, BZ + 0.05, { look: turn ? [-0.8, 0] : [0.4, 0.4], expr: turn ? 'shock' : 'sleep' }), fadil(f, FX, SIT - 0.02, BZ + 0.04, { expr: lf > 40 ? 'shock' : 'worry', sit: true, look: [-0.4, 0] })]; },
    hud: (lf, f) => [hudText(f, 'MEREKA\nMELIHATKU', 6, 140, 0.7, { size: 120 })] },
  // 2 their view: I sit alone, my shoulder tilted under something invisible
  { f0: 140, lift: 0.1, light: 'feri', dof: { cinf: 4 }, world: () => ({}),
    cam: [{ u: 0, pos: [-10.6, DY + 1.25, 5.4], look: [-7.8, DY + 0.95, 3.0], fov: 38 }, { u: 1, pos: [-10.4, DY + 1.23, 5.2], look: [-7.8, DY + 0.97, 3.0], fov: 36 }],
    actors: (lf, f) => [fadil(f, FX, SIT - 0.02, BZ + 0.04, { expr: 'worry', sit: true, tilt: 5, headTilt: 4, look: [0.5, 0.2] })],
    hud: (lf, f) => [hudText(f, 'SINTA\nHILANG', 150, 0, 0.72, { size: 130 })] },
  // 3 Sinta (only I see her) lifts her head: "Mas? Have you been here all along?"
  { f0: 250, lift: 0.22, light: 'feri', dof: { cinf: 8 }, world: () => ({}),
    cam: [{ u: 0, pos: [-8.0, DY + 1.25, 5.7], look: [-7.95, DY + 1.05, 3.08], fov: 34 }, { u: 1, pos: [-8.0, DY + 1.25, 5.5], look: [-7.95, DY + 1.07, 3.08], fov: 33 }],
    actors: (lf, f) => { const t = M.smooth(ramp(lf, 10, 40)); return [fadil(f, FX, SIT - 0.02, BZ + 0.04, { expr: lf > 60 ? 'smile' : 'worry', sit: true, look: [0.6, 0.2] }),
      sinta(f, SX - 0.1 * t, SIT, BZ + 0.08, { expr: lf > 40 ? 'shock' : 'sad', sit: true, L: 'hold', propL: jacketHug, tilt: q(-11 * (1 - t), 1), headTilt: q(-10 * (1 - t), 0), look: [-0.6, 0], talk: (f > 312 && f < 320) || (f > 341 && f < 371) }, INV)]; },
    hud: (lf, f) => [hudText(f, '"MAS?"', 312, 340, 0.76, { size: 140, col: '#ffffff' })] },
  // 4 flashback (desaturated): the horn three times...
  { f0: 390, light: 'past', flash: true, dof: { cinf: 0 }, world: () => ({}),
    cam: [{ u: 0, pos: [-6.0, DY + 6.0, 9.0], look: [7.2, DY + 7.4, 0], fov: 36 }, { u: 1, pos: [-5.2, DY + 6.2, 8.5], look: [7.2, DY + 7.5, 0], fov: 34 }],
    actors: (lf, f) => [0, 1, 2].map((k) => { const t0 = 430 + k * 27; if (f < t0 || f > t0 + 40) return null; const ph = q((f - t0) / 40, 2);
      return card('horn' + ph, (g, dw) => rings(g, dw, ph * 0.5, '#ffffff'), 6.6, DY + 6.4, 0.6, 1.0, { asp: 1, order: 4 }); }),
    hud: (lf, f) => [hudText(f, 'SEBELUMNYA', 396, 0, 0.72, { size: 125, col: '#ffffff' })] },
  // 5 ...then Sinta touched me; now the sea borrows her
  { f0: 520, light: 'past', dof: { cinf: 5 }, world: () => ({}),
    cam: [{ u: 0, pos: [-7.75, DY + 1.3, 6.2], look: [-7.8, DY + 0.98, 3.0], fov: 38 }, { u: 1, pos: [-7.75, DY + 1.28, 5.9], look: [-7.8, DY + 1.0, 3.0], fov: 36 }],
    actors: (lf, f) => [fadil(f, FX, SIT - 0.02, BZ + 0.04, { expr: 'worry', sit: true, look: [0.6, 0.3] }, lf < 60 ? INV : {}), sinta(f, SX, SIT, BZ + 0.08, { expr: 'sad', sit: true, L: 'hold', propL: jacketHug, ...lean }, lf >= 60 ? INV : {})],
    hud: (lf, f) => [hudText(f, 'SINTA\nMENYENTUHKU', 532, 584, 0.72, { size: 110, col: '#ffffff' }), hudText(f, 'LAUT MEMINJAM\nDIA', 586, 0, 0.72, { size: 110 })] },
  // 6 Pak Lukas picks up his mop: "I wasn't finished."
  { f0: 640, light: 'lorong', dof: { cinf: 4 }, world: () => ({}),
    cam: [{ u: 0, pos: [-4.0, DY + 1.3, 4.6], look: [-1.0, DY + 0.9, 5.3], fov: 42 }, { u: 1, pos: [-3.7, DY + 1.3, 4.7], look: [-1.0, DY + 0.95, 5.3], fov: 40 }],
    actors: (lf, f) => { const up = lf > 40; return [lukas(f, -1.0, DY, 5.4, { expr: up ? 'frown' : 'worry', R: up ? 'hang' : 'reach', propR: up ? mopHand(0.25) : null, look: up ? [-0.6, 0] : [0, 0.8], talk: f > 706 && f < 745, tilt: up ? 0 : 6 }),
      !up ? card('mopF', mopFloor, -0.45, DY + 0.06, 5.25, 0.7, { asp: 1, face: [-Math.PI / 2, 0, 0], ground: DY }) : null]; },
    hud: (lf, f) => [hudText(f, 'BELUM SELESAI', 708, 0, 0.74, { size: 120, col: '#ffffff' })] },
  // 7 CU Lukas: hold her hand until the ship docks, both go home
  { f0: 760, lift: 0.2, light: 'lorong', dof: { cinf: 9 }, world: () => ({}),
    cam: [{ u: 0, pos: [-2.9, DY + 1.45, 6.1], look: [-1.0, DY + 1.34, 5.4], fov: 35 }, { u: 1, pos: [-2.75, DY + 1.45, 6.05], look: [-1.0, DY + 1.36, 5.4], fov: 34 }],
    actors: (lf, f) => [lukas(f, -1.0, DY, 5.4, { expr: lf > 120 ? 'smile' : 'worry', talk: (f > 767 && f < 828) || (f > 835 && f < 864) || (f > 886 && f < 908), L: lf > 20 && lf < 110 ? 'point' : 'hang', look: [-0.5, 0] })],
    hud: (lf, f) => [hudText(f, 'JANGAN\nDILEPAS', 772, 880, 0.74, { size: 130 }), hudText(f, 'DUA-DUANYA\nPULANG', 886, 0, 0.74, { size: 115, col: '#ffffff' })] },
  // 8 so I hold Sinta's hand
  { f0: 925, light: 'feri', dof: { cinf: 6 }, world: () => ({}),
    cam: [{ u: 0, pos: [-7.75, DY + 1.25, 5.6], look: [-7.8, DY + 0.85, 3.0], fov: 38 }, { u: 1, pos: [-7.75, DY + 1.2, 5.3], look: [-7.8, DY + 0.85, 3.0], fov: 36 }],
    actors: (lf, f) => [fadil(f, FX, SIT - 0.02, BZ + 0.04, { expr: 'determined', sit: true, L: 'reach', look: [0.5, 0.2] }), sinta(f, SX - 0.1, SIT, BZ + 0.08, { expr: 'sad', sit: true, R: 'reach', look: [-0.5, 0] }, INV),
      lf > 25 ? card('clasp', (g, dw) => clasp(g, dw), -7.78, DY + 0.38, BZ + 0.25, 0.14, { asp: 1, order: 5 }) : null],
    hud: (lf, f) => [hudText(f, 'GENGGAM', 940, 0, 0.74, { size: 135 })] },
  // 9 two hours: clock spins, hands never let go
  { f0: 995, light: 'feri', dof: { cinf: 9 }, world: (lf) => ({ shoreNear: ramp(lf, 0, 100) }),
    cam: [{ u: 0, pos: [-7.75, DY + 1.0, 4.4], look: [-7.78, DY + 0.5, 3.1], fov: 40 }, { u: 1, pos: [-7.75, DY + 0.95, 4.2], look: [-7.78, DY + 0.5, 3.1], fov: 38 }],
    actors: (lf, f) => [fadil(f, FX, SIT - 0.02, BZ + 0.04, { expr: 'determined', sit: true, L: 'reach' }), sinta(f, SX - 0.1, SIT, BZ + 0.08, { expr: 'sad', sit: true, R: 'reach' }, INV),
      card('clasp', (g, dw) => clasp(g, dw), -7.78, DY + 0.38, BZ + 0.25, 0.14, { asp: 1, order: 5 })],
    hud: (lf, f) => [hudCard(f, 'clk' + q(ramp(f, 1000, 1085) * 2, 2), (g, dw) => clock(g, dw, q(ramp(f, 1000, 1085) * 2, 2)), 998, 0, 0, 0.42, 0.5, 1), hudText(f, '2 JAM', 1004, 0, 0.8, { size: 140 })] },
  // 10 the ship docks, the horn sounds again
  { f0: 1095, light: 'dermaga', dof: { cinf: 0 }, world: () => ({ dock: true }),
    cam: [{ u: 0, pos: [-40, 24, 32], look: [-4, 3, 4], fov: 42 }, { u: 1, pos: [-37, 22, 30], look: [-4, 3, 4], fov: 40 }],
    actors: (lf, f) => [lf > 40 && lf < 95 ? card('horn' + q(((lf - 40) % 27) / 27, 2), (g, dw) => rings(g, dw, q(((lf - 40) % 27) / 27, 2) * 0.5, '#ffffff'), 6.6, DY + 6.4, 0.6, 2.2, { asp: 1, order: 4 }) : null],
    hud: (lf, f) => [hudText(f, 'KAPAL SANDAR', 1102, 0, 0.72, { size: 125, col: '#ffffff' })] },
  // 11 the officer at the stairs greets us both
  { f0: 1180, light: 'dermaga', dof: { cinf: 3 }, world: () => ({ dock: true }),
    cam: [{ u: 0, pos: [-3.2, PY + 1.6, 12.8], look: [-6.0, PY + 1.3, 9.0], fov: 42 }, { u: 1, pos: [-3.4, PY + 1.55, 12.5], look: [-6.0, PY + 1.3, 9.0], fov: 40 }],
    actors: (lf, f) => { const t = M.smooth(ramp(lf, 0, 90)); const y = lerp(DY - 0.6, PY + 0.25, t), z = lerp(7.2, 9.3, t);
      return [petugas(f, -4.9, PY, 10.0, { R: lf > 70 ? 'wave' : 'hang', look: [-0.6, -0.1], talk: (f > 1254 && f < 1270) || (f > 1280 && f < 1286) }),
        fadil(f, -6.25, y, z, { expr: 'smile', step: t < 1 ? lf / 14 : null, L: 'reach' }), sinta(f, -5.75, y + 0.1, z - 0.35, { expr: 'smile', step: t < 1 ? lf / 14 + 0.3 : null, R: 'reach' })]; },
    hud: (lf, f) => [hudText(f, 'KAMI BERDUA', 1190, 1250, 0.72, { size: 125 }), hudText(f, '"HATI-HATI,\nPAK, BU."', 1254, 0, 0.72, { size: 115, col: '#ffffff' })] },
  // 12 I look back: Pak Lukas waves from the deck, empty hand
  { f0: 1300, light: 'dermaga', dof: { cinf: 3 }, world: () => ({ dock: true }),
    cam: [{ u: 0, pos: [-8.0, PY + 1.4, 11.5], look: [-9.0, DY + 1.2, 5.9], fov: 40 }, { u: 1, pos: [-8.1, PY + 1.35, 11.2], look: [-9.0, DY + 1.25, 5.9], fov: 38 }],
    actors: (lf, f) => [lukas(f, -9.0, DY, 5.8, { expr: 'smile', R: lf > 40 ? 'wave' : 'hang', L: lf > 40 ? 'reach' : 'hang' })],
    hud: (lf, f) => [hudText(f, 'TANGAN\nKOSONG', 1360, 0, 0.72, { size: 125, col: '#ffffff' })] },
  // 13 CU Lukas: "I was alone on deck too. 1994."
  { f0: 1410, lift: 0.2, light: 'dermaga', dof: { cinf: 9 }, world: () => ({ dock: true }),
    cam: [{ u: 0, pos: [-8.65, DY + 1.5, 3.7], look: [-9.0, DY + 1.36, 5.8], fov: 36 }, { u: 1, pos: [-8.67, DY + 1.5, 3.85], look: [-9.0, DY + 1.38, 5.8], fov: 35 }],
    actors: (lf, f) => [lukas(f, -9.0, DY, 5.8, { expr: 'sad', talk: (f > 1421 && f < 1465) || (f > 1482 && f < 1507) || (f > 1530 && f < 1566), look: [0.2, 0] })],
    hud: (lf, f) => [hudText(f, 'SENDIRIAN', 1424, 1480, 0.74, { size: 130, col: '#ffffff' }), hudText(f, 'SEJAK 1994', 1484, 0, 0.74, { size: 135 })] },
  // 14 sepia flash: the deck in 1994, Lukas alone at the rail
  { f0: 1525, light: 'sepia', flash: true, dof: { cinf: 2 }, world: () => ({ wet: false }),
    cam: [{ u: 0, pos: [-13.6, DY + 1.6, 1.8], look: [-14.4, DY + 1.2, 5.8], fov: 42 }, { u: 1, pos: [-13.7, DY + 1.55, 2.1], look: [-14.4, DY + 1.2, 5.8], fov: 40 }],
    actors: (lf, f) => [lukas(f, -14.4, DY, 5.7, { expr: 'scared', L: 'reach', look: [0, 0] }, { tint: '#e8d8c0' })],
    hud: (lf, f) => [hudText(f, 'TIDAK ADA YANG\nMENGGENGGAM', 1532, 0, 0.72, { size: 105, col: '#ffffff' })] },
  // 15 on the pier, an old woman shouts one name at the sea: "Lukas!"
  { f0: 1585, light: 'dermaga', dof: { cinf: 3 }, world: () => ({ dock: true }),
    cam: [{ u: 0, pos: [-17.9, PY + 1.3, 11.0], look: [-16.0, PY + 1.05, 8.6], fov: 40 }, { u: 1, pos: [-17.7, PY + 1.28, 10.8], look: [-16.0, PY + 1.07, 8.6], fov: 38 }],
    actors: (lf, f) => [nenek(f, -16.0, PY, 8.6, { expr: lf > 120 ? 'scared' : 'sad', L: lf > 115 ? 'chin' : 'hang', R: 'hold', propR: torchHand, talk: (f > 1709 && f < 1725) || (f > 1746 && f < 1765), look: [0.8, 0] })],
    hud: (lf, f) => [hudText(f, 'LUKAS!', 1710, 1745, 0.72, { size: 160 }), hudText(f, 'LUKAS!', 1746, 0, 0.6, { size: 160 })] },
  // 16 question: me at the bottom of the stairs, one hand holding Sinta, the other open toward Lukas
  { f0: 1778, light: 'dermaga', dof: { cinf: 3 }, world: () => ({ dock: true }),
    cam: [{ u: 0, pos: [-6.0, PY + 1.3, 13.6], look: [-6.2, PY + 1.6, 9.4], fov: 42 }, { u: 1, pos: [-6.0, PY + 1.28, 13.2], look: [-6.2, PY + 1.65, 9.4], fov: 40 }],
    actors: (lf, f) => [lukas(f, -8.5, DY, 5.85, { expr: 'smile', R: 'wave' }, { s: 0.72 }), fadil(f, -6.3, PY + 0.25, 9.5, { expr: 'worry', L: 'reach', R: 'point', look: [-0.3, -0.6] }), sinta(f, -5.75, PY + 0.25, 9.6, { expr: 'worry', R: 'reach', look: [-0.3, -0.5] })],
    hud: (lf, f) => [hudText(f, 'TURUN ATAU\nKEMBALI?', 1786, 1896, 0.72, { size: 115 }), hudCard(f, 'logo', (g, dw) => logo(g, dw), 1896, 0, 0, 0.55, 0.5, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
