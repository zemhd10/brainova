// Antrean Nol – Part 1 (54.55 s, 1636 f). World: world_igd.js (LOCKED for part 1-2)
import { build, ch, card, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo, rings } from './props_bv.js';
import { ticketHand, ticket, ledBoard, fist } from './props_igd.js';
const TOTAL = 1636;
LIGHTS.igd = { sky: '#f4fbff', ground: '#9aa8b0', hemi: 1.25, sun: '#ffffff', sunI: 0.35, az: 60, el: 70, fog: '#dfe8ec', fogNear: 25, fogFar: 80, skyTop: '#0a1020', skyHor: '#141c34', sat: 1.0, vig: 0.3, gain: '#eef6ff' };
LIGHTS.igdT = { ...LIGHTS.igd, hemi: 1.0, sat: 0.92, vig: 0.42, gain: '#e2ecff' };
// locked cast + marks
const QM = [-3.3, 0, -3.45], WC = [1.9, 0, 0.9], ND = [3.6, 0, -1.6];
const YX = 1.2, YZ = 1.55, MX = WC[0], MY = 0.2, MZ = WC[2] - 0.02, RX = 4.25, RZ = -1.6;
const yoga = (f, x, z, ps = {}, o = {}) => ch('yoga', f, x, 0, z, { expr: 'worry', ...ps }, { s: 0.76, seed: 4, ...o });
const mama = (f, ps = {}, o = {}) => ch('mamay', f, MX, MY, MZ, { expr: 'sleep', sit: true, ...ps }, { s: 0.72, seed: 8, blob: false, ...o });
const ruk = (f, x, z, ps = {}, o = {}) => ch('rukmini', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.74, seed: 10, ...o });
const talk = (f, spans) => spans.some(([a, b]) => f > a && f < b);
const W0 = { led: '009', tick: 1 };
const shots = [
  // 1 hook: the red queue machine spits out a ticket "000"
  { f0: 0, light: 'igd', dof: { cinf: 9 }, world: (lf) => ({ ...W0, tick: 0.45 + 0.55 * M.smooth(ramp(lf, 0, 70)) }),
    cam: [{ u: 0, pos: [QM[0] + 0.55, 1.05, QM[2] + 1.5], look: [QM[0], 0.8, QM[2] + 0.2], fov: 34 }, { u: 1, pos: [QM[0] + 0.45, 0.95, QM[2] + 1.15], look: [QM[0], 0.75, QM[2] + 0.2], fov: 32 }],
    hud: (lf, f) => [hudText(f, '000', 0, 100, 0.66, { size: 220, col: '#ff4a36', lh: 0.2 })] },
  // 2 "Nol, nol, nol." big ticket, zeros appear one by one
  { f0: 100, light: 'igd', dof: { cinf: 12 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [QM[0] + 0.45, 0.95, QM[2] + 1.15], look: [QM[0], 0.75, QM[2] + 0.2], fov: 32 }, { u: 1, pos: [QM[0] + 0.4, 0.92, QM[2] + 1.0], look: [QM[0], 0.74, QM[2] + 0.2], fov: 31 }],
    hud: (lf, f) => { const d = f >= 157 ? 3 : f >= 135 ? 2 : f >= 109 ? 1 : 0; return [hudCard(f, 'tk' + d, (g, dw) => ticket(g, dw, d), 102, 0, 0, 0.08, 1.15, 0.8)]; } },
  // 3 wide: 2 a.m., Mama in the wheelchair, Yoga beside her
  { f0: 195, light: 'igd', dof: { cinf: 0 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [4.0, 1.9, 3.7], look: [0.9, 1.0, 0.5], fov: 46 }, { u: 1, pos: [3.8, 1.8, 3.5], look: [0.9, 1.0, 0.6], fov: 44 }],
    actors: (lf, f) => [yoga(f, YX, YZ, { R: 'hold', propR: ticketHand, look: [0.5, 0.2] }), mama(f, { expr: 'sleep', sweat: true })],
    hud: (lf, f) => [hudText(f, 'JAM 02.00', 201, 300, 0.7, { size: 130, col: '#ffffff' })] },
  // 4 tilt up to the LED board: 009
  { f0: 300, light: 'igd', dof: { cinf: 4 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [0.4, 1.4, 0.2], look: [0.0, 1.3, -3.9], fov: 40 }, { u: 0.45, pos: [0.3, 1.5, -0.4], look: [0.0, 2.45, -3.9], fov: 34, ease: 'smooth' }, { u: 1, pos: [0.25, 1.52, -0.6], look: [0.0, 2.46, -3.9], fov: 33 }],
    hud: (lf, f) => [hudText(f, 'NOMOR 9', 345, 0, 0.72, { size: 140 })] },
  // 5 nurse desk: Bu Rukmini sees the ticket and goes pale
  { f0: 385, light: 'igd', dof: { cinf: 5 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [1.4, 1.55, 0.6], look: [3.6, 1.2, -1.6], fov: 40 }, { u: 1, pos: [1.6, 1.52, 0.35], look: [3.6, 1.22, -1.6], fov: 38 }],
    actors: (lf, f) => [ruk(f, RX, RZ, { expr: f < 440 ? 'neutral' : 'shock', look: [-0.5, 0.4], L: f < 440 ? 'hold' : 'shock' }, { tint: f < 440 ? '#ffffff' : '#e4ecf2' }),
      yoga(f, 2.75, -1.25, { R: 'reach', propR: ticketHand, expr: 'worry', look: [0.6, 0] })] },
  // 6a CU Rukmini: "Mas, dengar baik-baik. Tiket itu tidak bisa dibuang."
  { f0: 485, lift: 0.18, light: 'igdT', dof: { cinf: 10 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [2.6, 1.5, -0.7], look: [RX, 1.38, RZ], fov: 34 }, { u: 1, pos: [2.75, 1.5, -0.8], look: [RX, 1.4, RZ], fov: 33 }],
    actors: (lf, f) => [ruk(f, RX, RZ, { expr: 'worry', look: [-0.6, 0], talk: talk(f, [[490, 500], [516, 534], [546, 583]]), R: f > 545 ? 'point' : 'hang' }, { tint: '#e8eef4' })],
    hud: (lf, f) => [hudText(f, 'TIDAK BISA\nDIBUANG', 552, 0, 0.74, { size: 120 })] },
  // 6b over Yoga's shoulder: "Siapa pun yang memegangnya ... ikut dipanggil."
  { f0: 596, light: 'igdT', dof: { cinf: 7 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [2.0, 1.55, -0.55], look: [RX, 1.3, RZ], fov: 38 }, { u: 1, pos: [2.15, 1.55, -0.65], look: [RX, 1.32, RZ], fov: 36 }],
    actors: (lf, f) => [ruk(f, RX, RZ, { expr: 'worry', look: [-0.6, 0.3], talk: talk(f, [[600, 670], [674, 692]]), R: 'point' }, { tint: '#e8eef4' }),
      yoga(f, 2.75, -1.25, { R: 'hold', propR: ticketHand, expr: 'scared', look: [0.6, 0] })],
    hud: (lf, f) => [hudText(f, 'IKUT\nDIPANGGIL', 674, 0, 0.74, { size: 125 })] },
  // 6c CU Rukmini: "Satu-satunya cara: ada orang yang mau menerimanya dengan ikhlas."
  { f0: 706, lift: 0.18, light: 'igdT', dof: { cinf: 10 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [2.9, 1.48, -1.05], look: [RX, 1.4, RZ], fov: 33 }, { u: 1, pos: [3.0, 1.48, -1.1], look: [RX, 1.42, RZ], fov: 32 }],
    actors: (lf, f) => [ruk(f, RX, RZ, { expr: 'sad', look: [-0.6, 0], talk: talk(f, [[712, 738], [748, 804]]), L: 'chin' }, { tint: '#e8eef4' })],
    hud: (lf, f) => [hudText(f, 'IKHLAS', 785, 0, 0.74, { size: 150 })] },
  // 7 Yoga crumples the ticket (slow squeeze, no shaking)
  { f0: 826, light: 'igdT', dof: { cinf: 12 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [2.25, 1.15, -0.3], look: [2.75, 0.95, -1.25], fov: 36 }, { u: 1, pos: [2.32, 1.13, -0.4], look: [2.75, 0.95, -1.25], fov: 35 }],
    actors: (lf, f) => [yoga(f, 2.75, -1.25, { expr: 'scared', sweat: f > 880, look: [0, 0.5], R: 'hold', propR: ticketHand })],
    hud: (lf, f) => { const k = q(M.smooth(ramp(f, 834, 900)), 1); return [hudCard(f, 'fist' + k, (g, dw) => fist(g, dw, k), 832, 0, 0, -0.05, 1.5, 0.8)]; } },
  // 8 "Layar berbunyi. Nomor lima." LED 009 -> 005
  { f0: 930, light: 'igd', dof: { cinf: 3 }, world: (lf, f) => ({ ...W0, led: f >= 975 ? '005' : '009' }),
    cam: [{ u: 0, pos: [-0.6, 1.3, -0.3], look: [0.0, 2.4, -3.9], fov: 38 }, { u: 1, pos: [-0.5, 1.32, -0.6], look: [0.0, 2.42, -3.9], fov: 36 }],
    hud: (lf, f) => [hudCard(f, 'rg' + q((f % 24) / 24, 1), (g, dw) => rings(g, dw, q((f % 24) / 24, 1), '#ff8a6a'), 939, 990, 0, 0.42, 0.5, 1, { noPop: true }),
      hudText(f, 'NOMOR 5', 976, 0, 0.74, { size: 140 })] },
  // 9 CU Mama: she opens her eyes and looks at my hand
  { f0: 1012, lift: 0.22, light: 'igd', dof: { cinf: 10 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [3.1, 1.4, 1.35], look: [MX, 1.27, MZ], fov: 34 }, { u: 1, pos: [3.0, 1.4, 1.3], look: [MX, 1.29, MZ], fov: 33 }],
    actors: (lf, f) => [mama(f, { expr: f < 1026 ? 'sleep' : f < 1060 ? 'neutral' : 'sad', blink: f < 1026 ? 1 : f < 1032 ? 0.5 : undefined, look: f > 1062 ? [-0.6, 0.6] : [0, 0], sweat: true })] },
  // 10 Mama: "Sini, Nak. Biar Mama yang pegang. Kamu dari tadi gemetar."
  { f0: 1115, lift: 0.15, light: 'igd', dof: { cinf: 7 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [3.7, 1.5, 2.4], look: [1.55, 1.25, 1.2], fov: 42 }, { u: 1, pos: [3.55, 1.48, 2.3], look: [1.55, 1.25, 1.2], fov: 41 }],
    actors: (lf, f) => [mama(f, { expr: 'smile', look: [-0.5, 0.2], talk: talk(f, [[1125, 1137], [1159, 1186], [1204, 1234]]), L: f > 1150 ? 'reach' : 'hang' }),
      yoga(f, YX, YZ, { expr: 'worry', R: 'hold', propR: ticketHand, look: [0.6, 0.3] })] },
  // 11 the ticket moves into Mama's grip before I can refuse
  { f0: 1255, light: 'igd', dof: { cinf: 6 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [3.6, 1.45, 0.6], look: [1.5, 1.15, 1.25], fov: 42 }, { u: 1, pos: [3.45, 1.42, 0.7], look: [1.5, 1.15, 1.25], fov: 40 }],
    actors: (lf, f) => { const taken = f >= 1300; return [mama(f, { expr: taken ? 'smile' : 'neutral', look: [-0.5, 0.3], L: taken ? 'hold' : 'reach', propL: taken ? ticketHand : null }),
      yoga(f, YX, YZ, { expr: taken ? 'shock' : 'worry', R: taken ? 'reach' : 'hold', propR: taken ? null : ticketHand, look: [0.6, 0.3] })]; } },
  // 12 "Layar berbunyi lagi. Nomor satu." LED -> 001, Rukmini stands in the background
  { f0: 1362, light: 'igdT', dof: { cinf: 3 }, world: (lf, f) => ({ ...W0, led: f >= 1414 ? '001' : '005' }),
    cam: [{ u: 0, pos: [-1.2, 1.1, 0.9], look: [0.2, 2.3, -3.9], fov: 42 }, { u: 1, pos: [-1.1, 1.12, 0.5], look: [0.2, 2.35, -3.9], fov: 40 }],
    hud: (lf, f) => [hudCard(f, 'rg' + q((f % 24) / 24, 1), (g, dw) => rings(g, dw, q((f % 24) / 24, 1), '#ff8a6a'), 1371, 1420, 0, 0.42, 0.5, 1, { noPop: true }),
      hudText(f, 'NOMOR 1', 1418, 0, 0.82, { size: 140 })] },
  // 13 question: Yoga stares at Mama's hand holding the ticket
  { f0: 1440, lift: 0.15, light: 'igdT', dof: { cinf: 8 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [3.8, 1.5, 2.6], look: [1.5, 1.25, 1.25], fov: 40 }, { u: 1, pos: [3.6, 1.48, 2.45], look: [1.5, 1.25, 1.25], fov: 38 }],
    actors: (lf, f) => [mama(f, { expr: 'smile', look: [-0.4, 0.2], L: 'hold', propL: ticketHand }), yoga(f, YX, YZ, { expr: 'scared', look: [0.6, 0.5], sweat: true })],
    hud: (lf, f) => [hudText(f, 'REBUT ATAU\nBIARKAN?', 1447, 1566, 0.74, { size: 120 })] },
  // 14 end card over the waiting room
  { f0: 1566, light: 'igd', dof: { cinf: 0 }, world: () => ({ ...W0, led: '001' }),
    cam: [{ u: 0, pos: [4.2, 2.0, 3.7], look: [1.0, 1.0, 0.2], fov: 50 }, { u: 1, pos: [4.0, 1.95, 3.5], look: [1.0, 1.0, 0.2], fov: 48 }],
    actors: (lf, f) => [mama(f, { expr: 'smile', L: 'hold', propL: ticketHand }), yoga(f, YX, YZ, { expr: 'scared', look: [0.5, 0.3] }), ruk(f, RX, RZ, { expr: 'worry', look: [-0.6, 0] })],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1568, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
