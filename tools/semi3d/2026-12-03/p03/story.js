// Magnet Kamar Tujuh – Part 1 (59.96 s, 1799 f). World: world_kos7.js (LOCKED for part 1-2)
import { build, ch, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { bagHand, keyHand, bowlHand, phoneCard } from './props_kos7.js';
const TOTAL = 1799;
const BZ = -2.5, rowY = (r) => 1.95 - 0.075 * (r - 0.5), MX = 0.15;
LIGHTS.neon = { sky: '#f4fbff', ground: '#a8b0a8', hemi: 1.3, sun: '#ffffff', sunI: 0.35, az: 60, el: 70, fog: '#dfe8e0', fogNear: 25, fogFar: 80, skyTop: '#101528', skyHor: '#1c2240', sat: 1.02, vig: 0.24 };
LIGHTS.neonNight = { sky: '#dfe8f4', ground: '#7a8088', hemi: 0.95, sun: '#c8d4ff', sunI: 0.2, az: 60, el: 70, fog: '#2a3040', fogNear: 15, fogFar: 60, skyTop: '#05060c', skyHor: '#0a0c18', sat: 0.95, vig: 0.36, gain: '#eef2ff' };
LIGHTS.senja = { sky: '#ffd8b0', ground: '#6a5048', hemi: 1.05, sun: '#ffb070', sunI: 1.3, az: 230, el: 14, fog: '#e8a880', fogNear: 25, fogFar: 140, skyTop: '#5a5a9a', skyHor: '#ffb07a', sat: 1.08, vig: 0.28, shadowExt: 12 };
const sekar = (f, x, y, z, ps = {}, o = {}) => ch('sekar', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.72, seed: 6, ...o });
const ningsih = (f, x, y, z, ps = {}, o = {}) => ch('ningsih', f, x, y, z, { expr: 'smile', ...ps }, { s: 0.7, seed: 9, ...o });
const tari = (f, x, y, z, ps = {}, o = {}) => ch('tari', f, x, y, z, { expr: 'smile', ...ps }, { s: 0.7, seed: 4, ...o });
const sofaSit = (f, ps) => sekar(f, 0, -0.1, 1.35, { sit: true, ...ps }, { blob: false });
const W7 = { sekar: 11.5 };
const shots = [
  // 1 hook: "Mbak cari kamar? Maaf, sudah penuh." at the front door
  { f0: 0, light: 'senja', dof: { cinf: 4 }, world: () => ({ ...W7, door7: 0 }),
    cam: [{ u: 0, pos: [1.5, 1.5, 6.1], look: [1.65, 1.15, 2.4], fov: 44 }, { u: 1, pos: [1.5, 1.48, 5.8], look: [1.65, 1.15, 2.4], fov: 43 }],
    actors: (lf, f) => [ningsih(f, 2.05, 0, 2.3, { expr: 'smile', talk: lf < 64, R: lf > 40 && lf < 64 ? 'shrug' : 'hang' }), sekar(f, 1.32, 0, 3.8, { expr: lf > 34 ? 'shock' : 'neutral', L: 'hold', propL: bagHand, R: 'hold', look: [0.4, 0] })],
    hud: (lf, f) => [hudText(f, 'MBAK CARI\nKAMAR?', 4, 88, 0.74, { size: 120 })] },
  // 2 Bu Ningsih, the landlady
  { f0: 88, lift: 0.2, light: 'senja', dof: { cinf: 10 }, world: () => W7,
    cam: [{ u: 0, pos: [1.85, 1.35, 3.7], look: [2.05, 1.25, 2.3], fov: 36 }, { u: 1, pos: [1.88, 1.35, 3.5], look: [2.05, 1.26, 2.3], fov: 34 }],
    actors: (lf, f) => [ningsih(f, 2.05, 0, 2.3, { expr: 'smile', look: [-0.3, 0] })],
    hud: (lf, f) => [hudText(f, 'BU NINGSIH', 92, 0, 0.74, { size: 120, col: '#ffffff' })] },
  // 2b ...but Sekar has lived in room 7 for three years
  { f0: 172, light: 'neon', dof: { cinf: 5 }, world: () => W7,
    cam: [{ u: 0, pos: [10.4, 1.4, 1.0], look: [10.5, 1.3, -1.2], fov: 46 }, { u: 1, pos: [10.45, 1.42, 0.55], look: [10.5, 1.38, -1.2], fov: 40 }],
    hud: (lf, f) => [hudText(f, '3 TAHUN', 205, 0, 0.74, { size: 140 })] },
  // 3 Sekar laughs, thinking it's a joke
  { f0: 278, lift: 0.2, light: 'senja', dof: { cinf: 9 }, world: () => W7,
    cam: [{ u: 0, pos: [1.05, 1.35, 5.15], look: [1.2, 1.3, 3.8], fov: 36 }, { u: 1, pos: [1.08, 1.35, 4.95], look: [1.2, 1.3, 3.8], fov: 34 }],
    actors: (lf, f) => [sekar(f, 1.2, 0, 3.8, { expr: 'laugh', L: 'hold', propL: bagHand, headTilt: Math.round(4 * Math.sin(lf / 9)) })] },
  // 3b ...but Bu Ningsih stares like at a stranger
  { f0: 352, lift: 0.2, light: 'senja', dof: { cinf: 10 }, world: () => W7,
    cam: [{ u: 0, pos: [1.7, 1.32, 3.6], look: [2.05, 1.27, 2.3], fov: 34 }, { u: 1, pos: [1.78, 1.32, 3.35], look: [2.05, 1.27, 2.3], fov: 32 }],
    actors: (lf, f) => [ningsih(f, 2.05, 0, 2.3, { expr: 'skeptic', look: [-0.4, 0] })],
    hud: (lf, f) => [hudText(f, 'ORANG ASING', 370, 0, 0.74, { size: 125 })] },
  // 4 the living room: the residents board, names on magnets
  { f0: 438, light: 'neon', dof: { cinf: 0 }, world: () => W7,
    cam: [{ u: 0, pos: [1.6, 1.6, 2.2], look: [0.0, 1.3, BZ], fov: 50 }, { u: 1, pos: [0.6, 1.5, 0.4], look: [0.05, 1.45, BZ], fov: 46 }],
    hud: (lf, f) => [hudText(f, 'PAPAN PENGHUNI', 445, 0, 0.74, { size: 115 })] },
  // 4b one rule: a magnet that goes down never goes back up
  { f0: 556, light: 'neon', dof: { cinf: 6 }, world: () => W7,
    cam: [{ u: 0, pos: [0.38, 1.65, -1.2], look: [0.42, 1.7, BZ], fov: 40 }, { u: 1, pos: [0.5, 1.82, -1.75], look: [0.5, 1.85, BZ], fov: 36 }],
    hud: (lf, f) => [hudText(f, 'JANGAN\nDINAIKKAN', 648, 0, 0.74, { size: 125 })] },
  // 5 row 7 is empty...
  { f0: 710, light: 'neon', dof: { cinf: 6 }, world: () => W7,
    cam: [{ u: 0, pos: [0.0, rowY(7), -1.3], look: [0.05, rowY(7), BZ], fov: 36 }, { u: 1, pos: [0.02, rowY(7), -1.5], look: [0.08, rowY(7), BZ], fov: 34 }],
    hud: (lf, f) => [hudText(f, 'KAMAR 7\nKOSONG', 740, 0, 0.74, { size: 120, col: '#ffffff' })] },
  // 5b ...the SEKAR magnet slid to the bottom: PULANG
  { f0: 807, light: 'neon', dof: { cinf: 6 }, world: () => W7,
    cam: [{ u: 0, pos: [0.02, rowY(7), -1.5], look: [0.08, rowY(7), BZ], fov: 34 }, { u: 0.45, pos: [0.1, rowY(11.5) + 0.1, -1.45], look: [0.12, rowY(11.5), BZ], fov: 34 }, { u: 1, pos: [0.12, rowY(11.5) + 0.06, -1.7], look: [0.14, rowY(11.5), BZ], fov: 30 }],
    hud: (lf, f) => [hudText(f, 'PULANG', 879, 0, 0.74, { size: 150, col: '#ff5a4a' })] },
  // 6 Sekar knocks on room 8; Tari opens with her noodles
  { f0: 946, light: 'neon', dof: { cinf: 3 }, world: (lf) => ({ ...W7, door8: M.smooth(ramp(lf, 90, 120)) }),
    cam: [{ u: 0, pos: [11.0, 1.45, 1.05], look: [12.9, 1.2, -1.0], fov: 46 }, { u: 1, pos: [11.3, 1.45, 1.0], look: [13.0, 1.2, -1.0], fov: 44 }],
    actors: (lf, f) => [sekar(f, 12.0, 0, -0.3, { expr: 'worry', R: lf < 50 ? (lf % 16 < 8 ? 'fist' : 'reach') : 'hang', look: [0.5, 0] }), lf > 104 ? tari(f, 12.7, 0, -1.05, { expr: 'smile', L: 'hold', propL: bowlHand }) : null] },
  // 7 "Maaf, Mbak siapa, ya?"
  { f0: 1091, lift: 0.2, light: 'neon', dof: { cinf: 10 }, world: () => ({ ...W7, door8: 1 }),
    cam: [{ u: 0, pos: [12.45, 1.3, 0.25], look: [12.7, 1.25, -1.05], fov: 36 }, { u: 1, pos: [12.48, 1.3, 0.05], look: [12.7, 1.26, -1.05], fov: 34 }],
    actors: (lf, f) => [tari(f, 12.7, 0, -1.05, { expr: lf > 6 ? 'worry' : 'smile', talk: f > 1091 && f < 1129, L: 'hold', propL: bowlHand, look: [-0.3, 0] })],
    hud: (lf, f) => [hudText(f, 'MBAK SIAPA?', 1107, 0, 0.74, { size: 125 })] },
  // 8 that night Sekar moves her magnet back up
  { f0: 1162, light: 'neonNight', dof: { cinf: 4 }, world: (lf) => ({ sekar: lerp(11.5, 7, M.smooth(ramp(lf, 25, 70))), clockH: 22.5, neon: 0.6 }),
    cam: [{ u: 0, pos: [1.6, 1.5, -0.2], look: [0.1, 1.4, BZ], fov: 46 }, { u: 1, pos: [1.45, 1.5, -0.45], look: [0.15, 1.4, BZ], fov: 44 }],
    actors: (lf, f) => [sekar(f, 0.75, 0, -2.0, { expr: 'determined', L: lf > 20 && lf < 75 ? 'reach' : 'hang', look: [-0.5, 0.3] })],
    hud: (lf, f) => [hudText(f, 'MALAM ITU', 1166, 1250, 0.74, { size: 120, col: '#ffffff' })] },
  // 8b she watches the board until 2 a.m.
  { f0: 1253, light: 'neonNight', dof: { cinf: 3 }, world: (lf) => ({ sekar: 7, clockH: lerp(23.2, 26.0, ramp(lf, 0, 70)), neon: 0.6 }),
    cam: [{ u: 0, pos: [-0.3, 1.25, -1.6], look: [0, 0.9, 1.35], fov: 46 }, { u: 1, pos: [-0.25, 1.25, -1.3], look: [0, 0.9, 1.35], fov: 44 }],
    actors: (lf, f) => [sofaSit(f, { expr: 'worry', L: 'belly', R: 'belly', look: [0, 0.3] })],
    hud: (lf, f) => [hudText(f, '02.00', 1290, 0, 0.74, { size: 160, col: '#ffffff' })] },
  // 9 then the magnet moves. Slowly. Down by itself.
  { f0: 1348, light: 'neonNight', dof: { cinf: 6 }, world: (lf) => ({ sekar: lerp(7, 11.5, M.smooth(ramp(lf, 30, 100))), clockH: 26.0, neon: 0.6 }),
    cam: [{ u: 0, pos: [0.05, 1.5, -1.25], look: [0.12, 1.45, BZ], fov: 42 }, { u: 1, pos: [0.08, 1.42, -1.45], look: [0.14, 1.35, BZ], fov: 40 }],
    hud: (lf, f) => [hudText(f, 'TURUN SENDIRI', 1424, 0, 0.74, { size: 120 })] },
  // 10 phone vibrates: 47 missed calls from Ibu
  { f0: 1466, light: 'neonNight', dof: { cinf: 10 }, world: () => ({ sekar: 11.5, clockH: 26.1, neon: 0.6 }),
    cam: [{ u: 0, pos: [-0.3, 1.25, -1.6], look: [0, 0.9, 1.35], fov: 44 }, { u: 1, pos: [-0.28, 1.25, -1.45], look: [0, 0.9, 1.35], fov: 42 }],
    actors: (lf, f) => [sofaSit(f, { expr: 'shock', R: 'phone', phone: true, look: [0.3, 0.5] })],
    hud: (lf, f) => [hudCard(f, 'miss' + (f >= 1503 ? 47 : 0), (g, dw) => phoneCard(g, dw, { mode: 'missed', n: 47, name: 'Ibu' }), 1472, 1614, 0, 0.22, 1.0, 0.75)] },
  // 11 question: stay... or go home?
  { f0: 1614, light: 'neonNight', dof: { cinf: 3 }, world: () => ({ sekar: 11.5, clockH: 26.2, neon: 0.6 }),
    cam: [{ u: 0, pos: [-0.2, 1.3, -1.5], look: [0, 0.9, 1.35], fov: 46 }, { u: 1, pos: [-0.15, 1.28, -1.2], look: [0, 0.9, 1.35], fov: 44 }],
    actors: (lf, f) => [sofaSit(f, { expr: 'sad', L: 'belly', R: 'belly', look: [0, 0.4] })],
    hud: (lf, f) => [hudText(f, 'BERTAHAN\nATAU PULANG?', 1618, 1733, 0.74, { size: 120 })] },
  // 12 end card on the board
  { f0: 1733, light: 'neonNight', dof: { cinf: 5 }, world: () => ({ sekar: 11.5, neon: 0.6, clockH: 26.2 }),
    cam: [{ u: 0, pos: [0.1, 1.3, -1.4], look: [0.12, 1.25, BZ], fov: 46 }, { u: 1, pos: [0.1, 1.28, -1.55], look: [0.12, 1.25, BZ], fov: 44 }],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1733, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
