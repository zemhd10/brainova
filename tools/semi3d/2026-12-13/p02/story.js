// Saldo Bohong – Part 2 tamat (54.37 s, 1631 f). World: world_saldo.js (LOCKED part 1-2), kamar rawat at RS. Cast: arum (kemeja sage), ibuA, nenekR (LOCKED).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { walk } from './motion.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { salPhone, phoneHandL, phoneHandGlow, noteRed, bannerHud, choices2, lyingCard, nenekHand } from './props_saldo.js';
import { RS } from './world.js';
const TOTAL = 1631;
LIGHTS.rs = { sky: '#f4fff8', ground: '#8aa098', hemi: 1.15, sun: '#ffffff', sunI: 0.3, az: 60, el: 65, fog: '#c8dcd4', fogNear: 15, fogFar: 50, skyTop: '#0a1236', skyHor: '#2a3e6e', sat: 1.02, vig: 0.3 };
LIGHTS.rsT = { ...LIGHTS.rs, hemi: 0.85, vig: 0.44, sat: 0.94 };
const X = RS[0];
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const RW = (o = {}) => ({ zone: 'rs', ecg: { ph: 0, bpm: 64 }, ...o });
const ecg = (bpm) => (lf, f) => RW({ ecg: { ph: f / 30, bpm } });
const AR = [X + 0.1, -0.1];
const arum = (f, ps = {}, o = {}, at = AR) => ch('arum', f, at[0], 0, at[1], { expr: 'worry', ...ps }, { s: 0.72, seed: 3, ...o });
const ibu = (f, x, z, ps = {}, o = {}) => ch('ibuA', f, x, 0, z, { expr: 'worry', ...ps }, { s: 0.72, seed: 7, ...o });
const nenek = (ps = {}) => card('nk' + JSON.stringify(ps), lyingCard(ps), X + 0.0, 0.66, -1.0, 0.5, { asp: 2.0, blob: false });
const PH = (f, S, t0, o = {}) => hudCard(f, 'p' + JSON.stringify(S), salPhone(S), t0, o.t1 || 0, o.x || 0, o.y ?? 0.16, o.s || 1.22, 0.62, { noPop: o.noPop });
const BN = (f, amt, t0, t1, y = 0.5) => hudCard(f, 'bn' + amt, bannerHud(amt), t0, t1, 0, y, 0.5, 1.6);
const NOTE = (f, t0, t1, o = {}) => hudCard(f, 'nr', (g, dw) => noteRed(g, dw), t0, t1, 0, o.y ?? 0.2, o.s || 1.0, 1.0, { noPop: o.noPop });
const WIDE = [{ u: 0, pos: [X - 0.1, 1.62, 2.25], look: [X - 0.3, 0.9, -0.8], fov: 52 }, { u: 1, pos: [X - 0.15, 1.58, 2.0], look: [X - 0.3, 0.9, -0.8], fov: 50 }];
const TWO = [{ u: 0, pos: [X + 1.7, 1.45, 1.6], look: [X + 0.05, 0.95, -0.7], fov: 46 }, { u: 1, pos: [X + 1.55, 1.43, 1.4], look: [X + 0.05, 0.95, -0.7], fov: 44 }];
const ACU = [{ u: 0, pos: [X + 0.5, 1.32, 1.75], look: [X + 0.1, 1.12, -0.1], fov: 40 }, { u: 1, pos: [X + 0.47, 1.31, 1.6], look: [X + 0.1, 1.12, -0.1], fov: 38 }];
const NCU = [{ u: 0, pos: [X - 0.2, 1.2, 0.55], look: [X - 0.55, 0.85, -0.95], fov: 38 }, { u: 1, pos: [X - 0.25, 1.17, 0.4], look: [X - 0.55, 0.85, -0.95], fov: 36 }];
const WH = [X - 0.45, -0.15]; // Arum at Nenek's head side
const shots = [
  // 1 hook: the RED note in front of Nenek's bed
  { f0: 0, light: 'rsT', dof: { cinf: 6 }, world: ecg(64), cam: WIDE,
    actors: (lf, f) => [nenek(), arum(f, { expr: 'sad', look: [-0.5, 0.4] })],
    hud: (lf, f) => [NOTE(f, 0, 159, { noPop: true, y: 0.42, s: 0.8 }), hudText(f, 'LANJUTAN', 0, 28, 0.86, { size: 120, col: '#ffffff' })] },
  // 2 "Nenek terbaring di rumah sakit. Belum sadar."
  { f0: 159, light: 'rs', dof: { cinf: 3 }, world: ecg(64),
    cam: [{ u: 0, pos: [X - 0.1, 1.62, 2.25], look: [X - 0.3, 0.9, -0.8], fov: 52 }, { u: 1, pos: [X - 0.2, 1.45, 1.45], look: [X - 0.35, 0.88, -0.85], fov: 46 }],
    actors: (lf, f) => [nenek(), arum(f, { expr: 'sad', look: [-0.6, 0.4] })],
    hud: (lf, f) => [hudText(f, 'BELUM SADAR', 206, 239, 0.84, { size: 110, col: '#ffffff' })] },
  // 3 "Arum mencoba mengembalikan lima juta itu. Transfer gagal. Penerima tidak ditemukan."
  { f0: 239, light: 'rsT', dof: { cinf: 10 }, world: ecg(64), cam: ACU,
    actors: (lf, f) => [arum(f, { expr: f < 301 ? 'determined' : 'scared', R: 'phone', propR: phoneHandL, look: [0.2, 0.5] })],
    hud: (lf, f) => [PH(f, { mode: 'transfer', clock: '21.18', amt: 'Rp5.000.000', btn: f >= 282 && f < 294 ? 1 : 0, err: f < 301 ? 0 : f < 339 ? 1 : 2 }, 240)] },
  // 4 "Lalu dia sadar. Kalau bohong jadi nyata, cukup bohong sekali lagi."
  { f0: 391, light: 'rsT', dof: { cinf: 6 }, world: ecg(64), cam: ACU,
    actors: (lf, f) => [arum(f, { expr: f < 416 ? 'worry' : 'determined', look: f < 440 ? [-0.6, 0.3] : [0, 0], R: 'phone', propR: phoneHandL })],
    hud: (lf, f) => [hudText(f, 'BOHONG\nSEKALI LAGI', 459, 508, 0.8, { size: 110, col: '#ffe81a' })] },
  // 5 "Dia berbisik di samping ranjang, 'Nenek sudah sembuh.'"
  { f0: 510, light: 'rsT', dof: { cinf: 4 }, world: ecg(64),
    cam: [{ u: 0, pos: [X + 0.55, 1.4, 1.45], look: [X - 0.55, 0.95, -0.7], fov: 44 }, { u: 1, pos: [X + 0.45, 1.36, 1.25], look: [X - 0.55, 0.95, -0.75], fov: 41 }],
    actors: (lf, f) => [nenek(), arum(f, { expr: f < 561 ? 'worry' : 'talk', talk: f >= 561 && f < 590, tilt: -10 * er(f, 515, 545), headTilt: -8, look: [-0.8, 0.6], R: 'phone', propR: phoneHandL }, {}, WH)] },
  // 6 "Notifikasi. Lima puluh juta."
  { f0: 613, light: 'rsT', dof: { cinf: 4 }, world: ecg(64),
    cam: [{ u: 0, pos: [X + 0.45, 1.36, 1.25], look: [X - 0.55, 0.95, -0.75], fov: 41 }, { u: 1, pos: [X + 0.4, 1.34, 1.1], look: [X - 0.55, 0.95, -0.75], fov: 39 }],
    actors: (lf, f) => [nenek(), arum(f, { expr: 'shock', look: [0.4, 0.6], R: 'phone', propR: phoneHandGlow }, {}, WH)],
    hud: (lf, f) => [BN(f, 'Rp50.000.000', 616, 695)] },
  // 7 "Jari Nenek bergerak." hand insert
  { f0: 695, light: 'rs', dof: { cinf: 10 }, world: ecg(72), cam: NCU,
    actors: (lf, f) => [nenek()],
    hud: (lf, f) => [hudCard(f, 'nh' + er(f, 702, 728), (g, dw) => nenekHand(g, dw, er(f, 702, 728)), 696, 0, 0, 0.2, 1.0, 1.0)] },
  // 8 "Matanya terbuka."
  { f0: 738, light: 'rs', dof: { cinf: 4 }, world: ecg(78), cam: NCU,
    actors: (lf, f) => [nenek({ expr: f < 744 ? 'sleep' : 'neutral', look: [0.6, -0.4], blink: f >= 744 && f < 750 ? 0.5 : 0 })],
    hud: (lf, f) => [hudText(f, 'TERBUKA', 744, 780, 0.84, { size: 120, col: '#ffffff' })] },
  // 9 "Arum gemetar. Dia bersumpah, keras-keras, 'Mulai sekarang, aku nggak akan bohong lagi.'"
  { f0: 782, light: 'rsT', dof: { cinf: 6 }, world: ecg(78), cam: ACU,
    actors: (lf, f) => [arum(f, { expr: f < 817 ? 'scared' : f < 872 ? 'determined' : 'talk', talk: f >= 872 && f < 930, sweat: f < 872, R: f < 820 ? 'phone' : 'up', propR: f < 820 ? phoneHandL : null, L: f < 820 ? 'cross' : 'hang', look: [0, 0.2] })],
    hud: (lf, f) => [hudText(f, 'GEMETAR', 784, 815, 0.84, { size: 120, col: '#c8d4ff' }), hudText(f, 'SUMPAH', 820, 870, 0.84, { size: 140, col: '#ffe81a' })] },
  // 10 "Notifikasi masuk. Satu miliar." then the identical RED note
  { f0: 953, light: 'rsT', dof: { cinf: 6 }, world: ecg(78), cam: ACU,
    actors: (lf, f) => [arum(f, { expr: 'shock', R: 'phone', propR: phoneHandGlow, look: [0.2, 0.5] })],
    hud: (lf, f) => [BN(f, 'Rp1.000.000.000', 956, 1036), NOTE(f, 1038, 1122)] },
  // 11 "Ibu masuk, menatapnya. 'Kamu kenapa, Rum? Kamu baik-baik saja?'"
  { f0: 1122, flash: false, light: 'rs', dof: { cinf: 3 },
    world: ecg(78), cam: [{ u: 0, pos: [X + 0.55, 1.5, 2.3], look: [X + 0.55, 1.0, 0.0], fov: 56 }, { u: 1, pos: [X + 0.55, 1.48, 2.15], look: [X + 0.55, 1.0, 0.0], fov: 54 }],
    actors: (lf, f) => { const w = walk(f, 1122, 0.8, 0.5), d = Math.min(1.4, w.dist); const moving = w.dist < 1.4;
      return [arum(f, { expr: 'scared', look: [0.6, 0.1], R: 'phone', propR: phoneHandL }), ibu(f, X + 2.35 - d, -0.05, { expr: 'worry', talk: f >= 1175 && f < 1232, step: moving ? w.phase : null, look: [-0.6, 0.1] })]; } },
  // 12 "Arum ingin bilang iya. Mulutnya menolak." hand over her own mouth
  { f0: 1255, light: 'rsT', dof: { cinf: 6 }, world: ecg(78), cam: ACU,
    actors: (lf, f) => [arum(f, { expr: f < 1313 ? 'smile' : 'shock', R: f < 1313 ? 'phone' : 'mouth', propR: f < 1313 ? phoneHandL : null, look: [0.4, 0.1] })],
    hud: (lf, f) => [hudText(f, 'MENOLAK', 1316, 1357, 0.84, { size: 130, col: '#ff6a5a' })] },
  // 13 "'Nggak, Ma. Nenek jatuh gara-gara aku.'"
  { f0: 1359, light: 'rsT', dof: { cinf: 3 },
    world: ecg(78), cam: [{ u: 0, pos: [X + 0.55, 1.5, 2.3], look: [X + 0.55, 1.0, 0.0], fov: 56 }, { u: 1, pos: [X + 0.55, 1.48, 2.2], look: [X + 0.55, 1.0, 0.0], fov: 55 }],
    actors: (lf, f) => [arum(f, { expr: 'sad', talk: (f >= 1359 && f < 1372) || (f >= 1391 && f < 1423), look: [0.6, 0.1], headTilt: -6 }), ibu(f, X + 0.95, -0.05, { expr: f < 1400 ? 'worry' : 'shock', look: [-0.6, 0.1] })] },
  // 14 "Kamu pilih: semua bohongmu jadi nyata, atau tidak bisa bohong selamanya?"
  { f0: 1452, light: 'rsT', dof: { cinf: 3 }, world: ecg(78), cam: WIDE,
    actors: (lf, f) => [nenek({ expr: 'neutral', look: [0.6, -0.4] }), arum(f, { expr: 'sad', look: [0.5, 0.2] }, { tint: '#d0d4dc' }), ibu(f, X + 0.95, -0.05, { expr: 'sad', look: [-0.6, 0.1] }, { tint: '#d0d4dc' })],
    hud: (lf, f) => [hudCard(f, 'ch', (g, dw) => choices2(g, dw, 'BOHONGMU\nJADI NYATA', 'TAK BISA\nBOHONG'), 1454, 1569, 0, 0.3, 0.8, 0.9)] },
  // 15 end card
  { f0: 1569, light: 'rsT', dof: { cinf: 3 }, world: ecg(78), cam: WIDE,
    actors: (lf, f) => [nenek({ expr: 'neutral', look: [0.6, -0.4] }), arum(f, { expr: 'sad', look: [0.5, 0.2] }, { tint: '#d0d4dc' }), ibu(f, X + 0.95, -0.05, { expr: 'sad', look: [-0.6, 0.1] }, { tint: '#d0d4dc' })],
    hud: (lf, f) => [hudCard(f, 'logo', (g, dw) => logo(g, dw, 'TAMAT'), 1571, 0, 0, 0.45, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
