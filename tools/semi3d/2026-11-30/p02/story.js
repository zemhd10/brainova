// Pesan dari Nomorku Sendiri – Part 2 (62.27 s, 1868 f)
import { build, ch, card, sec, ramp, M, q, lerp, clamp } from './slib.js';
import { phone, bigText, mark, sound } from './props2d.js';
import { drawChar, CAST } from './chars.js';
const TOTAL = 1868, T = (t) => sec(t);
const PZ = -12;
const ph = (st, o = {}) => card('ph' + JSON.stringify(st), (g, dw) => phone(g, dw, st), o.x ?? 0, o.y ?? 1.15, o.z ?? PZ, o.s ?? 0.2);
const phCam = (z = PZ, d0 = 0.62, d1 = 0.52, x = 0, r0 = 0, r1 = 0) => [{ u: 0, pos: [x + 0.02, 1.38, z + d0], look: [x, 1.37, z], fov: 40, roll: r0 }, { u: 1, pos: [x - 0.02, 1.37, z + d1], look: [x, 1.37, z], fov: 40, roll: r1 }];
const CX = 60.15; // phone spot inside the corridor (looking toward the end window)
const m1 = { t: 'Jangan angkat telepon dari Dimas.', time: '00.12' };
const m2 = { t: 'Sudah kubilang. Sekarang dia sudah di kamarmu.', time: '00.14' };
const pop = (f, t0) => q(M.back(ramp(f, T(t0), T(t0) + 12)), 2);
// corridor staging
const RK = [60.4, -11.0], DM = [59.3, -12.0];
const TWO = (a = 0) => [{ u: 0, pos: [59.95, 1.5, -16.6 + a], look: [59.75, 1.15, -10.8], fov: 42 }, { u: 1, pos: [59.95, 1.5, -16.0 + a], look: [59.75, 1.2, -10.8], fov: 40 }];
const sil = (f) => card('sil' + q(Math.sin(f * 0.05) * 3, 0), (g) => { g.save(); g.beginPath(); g.rect(0, 0, 600, 470); g.clip(); drawChar(g, CAST.raka, { headTilt: q(Math.sin(f * 0.05) * 3, 0) }); g.restore(); }, 1.5, 3.3, -57.91, 0.75, { face: [0, 0, 0], tint: '#000000', alpha: 0.88 });
const waves = (f, x, y, z, s = 0.35, flip = false) => card('snd' + (Math.floor(f / 3) % 4), (g, dw) => sound(g, dw, (Math.floor(f / 3) % 4) / 4), x, y, z, s, { asp: 1, flip });
const shots = [
  // 1 recap: chat from own number, sent from one hour ahead
  { f0: 0, light: 'night', dof: { cinf: 12 }, cam: phCam(PZ, 0.7, 0.5, 0, -2, 1), actors: (lf, f) => [ph({ mode: 'chat', time: '23.12', batt: 9, msgs: [{ ...m1, hl: f > T(3.2) }] })] },
  { f0: T(5.12), light: 'tense', cam: [{ u: 0, pos: [0.6, 2.6, -50], look: [1.2, 4.4, -58], fov: 40 }, { u: 1, pos: [1.2, 3.5, -53.4], look: [1.5, 4.8, -58], fov: 35 }], world: () => ({ win7: 1 }), actors: (lf, f) => [sil(f)] },
  // 2 Raka runs to the kos
  { f0: T(8.35), light: 'night', kicks: [{ f: 0, a: 0.12 }], cam: [{ u: 0, pos: [0.4, 1.3, -36.2], look: [0, 1.2, -30], fov: 42 }, { u: 1, pos: [0.3, 1.35, -39.0], look: [0, 1.25, -33], fov: 42 }],
    actors: (lf, f) => { const d = lf / 30 * 3.0; return [ch('raka', f, 0, 0, -31 - d, { expr: 'scared', step: d / 2.2, L: 'run', R: 'run', tilt: -4 })]; } },
  // 3 Dimas in the corridor, pale
  { f0: T(9.88), light: 'corridor', dof: { cinf: 4 }, cam: [{ u: 0, pos: [59.7, 1.45, -16.3], look: [59.3, 1.05, -12.0], fov: 38 }, { u: 1, pos: [59.6, 1.4, -15.4], look: [59.3, 1.1, -12.0], fov: 36 }],
    actors: (lf, f) => [ch('dimas', f, DM[0], 0, DM[1], { expr: 'scared', sweat: true, L: 'cross', R: 'cross' }, { tint: '#e3e9ff' })] },
  // 4 "Barusan kamu masuk. Pakai jaket yang sama."
  { f0: T(13.09), light: 'corridor', dof: { cinf: 4 }, cam: TWO(0),
    actors: (lf, f) => [ch('raka', f, RK[0], 0, RK[1], { expr: 'shock', look: [0.5, 0] }), ch('dimas', f, DM[0], 0, DM[1], { expr: 'talk', talk: true, L: f > T(14.6) ? 'point' : 'shock', R: 'hang', look: [-0.6, 0] }, { tint: '#e3e9ff' })] },
  // 5 door 7 locked from inside (rattle)
  { f0: T(16.35), light: 'corridor', dof: { cinf: 5 }, kicks: [{ f: 8, a: 0.12 }, { f: 22, a: 0.12 }], cam: [{ u: 0, pos: [60.6, 1.3, -8.4], look: [58.7, 1.1, -10.0], fov: 40 }, { u: 1, pos: [60.4, 1.25, -8.8], look: [58.7, 1.05, -10.0], fov: 38 }],
    world: (lf) => ({ door7: Math.abs(Math.sin(lf * 1.3)) * 0.012 * (lf < 40 ? 1 : 0) }),
    actors: (lf, f) => [ch('raka', f, 59.15, 0, -9.15, { expr: 'frown', R: 'reach', L: 'hang', look: [-0.8, 0] }, { s: 0.75 })] },
  // 6 the light is on (under the door)
  { f0: T(18.45), light: 'corridor', dof: { cinf: 9 }, cam: [{ u: 0, pos: [59.6, 0.22, -9.2], look: [58.7, 0.1, -10.0], fov: 38 }, { u: 1, pos: [59.45, 0.2, -9.4], look: [58.7, 0.08, -10.0], fov: 36 }], world: () => ({ under7: 1 }) },
  // 7 trembling hands, replies
  { f0: T(20.0), light: 'corridor', dof: { cinf: 5 }, cam: [{ u: 0, pos: [60.2, 1.3, -12.8], look: [60.4, 1.05, -11.0], fov: 38 }, { u: 1, pos: [60.22, 1.3, -12.6], look: [60.4, 1.07, -11.0], fov: 37 }],
    actors: (lf, f) => [ch('raka', f, RK[0], 0, RK[1], { expr: 'scared', R: 'phone', phone: true, look: [0.3, 0.7], tilt: q(1.2 * Math.sin(lf * 0.22), 1), sweat: true })] },
  // 8 typing "Kamu siapa?"
  { f0: T(22.76), light: 'corridor', dof: { cinf: 12 }, cam: phCam(-20, 0.6, 0.52, CX), actors: (lf, f) => { const txt = 'Kamu siapa?'; const n = Math.min(txt.length, Math.floor(lf / 3)); const sent = f > T(23.9);
    return [ph({ mode: sent ? 'chat' : 'typing', time: '23.14', batt: 8, typing: txt.slice(0, n), msgs: [m1, m2, ...(sent ? [{ t: txt, time: '23.14', me: true, a: pop(f, 23.9) }] : [])] }, { x: CX, z: -20 })]; } },
  // 9 reply: "Aku kamu. Satu jam lagi."
  { f0: T(24.25), light: 'corridor', dof: { cinf: 12 }, cam: phCam(-20, 0.56, 0.48, CX), actors: (lf, f) => [ph({ mode: 'chat', time: '23.14', batt: 8, msgs: [m2, { t: 'Kamu siapa?', time: '23.14', me: true }, { t: 'Aku kamu. Satu jam lagi.', time: '00.14', a: pop(f, 25.85) }] }, { x: CX, z: -20 })] },
  // 10 one more message
  { f0: T(28.8), light: 'tense', dof: { cinf: 13 }, cam: [{ u: 0, pos: [CX, 1.37, -20 + 0.6], look: [CX, 1.37, -20], fov: 40 }, { u: 1, pos: [CX, 1.3, -20 + 0.44], look: [CX, 1.3, -20], fov: 40, roll: -3 }],
    actors: (lf, f) => [ph({ mode: 'chat', time: '23.15', batt: 8, msgs: [{ t: 'Kamu siapa?', time: '23.14', me: true }, { t: 'Aku kamu. Satu jam lagi.', time: '00.14' }, { t: 'Yang di dalam bukan kita. Dia cuma bisa jadi kamu kalau ada yang percaya.', time: '00.15', a: pop(f, 30.4) }] }, { x: CX, z: -20 })] },
  // 11 a voice from behind the door
  { f0: T(35.3), light: 'corridor', dof: { cinf: 4 }, cam: TWO(0.3),
    actors: (lf, f) => [ch('raka', f, RK[0], 0, RK[1], { expr: f > T(37.7) ? 'shock' : 'scared', R: 'phone', phone: true, look: [0.9, 0] }), ch('dimas', f, DM[0], 0, DM[1], { expr: 'shock', L: 'shock', R: 'shock', look: [0.9, 0] }, { tint: '#e3e9ff' }),
      f > T(36.5) ? waves(f, 58.85, 0.9, -10.1, 0.38, true) : null] },
  // 12 "Dim? Itu siapa di luar?"  (door close, waves)
  { f0: T(39.36), light: 'tense', dof: { cinf: 6 }, cam: [{ u: 0, pos: [60.3, 1.45, -8.6], look: [58.7, 1.35, -10.0], fov: 38 }, { u: 1, pos: [59.8, 1.45, -9.1], look: [58.7, 1.4, -10.0], fov: 36, roll: 3 }],
    actors: (lf, f) => [waves(f, 58.9, 1.0, -10.05, 0.42)] },
  // 13 Dimas steps back
  { f0: T(42.02), light: 'corridor', dof: { cinf: 4 }, cam: [{ u: 0, pos: [59.7, 1.4, -16.6], look: [59.3, 1.05, -12.2], fov: 40 }, { u: 1, pos: [59.7, 1.4, -16.8], look: [59.3, 1.05, -12.5], fov: 40 }],
    actors: (lf, f) => { const b = M.smooth(ramp(lf, 4, 26)) * 0.55; return [ch('dimas', f, DM[0] + b * 0.2, 0, DM[1] - b, { expr: 'scared', L: 'shock', R: 'shock', sweat: true, step: lf < 26 ? lf / 26 : null }, { tint: '#e3e9ff' })]; } },
  // 14 eyes: door -> Raka
  { f0: T(43.34), light: 'corridor', dof: { cinf: 6 }, cam: [{ u: 0, pos: [59.45, 1.3, -14.4], look: [59.5, 1.2, -12.55], fov: 34 }, { u: 1, pos: [59.45, 1.3, -14.2], look: [59.5, 1.2, -12.55], fov: 33 }],
    actors: (lf, f) => [ch('dimas', f, 59.5, 0, -12.55, { expr: 'worry', look: [f < T(44.7) ? 1 : -1, 0], blink: (f > T(44.6) && f < T(44.75)) ? 1 : undefined }, { tint: '#e3e9ff' })] },
  // 15 "Oke... sebutkan satu hal yang cuma Raka yang tahu"
  { f0: T(45.84), light: 'corridor', dof: { cinf: 4 }, cam: TWO(0.6),
    actors: (lf, f) => [ch('dimas', f, 59.5, 0, -12.55, { expr: 'frown', talk: f > T(46.4), L: f > T(47.4) ? 'point' : 'cross', R: f > T(47.4) ? 'hip' : 'cross', look: [-0.6, 0] }, { tint: '#e3e9ff' }), ch('raka', f, RK[0], 0, RK[1], { expr: 'worry', look: [0.3, 0] })] },
  // 16 Raka opens his mouth
  { f0: T(50.22), light: 'corridor', dof: { cinf: 5 }, cam: [{ u: 0, pos: [60.25, 1.3, -12.9], look: [60.4, 1.2, -11.0], fov: 34 }, { u: 1, pos: [60.27, 1.3, -12.7], look: [60.4, 1.2, -11.0], fov: 33 }],
    actors: (lf, f) => [ch('raka', f, RK[0], 0, RK[1], { expr: lf > 14 ? 'shock' : 'worry', mouth: lf > 14 ? 0.6 : 0, look: [-0.4, 0] })] },
  // 17 the voice answers first
  { f0: T(51.75), light: 'tense', dof: { cinf: 6 }, cam: [{ u: 0, pos: [60.4, 1.5, -8.7], look: [58.7, 1.35, -10.0], fov: 40 }, { u: 1, pos: [60.0, 1.45, -9.0], look: [58.7, 1.35, -10.0], fov: 37 }],
    actors: (lf, f) => [waves(f, 58.9, 1.0, -10.05, 0.42)] },
  // 18 "...dan jawabannya benar" — both shocked (sting)
  { f0: T(54.72), light: 'tense', dof: { cinf: 4 }, kicks: [{ f: 0, a: 0.3 }], cam: [{ u: 0, pos: [59.9, 1.4, -15.6], look: [59.8, 1.1, -11.4], fov: 38 }, { u: 1, pos: [59.9, 1.4, -15.0], look: [59.8, 1.15, -11.4], fov: 35, roll: -3 }],
    actors: (lf, f) => [ch('raka', f, RK[0], 0, RK[1], { expr: 'shock', L: 'shock', R: 'shock', look: [0.9, 0], sweat: true }), ch('dimas', f, DM[0], 0, DM[1], { expr: 'shock', look: [0.9, 0] }, { tint: '#e3e9ff' })] },
  // 19 who does Dimas believe?
  { f0: T(57.32), light: 'tense', cam: [{ u: 0, pos: [59.95, 1.55, -16.2], look: [59.7, 1.2, -10.8], fov: 42 }, { u: 1, pos: [60.0, 2.1, -18.2], look: [59.7, 1.1, -10.8], fov: 46 }],
    actors: (lf, f) => { const a = q(M.back(ramp(f, T(58.1), T(58.1) + 12)), 2); return [ch('raka', f, RK[0], 0, RK[1], { expr: 'worry', look: [0.6, 0] }), ch('dimas', f, DM[0], 0, DM[1], { expr: 'worry', look: [Math.sin(f * 0.08) > 0 ? -1 : 1, 0] }, { tint: '#e3e9ff' }),
      a > 0 ? card('q' + a, (g, dw) => mark(g, dw, '?'), DM[0], 1.5, DM[1], 0.3 * a, { asp: 1 }) : null]; } },
];
const S = build(TOTAL, shots, { world: () => ({ win7: 1, under7: 1, corr: 1 }) });
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
