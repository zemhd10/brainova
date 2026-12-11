// Hapus Objek – Part 1 (52.87 s, 1586 f). World: world_kos2.js (LOCKED for part 1-2). Cast: intan, lusi (chars.js, LOCKED).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { galPhone, phoneHandM, dustCard, sleeperCard } from './props_hapus.js';
import { twoChoices } from './props_ojol.js';
import { GT, DK } from './world.js';
const TOTAL = 1586;
LIGHTS.kosM = { sky: '#ffe0b8', ground: '#6a4a32', hemi: 0.95, sun: '#ffd8a8', sunI: 0.25, az: 200, el: 50, fog: '#3a2a20', fogNear: 12, fogFar: 50, skyTop: '#1a1420', skyHor: '#3a2a28', sat: 1.05, vig: 0.3 };
LIGHTS.kosT = { ...LIGHTS.kosM, hemi: 0.75, vig: 0.42, sat: 0.98 };
LIGHTS.kosN = { sky: '#8a90c0', ground: '#2a2030', hemi: 0.5, sun: '#ffa860', sunI: 0.15, az: 270, el: 30, fog: '#120e14', fogNear: 10, fogFar: 40, skyTop: '#05060c', skyHor: '#141420', stars: 0.5, sat: 0.95, vig: 0.5 };
LIGHTS.pagi = { sky: '#dff0ff', ground: '#9a8a70', hemi: 1.15, sun: '#fff2d8', sunI: 1.6, az: 120, el: 38, fog: '#d8e4ee', fogNear: 30, fogFar: 140, skyTop: '#5a9ae0', skyHor: '#e0eef8', sat: 1.08, vig: 0.22, shadowExt: 14 };
const G = GT[0];
const it = (f, x, z, ps = {}, o = {}) => ch('intan', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.72, seed: 4, ...o });
const lusiBed = (f, turn = 0) => card('lusi' + turn, sleeperCard(turn), 2.5, 0.4, 0.3, 0.45, { asp: 2.0, blob: false });
const dustAt = (f, a, b, x, y, z, s = 0.5, seed = 3) => (f >= a && f < b ? card('d' + seed + q(ramp(f, a, b), 2), dustCard(q(ramp(f, a, b), 2), seed), x, y, z, s, { asp: 1, blob: false, shadow: false, order: 5 }) : null);
const RM = (o = {}) => ({ zone: 'room', lamp: 1, night: 1, cups: 1, phoneN: 0, laptop: 1, lapOn: 0, ...o });
const GA = (o = {}) => ({ zone: 'gate', motor: 1, poster: 0, ...o });
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const PH = (f, S, t0, o = {}) => hudCard(f, 'p' + JSON.stringify(S), galPhone(S), t0, o.t1 || 0, o.x || 0, o.y ?? 0.16, o.s || 1.22, 0.62, { noPop: o.noPop });
const pulse = (f) => q(0.5 + 0.5 * Math.sin(f * Math.PI * 2 / 34), 1);
// cameras
const DESK = [{ u: 0, pos: [-0.75, 1.3, -0.95], look: [-1.35, 0.85, -2.1], fov: 40 }, { u: 1, pos: [-0.82, 1.27, -1.05], look: [-1.35, 0.85, -2.1], fov: 38 }];
const shots = [
  // 1 hook: phone over the desk, circle around the cups, finger presses Hapus; the real cups fade behind
  { f0: 0, light: 'kosM', dof: { cinf: 7 }, world: (lf, f) => RM({ cups: q(1 - er(f, 28, 62), 2) }), cam: DESK,
    actors: (lf, f) => [dustAt(f, 26, 78, DK[0] - 0.3, 0.6, DK[2] + 0.1, 0.45, 3)],
    hud: (lf, f) => [PH(f, { mode: 'photo', scene: 'desk', circle: 1, finger: [0.56, f < 26 ? 0.86 + 0.1 * (1 - er(f, 0, 18)) : 0.86], btn: f >= 18 && f < 30 ? 1 : 0, erase: er(f, 22, 56) }, 0, { noPop: true }),
      hudText(f, 'HILANG BENERAN', 52, 93, 0.86, { size: 110, col: '#ffffff' })] },
  // 2 marketplace listing
  { f0: 93, light: 'kosT', dof: { cinf: 10 }, world: () => RM(), cam: DESK,
    hud: (lf, f) => [PH(f, { mode: 'market', bought: f > 186 }, 95), hudText(f, 'HP BEKAS', 98, 166, 0.86, { size: 120, col: '#ffe81a' }),
      hudText(f, 'MURAH', 166, 190, 0.86, { size: 120, col: '#7cff9a' }), hudText(f, 'MULUS', 190, 211, 0.86, { size: 120, col: '#ffffff' })] },
  // 3 gallery menu: eraser + star
  { f0: 211, light: 'kosT', dof: { cinf: 10 }, world: () => RM(), cam: DESK,
    hud: (lf, f) => [PH(f, { mode: f < 262 ? 'photo' : 'menu', scene: 'desk' }, 213), hudText(f, 'HAPUS OBJEK', 266, 297, 0.86, { size: 110, col: '#ffffff' })] },
  // 4 "Iseng, Intan memotret meja kosnya." Intan at the desk raising the phone
  { f0: 297, light: 'kosM', dof: { cinf: 5 }, world: () => RM(),
    cam: [{ u: 0, pos: [1.0, 1.4, 0.55], look: [-1.0, 0.95, -1.6], fov: 46 }, { u: 1, pos: [0.85, 1.38, 0.35], look: [-1.0, 0.95, -1.6], fov: 44 }],
    actors: (lf, f) => [it(f, -0.85, -1.25, { expr: f < 330 ? 'smile' : 'skeptic', look: [-0.6, 0.2], R: f > 318 ? 'spyglass' : 'phone', propR: phoneHandM })] },
  // 5 "Tumpukan gelas kotor." close on the cups
  { f0: 378, light: 'kosM', dof: { cinf: 9 }, world: () => RM(),
    cam: [{ u: 0, pos: [-0.85, 1.25, -1.0], look: [-1.45, 0.86, -2.08], fov: 40 }, { u: 1, pos: [-0.92, 1.2, -1.15], look: [-1.45, 0.86, -2.08], fov: 38 }],
    hud: (lf, f) => [hudText(f, 'GELAS KOTOR', 382, 418, 0.8, { size: 110, col: '#ffe81a' })] },
  // 6 "Dia lingkari. Hapus." circle + press
  { f0: 418, light: 'kosT', dof: { cinf: 10 }, world: (lf, f) => RM({ cups: q(1 - er(f, 452, 478), 2) }), cam: DESK,
    hud: (lf, f) => [PH(f, { mode: 'photo', scene: 'desk', circle: er(f, 420, 440), finger: f < 440 ? [0.5 + 0.27 * Math.sin(er(f, 420, 440) * 6.28), 0.37 - 0.12 * Math.cos(er(f, 420, 440) * 6.28)] : [0.56, 0.86], btn: f >= 446 && f < 458 ? 1 : 0, erase: er(f, 450, 478) }, 418, { noPop: true }),
      hudText(f, 'HAPUS', 445, 482, 0.86, { size: 130, col: '#ff5a4a' })] },
  // 7 "Dia menoleh. Mejanya bersih." Intan turns to the clean desk
  { f0: 482, light: 'kosM', dof: { cinf: 5 }, world: () => RM({ cups: 0 }),
    cam: [{ u: 0, pos: [1.0, 1.4, 0.6], look: [-0.9, 0.95, -1.5], fov: 46 }, { u: 1, pos: [0.85, 1.38, 0.4], look: [-0.9, 0.95, -1.5], fov: 44 }],
    actors: (lf, f) => [it(f, -0.6, -1.0, { expr: f < 515 ? 'neutral' : 'shock', look: f < 500 ? [0.6, 0] : [-0.7, 0.4], R: 'phone', propR: phoneHandM }), dustAt(f, 482, 520, DK[0] - 0.3, 0.75, DK[2] + 0.1, 0.4, 5)],
    hud: (lf, f) => [hudText(f, 'BERSIH', 521, 557, 0.8, { size: 140, col: '#ffffff' })] },
  // 8 "Gelasnya tidak ada di mana pun." peeks under the desk and into the bin
  { f0: 557, light: 'kosM', dof: { cinf: 4 }, world: () => RM({ cups: 0 }),
    cam: [{ u: 0, pos: [0.7, 1.05, 0.7], look: [-0.8, 0.6, -1.7], fov: 50 }, { u: 1, pos: [0.6, 1.05, 0.5], look: [-0.8, 0.6, -1.7], fov: 48 }],
    actors: (lf, f) => [it(f, -0.6, -1.45, { expr: 'shock', look: [-0.3, 0.9], tilt: -10 * M.smooth(ramp(f, 560, 590)), L: 'hold', R: 'phone', propR: phoneHandM })],
    hud: (lf, f) => [hudText(f, 'DI MANA?', 580, 614, 0.84, { size: 120, col: '#ffe81a' })] },
  // 9 morning: grey motor blocks the tosca gate
  { f0: 614, flash: true, light: 'pagi', dof: { cinf: 0 }, world: () => GA(),
    cam: [{ u: 0, pos: [G + 1.4, 1.7, 5.6], look: [G + 0.1, 0.8, 0.3], fov: 52 }, { u: 1, pos: [G + 1.2, 1.65, 5.0], look: [G + 0.1, 0.8, 0.3], fov: 50 }],
    actors: (lf, f) => [it(f, G - 0.6, -0.9, { expr: 'frown', look: [0.2, 0.3], L: 'hip' })],
    hud: (lf, f) => [hudText(f, 'PAGINYA', 618, 660, 0.82, { size: 120, col: '#ffffff' })] },
  // 10a "Foto." Intan raises the phone behind the gate
  { f0: 691, light: 'pagi', dof: { cinf: 7 }, world: () => GA(),
    cam: [{ u: 0, pos: [G + 0.7, 1.35, 2.6], look: [G - 0.5, 1.15, -0.9], fov: 40 }, { u: 1, pos: [G + 0.65, 1.33, 2.45], look: [G - 0.5, 1.15, -0.9], fov: 39 }],
    actors: (lf, f) => [it(f, G - 0.5, -0.9, { expr: 'determined', look: [0.2, 0.2], R: 'spyglass', propR: phoneHandM })],
    hud: (lf, f) => [hudText(f, 'FOTO.', 692, 713, 0.82, { size: 150, col: '#ffffff' })] },
  // 10b "Lingkari." 10c "Hapus."
  { f0: 713, light: 'pagi', dof: { cinf: 9 }, world: (lf, f) => GA({ motor: q(1 - er(f, 742, 766), 2) }),
    cam: [{ u: 0, pos: [G + 0.7, 1.35, 2.6], look: [G - 0.5, 1.15, -0.9], fov: 40 }, { u: 1, pos: [G + 0.65, 1.33, 2.45], look: [G - 0.5, 1.15, -0.9], fov: 39 }],
    hud: (lf, f) => [PH(f, { mode: 'photo', scene: 'motor', circle: er(f, 714, 730), finger: f < 733 ? null : [0.56, 0.86], btn: f >= 735 && f < 746 ? 1 : 0, erase: er(f, 740, 764) }, 713, { noPop: true }),
      hudText(f, 'LINGKARI.', 714, 733, 0.86, { size: 130, col: '#ffffff' }), hudText(f, 'HAPUS.', 733, 769, 0.86, { size: 150, col: '#ff5a4a' })] },
  // 11 "Gerbangnya lega." empty gate (last dust)
  { f0: 769, light: 'pagi', dof: { cinf: 0 }, world: () => GA({ motor: 0 }),
    cam: [{ u: 0, pos: [G + 1.2, 1.65, 5.0], look: [G + 0.1, 0.8, 0.3], fov: 50 }, { u: 1, pos: [G + 1.0, 1.6, 4.5], look: [G + 0.1, 0.8, 0.3], fov: 49 }],
    actors: (lf, f) => [it(f, G - 0.6, -0.9, { expr: 'grin', look: [0.3, 0.3], R: 'phone', propR: phoneHandM }), dustAt(f, 769, 800, G + 0.2, 0.3, 0.85, 0.7, 9)],
    hud: (lf, f) => [hudText(f, 'LEGA', 772, 802, 0.82, { size: 150, col: '#7cff9a' })] },
  // 12 "Motor itu tidak pernah ditemukan." DICARI poster on the electric pole
  { f0: 802, light: 'pagi', dof: { cinf: 6 }, world: () => GA({ motor: 0, poster: 1 }),
    cam: [{ u: 0, pos: [G + 2.2, 1.6, 3.4], look: [G + 3.0, 1.5, 1.5], fov: 40 }, { u: 1, pos: [G + 2.6, 1.56, 2.6], look: [G + 3.0, 1.52, 1.5], fov: 34 }],
    hud: (lf, f) => [hudText(f, 'TIDAK PERNAH\nDITEMUKAN', 818, 859, 0.8, { size: 100, col: '#ffffff' })] },
  // 13-14 the old owner's note, line by line
  { f0: 859, flash: true, light: 'kosT', dof: { cinf: 10 }, world: () => RM({ cups: 0 }),
    cam: [{ u: 0, pos: [-1.0, 1.2, 1.9], look: [-2.4, 0.9, 0.4], fov: 44 }, { u: 1, pos: [-1.1, 1.2, 1.75], look: [-2.4, 0.9, 0.4], fov: 42 }],
    actors: (lf, f) => [it(f, -2.35, 0.5, { sit: true, expr: 'worry', look: [0.3, 0.6], R: 'phone', propR: phoneHandM }, { s: 0.7 })],
    hud: (lf, f) => [PH(f, { mode: 'note', lines: f < 943 ? 0 : f < 985 ? 1 : f < 1029 ? 2 : f < 1060 ? 4 : 5 }, 861, { s: 1.22 + 0.06 * ramp(f, 861, 1111) }),
      hudText(f, 'PEMILIK LAMA', 880, 940, 0.88, { size: 100, col: '#ffe81a' }), hudText(f, 'ORANG JANGAN', 988, 1029, 0.88, { size: 100, col: '#ff5a4a' }), hudText(f, 'ADA HARGANYA', 1062, 1111, 0.88, { size: 100, col: '#ffffff' })] },
  // 15 "Malamnya, muncul notifikasi." dark room, phone lights up on the nakas
  { f0: 1111, light: 'kosN', dof: { cinf: 6 }, world: (lf, f) => RM({ cups: 0, lamp: 0, phoneN: q(M.smooth(ramp(f, 1130, 1142)), 2) }),
    cam: [{ u: 0, pos: [-0.35, 1.35, 1.5], look: [-2.45, 0.75, -0.55], fov: 46 }, { u: 1, pos: [-0.45, 1.32, 1.35], look: [-2.45, 0.75, -0.55], fov: 44 }],
    actors: (lf, f) => [it(f, -2.4, -0.2, { sit: true, expr: f < 1140 ? 'sleep' : 'shock', look: [0.2, 0.5] }, { s: 0.7, tint: '#c8b8b0', seed: 4 })],
    hud: (lf, f) => [hudText(f, 'MALAMNYA', 1114, 1160, 0.84, { size: 120, col: '#ffffff' })] },
  // 16 lock screen: "Saran hapus: 1 objek"
  { f0: 1170, light: 'kosN', dof: { cinf: 12 }, world: () => RM({ cups: 0, lamp: 0, phoneN: 1 }),
    cam: [{ u: 0, pos: [-1.2, 1.15, 0.3], look: [-2.45, 0.6, -1.15], fov: 40 }, { u: 1, pos: [-1.25, 1.12, 0.2], look: [-2.45, 0.6, -1.15], fov: 39 }],
    hud: (lf, f) => [PH(f, { mode: 'lock', clock: '23.47', notif: q(M.back(ramp(f, 1172, 1186)), 2) }, 1170, { noPop: true }), hudText(f, 'SARAN HAPUS', 1176, 1241, 0.88, { size: 110, col: '#ffffff' })] },
  // 17 "Fotonya, Lusi."
  { f0: 1241, light: 'kosN', dof: { cinf: 12 }, world: () => RM({ cups: 0, lamp: 0, phoneN: 1 }),
    cam: [{ u: 0, pos: [-1.2, 1.15, 0.3], look: [-2.45, 0.6, -1.15], fov: 39 }, { u: 1, pos: [-1.25, 1.12, 0.2], look: [-2.45, 0.6, -1.15], fov: 38 }],
    hud: (lf, f) => [PH(f, { mode: 'suggest', circle: er(f, 1244, 1266) }, 1241, { noPop: true }), hudText(f, 'LUSI', 1266, 1296, 0.88, { size: 150, col: '#ffe81a' })] },
  // 18 "Teman sekamar Intan." Lusi asleep in the next bed, Intan watching
  { f0: 1296, light: 'kosN', dof: { cinf: 4 }, world: () => RM({ cups: 0, lamp: 0, phoneN: 0.6 }),
    cam: [{ u: 0, pos: [-0.9, 1.35, 1.9], look: [2.4, 0.55, 0.2], fov: 46 }, { u: 1, pos: [-0.8, 1.33, 1.8], look: [2.4, 0.55, 0.2], fov: 44 }],
    actors: (lf, f) => [lusiBed(f), it(f, -1.3, 0.95, { expr: 'scared', look: [0.8, 0.3], R: 'phone', propR: phoneHandM }, { tint: '#d0c0b8' })],
    hud: (lf, f) => [hudText(f, 'TEMAN SEKAMAR', 1298, 1337, 0.84, { size: 100, col: '#ffffff' })] },
  // 18b "Sudah dilingkari." glowing circle on the phone, brighter
  { f0: 1337, light: 'kosN', dof: { cinf: 12 }, world: () => RM({ cups: 0, lamp: 0, phoneN: 1 }),
    cam: [{ u: 0, pos: [-1.2, 1.15, 0.3], look: [-2.45, 0.6, -1.15], fov: 39 }, { u: 1, pos: [-1.25, 1.12, 0.2], look: [-2.45, 0.6, -1.15], fov: 38 }],
    hud: (lf, f) => [PH(f, { mode: 'suggest', circle: 1, pulse: pulse(f) }, 1337, { noPop: true, s: 1.22 + 0.08 * M.smooth(ramp(f, 1337, 1374)) }), hudText(f, 'SUDAH DILINGKARI', 1340, 1374, 0.9, { size: 90, col: '#ffffff' })] },
  // 19 "Tombol batal tidak bisa ditekan." thumb presses Batal, nothing; Hapus pulses red
  { f0: 1374, light: 'kosN', dof: { cinf: 12 }, world: () => RM({ cups: 0, lamp: 0, phoneN: 1 }),
    cam: [{ u: 0, pos: [-1.25, 1.12, 0.2], look: [-2.45, 0.6, -1.15], fov: 38 }, { u: 1, pos: [-1.3, 1.1, 0.12], look: [-2.45, 0.6, -1.15], fov: 37 }],
    hud: (lf, f) => [PH(f, { mode: 'suggest', circle: 1, pulse: pulse(f), finger: [0.27, 0.86], btn: (f > 1386 && f < 1398) || (f > 1412 && f < 1424) ? 1 : 0, batal: 0 }, 1374, { noPop: true, s: 1.3 }),
      hudText(f, 'TIDAK BISA', 1390, 1455, 0.9, { size: 110, col: '#c8ccd4' })] },
  // 20 "Kamu tekan hapus, atau buang HP-nya?"
  { f0: 1455, light: 'kosN', dof: { cinf: 3 }, world: () => RM({ cups: 0, lamp: 0, phoneN: 0 }),
    cam: [{ u: 0, pos: [-1.9, 1.5, 2.2], look: [1.6, 0.75, -0.1], fov: 50 }, { u: 1, pos: [-1.8, 1.48, 2.1], look: [1.6, 0.75, -0.1], fov: 48 }],
    actors: (lf, f) => [lusiBed(f), it(f, -0.55, 0.85, { expr: 'scared', look: [0.6, 0.3], R: 'phone', propR: phoneHandM, sweat: true }, { tint: '#d8c8c0' })],
    hud: (lf, f) => [hudCard(f, 'ch2', (g, dw) => twoChoices(g, dw, 'TEKAN HAPUS', 'BUANG HP', '#e0362f', '#2a8a7a'), 1458, 1534, 0, 0.42, 0.62, 1.0)] },
  // 21 end: logo
  { f0: 1534, light: 'kosN', dof: { cinf: 3 }, world: () => RM({ cups: 0, lamp: 0, phoneN: 0 }),
    cam: [{ u: 0, pos: [-1.8, 1.48, 2.1], look: [1.6, 0.75, -0.1], fov: 48 }, { u: 1, pos: [-1.75, 1.47, 2.05], look: [1.6, 0.75, -0.1], fov: 47 }],
    actors: (lf, f) => [lusiBed(f), it(f, -0.55, 0.85, { expr: 'scared', look: [0.6, 0.3], R: 'phone', propR: phoneHandM }, { tint: '#d8c8c0' })],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1536, 0, 0, 0.5, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
