// Driver Menuju Lokasi Anda – Part 1 (60.21 s, 1806 f). World: world_apartemen.js (LOCKED for part 1-2)
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { phoneCard, notif, twoChoices, phoneHandK } from './props_ojol.js';
import { DZ } from './world.js';
const TOTAL = 1806;
LIGHTS.kamar = { sky: '#5a70b0', ground: '#14161e', hemi: 0.6, sun: '#7a90d0', sunI: 0.15, az: 250, el: 40, fog: '#0a0e18', fogNear: 12, fogFar: 60, skyTop: '#03050d', skyHor: '#121a30', stars: 0.6, sat: 1.0, vig: 0.42 };
LIGHTS.kamarT = { ...LIGHTS.kamar, hemi: 0.45, vig: 0.55, sat: 0.92, gain: '#e4f0ea' };
LIGHTS.luar = { sky: '#6a80c0', ground: '#1a1c28', hemi: 0.8, sun: '#8aa0e0', sunI: 0.3, az: 200, el: 35, fog: '#101828', fogNear: 30, fogFar: 160, skyTop: '#03050d', skyHor: '#1c2848', stars: 0.8, sat: 1.04, vig: 0.36 };
const TK = '#bcd2c8'; // moonlit / phone tint for Kirana in the dark room
const kir = (f, x, y, z, ps = {}, o = {}) => ch('kirana', f, x, y, z, { expr: 'worry', ...ps }, { s: 0.72, seed: 5, tint: TK, ...o });
const sitBed = (f, ps = {}) => kir(f, -0.85, 0.05, 1.2, { sit: true, R: 'phone', propR: phoneHandK, ...ps });
const R0 = (o = {}) => ({ zone: 'room', phone: 1, phonePos: [-0.6, 1.0, 1.4], gap: 1, chain: 0, lock: 0, feet: 0, ...o });
const KN = [1157, 1215, 1245]; // knocks
const after = (f, a) => f >= a;
const dist = (f) => (f < 654 ? '2,4 km' : f < 1048 ? '1,2 km' : f < 1101 ? '600 m' : '400 m');
const prog = (f) => (f < 654 ? 0 : f < 1048 ? 0.14 : f < 1101 ? 0.22 : 0.26);
const MSG1 = { t: 'Mbak, saya sudah dekat.' }, MSG2 = { t: 'Apa pun yang terjadi,\njangan buka pintu\nsebelum saya sampai.', red: true };
const PH = (f, S, t0, o = {}) => hudCard(f, 'ph' + JSON.stringify(S), phoneCard(S), t0, o.t1 || 0, o.x || 0, o.y ?? 0.16, o.s || 1.3, 0.62, { noPop: o.noPop });
const choose = (f) => (f >= 1100 ? { chain: 1, lock: 1 } : f >= 1005 ? { chain: M.smooth(ramp(f, 1006, 1030)), lock: 1 } : f >= 965 ? { lock: 1 } : {});
const shots = [
  // 1 hook: notification over the dark room (Kirana in bed, phone glow)
  { f0: 0, light: 'kamarT', dof: { cinf: 10 }, world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [1.15, 1.25, 2.1], look: [-0.9, 0.95, 1.2], fov: 44 }, { u: 1, pos: [1.0, 1.24, 2.0], look: [-0.9, 0.95, 1.2], fov: 43 }],
    actors: (lf, f) => [sitBed(f, { expr: 'shock', look: [0.3, 0.5] })],
    hud: (lf, f) => [hudCard(f, 'notif', (g, dw) => notif(g, dw, '2,4 km'), 0, 0, 0, 0.38, 0.95, 1.0, { noPop: true })] },
  // 2 "Dua koma empat kilometer." phone app
  { f0: 63, light: 'kamarT', dof: { cinf: 12 }, world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [1.2, 1.25, 2.0], look: [-0.9, 0.95, 1.2], fov: 42 }, { u: 1, pos: [1.1, 1.25, 1.95], look: [-0.9, 0.95, 1.2], fov: 41 }],
    actors: (lf, f) => [sitBed(f, { look: [0.3, 0.5] })],
    hud: (lf, f) => [PH(f, { mode: 'track', dist: '2,4 km', p: 0 }, 66)] },
  // 3 "Jam dua pagi." wide dark room
  { f0: 131, light: 'kamar', dof: { cinf: 0 }, world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [1.9, 2.1, -1.9], look: [-1.0, 0.5, 1.2], fov: 50 }, { u: 1, pos: [1.8, 2.05, -1.7], look: [-1.0, 0.5, 1.2], fov: 49 }],
    actors: (lf, f) => [sitBed(f, { look: [0.3, 0.5] })],
    hud: (lf, f) => [hudText(f, '02.00', 134, 167, 0.66, { size: 170, col: '#ffffff' })] },
  // 4 "Kirana tidak memesan apa-apa." MCU
  { f0: 167, light: 'kamar', dof: { cinf: 10 }, world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [1.0, 1.05, 2.2], look: [-0.85, 1.05, 1.2], fov: 40 }, { u: 1, pos: [0.9, 1.05, 2.1], look: [-0.85, 1.05, 1.2], fov: 39 }],
    actors: (lf, f) => [sitBed(f, { expr: f < 190 ? 'skeptic' : 'worry', look: [0.6, 0.1], L: f > 185 ? 'shrug' : 'hang' })],
    hud: (lf, f) => [hudText(f, 'KIRANA', 170, 196, 0.72, { size: 115, col: '#7cff9a' }), hudText(f, 'TIDAK PESAN', 198, 222, 0.72, { size: 110, col: '#ffffff' })] },
  // 5 outside: lit window on floor 17 (slow push)
  { f0: 222, light: 'luar', dof: { cinf: 0 }, world: (lf, f) => R0({ zone: 'balcony' }),
    cam: [{ u: 0, pos: [-0.5, 1.4, -8.6], look: [-0.5, 0.6, 0.0], fov: 50 }, { u: 1, pos: [-0.5, 1.45, -7.4], look: [-0.5, 0.8, 0.0], fov: 46 }],
    actors: (lf, f) => [sitBed(f, { look: [0.3, 0.5] })],
    hud: (lf, f) => [hudText(f, 'LANTAI 17', 236, 304, 0.7, { size: 130, col: '#ffffff' })] },
  // 5b corridor: door 1708 from outside (empty corridor)
  { f0: 304, light: 'kamar', dof: { cinf: 4 }, world: (lf, f) => R0({ zone: 'corr' }),
    cam: [{ u: 0, pos: [4.4, 1.5, 4.6], look: [2.56, 1.3, DZ], fov: 44 }, { u: 1, pos: [4.1, 1.5, 3.4], look: [2.56, 1.5, DZ], fov: 36 }],
    hud: (lf, f) => [hudText(f, 'UNIT 1708', 308, 381, 0.7, { size: 130, col: '#7cff9a' })] },
  // 6 "Unitnya sendiri." the door from inside
  { f0: 381, light: 'kamar', dof: { cinf: 6 }, world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [0.2, 1.4, 0.4], look: [2.5, 1.2, DZ], fov: 40 }, { u: 1, pos: [0.4, 1.4, 0.5], look: [2.5, 1.2, DZ], fov: 38 }],
    hud: (lf, f) => [hudText(f, 'UNITNYA\nSENDIRI', 384, 430, 0.7, { size: 110, col: '#ff5a4a' })] },
  // 7 "Nama driver kosong. Fotonya abu-abu." phone card, driver card
  { f0: 430, light: 'kamarT', dof: { cinf: 12 }, world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [1.2, 1.25, 2.0], look: [-0.9, 0.95, 1.2], fov: 42 }, { u: 1, pos: [1.1, 1.25, 1.95], look: [-0.9, 0.95, 1.2], fov: 41 }],
    actors: (lf, f) => [sitBed(f, { look: [0.3, 0.5] })],
    hud: (lf, f) => [PH(f, { mode: 'track', dist: '2,4 km', p: 0 }, 430, { noPop: true, y: 0.3 + 0.12 * M.smooth(ramp(f, 432, 460)), s: 1.3 + 0.35 * M.smooth(ramp(f, 432, 460)) }),
      hudText(f, 'KOSONG', 444, 471, 0.82, { size: 110, col: '#ffffff' }), hudText(f, 'ABU-ABU', 474, 528, 0.82, { size: 110, col: '#c8ccd2' })] },
  // 8 cancel press -> 9 toast
  { f0: 528, light: 'kamarT', dof: { cinf: 12 }, world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [1.1, 1.25, 1.95], look: [-0.9, 0.95, 1.2], fov: 41 }, { u: 1, pos: [1.0, 1.25, 1.9], look: [-0.9, 0.95, 1.2], fov: 40 }],
    actors: (lf, f) => [sitBed(f, { expr: 'determined', look: [0.3, 0.5] })],
    hud: (lf, f) => [PH(f, { mode: 'track', dist: '2,4 km', p: 0, press: f >= 548 && f < 600 ? 1 : 0, toast: q(M.smooth(ramp(f, 588, 598)), 1) }, 528, { noPop: true }),
      hudText(f, 'BATALKAN', 540, 586, 0.86, { size: 100, col: '#ff5a4a' })] },
  // 10 "Satu koma dua kilometer." Kirana close-up, number big
  { f0: 654, light: 'kamar', dof: { cinf: 10 }, world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [0.9, 1.0, 1.95], look: [-0.85, 1.05, 1.2], fov: 40 }, { u: 1, pos: [0.8, 1.0, 1.9], look: [-0.85, 1.05, 1.2], fov: 39 }],
    actors: (lf, f) => [sitBed(f, { expr: 'scared', look: [0.3, 0.6] })],
    hud: (lf, f) => [PH(f, { mode: 'track', dist: '1,2 km', p: 0.14 }, 656, { y: 0.45, s: 0.95 })] },
  // 11 chat arrives
  { f0: 728, light: 'kamar', dof: { cinf: 10 }, world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [1.2, 1.2, 2.25], look: [-0.85, 1.0, 1.2], fov: 40 }, { u: 1, pos: [1.1, 1.2, 2.15], look: [-0.85, 1.0, 1.2], fov: 39 }],
    actors: (lf, f) => [sitBed(f, { expr: 'shock', look: [0.3, 0.6] })],
    hud: (lf, f) => [hudText(f, 'CHAT MASUK', 732, 778, 0.72, { size: 110, col: '#7cff9a' })] },
  // 12 chat screen: two bubbles
  { f0: 778, light: 'kamarT', dof: { cinf: 12 }, world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [1.2, 1.25, 2.0], look: [-0.9, 0.95, 1.2], fov: 42 }, { u: 1, pos: [1.1, 1.25, 1.95], look: [-0.9, 0.95, 1.2], fov: 41 }],
    actors: (lf, f) => [sitBed(f, { look: [0.3, 0.5] })],
    hud: (lf, f) => [PH(f, { mode: 'chat', dist: '1,2 km', msgs: [MSG1, ...(f >= 822 ? [MSG2] : [])] }, 778, { noPop: true }),
      hudText(f, 'JANGAN\nBUKA PINTU', 862, 952, 0.84, { size: 100, col: '#ff5a4a' })] },
  // 13 "Kirana mengunci pintu." at the door
  { f0: 952, lift: 0.08, light: 'kamar', dof: { cinf: 7 }, world: (lf, f) => R0({ phone: 0.5, phonePos: [2.0, 1.2, 1.0], ...choose(f) }),
    cam: [{ u: 0, pos: [0.9, 1.45, 2.2], look: [2.35, 1.15, DZ - 0.2], fov: 42 }, { u: 1, pos: [1.0, 1.45, 2.1], look: [2.4, 1.18, DZ - 0.25], fov: 40 }],
    actors: (lf, f) => [kir(f, 2.05, 0, 0.75, { expr: 'scared', look: [0.6, 0], L: 'reach', R: 'phone', propR: phoneHandK }, { flip: true })],
    hud: (lf, f) => [hudText(f, 'KUNCI', 962, 999, 0.74, { size: 130, col: '#ffffff' })] },
  // 14 "Memasang rantai." chain close-up
  { f0: 999, light: 'kamar', dof: { cinf: 9 }, world: (lf, f) => R0({ phone: 0.6, phonePos: [2.1, 1.3, 0.8], ...choose(f) }),
    cam: [{ u: 0, pos: [1.25, 1.55, 0.35], look: [2.47, 1.4, DZ - 0.42], fov: 32 }, { u: 1, pos: [1.32, 1.55, 0.4], look: [2.47, 1.41, DZ - 0.4], fov: 30 }],
    hud: (lf, f) => [hudText(f, 'RANTAI', 1004, 1048, 0.74, { size: 130, col: '#ffffff' })] },
  // 15 "Enam ratus meter." backs away from the door
  { f0: 1048, lift: 0.08, light: 'kamar', dof: { cinf: 0 }, world: (lf, f) => R0({ phone: 1, phonePos: [1.0, 1.2, 1.2], ...choose(f) }),
    cam: [{ u: 0, pos: [-1.4, 1.5, -1.6], look: [1.6, 0.9, 1.0], fov: 46 }, { u: 1, pos: [-1.3, 1.5, -1.45], look: [1.4, 0.9, 1.0], fov: 45 }],
    actors: (lf, f) => { const t = M.smooth(ramp(f, 1050, 1095)); return [kir(f, 1.9 - 1.2 * t, 0, 0.9 + 0.2 * t, { expr: 'scared', look: [0.6, 0], R: 'phone', propR: phoneHandK, L: 'cross', step: f < 1095 ? ((f - 1050) / 18) % 1 : null })]; },
    hud: (lf, f) => [hudText(f, '600 M', 1050, 1101, 0.7, { size: 190, col: '#7cff9a' })] },
  // 16 "Empat ratus meter."
  { f0: 1101, light: 'kamar', dof: { cinf: 10 }, world: (lf, f) => R0(choose(f)),
    cam: [{ u: 0, pos: [0.9, 1.0, 1.95], look: [-0.85, 1.05, 1.2], fov: 40 }, { u: 1, pos: [0.8, 1.0, 1.9], look: [-0.85, 1.05, 1.2], fov: 39 }],
    actors: (lf, f) => [sitBed(f, { expr: 'scared', look: [0.3, 0.6] })],
    hud: (lf, f) => [PH(f, { mode: 'track', dist: '400 m', p: 0.26 }, 1103, { y: 0.45, s: 0.95 })] },
  // 17 Tok tok tok: door bottom, light gap, two feet shadows
  { f0: 1157, light: 'kamarT', dof: { cinf: 6 }, lightMod: () => ({ vig: 0.6 }), world: (lf, f) => R0({ ...choose(f), feet: 1, phone: 0 }),
    cam: [{ u: 0, pos: [0.5, 0.4, DZ - 0.35], look: [2.5, 0.25, DZ], fov: 44 }, { u: 1, pos: [0.7, 0.38, DZ - 0.3], look: [2.5, 0.25, DZ], fov: 42 }],
    hud: (lf, f) => [hudText(f, 'TOK', 1157, 1195, 0.62, { size: 180, col: '#ffffff', x: -0.22, rot: -0.08 }), hudText(f, 'TOK', 1215, 1245, 0.66, { size: 180, col: '#ffffff', x: 0.2, rot: 0.08 }), hudText(f, 'TOK', 1245, 1273, 0.5, { size: 200, col: '#ffe81a' })] },
  // 18 "Seseorang mengetuk pintu unitnya. Pelan. Sabar." from behind Kirana on the bed toward the door
  { f0: 1273, light: 'kamar', dof: { cinf: 4 }, world: (lf, f) => R0({ ...choose(f), feet: 1, phonePos: [-0.6, 1.0, 1.4] }),
    cam: [{ u: 0, pos: [-2.25, 1.85, 1.8], look: [2.5, 0.6, 0.9], fov: 46 }, { u: 1, pos: [-2.2, 1.82, 1.75], look: [2.5, 0.6, 0.9], fov: 43 }],
    actors: (lf, f) => [sitBed(f, { back: true })],
    hud: (lf, f) => [hudText(f, 'PELAN', 1345, 1378, 0.7, { size: 140, col: '#ffffff' }), hudText(f, 'SABAR', 1380, 1409, 0.7, { size: 140, col: '#ff5a4a' })] },
  // 19 map: driver still on the main road, 400 m
  { f0: 1409, light: 'kamarT', dof: { cinf: 12 }, world: (lf, f) => R0({ ...choose(f), feet: 1 }),
    cam: [{ u: 0, pos: [1.2, 1.25, 2.0], look: [-0.9, 0.95, 1.2], fov: 42 }, { u: 1, pos: [1.1, 1.25, 1.95], look: [-0.9, 0.95, 1.2], fov: 41 }],
    actors: (lf, f) => [sitBed(f, { expr: 'scared', look: [0.3, 0.5] })],
    hud: (lf, f) => [PH(f, { mode: 'track', dist: '400 m', p: 0.26 }, 1409, { noPop: true, y: 0.2 + 0.1 * M.smooth(ramp(f, 1440, 1480)), s: 1.3 + 0.3 * M.smooth(ramp(f, 1440, 1480)) }),
      hudText(f, 'JALAN RAYA', 1455, 1504, 0.86, { size: 100, col: '#ffe81a' }), hudText(f, 'MASIH 400 M', 1506, 1557, 0.86, { size: 100, col: '#7cff9a' })] },
  // 20 new chat: "Itu bukan saya." (sting)
  { f0: 1557, light: 'kamarT', dof: { cinf: 12 }, lightMod: () => ({ vig: 0.6 }), world: (lf, f) => R0({ ...choose(f), feet: 1 }),
    cam: [{ u: 0, pos: [1.2, 1.25, 2.0], look: [-0.9, 0.95, 1.2], fov: 42 }, { u: 1, pos: [1.1, 1.25, 1.95], look: [-0.9, 0.95, 1.2], fov: 41 }],
    actors: (lf, f) => [sitBed(f, { expr: 'scared', look: [0.3, 0.5] })],
    hud: (lf, f) => [PH(f, { mode: 'chat', dist: '400 m', msgs: [MSG1, MSG2, ...(f >= 1598 ? [{ t: 'Itu bukan saya.', red: true }] : [])] }, 1557, { noPop: true }),
      hudText(f, 'BUKAN SAYA', 1604, 1655, 0.84, { size: 120, col: '#ff5a4a' })] },
  // 21 Buka pintu atau tunggu driver? door with the feet shadows
  { f0: 1655, light: 'kamarT', dof: { cinf: 5 }, lightMod: () => ({ vig: 0.55 }), world: (lf, f) => R0({ ...choose(f), feet: 1, phone: 0.8, phonePos: [1.0, 1.0, 0.6] }),
    cam: [{ u: 0, pos: [-1.6, 1.25, -1.0], look: [2.3, 0.75, DZ], fov: 44 }, { u: 1, pos: [-1.45, 1.22, -0.9], look: [2.3, 0.75, DZ], fov: 42 }],
    actors: (lf, f) => [kir(f, 0.9, 0, 0.35, { expr: 'scared', look: [0.6, -0.2], R: 'phone', propR: phoneHandK, L: 'cross', sweat: true })],
    hud: (lf, f) => [hudCard(f, 'ch2', (g, dw) => twoChoices(g, dw, 'BUKA PINTU', 'TUNGGU DRIVER', '#c0281e', '#17a55a'), 1658, 1743, 0, 0.38, 0.62, 1.0)] },
  // 22 end: logo
  { f0: 1743, light: 'kamar', dof: { cinf: 0 }, world: (lf, f) => R0({ ...choose(f), feet: 1 }),
    cam: [{ u: 0, pos: [1.9, 2.1, -1.9], look: [-0.2, 0.6, 1.3], fov: 50 }, { u: 1, pos: [1.8, 2.05, -1.7], look: [-0.2, 0.6, 1.3], fov: 49 }],
    actors: (lf, f) => [sitBed(f, { expr: 'scared', look: [0.6, 0] })],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1746, 0, 0, 0.5, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
