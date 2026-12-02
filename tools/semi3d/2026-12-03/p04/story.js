// Magnet Kamar Tujuh – Part 2 (64.96 s, 1949 f). World: world_kos7.js (LOCKED, same as part 1)
import { build, ch, card, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard } from './props_bv.js';
import { followLogo } from './props_patok.js';
import { ticketHand, phoneCard, ketupat, oldBook } from './props_kos7.js';
import { OL, ball } from './chars.js';
const TOTAL = 1949;
const BZ = -2.5, rowY = (r) => 1.95 - 0.075 * (r - 0.5);
LIGHTS.neon = { sky: '#f4fbff', ground: '#a8b0a8', hemi: 1.3, sun: '#ffffff', sunI: 0.35, az: 60, el: 70, fog: '#dfe8e0', fogNear: 25, fogFar: 80, skyTop: '#101528', skyHor: '#1c2240', sat: 1.02, vig: 0.24 };
LIGHTS.neonNight = { sky: '#dfe8f4', ground: '#7a8088', hemi: 0.95, sun: '#c8d4ff', sunI: 0.2, az: 60, el: 70, fog: '#2a3040', fogNear: 15, fogFar: 60, skyTop: '#05060c', skyHor: '#0a0c18', sat: 0.95, vig: 0.36, gain: '#eef2ff' };
LIGHTS.subuhRoom = { sky: '#a8b8e0', ground: '#4a5060', hemi: 0.95, sun: '#c8d0ff', sunI: 0.3, az: 60, el: 60, fog: '#3a4060', fogNear: 15, fogFar: 60, skyTop: '#2a3460', skyHor: '#8a90b8', sat: 0.9, vig: 0.34, gain: '#e4ecff' };
LIGHTS.subuh = { sky: '#d8c8d8', ground: '#5a5060', hemi: 1.05, sun: '#ffc8a0', sunI: 0.9, az: 20, el: 10, fog: '#b8a8c0', fogNear: 25, fogFar: 160, skyTop: '#4a5a8a', skyHor: '#f0c0a8', sat: 1.0, vig: 0.26, shadowExt: 14 };
LIGHTS.kampung = { sky: '#fff1dc', ground: '#8a7050', hemi: 1.25, sun: '#fff0d0', sunI: 1.5, az: 50, el: 45, fog: '#e8dcc0', fogNear: 30, fogFar: 160, skyTop: '#5d9ee0', skyHor: '#e8eef0', sat: 1.08, vig: 0.22, shadowExt: 12 };
const sekar = (f, x, y, z, ps = {}, o = {}) => ch('sekar', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.72, seed: 6, ...o });
const ningsih = (f, x, y, z, ps = {}, o = {}) => ch('ningsih', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.7, seed: 9, ...o });
const tari = (f, x, y, z, ps = {}, o = {}) => ch('tari', f, x, y, z, { expr: 'smile', ...ps }, { s: 0.7, seed: 4, ...o });
const ibuk = (f, x, y, z, ps = {}, o = {}) => ch('ibuk', f, x, y, z, { expr: 'worry', ...ps }, { s: 0.7, seed: 11, ...o });
const MANTAN = { skin: '#e2b994', hair: 'kerudung', hairCol: '#6a9a7a', top: 'dress', col: '#c8705a', pads: '#e0a090', pants: '#c8705a', shoes: '#4a3424' };
const broomHand = (() => { const fn = (g, x, y) => { g.strokeStyle = OL; g.lineWidth = 16; g.beginPath(); g.moveTo(x - 20, y - 160); g.lineTo(x + 30, y + 260); g.stroke(); g.strokeStyle = '#c8a060'; g.lineWidth = 9; g.stroke();
  g.fillStyle = '#d8b46a'; g.beginPath(); g.moveTo(x + 10, y + 240); g.lineTo(x + 90, y + 330); g.lineTo(x - 40, y + 330); g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = OL; g.stroke(); ball(g, x, y, 22, '#ffffff'); };
  Object.defineProperty(fn, 'name', { value: 'broom' }); return fn; })();
const bust = (c) => { const d = c.draw; return { ...c, key: c.key + 'bust', draw: (g) => { g.save(); g.beginPath(); g.rect(-100, 0, 900, 560); g.clip(); d(g); g.restore(); }, blobOn: false, shadow: false }; };
const P4 = { sekar: 11.5, tari: 8 };
const busAt = (lf) => ({ x: 43 + 1.5 * M.easeIn(ramp(lf, 10, 98)) + 4 * M.easeIn(ramp(lf, 98, 170)), on: 1 });
const shots = [
  // 1 hook: SEKAR in the PULANG column
  { f0: 0, light: 'neon', dof: { cinf: 6 }, world: () => P4,
    cam: [{ u: 0, pos: [0.1, rowY(11.5) + 0.12, -1.55], look: [0.14, rowY(11.5), BZ], fov: 32 }, { u: 1, pos: [0.1, rowY(11.5) + 0.25, -1.3], look: [0.12, rowY(10), BZ], fov: 36 }],
    hud: (lf, f) => [hudText(f, 'DILUPAKAN', 8, 0, 0.74, { size: 140 })] },
  // 1b Tari and Bu Ningsih walk past without looking at her
  { f0: 60, light: 'neon', dof: { cinf: 0 }, world: () => P4,
    cam: [{ u: 0, pos: [2.6, 1.55, -1.9], look: [-0.6, 1.0, 1.0], fov: 52 }, { u: 1, pos: [2.5, 1.52, -1.7], look: [-0.6, 1.0, 1.0], fov: 50 }],
    actors: (lf, f) => [sekar(f, -0.7, 0, 0.95, { expr: 'sad', look: [-0.4, 0] }), tari(f, lerp(-2.4, 2.0, ramp(lf, 0, 100)), 0, 0.15, { expr: 'smile', step: lf / 16, look: [0.6, 0] }), ningsih(f, lerp(-3.2, 1.4, ramp(lf, 5, 100)), 0, -0.25, { expr: 'smile', step: lf / 18, look: [0.6, 0] })] },
  // 2 47 calls from Ibu; Sekar calls back from the stairs
  { f0: 160, light: 'neonNight', dof: { cinf: 4 }, world: () => ({ ...P4, neon: 0.6 }),
    cam: [{ u: 0, pos: [13.2, 1.5, -0.4], look: [15.6, 1.4, 0.6], fov: 44 }, { u: 1, pos: [13.5, 1.5, -0.35], look: [15.6, 1.45, 0.6], fov: 40 }],
    actors: (lf, f) => [sekar(f, 15.62, 0.54, 0.6, { expr: 'worry', R: lf > 70 ? 'ear' : 'phone', phone: true, look: [-0.3, 0.2] })],
    hud: (lf, f) => [hudText(f, '47 PANGGILAN', 165, 233, 0.74, { size: 120 })] },
  // 3 Ibu in the village kitchen: "Sekar? Nak, kamu di mana? Ibu mimpi kamu hilang."
  { f0: 285, lift: 0.15, light: 'kampung', dof: { cinf: 6 }, world: () => P4,
    cam: [{ u: 0, pos: [-40.3, 1.35, 2.2], look: [-40.0, 1.15, -0.6], fov: 42 }, { u: 1, pos: [-40.25, 1.35, 1.8], look: [-40.0, 1.17, -0.6], fov: 40 }],
    actors: (lf, f) => [ibuk(f, -40.0, 0, -0.6, { expr: 'worry', R: 'ear', phone: true, L: 'phone', talk: (f > 285 && f < 296) || (f > 320 && f < 327) || (f > 342 && f < 365) || (f > 382 && f < 419) })],
    hud: (lf, f) => [hudText(f, 'IBU MIMPI\nKAMU HILANG', 385, 0, 0.74, { size: 115, col: '#ffffff' })] },
  // 4 Ibu still remembers. Only Ibu.
  { f0: 449, lift: 0.22, light: 'neonNight', dof: { cinf: 10 }, world: () => ({ ...P4, neon: 0.6 }),
    cam: [{ u: 0, pos: [14.25, 1.7, 0.2], look: [15.62, 1.62, 0.6], fov: 38 }, { u: 1, pos: [14.4, 1.7, 0.25], look: [15.62, 1.63, 0.6], fov: 36 }],
    actors: (lf, f) => [sekar(f, 15.62, 0.54, 0.6, { expr: 'sad', R: 'ear', phone: true, sweat: lf > 30, look: [-0.3, 0.3] })],
    hud: (lf, f) => [hudText(f, 'CUMA IBU', 490, 0, 0.74, { size: 140 })] },
  // 5 Sekar searches Bu Ningsih's drawer
  { f0: 535, light: 'neonNight', dof: { cinf: 4 }, world: (lf) => ({ ...P4, neon: 0.6, drawer: M.smooth(ramp(lf, 8, 35)), book: lf > 34 }),
    cam: [{ u: 0, pos: [-0.7, 1.5, 0.9], look: [-2.15, 0.85, -1.35], fov: 46 }, { u: 1, pos: [-0.85, 1.45, 0.7], look: [-2.15, 0.85, -1.35], fov: 44 }],
    actors: (lf, f) => [sekar(f, -2.0, 0, -1.75, { expr: 'determined', L: 'reach', R: lf > 34 ? 'reach' : 'hang', look: [-0.6, 0.6] })] },
  // 5b the old book: names since the 80s, "Sudah pulang. Ibunya menunggu."
  { f0: 590, light: 'neonNight', dof: { cinf: 12 }, world: () => ({ ...P4, neon: 0.6, drawer: 1, book: true }),
    cam: [{ u: 0, pos: [-2.0, 1.35, -0.4], look: [-2.5, 0.85, -0.85], fov: 40 }, { u: 1, pos: [-2.05, 1.3, -0.45], look: [-2.5, 0.85, -0.85], fov: 38 }],
    hud: (lf, f) => [hudCard(f, 'book' + q(M.smooth(ramp(f, 700, 880)), 2), (g, dw) => oldBook(g, dw, M.smooth(ramp(f, 700, 880))), 594, 0, 0, 0.12, 1.1, 0.8),
      hudText(f, 'SEJAK 1980-AN', 600, 694, 0.8, { size: 110 }), hudText(f, 'IBUNYA MENUNGGU', 863, 0, 0.8, { size: 110 })] },
  // 6 they didn't vanish: they went home to the village
  { f0: 913, light: 'kampung', dof: { cinf: 3 }, world: () => P4,
    cam: [{ u: 0, pos: [-30.6, 1.45, 3.4], look: [-31.6, 1.0, -0.8], fov: 44 }, { u: 1, pos: [-30.9, 1.42, 2.9], look: [-31.6, 1.0, -0.8], fov: 42 }],
    actors: (lf, f) => [ch('mantan', f, -31.6, 0, -0.6, { expr: 'smile', R: 'hold', propL: broomHand, L: 'hold', headTilt: Math.round(5 * Math.sin(lf / 22)) }, { s: 0.7, seed: 13, spec: MANTAN })],
    hud: (lf, f) => [hudText(f, 'TIDAK HILANG', 920, 0, 0.74, { size: 125 })] },
  // 7 two Eids without going home
  { f0: 1065, light: 'neonNight', dof: { cinf: 10 }, world: () => ({ ...P4, neon: 0.6 }),
    cam: [{ u: 0, pos: [-0.3, 1.25, -1.6], look: [0, 0.9, 1.35], fov: 44 }, { u: 1, pos: [-0.28, 1.25, -1.45], look: [0, 0.9, 1.35], fov: 42 }],
    actors: (lf, f) => [sekar(f, 0, -0.1, 1.35, { sit: true, expr: 'sad', R: 'phone', phone: true, look: [0.3, 0.5] }, { blob: false })],
    hud: (lf, f) => [hudCard(f, 'gal', (g, dw) => phoneCard(g, dw, { mode: 'chat', name: 'Ibu', avatar: '#d8b49a', lines: [{ t: '', img: ketupat }, { t: 'pulang ya nak', me: false }, { t: 'maaf bu, sibuk', me: true }] }), 1066, 0, 0, 0.18, 1.0, 0.75),
      hudText(f, '2 LEBARAN', 1070, 0, 0.82, { size: 125 })] },
  // 8 the board doesn't evict; it sends home the child waited for too long
  { f0: 1134, light: 'subuhRoom', dof: { cinf: 0 }, world: () => ({ ...P4, neon: 0, clockH: 4.6 }),
    cam: [{ u: 0, pos: [1.4, 1.5, 1.6], look: [0.0, 1.35, BZ], fov: 48 }, { u: 1, pos: [0.5, 1.45, -0.2], look: [0.05, 1.4, BZ], fov: 44 }],
    hud: (lf, f) => [hudText(f, 'MEMULANGKAN', 1190, 0, 0.74, { size: 130 })] },
  // 9 dawn: Sekar buys a bus ticket
  { f0: 1305, light: 'subuh', dof: { cinf: 5 }, world: () => ({ ...P4, bus: { x: 43, on: 0 } }),
    cam: [{ u: 0, pos: [38.6, 1.6, -0.6], look: [37.2, 1.4, -4.0], fov: 44 }, { u: 1, pos: [38.4, 1.58, -0.9], look: [37.2, 1.4, -4.0], fov: 42 }],
    actors: (lf, f) => [sekar(f, 37.6, 0.25, -3.2, { expr: 'determined', L: 'hold', propL: ticketHand, look: [0.4, 0.2] })],
    hud: (lf, f) => [hudText(f, 'SUBUH ITU', 1308, 0, 0.74, { size: 120, col: '#ffffff' })] },
  // 10 at the terminal, the bus engine starts; her phone rings
  { f0: 1381, light: 'subuh', dof: { cinf: 0 }, world: () => ({ ...P4, bus: { x: 43, on: 1 } }),
    cam: [{ u: 0, pos: [33.5, 2.2, 9.0], look: [40.5, 1.3, 0.0], fov: 46 }, { u: 1, pos: [34.2, 2.1, 8.4], look: [40.5, 1.3, 0.0], fov: 44 }],
    actors: (lf, f) => [sekar(f, 39.5, 0.25, -2.4, { expr: 'neutral', R: lf > 30 ? 'phone' : 'hang', phone: lf > 30, look: [0.3, 0.4] })],
    hud: (lf, f) => [hudText(f, 'DI TERMINAL', 1384, 1440, 0.74, { size: 120, col: '#ffffff' })] },
  // 10b message from Tari
  { f0: 1440, light: 'subuh', dof: { cinf: 10 }, world: () => ({ ...P4, bus: { x: 43, on: 1 } }),
    cam: [{ u: 0, pos: [38.6, 1.5, 0.3], look: [39.5, 1.3, -2.4], fov: 42 }, { u: 1, pos: [38.7, 1.5, 0.1], look: [39.5, 1.3, -2.4], fov: 40 }],
    actors: (lf, f) => [sekar(f, 39.5, 0.25, -2.4, { expr: 'shock', R: 'phone', phone: true, look: [0.3, 0.5] })],
    hud: (lf, f) => [hudCard(f, 'chat' + (f >= 1545 ? 2 : f >= 1483 ? 1 : 0), (g, dw) => phoneCard(g, dw, { mode: 'chat', name: 'Tari', lines: [{ t: 'Sekar, kamu di mana?' }, { t: 'Kok kamarmu kosong?' }], k: f >= 1545 ? 1 : f >= 1483 ? 0.5 : 0 }), 1444, 0, 0, 0.18, 1.0, 0.75),
      hudText(f, 'KOK KOSONG?', 1548, 0, 0.84, { size: 120 })] },
  // 11 Tari remembers again
  { f0: 1596, lift: 0.2, light: 'subuh', dof: { cinf: 10 }, world: () => ({ ...P4, bus: { x: 43, on: 1 } }),
    cam: [{ u: 0, pos: [39.15, 1.55, -1.1], look: [39.5, 1.48, -2.4], fov: 36 }, { u: 1, pos: [39.18, 1.55, -1.25], look: [39.5, 1.5, -2.4], fov: 34 }],
    actors: (lf, f) => [sekar(f, 39.5, 0.25, -2.4, { expr: 'smile', R: 'phone', phone: true, look: [0, 0.2] })] },
  // 12 but on the kos board, TARI's magnet slides down one row
  { f0: 1643, light: 'subuhRoom', dof: { cinf: 6 }, world: (lf) => ({ sekar: 11.5, tari: lerp(8, 9, M.smooth(ramp(lf, 45, 112))), neon: 0, clockH: 5.2 }),
    cam: [{ u: 0, pos: [0.05, rowY(8.5), -1.35], look: [0.12, rowY(8.6), BZ], fov: 40 }, { u: 1, pos: [0.08, rowY(8.8), -1.55], look: [0.14, rowY(8.9), BZ], fov: 36 }],
    hud: (lf, f) => [hudText(f, 'SATU BARIS', 1700, 0, 0.74, { size: 125, col: '#ffffff' })] },
  // 13 Sekar at the bus window as the city falls away
  { f0: 1785, lift: 0.1, light: 'subuh', dof: { cinf: 4 }, world: (lf) => ({ ...P4, bus: busAt(lf) }),
    cam: [{ u: 0, pos: [42.4, 2.4, 7.4], look: [42.5, 2.3, 4.2], fov: 40 }, { u: 1, pos: [43.6, 2.4, 7.5], look: [43.9, 2.3, 4.2], fov: 40 }],
    actors: (lf, f) => [bust({ ...sekar(f, busAt(lf).x - 0.5, 1.24, 4.26, { expr: 'sad', look: [0.3, 0.2] }) })],
    hud: (lf, f) => [hudText(f, 'KOTA\nATAU PULANG?', 1788, 1883, 0.74, { size: 125 })] },
  // 14 end card
  { f0: 1883, light: 'subuh', dof: { cinf: 3 }, world: (lf) => ({ ...P4, bus: busAt(lf + 98) }),
    cam: [{ u: 0, pos: [44.0, 2.4, 7.6], look: [46.0, 2.2, 4.2], fov: 42 }, { u: 1, pos: [44.2, 2.4, 7.6], look: [47.0, 2.2, 4.2], fov: 42 }],
    hud: (lf, f) => [hudCard(f, 'follow', followLogo, 1883, 0, 0, 0.5, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
