// Antrean Nol – Part 2 (59.13 s, 1774 f). World: world_igd.js (LOCKED, same cast & marks as part 1)
import { build, ch, card, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo, rings } from './props_bv.js';
import { ticketHand, teaHand, ticket, ledBoard, mamaHand, oldPhoto } from './props_igd.js';
const TOTAL = 1774;
LIGHTS.igd = { sky: '#f4fbff', ground: '#9aa8b0', hemi: 1.25, sun: '#ffffff', sunI: 0.35, az: 60, el: 70, fog: '#dfe8ec', fogNear: 25, fogFar: 80, skyTop: '#0a1020', skyHor: '#141c34', sat: 1.0, vig: 0.3, gain: '#eef6ff' };
LIGHTS.igdT = { ...LIGHTS.igd, hemi: 1.0, sat: 0.92, vig: 0.42, gain: '#e2ecff' };
LIGHTS.igdD = { ...LIGHTS.igd, hemi: 0.7, sat: 0.85, vig: 0.55, gain: '#d8e2ff', fog: '#20283a', fogNear: 8, fogFar: 40 };
LIGHTS.pagi = { ...LIGHTS.igd, sky: '#fff6e4', ground: '#b8a890', hemi: 1.35, sat: 1.08, vig: 0.22, gain: '#fff4e4' };
const QM = [-3.3, 0, -3.45], WC = [1.9, 0, 0.9], ND = [3.6, 0, -1.6];
const YX = 1.2, YZ = 1.55, MX = WC[0], MY = 0.2, MZ = WC[2] - 0.02, RX = 4.25, RZ = -1.6, SX = 2.55, SZ = 0.95;
const yoga = (f, x, z, ps = {}, o = {}) => ch('yoga', f, x, 0, z, { expr: 'worry', ...ps }, { s: 0.76, seed: 4, ...o });
const mama = (f, ps = {}, o = {}) => ch('mamay', f, MX, MY, MZ, { expr: 'neutral', sit: true, ...ps }, { s: 0.72, seed: 8, blob: false, ...o });
const mamaS = (f, ps = {}, o = {}) => ch('mamay', f, SX, 0, SZ, { expr: 'neutral', look: [0.9, 0], ...ps }, { s: 0.72, seed: 8, tint: '#dde4ee', ...o });
const ruk = (f, x, z, ps = {}, o = {}) => ch('rukmini', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.74, seed: 10, ...o });
const rukK = (f, ps = {}, o = {}) => ch('rukmini', f, SX + 0.55, -0.42, SZ + 0.12, { expr: 'sad', sit: true, ...ps }, { s: 0.74, seed: 10, blob: false, ...o });
const talk = (f, spans) => spans.some(([a, b]) => f > a && f < b);
const W0 = { led: '000', ledBlink: 1 };
const rg = (f, a, b, x, y, col = '#ff8a6a') => hudCard(f, 'rg' + q((f % 24) / 24, 1), (g, dw) => rings(g, dw, q((f % 24) / 24, 1), col), a, b, x, y, 0.5, 1, { noPop: true });
const shots = [
  // 1 hook: the LED board shows 000
  { f0: 0, light: 'igdT', dof: { cinf: 3 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [0.15, 1.55, -0.6], look: [0.0, 2.3, -3.9], fov: 36 }, { u: 1, pos: [0.12, 1.55, -0.85], look: [0.0, 2.3, -3.9], fov: 35 }],
    hud: (lf, f) => [hudText(f, 'NOMOR 000', 4, 98, 0.78, { size: 130 })] },
  // 2 wide: the silent waiting room tonight
  { f0: 98, light: 'igdT', dof: { cinf: 0 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-3.8, 2.3, 3.5], look: [1.6, 1.1, -0.3], fov: 50 }, { u: 1, pos: [-3.5, 2.2, 3.2], look: [1.7, 1.1, -0.3], fov: 48 }],
    actors: (lf, f) => [mama(f, { L: 'hold', propL: ticketHand, look: [0.3, 0.3] }), yoga(f, YX, YZ, { expr: 'scared', look: [-0.3, -0.4] }), ruk(f, RX, RZ, { expr: 'worry', look: [-0.6, -0.3] })] },
  // 3 ceiling speaker: "Nomor antrean nol, nol, nol. Silakan ke loket." neon dims once
  { f0: 185, light: 'igdT', lightMod: (lf) => ({ hemi: lf > 14 && lf < 30 ? 0.65 : 1.0 }), dof: { cinf: 4 }, world: (lf) => ({ ...W0, neon: lf > 14 && lf < 30 ? 0.3 : 1 }),
    cam: [{ u: 0, pos: [0.4, 1.9, 0.6], look: [0.9, 2.96, -1.2], fov: 38 }, { u: 1, pos: [0.45, 1.85, 0.4], look: [0.9, 2.96, -1.2], fov: 36 }],
    hud: (lf, f) => [rg(f, 191, 300, 0.0, 0.25, '#ffffff'), hudText(f, 'PANGGILAN 1', 195, 0, 0.78, { size: 125 })] },
  // 4 insert: Mama's hand grips the ticket, patient bracelet
  { f0: 328, light: 'igdT', dof: { cinf: 16 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [3.0, 1.0, 1.35], look: [MX, 0.7, MZ], fov: 36 }, { u: 1, pos: [2.9, 0.98, 1.3], look: [MX, 0.7, MZ], fov: 35 }],
    actors: (lf, f) => [mama(f, { L: 'hold', propL: ticketHand })],
    hud: (lf, f) => [hudCard(f, 'mh0', (g, dw) => mamaHand(g, dw, 0), 330, 0, 0, 0.0, 1.5, 0.8)] },
  // 5 Mama stands up from the wheelchair, blanket falls, eyes on the corridor
  { f0: 445, light: 'igdT', dof: { cinf: 5 }, world: (lf) => ({ ...W0, blanketDown: lf > 14 ? 1 : 0 }),
    cam: [{ u: 0, pos: [4.0, 1.4, 2.4], look: [2.2, 1.15, 0.9], fov: 42 }, { u: 1, pos: [3.85, 1.42, 2.25], look: [2.2, 1.2, 0.9], fov: 40 }],
    actors: (lf, f) => { const t = M.smooth(ramp(lf, 0, 40)); return [t < 0.5 ? mama(f, { L: 'hold', propL: ticketHand, look: [-0.9, 0] }) : mamaS(f, { L: 'hold', propL: ticketHand, look: [-0.9, 0] }, { s: 0.72 * lerp(0.92, 1, t) }),
      yoga(f, YX, YZ, { expr: 'shock', look: [0.5, -0.2] })]; } },
  // 6 "Ma, kasih ke aku!" Yoga pulls her hand: the grip won't open
  { f0: 515, light: 'igdT', dof: { cinf: 6 }, world: () => ({ ...W0, blanketDown: 1 }),
    cam: [{ u: 0, pos: [3.6, 1.45, 2.8], look: [2.0, 1.2, 1.1], fov: 40 }, { u: 1, pos: [3.45, 1.43, 2.65], look: [2.0, 1.2, 1.1], fov: 38 }],
    actors: (lf, f) => [mamaS(f, { L: 'hold', propL: ticketHand, look: [-0.9, 0] }), yoga(f, 1.85, 1.35, { expr: 'scared', R: 'reach', L: 'reach', talk: talk(f, [[518, 528], [534, 556]]), look: [0.6, 0] })],
    hud: (lf, f) => [f > 610 ? hudCard(f, 'mh0b', (g, dw) => mamaHand(g, dw, 0), 612, 660, 0, 0.05, 1.1, 0.8) : null] },
  // 7 "Panggilan kedua." LED blinks faster
  { f0: 660, light: 'igdD', dof: { cinf: 3 }, world: () => ({ ...W0, ledFast: 1 }),
    cam: [{ u: 0, pos: [-0.5, 1.6, -1.4], look: [0.0, 2.45, -3.9], fov: 36 }, { u: 1, pos: [-0.45, 1.6, -1.6], look: [0.0, 2.45, -3.9], fov: 35 }],
    hud: (lf, f) => [rg(f, 663, 715, 0, 0.42), hudText(f, 'PANGGILAN 2', 664, 0, 0.78, { size: 125 })] },
  // 8 Bu Rukmini kneels before Mama: "Bu, sini. Saya saja yang pegang."
  { f0: 715, light: 'igdT', dof: { cinf: 6 }, world: () => ({ ...W0, blanketDown: 1 }),
    cam: [{ u: 0, pos: [3.3, 1.3, -0.6], look: [2.8, 1.0, 1.0], fov: 42 }, { u: 1, pos: [3.25, 1.28, -0.4], look: [2.8, 1.0, 1.0], fov: 40 }],
    actors: (lf, f) => { const kneel = f >= 745; return [mamaS(f, { L: 'hold', propL: ticketHand, look: [0.5, 0.4] }),
      kneel ? rukK(f, { expr: 'sad', look: [-0.6, -0.5], R: f > 800 ? 'reach' : 'hang', talk: talk(f, [[798, 807], [813, 823], [828, 854]]) }) : ruk(f, lerp(RX, 3.2, M.smooth(ramp(f, 715, 745))), lerp(RZ, 1.0, M.smooth(ramp(f, 715, 745))), { step: (f - 715) / 20, look: [-0.5, 0] })]; } },
  // 9 "Mama menatapnya lama. Jarinya terbuka." the fingers open
  { f0: 880, light: 'igdT', dof: { cinf: 12 }, world: () => ({ ...W0, blanketDown: 1 }),
    cam: [{ u: 0, pos: [3.8, 1.0, 2.2], look: [2.7, 0.6, 1.0], fov: 38 }, { u: 1, pos: [3.7, 0.98, 2.1], look: [2.7, 0.6, 1.0], fov: 37 }],
    actors: (lf, f) => [mamaS(f, { expr: 'sad', look: [0.6, 0.5] }), rukK(f, { expr: 'sad', look: [-0.6, -0.5], R: 'reach' })],
    hud: (lf, f) => { const k = q(M.smooth(ramp(f, 932, 975)), 1); return [hudCard(f, 'mh' + k, (g, dw) => mamaHand(g, dw, k), 905, 0, 0, 0.0, 1.5, 0.8)]; } },
  // 10a CU Rukmini, bitter smile: "Dua puluh tahun saya di IGD ini," bisik Bu Rukmini.
  { f0: 990, lift: 0.18, light: 'igdT', dof: { cinf: 10 }, world: () => ({ ...W0, blanketDown: 1 }),
    cam: [{ u: 0, pos: [3.0, 1.15, 0.0], look: [SX + 0.55, 0.95, SZ + 0.12], fov: 34 }, { u: 1, pos: [2.95, 1.15, 0.12], look: [SX + 0.55, 0.97, SZ + 0.12], fov: 33 }],
    actors: (lf, f) => [rukK(f, { expr: 'smile', look: [-0.3, -0.3], L: 'hold', propL: ticketHand, talk: talk(f, [[997, 1053]]) })] },
  // 10b her old photo on the nurse desk: "Suami saya dulu memegang tiket yang sama. Waktu itu saya tidak berani."
  { f0: 1100, light: 'igdT', dof: { cinf: 10 }, world: () => ({ ...W0, blanketDown: 1 }),
    cam: [{ u: 0, pos: [3.3, 1.35, -2.4], look: [3.75, 1.08, -2.1], fov: 34 }, { u: 1, pos: [3.32, 1.3, -2.35], look: [3.75, 1.08, -2.1], fov: 33 }],
    hud: (lf, f) => [hudCard(f, 'ph', (g, dw) => oldPhoto(g, dw, 0.85), 1110, 0, 0, 0.08, 1.05, 0.8)] },
  // 11 she walks down the corridor to the end counter that wasn't there before
  { f0: 1250, light: 'igdD', dof: { cinf: 0 }, world: () => ({ ...W0, ujung: 1 }),
    cam: [{ u: 0, pos: [-5.6, 1.55, 0.3], look: [-21, 1.3, 0], fov: 42 }, { u: 1, pos: [-6.2, 1.5, 0.25], look: [-21, 1.3, 0], fov: 40 }],
    actors: (lf, f) => { const t = ramp(lf, 0, 95); return [ruk(f, lerp(-9.5, -18.8, t), 0, { step: lf / 18, L: 'hold', propL: ticketHand })]; },
    hud: (lf, f) => [hudText(f, 'LOKET UJUNG', 1262, 1345, 0.78, { size: 125 })] },
  // 12 "Panggilan ketiga." the lamp of the end counter goes out; corridor empty
  { f0: 1345, light: 'igdD', dof: { cinf: 0 }, world: (lf) => ({ ...W0, ujung: 1, ujungLamp: lf < 18 ? 1 : 0 }),
    cam: [{ u: 0, pos: [-12.5, 1.55, 0.3], look: [-21, 1.4, 0], fov: 40 }, { u: 1, pos: [-13.2, 1.5, 0.25], look: [-21, 1.4, 0], fov: 38 }],
    actors: (lf, f) => (lf < 18 ? [ruk(f, -20.3, 0.0, { L: 'hold', propL: ticketHand })] : []),
    hud: (lf, f) => [hudText(f, 'PANGGILAN 3', 1348, 0, 0.78, { size: 125 })] },
  // 13 morning: Mama's fever is down, warm tea
  { f0: 1400, flash: true, light: 'pagi', dof: { cinf: 5 }, world: () => ({ led: '---', morning: 1 }),
    cam: [{ u: 0, pos: [3.7, 1.5, 2.5], look: [1.7, 1.2, 1.0], fov: 42 }, { u: 1, pos: [3.55, 1.48, 2.35], look: [1.7, 1.2, 1.0], fov: 40 }],
    actors: (lf, f) => [mama(f, { expr: 'smile', L: 'hold', propL: teaHand, look: [0.4, 0] }), yoga(f, YX, YZ, { expr: 'smile', look: [0.5, 0.2] })],
    hud: (lf, f) => [hudText(f, 'PAGI HARINYA', 1404, 1470, 0.8, { size: 120, col: '#ffffff' })] },
  // 14 empty nurse desk: reading glasses and a new ticket 000
  { f0: 1470, light: 'pagi', dof: { cinf: 8 }, world: () => ({ led: '---', morning: 1, deskTicket: 1 }),
    cam: [{ u: 0, pos: [3.0, 1.6, -1.2], look: [3.75, 1.0, -1.7], fov: 36 }, { u: 1, pos: [3.1, 1.55, -1.3], look: [3.75, 1.0, -1.7], fov: 34 }],
    hud: (lf, f) => { const d = f >= 1574 ? 3 : f >= 1561 ? 2 : f >= 1546 ? 1 : 0; return [d ? hudCard(f, 'tk' + d, (g, dw) => ticket(g, dw, d), 1546, 0, 0, 0.12, 1.1, 0.8) : null]; } },
  // 15 question: Yoga stares at the ticket on the desk
  { f0: 1592, lift: 0.15, light: 'pagi', dof: { cinf: 8 }, world: () => ({ led: '---', morning: 1, deskTicket: 1 }),
    cam: [{ u: 0, pos: [1.7, 1.5, -0.1], look: [2.85, 1.3, -1.35], fov: 36 }, { u: 1, pos: [1.8, 1.48, -0.2], look: [2.85, 1.32, -1.35], fov: 35 }],
    actors: (lf, f) => [yoga(f, 2.85, -1.35, { expr: 'worry', look: [0.7, 0.6] })],
    hud: (lf, f) => [hudText(f, 'AMBIL ATAU\nPURA-PURA?', 1597, 1704, 0.76, { size: 120 })] },
  // 16 end card
  { f0: 1704, light: 'pagi', dof: { cinf: 0 }, world: () => ({ led: '---', morning: 1, deskTicket: 1 }),
    cam: [{ u: 0, pos: [-1.0, 2.1, 3.6], look: [2.6, 1.1, -1.4], fov: 48 }, { u: 1, pos: [-0.8, 2.05, 3.4], look: [2.6, 1.1, -1.4], fov: 46 }],
    actors: (lf, f) => [yoga(f, 2.85, -1.35, { expr: 'worry', look: [0.7, 0.4] }), mama(f, { expr: 'smile', L: 'hold', propL: teaHand })],
    hud: (lf, f) => [hudCard(f, 'logo', (g, dw) => logo(g, dw, 'TAMAT'), 1706, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
