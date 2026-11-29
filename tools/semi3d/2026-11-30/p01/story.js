// Pesan dari Nomorku Sendiri – Part 1 (63.68 s, 1910 f)
import { build, ch, card, sec, ramp, M, q, lerp, clamp } from './slib.js';
import { phone, bigText, mark } from './props2d.js';
import { drawChar, CAST } from './chars.js';
const TOTAL = 1910;
const PZ = -12; // phone close-up spot in the alley (looking down the gang toward the kos)
const ph = (st, lf, o = {}) => card('ph' + JSON.stringify(st), (g, dw) => phone(g, dw, st), o.x ?? 0, o.y ?? 1.15, o.z ?? PZ, o.s ?? 0.2, { roll: o.roll });
const phCam = (z = PZ, d0 = 0.62, d1 = 0.52, ex = {}) => [{ u: 0, pos: [ex.x0 ?? 0.02, 1.38, z + d0], look: [0, 1.37, z], fov: 40, roll: ex.r0 ?? 0 }, { u: 1, pos: [ex.x1 ?? -0.02, 1.37, z + d1], look: [0, 1.37, z], fov: 40, roll: ex.r1 ?? 0 }];
const T = (t) => sec(t);
const msg1 = (a = 1, hl = false) => ({ t: 'Jangan angkat telepon dari Dimas.', time: '00.12', a, hl });
const shots = [
  // 1 hook: chat from own number, look at send time
  { f0: 0, light: 'night', dof: { cinf: 12 }, cam: phCam(PZ, 0.78, 0.55, { r0: -3, r1: 0 }),
    actors: (lf, f) => [ph({ mode: 'chat', time: '23.12', batt: 9, msgs: [msg1(1, f >= T(6.4))] }, lf)] },
  // 2 alley wide, Raka walks home from the minimarket
  { f0: T(8.3), light: 'night', cam: [{ u: 0, pos: [0.3, 1.5, -6.5], look: [0, 1.2, 2], fov: 42 }, { u: 1, pos: [0.1, 1.45, -5.2], look: [0, 1.15, 0], fov: 40 }],
    actors: (lf, f) => { const w = lf / 30 * 1.0; return [ch('raka', f, 0.1, 0, 3.2 - w, { expr: 'sad', step: w / 1.4, L: 'walk', R: 'walk', phone: false }, { flip: false })]; } },
  // 3 tired legs / face
  { f0: T(11.88), light: 'night', dof: { cinf: 8 }, cam: [{ u: 0, pos: [0.8, 1.35, -1.6], look: [0, 1.05, 0.3], fov: 40 }, { u: 1, pos: [0.7, 1.4, -1.9], look: [0, 1.1, -0.1], fov: 38 }],
    actors: (lf, f) => { const w = lf / 30 * 0.6; return [ch('raka', f, 0.1, 0, 0.4 - w, { expr: 'sad', step: w / 1.2, L: 'walk', R: 'walk', sweat: true, tilt: 4 })]; } },
  // 4 battery 9%
  { f0: T(13.2), light: 'night', dof: { cinf: 12 }, cam: phCam(PZ, 0.62, 0.5),
    actors: (lf, f) => [ph({ mode: 'lock', big: '23.11', batt: 9, bigBatt: true }, lf)] },
  // 5 phone vibrates in hand
  { f0: T(15.72), light: 'night', dof: { cinf: 7 }, cam: [{ u: 0, pos: [0.2, 1.45, -3.2], look: [0, 1.3, -5.5], fov: 36 }, { u: 1, pos: [0.15, 1.45, -3.6], look: [0, 1.32, -5.5], fov: 34 }],
    kicks: [{ f: 2, a: 0.25 }],
    actors: (lf, f) => [ch('raka', f, 0, 0, -5.5, { expr: lf > 8 ? 'shock' : 'neutral', R: 'phone', phone: true, look: [0.4, 0.6] }),
      card('buzz', (g, dw) => mark(g, dw, '!'), 0.45, 1.75, -5.4, 0.18, { tint: '#ffffff', alpha: lf > 4 ? 1 : 0 })] },
  // 6 sender = own number, own photo
  { f0: T(17.05), light: 'night', dof: { cinf: 12 }, cam: [{ u: 0, pos: [0, 1.37, PZ + 0.62], look: [0, 1.37, PZ], fov: 40 }, { u: 0.45, pos: [0, 1.37, PZ + 0.6], look: [0, 1.37, PZ], fov: 40 }, { u: 0.75, pos: [-0.035, 1.44, PZ + 0.3], look: [-0.035, 1.44, PZ], fov: 38 }, { u: 1, pos: [-0.035, 1.44, PZ + 0.27], look: [-0.035, 1.44, PZ], fov: 38 }],
    actors: (lf, f) => [ph({ mode: 'lock', big: '23.12', batt: 9, notif: { who: 'raka', name: 'Raka (Saya)', text: '1 pesan baru' } }, lf, { })].concat(lf > 50 ? [] : []) },
  // 7 one sentence: bubble pops
  { f0: T(21.96), light: 'night', dof: { cinf: 12 }, cam: phCam(PZ, 0.6, 0.5),
    actors: (lf, f) => { const a = q(M.back(ramp(f, T(23.5), T(23.95))), 2); return [ph({ mode: 'chat', time: '23.12', batt: 9, msgs: [msg1(a)] }, lf)]; } },
  // 8 Raka frowns
  { f0: T(26.16), light: 'night', dof: { cinf: 9 }, cam: [{ u: 0, pos: [0.2, 1.62, -3.5], look: [0, 1.45, -5.5], fov: 36 }, { u: 1, pos: [0.12, 1.62, -3.9], look: [0, 1.48, -5.5], fov: 35 }],
    actors: (lf, f) => [ch('raka', f, 0, 0, -5.5, { expr: 'skeptic', R: 'phone', phone: true, look: [0.3, 0.7], headTilt: -6 })] },
  // 9 send time 00.12
  { f0: T(27.43), light: 'night', dof: { cinf: 12 }, cam: [{ u: 0, pos: [0, 1.37, PZ + 0.55], look: [0, 1.37, PZ], fov: 40 }, { u: 1, pos: [0.03, 1.34, PZ + 0.36], look: [0.03, 1.34, PZ], fov: 38 }],
    actors: (lf, f) => [ph({ mode: 'chat', time: '23.12', batt: 9, msgs: [msg1(1, lf > 18)] }, lf)] },
  // 10 now it's 23.12
  { f0: T(29.67), light: 'night', dof: { cinf: 12 }, cam: [{ u: 0, pos: [0, 1.37, PZ + 0.5], look: [0, 1.37, PZ], fov: 40 }, { u: 1, pos: [-0.05, 1.5, PZ + 0.34], look: [-0.05, 1.5, PZ], fov: 38 }],
    actors: (lf, f) => [ph({ mode: 'chat', time: '23.12', batt: 9, hlNow: lf > 20, msgs: [msg1(1, true)] }, lf)] },
  // 11 sent one hour from now
  { f0: T(32.7), light: 'tense', dof: { cinf: 14 }, cam: [{ u: 0, pos: [0, 1.37, PZ + 0.7], look: [0, 1.37, PZ], fov: 40, roll: 0 }, { u: 1, pos: [0, 1.37, PZ + 0.45], look: [0, 1.37, PZ], fov: 40, roll: 4 }],
    actors: (lf, f) => { const a = q(M.back(ramp(f, T(34.2), T(34.7))), 2); return [ph({ mode: 'chat', time: '23.12', batt: 9, msgs: [msg1(1, true)] }, lf),
      a > 0 ? card('jam' + a, (g, dw) => bigText(g, dw, '+1 JAM', '#ffe81a', 210), 0, 1.53, PZ + 0.02, 0.09 * a, { asp: 1 }) : null]; } },
  // 12 Raka laughs "Error, nih"
  { f0: T(36.39), light: 'night', dof: { cinf: 6 }, cam: [{ u: 0, pos: [0.4, 1.5, -2.7], look: [0, 1.35, -5.5], fov: 36 }, { u: 1, pos: [0.3, 1.5, -3.1], look: [0, 1.38, -5.5], fov: 35 }],
    actors: (lf, f) => [ch('raka', f, 0, 0, -5.5, lf < 32 ? { expr: 'laugh', R: 'phone', phone: true, L: 'belly' } : { expr: 'grin', R: 'pocket', L: 'hang', talk: lf > 34 && lf < 52 })] },
  // 13 phone rings: Dimas; Raka picks up
  { f0: T(38.72), light: 'night', dof: { cinf: 12 }, cam: phCam(PZ, 0.6, 0.52), kicks: [{ f: 2, a: 0.15 }],
    actors: (lf, f) => [ph({ mode: 'call', name: 'Dimas Kos', who: 'dimas', ring: f < T(43.3) ? Math.floor(lf / 2) : 0, press: f >= T(43.2), buzz: f < T(43.2) && (lf % 10) < 6 }, lf)] },
  // 14 Dimas in the corridor, looking at door 7
  { f0: T(44.32), light: 'corridor', dof: { cinf: 5 }, cam: [{ u: 0, pos: [60.85, 1.45, -16.3], look: [59.9, 1.25, -11.2], fov: 40 }, { u: 1, pos: [60.7, 1.45, -15.6], look: [59.8, 1.3, -11.0], fov: 38 }],
    world: () => ({ under7: 1 }),
    actors: (lf, f) => [ch('dimas', f, 60.45, 0, -13.2, { expr: f > T(45.8) ? 'worry' : 'talk', talk: true, R: 'ear', phone: true, look: [-0.8, 0] })] },
  // 15 Raka stops: still two alleys from the kos
  { f0: T(48.17), light: 'night', cam: [{ u: 0, pos: [0.6, 1.6, -19.5], look: [0, 1.4, -24], fov: 40 }, { u: 1, pos: [0.9, 2.2, -17.0], look: [0, 2.0, -40], fov: 44, ease: 'smooth' }],
    actors: (lf, f) => { const stop = Math.min(lf, 20) / 30 * 1.0; return [ch('raka', f, 0, 0, -21.5 - stop, lf < 20 ? { expr: 'neutral', R: 'ear', phone: true, step: stop / 1.4 } : { expr: 'shock', R: 'ear', phone: true, L: 'shock' })]; } },
  // 16 buzz again: from own number
  { f0: T(51.92), light: 'tense', dof: { cinf: 12 }, cam: phCam(PZ, 0.6, 0.5, { r0: 2, r1: -2 }), kicks: [{ f: 3, a: 0.2 }],
    actors: (lf, f) => [ph({ mode: 'lock', big: '23.14', batt: 8, buzz: lf < 30 && (lf % 10) < 6, notif: { who: 'raka', name: 'Raka (Saya)', text: '1 pesan baru' } }, lf)] },
  // 17 "Sudah kubilang. Sekarang dia sudah di kamarmu."
  { f0: T(55.29), light: 'tense', dof: { cinf: 13 }, cam: [{ u: 0, pos: [0, 1.37, PZ + 0.58], look: [0, 1.37, PZ], fov: 40 }, { u: 1, pos: [0, 1.33, PZ + 0.44], look: [0, 1.33, PZ], fov: 40, roll: -3 }],
    actors: (lf, f) => { const a = q(M.back(ramp(f, T(55.35), T(55.75))), 2); return [ph({ mode: 'chat', time: '23.14', batt: 8, msgs: [msg1(1), { t: 'Sudah kubilang. Sekarang dia sudah di kamarmu.', time: '00.14', a }] }, lf)]; } },
  // 18 kos window lit, silhouette behind the curtain
  { f0: T(58.36), light: 'tense', cam: [{ u: 0, pos: [0.4, 1.7, -46], look: [1.0, 4.2, -58], fov: 42 }, { u: 0.75, pos: [1.2, 3.4, -53.2], look: [1.5, 4.75, -58], fov: 36 }, { u: 1, pos: [1.3, 3.6, -53.6], look: [1.5, 4.8, -58], fov: 35 }],
    world: () => ({ win7: 1 }),
    actors: (lf, f) => [card('sil' + q(Math.sin(f * 0.05) * 3, 0), (g) => { g.save(); g.beginPath(); g.rect(0, 0, 600, 470); g.clip(); drawChar(g, CAST.raka, { expr: 'neutral', headTilt: q(Math.sin(f * 0.05) * 3, 0) }); g.restore(); },
      1.5, 3.3, -57.91, 0.75, { face: [0, 0, 0], tint: '#000000', alpha: 0.88 })] },
];
const S = build(TOTAL, shots, { world: () => ({ win7: 1, under7: 1, corr: 1 }) });
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
