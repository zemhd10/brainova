// Hapus Objek – Part 2 tamat (50.88 s, 1526 f). World: world_kos2.js (LOCKED, same as part 1). Cast: intan, lusi (LOCKED). Lusi's photo = lusiPhoto() (same as part 1).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { galPhone, phoneHandM, phoneHandAlpha, dustCard, sleeperCard, laptopCard, tally } from './props_hapus.js';
import { twoChoices } from './props_ojol.js';
import { DK, WR, MZ } from './world.js';
const TOTAL = 1526;
LIGHTS.kosM = { sky: '#ffe0b8', ground: '#6a4a32', hemi: 0.95, sun: '#ffd8a8', sunI: 0.25, az: 200, el: 50, fog: '#3a2a20', fogNear: 12, fogFar: 50, skyTop: '#1a1420', skyHor: '#3a2a28', sat: 1.05, vig: 0.3 };
LIGHTS.kosN = { sky: '#8a90c0', ground: '#2a2030', hemi: 0.5, sun: '#ffa860', sunI: 0.15, az: 270, el: 30, fog: '#120e14', fogNear: 10, fogFar: 40, skyTop: '#05060c', skyHor: '#141420', stars: 0.5, sat: 0.95, vig: 0.5 };
LIGHTS.kosNT = { ...LIGHTS.kosN, hemi: 0.4, vig: 0.58, sat: 0.9 };
const TN = '#d8c8c0';
const it = (f, x, z, ps = {}, o = {}) => ch('intan', f, x, o.y ?? 0, z, { expr: 'neutral', ...ps }, { s: 0.72, seed: 4, tint: TN, ...o });
const floorSit = (f, ps = {}) => it(f, -1.75, 1.0, { sit: true, R: 'phone', propR: phoneHandM, look: [0.3, 0.6], ...ps }, { y: -0.48 });
const lusiBed = (f, turn = 0, a = 1) => card('lusi' + turn, sleeperCard(turn), 2.5, 0.4, 0.3, 0.45, { asp: 2.0, blob: false, alpha: a });
const lusiX = (f, t0) => { const k = q(M.smooth(ramp(f, t0, t0 + 12)), 2); return [k < 1 ? lusiBed(f, 0, 1 - k) : null, k > 0 ? lusiBed(f, 1, k) : null]; };
const dustAt = (f, a, b, x, y, z, s = 0.5, seed = 3) => (f >= a && f < b ? card('d' + seed + q(ramp(f, a, b), 2), dustCard(q(ramp(f, a, b), 2), seed), x, y, z, s, { asp: 1, blob: false, shadow: false, order: 5 }) : null);
const RM = (o = {}) => ({ zone: 'room', lamp: 0, night: 1, cups: 0, phoneN: 0, laptop: 1, lapOn: 0, phoneOnNakas: 0, ...o });
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const PH = (f, S, t0, o = {}) => hudCard(f, 'p' + JSON.stringify(S), galPhone(S), t0, o.t1 || 0, o.x || 0, o.y ?? 0.16, o.s || 1.22, 0.62, { noPop: o.noPop });
const LT = (f, S, t0, o = {}) => hudCard(f, 'l' + JSON.stringify(S), laptopCard(S), t0, o.t1 || 0, 0, o.y ?? 0.22, o.s || 1.0, 1.0, { noPop: o.noPop });
const pulse = (f) => q(0.5 + 0.5 * Math.sin(f * Math.PI * 2 / 34), 1);
const MSG = [{ t: 'Mas, kenapa ada\nfoto teman saya?', me: true }, { t: 'Itu tagihannya.' }, { t: 'Kamu hapus barang,\ndia hapus orang.' }, { t: 'Kalau kamu tidak pilih,\ndia yang pilih.', red: true }];
const msgs = (f) => [MSG[0], ...(f >= 378 ? [MSG[1]] : []), ...(f >= 421 ? [MSG[2]] : []), ...(f >= 486 ? [MSG[3]] : [])];
const PHONE_CAM = [{ u: 0, pos: [0.6, 1.35, 2.45], look: [-1.75, 0.5, 0.85], fov: 44 }, { u: 1, pos: [0.5, 1.33, 2.35], look: [-1.75, 0.5, 0.85], fov: 43 }];
const LUSI_CAM = [{ u: 0, pos: [-0.9, 1.35, 1.9], look: [2.4, 0.55, 0.2], fov: 46 }, { u: 1, pos: [-0.8, 1.33, 1.8], look: [2.4, 0.55, 0.2], fov: 44 }];
const MIR_CAM = [{ u: 0, pos: [1.75, 1.45, 0.9], look: [1.3, 1.15, -1.9], fov: 44 }, { u: 1, pos: [1.72, 1.44, 0.72], look: [1.3, 1.15, -1.9], fov: 42 }];
const LAP_CAM = [{ u: 0, pos: [0.2, 1.45, 0.9], look: [-1.05, 0.95, -1.95], fov: 44 }, { u: 1, pos: [0.1, 1.42, 0.7], look: [-1.05, 0.95, -1.95], fov: 42 }];
const atDesk = (f, ps = {}) => it(f, DK[0] + 0.05, DK[2] + 0.42, { sit: true, back: false, look: [-0.6, 0.2], L: 'hold', R: 'hold', ...ps }, { y: -0.06 });
const mirrorPair = (f, ps = {}, refl = {}) => [it(f, 1.0, -0.95, { back: true, R: 'spyglass', propR: refl.prop, ...ps }),
  { ...ch('intan', f, 1.32, 0.38, MZ + 0.03, { expr: 'determined', look: [0, 0], R: 'spyglass', propR: refl.prop, ...refl.ps }, { s: 0.6, seed: 4, tint: '#b8ccd8', alpha: 0.9, blob: false, flip: true, shadow: false }), face: [0, 0, 0] }];
const shots = [
  // 1 hook: the suggestion screen (same Lusi photo as part 1)
  { f0: 0, light: 'kosNT', dof: { cinf: 12 }, world: () => RM({ phoneOnNakas: 1, phoneN: 1 }),
    cam: [{ u: 0, pos: [-0.9, 1.2, 0.6], look: [-2.45, 0.6, -1.15], fov: 39 }, { u: 1, pos: [-0.95, 1.18, 0.5], look: [-2.45, 0.6, -1.15], fov: 38 }],
    hud: (lf, f) => [PH(f, { mode: 'suggest', circle: 1, pulse: pulse(f) }, 0, { noPop: true }), hudText(f, 'LANJUTAN', 0, 30, 0.88, { size: 120, col: '#ffffff' }),
      hudText(f, 'HILANG BENERAN', 86, 127, 0.88, { size: 100, col: '#ffffff' })] },
  // 2 "Dan sekarang, HP itu menyarankan menghapus Lusi."
  { f0: 127, light: 'kosN', dof: { cinf: 4 }, world: () => RM(), cam: LUSI_CAM,
    actors: (lf, f) => [lusiBed(f), it(f, -1.3, 0.95, { expr: 'scared', look: [0.8, 0.3], R: 'phone', propR: phoneHandM })],
    hud: (lf, f) => [hudText(f, 'SARAN:\nHAPUS LUSI', 150, 225, 0.8, { size: 110, col: '#ff5a4a' })] },
  // 3 "Intan chat penjualnya." sitting on the floor against her bed
  { f0: 225, light: 'kosN', dof: { cinf: 6 }, world: () => RM(), cam: PHONE_CAM,
    actors: (lf, f) => [floorSit(f, { expr: 'worry' })],
    hud: (lf, f) => [hudText(f, 'CHAT PENJUAL', 228, 267, 0.84, { size: 110, col: '#ffffff' })] },
  // 4 chat: question + replies one by one
  { f0: 267, light: 'kosNT', dof: { cinf: 12 }, world: () => RM(), cam: PHONE_CAM,
    actors: (lf, f) => [floorSit(f, { expr: f < 380 ? 'worry' : 'scared' })],
    hud: (lf, f) => [PH(f, { mode: 'chat', clock: '23.52', msgs: msgs(f) }, 268, { s: 1.36, y: 0.2 }), hudText(f, 'BALASAN MASUK', 343, 376, 0.9, { size: 95, col: '#7cff9a' }),
      hudText(f, 'TAGIHAN', 380, 420, 0.9, { size: 120, col: '#ffe81a' }), hudText(f, 'DIA YANG PILIH', 516, 559, 0.9, { size: 100, col: '#ff5a4a' })] },
  // 5 counting: glass, motor = 2 items
  { f0: 559, light: 'kosN', dof: { cinf: 8 }, world: () => RM(), cam: PHONE_CAM,
    actors: (lf, f) => [floorSit(f, { expr: 'worry', L: f > 585 ? 'point' : 'hang' })],
    hud: (lf, f) => [hudCard(f, 'tb' + (f < 588 ? 0 : f < 609 ? 1 : 2), (g, dw) => tally(g, dw, 'barang', f < 588 ? 0 : f < 609 ? 1 : 2), 562, 0, 0, 0.3, 0.95, 1.0)] },
  // 6 "Lusi baru satu orang." looks to Lusi; tally of people
  { f0: 666, light: 'kosN', dof: { cinf: 6 }, world: () => RM(), cam: LUSI_CAM,
    actors: (lf, f) => [lusiBed(f), it(f, -1.3, 0.95, { expr: 'sad', look: [0.8, 0.3], R: 'phone', propR: phoneHandM })],
    hud: (lf, f) => [hudCard(f, 'to', (g, dw) => tally(g, dw, 'orang', 1), 668, 717, 0, 0.42, 0.78, 1.0), hudText(f, '1 ORANG', 676, 717, -0.06, { size: 110, col: '#ffffff' })] },
  // 7 "Intan berdiri di depan cermin."
  { f0: 717, light: 'kosN', dof: { cinf: 4 }, world: () => RM({ lamp: 0.6 }), cam: MIR_CAM,
    actors: (lf, f) => mirrorPair(f, { R: 'phone', propR: phoneHandM }, { prop: phoneHandM, ps: { R: 'phone' } }),
    hud: (lf, f) => [hudText(f, 'CERMIN', 722, 772, 0.84, { size: 120, col: '#ffffff' })] },
  // 8 photographs the phone in her hand, circles it, deletes
  { f0: 772, light: 'kosNT', dof: { cinf: 12 }, world: () => RM({ lamp: 0.6 }), cam: MIR_CAM,
    hud: (lf, f) => [PH(f, { mode: 'photo', scene: 'mirror', circle: er(f, 826, 846), finger: f < 826 ? null : f < 846 ? [0.63 + 0.17 * Math.sin(er(f, 826, 846) * 6.28), 0.34 - 0.12 * Math.cos(er(f, 826, 846) * 6.28)] : [0.56, 0.86], btn: f >= 862 && f < 874 ? 1 : 0, erase: er(f, 866, 898) }, 773),
      hudText(f, 'HAPUS HP-NYA', 826, 902, 0.88, { size: 100, col: '#ff5a4a' })] },
  // 9 "HP itu lenyap dari genggamannya." the phone fades into light dust in her hand
  { f0: 902, light: 'kosN', dof: { cinf: 8 }, world: () => RM({ lamp: 0.6 }),
    cam: [{ u: 0, pos: [0.0, 1.35, 1.2], look: [1.0, 1.05, -0.95], fov: 38 }, { u: 1, pos: [0.08, 1.33, 1.05], look: [1.0, 1.05, -0.95], fov: 36 }],
    actors: (lf, f) => { const a = q(1 - M.smooth(ramp(f, 905, 935)), 1); return [it(f, 1.0, -0.95, { expr: f < 915 ? 'determined' : 'shock', look: [0.4, 0.5], R: 'phone', propR: a > 0 ? phoneHandAlpha(a) : null }), dustAt(f, 903, 955, 1.22, 0.85, -0.85, 0.35, 13)]; },
    hud: (lf, f) => [hudText(f, 'LENYAP', 910, 966, 0.84, { size: 140, col: '#ffffff' })] },
  // 10 "Lusi masih tidur. Masih ada." she mumbles and turns over
  { f0: 966, light: 'kosN', dof: { cinf: 4 }, world: () => RM({ lamp: 0.6 }), cam: LUSI_CAM,
    actors: (lf, f) => [...lusiX(f, 984), it(f, -1.3, 0.95, { expr: f < 1005 ? 'worry' : 'smile', look: [0.8, 0.3] })],
    hud: (lf, f) => [hudText(f, 'MASIH ADA', 999, 1037, 0.84, { size: 130, col: '#7cff9a' })] },
  // 11 "Sunyi." wide room, street lamp glow, Intan exhales
  { f0: 1037, light: 'kosN', dof: { cinf: 0 }, world: () => RM({ lamp: 0.6 }),
    cam: [{ u: 0, pos: [-0.2, 1.9, 2.3], look: [0.3, 0.9, -1.6], fov: 58 }, { u: 1, pos: [-0.2, 1.86, 2.15], look: [0.3, 0.9, -1.6], fov: 57 }],
    actors: (lf, f) => [lusiBed(f, 1), it(f, 0.2, -0.3, { expr: 'sad', look: [0, 0.4] })],
    hud: (lf, f) => [hudText(f, 'SUNYI', 1040, 1075, 0.84, { size: 120, col: '#ffffff' })] },
  // 12 "Lalu laptop Intan berbunyi." the laptop lights up by itself
  { f0: 1075, light: 'kosN', dof: { cinf: 6 }, world: (lf, f) => RM({ lamp: 0.6, lapOn: er(f, 1078, 1090) }), cam: LAP_CAM,
    actors: (lf, f) => [it(f, -0.1, -1.0, { back: true })],
    hud: (lf, f) => [hudText(f, 'TING!', 1080, 1130, 0.84, { size: 140, col: '#ffe81a' })] },
  // 13 "Satu foto baru disinkronkan dari cloud."
  { f0: 1130, light: 'kosNT', dof: { cinf: 12 }, world: () => RM({ lamp: 0.6, lapOn: 1 }), cam: LAP_CAM,
    hud: (lf, f) => [LT(f, { mode: 'sync', toast: q(M.back(ramp(f, 1134, 1150)), 2) }, 1130), hudText(f, 'SINKRON...', 1140, 1195, 0.88, { size: 110, col: '#8ad8ff' })] },
  // 14 "Saran hapus: dua objek." -> "Lingkaran pertama, Lusi. Lingkaran kedua, Intan."
  { f0: 1195, light: 'kosNT', dof: { cinf: 12 }, world: () => RM({ lamp: 0.6, lapOn: 1 }), cam: LAP_CAM,
    hud: (lf, f) => [LT(f, { mode: 'suggest', c1: er(f, 1268, 1292), c2: er(f, 1322, 1346) }, 1196, { s: 1.0 + 0.1 * M.smooth(ramp(f, 1196, 1390)) }),
      hudText(f, '2 OBJEK', 1226, 1265, 0.88, { size: 140, col: '#ff5a4a' }), hudText(f, 'LUSI', 1292, 1320, 0.88, { size: 130, col: '#ffffff' }), hudText(f, 'LINGKARAN KEDUA', 1322, 1390, 0.88, { size: 95, col: '#ff5a4a' })] },
  // 15 frozen at the desk, cursor already on Hapus; two choices
  { f0: 1390, light: 'kosN', dof: { cinf: 4 }, world: () => RM({ lamp: 0.6, lapOn: 1 }),
    cam: [{ u: 0, pos: [0.25, 1.3, -2.25], look: [-1.1, 1.0, -1.5], fov: 50 }, { u: 1, pos: [0.22, 1.29, -2.22], look: [-1.1, 1.0, -1.5], fov: 48 }],
    actors: (lf, f) => [atDesk(f, { expr: 'scared', sweat: true })],
    hud: (lf, f) => [hudCard(f, 'ch2', (g, dw) => twoChoices(g, dw, 'MATIKAN CLOUD', 'BANTING LAPTOP', '#3a7ae8', '#e0362f'), 1392, 1470, 0, 0.42, 0.62, 1.0)] },
  // 16 end: logo
  { f0: 1470, light: 'kosN', dof: { cinf: 4 }, world: () => RM({ lamp: 0.6, lapOn: 1 }),
    cam: [{ u: 0, pos: [0.22, 1.29, -2.22], look: [-1.1, 1.0, -1.5], fov: 48 }, { u: 1, pos: [0.2, 1.28, -2.2], look: [-1.1, 1.0, -1.5], fov: 47 }],
    actors: (lf, f) => [atDesk(f, { expr: 'scared' })],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'TAMAT'), 1472, 0, 0, 0.5, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
