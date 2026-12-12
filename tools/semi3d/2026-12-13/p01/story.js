// Saldo Bohong – Part 1 (51.39 s, 1542 f). World: world_saldo.js (LOCKED part 1-2). Cast: arum/arumP, ibuA, nenekA (chars.js, LOCKED).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { salPhone, phoneHandL, frogHand, noteRed, bannerHud, choices2 } from './props_saldo.js';
import { BT } from './world.js';
const TOTAL = 1542;
LIGHTS.stN = { sky: '#9ab0e8', ground: '#3a3048', hemi: 0.85, sun: '#a8c0ff', sunI: 0.25, az: 100, el: 50, fog: '#1a2240', fogNear: 10, fogFar: 40, skyTop: '#0a1236', skyHor: '#26407a', sat: 1.05, vig: 0.34 };
LIGHTS.stNT = { ...LIGHTS.stN, hemi: 0.65, vig: 0.46, sat: 0.95 };
LIGHTS.stD = { sky: '#fff4e6', ground: '#a08a70', hemi: 1.2, sun: '#fff0d8', sunI: 0.45, az: 90, el: 40, fog: '#e8e0d8', fogNear: 20, fogFar: 60, skyTop: '#9cc8ee', skyHor: '#f6e6c8', sat: 1.06, vig: 0.24 };
LIGHTS.stDT = { ...LIGHTS.stD, hemi: 1.0, vig: 0.36 };
LIGHTS.bath = { sky: '#ffffff', ground: '#b8d0c0', hemi: 1.1, sun: '#ffffff', sunI: 0.35, az: 40, el: 70, fog: '#e0eee8', fogNear: 15, fogFar: 50, skyTop: '#dfefff', skyHor: '#eef6fa', sat: 1.0, vig: 0.4 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ST = (o = {}) => ({ zone: 'studio', night: 1, lamp: 1, shirt: 1, ...o });
const DAY = (o = {}) => ST({ night: 0, lamp: 0, ...o });
const aP = (f, x, z, ps = {}, o = {}) => ch('arumP', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.72, seed: 3, ...o });
const aS = (f, x, z, ps = {}, o = {}) => ch('arum', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.72, seed: 3, ...o });
const PH = (f, S, t0, o = {}) => hudCard(f, 'p' + JSON.stringify(S), salPhone(S), t0, o.t1 || 0, o.x || 0, o.y ?? 0.16, o.s || 1.22, 0.62, { noPop: o.noPop });
const BN = (f, amt, t0, t1, y = 0.55) => hudCard(f, 'bn' + amt, bannerHud(amt), t0, t1, 0, y, 0.48, 1.6);
const cnt = (f, a, b, v) => 'Rp' + (Math.round(v * er(f, a, b) / 1000) * 1000).toLocaleString('id-ID');
// cameras
const BED = [{ u: 0, pos: [0.2, 1.45, 1.25], look: [-1.9, 0.9, -0.7], fov: 46 }, { u: 1, pos: [0.05, 1.42, 1.05], look: [-1.9, 0.9, -0.7], fov: 44 }];
const BEDCU = [{ u: 0, pos: [-0.5, 1.32, 0.85], look: [-1.45, 1.14, -0.45], fov: 40 }, { u: 1, pos: [-0.58, 1.31, 0.72], look: [-1.45, 1.14, -0.45], fov: 38 }];
const HUDBG = [{ u: 0, pos: [-0.2, 1.3, 0.9], look: [-1.45, 1.0, -0.45], fov: 44 }, { u: 1, pos: [-0.3, 1.28, 0.75], look: [-1.45, 1.0, -0.45], fov: 43 }];
const WIN = [{ u: 0, pos: [0.75, 1.42, 0.95], look: [0.15, 1.2, -1.9], fov: 44 }, { u: 1, pos: [0.65, 1.4, 0.75], look: [0.15, 1.2, -1.9], fov: 42 }];
const sitA = (f, ps = {}, o = {}) => aP(f, -1.45, -0.45, ps, o);
const shots = [
  // 1 hook: chat "Sudah di jalan." + gold "Saldo masuk Rp50.000" banner over it; Arum (pyjamas) on her bed behind
  { f0: 0, light: 'stD', dof: { cinf: 9 }, world: () => DAY(), cam: HUDBG,
    actors: (lf, f) => [sitA(f, { expr: 'grin', R: 'phone', propR: phoneHandL, look: [0.3, 0.4] })],
    hud: (lf, f) => [PH(f, { mode: 'chat', name: 'Dita', clock: '07.12', msgs: [{ t: 'Rum, udah di mana? Kita udah nunggu.' }, { t: 'Sudah di jalan.', me: 1 }], banner: { amt: 'Rp50.000', k: 1 } }, 0, { noPop: true })] },
  // 2 "saldo dompet digitalnya bertambah." wallet balance counts up
  { f0: 51, light: 'stDT', dof: { cinf: 10 }, world: () => DAY(), cam: HUDBG,
    actors: (lf, f) => [sitA(f, { expr: 'shock', R: 'phone', propR: phoneHandL, look: [0.3, 0.4] })],
    hud: (lf, f) => [PH(f, { mode: 'home', clock: '07.12', bal: cnt(f, 70, 104, 50000), tx: f > 104 ? [{ amt: '+Rp50.000', note: 'Sudah di jalan.' }] : [] }, 51, { noPop: true }),
      hudText(f, 'BERTAMBAH', 72, 130, 0.86, { size: 120, col: '#ffe81a' })] },
  // 3 "Pertama, lima puluh ribu. Pengirim: tidak dikenal. Catatan: 'Sudah di jalan.'" transaction detail
  { f0: 132, light: 'stDT', dof: { cinf: 10 }, world: () => DAY(), cam: HUDBG,
    actors: (lf, f) => [sitA(f, { expr: 'skeptic', R: 'phone', propR: phoneHandL, look: [0.3, 0.4] })],
    hud: (lf, f) => [PH(f, { mode: 'detail', clock: '07.13', amt: f < 159 ? 'Rp —' : 'Rp50.000', lines: f < 201 ? 0 : f < 255 ? 2 : 3, note: 'Sudah di jalan.' }, 132, { noPop: true, s: 1.22 + 0.06 * ramp(f, 132, 326) }),
      hudText(f, 'PERTAMA', 134, 158, 0.88, { size: 120, col: '#ffffff' }), hudText(f, 'TIDAK DIKENAL', 205, 252, 0.88, { size: 100, col: '#ffe81a' })] },
  // 4 "Padahal pagi itu Arum baru bangun." sleepy Arum on the bed, morning, slow stretch
  { f0: 326, light: 'stD', dof: { cinf: 4 }, world: () => DAY(), cam: BED,
    actors: (lf, f) => [sitA(f, { expr: f < 350 ? 'sleep' : 'neutral', L: f > 352 && f < 385 ? 'up' : 'hang', R: f > 352 && f < 385 ? 'up' : 'phone', propR: f > 352 && f < 385 ? null : phoneHandL, headTilt: 8 })],
    hud: (lf, f) => [hudText(f, 'BARU BANGUN', 336, 396, 0.84, { size: 110, col: '#ffffff' })] },
  // 5 "Dan memang itu yang dia ketik ke temannya." typing the lie
  { f0: 398, light: 'stD', dof: { cinf: 10 }, world: () => DAY(), cam: HUDBG,
    actors: (lf, f) => [sitA(f, { expr: 'grin', R: 'phone', propR: phoneHandL, look: [0.3, 0.4] })],
    hud: (lf, f) => [PH(f, { mode: 'chat', name: 'Dita', clock: '07.11', msgs: [{ t: 'Rum, udah di mana? Kita udah nunggu.' }, { t: 'Sudah di jalan.', me: 1 }], typed: q(ramp(f, 405, 445), 2) }, 398, { noPop: true })] },
  // 6 "Besoknya, 'Maaf, sinyalku jelek.' Seratus ribu." Arum at the night window, phone at her ear, fake wince; banner
  { f0: 475, flash: true, light: 'stN', dof: { cinf: 4 }, world: () => ST(), cam: WIN,
    actors: (lf, f) => [aP(f, 0.2, -1.75, { expr: f < 500 ? 'smile' : 'skeptic', R: 'ear', propR: phoneHandL, L: 'hip', look: [-0.3, 0.2] })],
    hud: (lf, f) => [hudText(f, 'BESOKNYA', 478, 506, 0.84, { size: 120, col: '#ffffff' }), BN(f, 'Rp100.000', 550, 599)] },
  // 7 "'Aku suka banget kadonya.' Dua ratus ribu." ugly frog gift, big fake grin
  { f0: 599, light: 'stN', dof: { cinf: 5 }, world: () => ST(),
    cam: [{ u: 0, pos: [0.85, 1.35, 0.45], look: [0.0, 1.12, -1.2], fov: 40 }, { u: 1, pos: [0.75, 1.33, 0.3], look: [0.0, 1.12, -1.2], fov: 38 }],
    actors: (lf, f) => [aP(f, 0.0, -1.2, { expr: 'grin', R: 'hold', propR: frogHand, L: 'wave', look: [0.3, 0.2] })],
    hud: (lf, f) => [BN(f, 'Rp200.000', 648, 699)] },
  // 8 "Arum berhenti merasa bersalah. Semua orang juga bohong kecil, kan?" balance list, then a shrug on the bed
  { f0: 699, light: 'stN', dof: { cinf: 10 }, world: () => ST(), cam: HUDBG,
    actors: (lf, f) => [sitA(f, { expr: 'smile', R: 'phone', propR: phoneHandL })],
    hud: (lf, f) => [PH(f, { mode: 'home', clock: '21.40', bal: 'Rp350.000', tx: [{ amt: '+Rp200.000', note: 'Aku suka banget kadonya.' }, { amt: '+Rp100.000', note: 'Maaf, sinyalku jelek.' }, { amt: '+Rp50.000', note: 'Sudah di jalan.' }] }, 700, { t1: 745 })] },
  { f0: 745, light: 'stN', dof: { cinf: 4 }, world: () => ST(), cam: BED,
    actors: (lf, f) => [sitA(f, { expr: f < 770 ? 'smile' : 'grin', L: f > 768 ? 'shrug' : 'hang', R: f > 768 ? 'shrug' : 'phone', propR: f > 768 ? null : phoneHandL, headTilt: f > 768 ? 8 : 0 })],
    hud: (lf, f) => [hudText(f, 'BOHONG KECIL', 750, 808, 0.84, { size: 110, col: '#ffe81a' })] },
  // 9 "Senin pagi, dia malas ke kantor." slumped on the bed, office shirt waiting on the rail
  { f0: 811, flash: true, light: 'stD', dof: { cinf: 4 }, world: () => DAY(),
    cam: [{ u: 0, pos: [0.5, 1.5, 1.35], look: [-1.5, 0.9, -0.9], fov: 50 }, { u: 1, pos: [0.35, 1.48, 1.2], look: [-1.5, 0.9, -0.9], fov: 48 }],
    actors: (lf, f) => [sitA(f, { expr: 'frown', look: [0.6, 0.1], headTilt: -10, R: 'phone', propR: phoneHandL })],
    hud: (lf, f) => [hudText(f, 'SENIN 07.00', 814, 870, 0.84, { size: 110, col: '#ffffff' })] },
  // 10 "Dia mengetik ke atasannya, 'Pak, nenek saya masuk rumah sakit.'"
  { f0: 872, light: 'stDT', dof: { cinf: 10 }, world: () => DAY(), cam: HUDBG,
    actors: (lf, f) => [sitA(f, { expr: 'skeptic', R: 'phone', propR: phoneHandL })],
    hud: (lf, f) => [PH(f, { mode: 'chat', name: 'Pak Hendra', sub: 'Atasan', avCol: '#5a6a8a', clock: '07.02', msgs: [{ t: 'Pak, nenek saya masuk rumah sakit.', me: 1 }], typed: q(ramp(f, 912, 958), 2) }, 873),
      hudText(f, 'ATASAN', 878, 912, 0.88, { size: 120, col: '#ffffff' })] },
  // 11 "Notifikasi masuk. Lima juta rupiah." big banner over a delighted Arum
  { f0: 981, light: 'stD', dof: { cinf: 6 }, world: () => DAY(), cam: BEDCU,
    actors: (lf, f) => [sitA(f, { expr: f < 1015 ? 'shock' : 'grin', R: 'phone', propR: phoneHandL, look: [0.2, 0.5] })],
    hud: (lf, f) => [BN(f, 'Rp5.000.000', 985, 1078, 0.5)] },
  // 12 "Tapi catatannya beda dari biasanya." detail (red icon) -> "'Dibayar. Sekarang jadi kenyataan.'" RED note card
  { f0: 1078, light: 'stDT', dof: { cinf: 10 }, world: () => DAY(), cam: HUDBG,
    actors: (lf, f) => [sitA(f, { expr: 'worry', R: 'phone', propR: phoneHandL })],
    hud: (lf, f) => [f < 1143 ? PH(f, { mode: 'detail', clock: '07.03', amt: 'Rp5.000.000', lines: 2, red: 1, time: 'Hari ini, 07.03' }, 1078, { s: 1.22 + 0.05 * ramp(f, 1078, 1143) }) : null,
      hudCard(f, 'nr', (g, dw) => noteRed(g, dw), 1143, 0, 0, 0.18, 1.0, 1.0)] },
  // 13 "HP-nya berdering. Ibu." incoming call
  { f0: 1226, light: 'stDT', dof: { cinf: 10 }, world: () => DAY(), cam: HUDBG,
    actors: (lf, f) => [sitA(f, { expr: 'scared', R: 'phone', propR: phoneHandL })],
    hud: (lf, f) => [PH(f, { mode: 'call', clock: '07.04', ring: q((f / 30) % 1, 1) }, 1226)] },
  // 14 "'Rum, Nenek jatuh di kamar mandi...'" Nenek's bathroom: gayung fallen, reading glasses on the wet floor
  { f0: 1284, flash: true, light: 'bath', dof: { cinf: 6 }, world: () => ({ zone: 'bath', gayung: 1, glasses: 1, wet: 1 }),
    cam: [{ u: 0, pos: [BT[0] + 1.2, 0.75, 1.6], look: [BT[0] + 0.2, 0.1, 0.3], fov: 44 }, { u: 1, pos: [BT[0] + 1.0, 0.65, 1.35], look: [BT[0] + 0.3, 0.08, 0.35], fov: 40 }],
    hud: (lf, f) => [hudText(f, 'NENEK JATUH', 1300, 1340, 0.84, { size: 120, col: '#ffffff' })] },
  // 15 "Kita ke rumah sakit sekarang." Arum, phone at ear, terrified
  { f0: 1340, light: 'stDT', dof: { cinf: 6 }, world: () => DAY(), cam: BEDCU,
    actors: (lf, f) => [sitA(f, { expr: 'scared', R: 'ear', propR: phoneHandL, sweat: true, look: [0.3, 0.3] })],
    hud: (lf, f) => [hudText(f, 'RUMAH SAKIT', 1342, 1388, 0.86, { size: 110, col: '#ff6a5a' })] },
  // 16 "Kamu kembalikan uangnya, atau bohong sekali lagi?"
  { f0: 1391, light: 'stNT', dof: { cinf: 4 }, world: () => ST({ lamp: 0.3 }), cam: BED,
    actors: (lf, f) => [sitA(f, { expr: 'scared', R: 'phone', propR: phoneHandL, look: [0.4, 0.3] }, { tint: '#c8c4d8' })],
    hud: (lf, f) => [hudCard(f, 'ch', (g, dw) => choices2(g, dw, 'KEMBALIKAN\nUANGNYA', 'BOHONG\nSEKALI LAGI'), 1393, 1475, 0, 0.3, 0.8, 0.9)] },
  // 17 end card
  { f0: 1475, light: 'stNT', dof: { cinf: 4 }, world: () => ST({ lamp: 0.3 }), cam: BED,
    actors: (lf, f) => [sitA(f, { expr: 'scared', R: 'phone', propR: phoneHandL, look: [0.4, 0.3] }, { tint: '#c8c4d8' })],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1477, 0, 0, 0.45, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
