// Pesan dari Nomorku Sendiri – Part 3 (65.45 s, 1964 f)
import { build, ch, card, sec, ramp, M, q, lerp, clamp } from './slib.js';
import { phone, bigText, mark, sound, heat } from './props2d.js';
import { drawChar, CAST } from './chars.js';
const TOTAL = 1964, T = (t) => sec(t);
const PZ = -12;
const ph = (st, o = {}) => card('ph' + JSON.stringify(st), (g, dw) => phone(g, dw, st), o.x ?? 0, o.y ?? 1.15, o.z ?? PZ, o.s ?? 0.2);
const phCam = (x, z, d0 = 0.62, d1 = 0.52, r0 = 0, r1 = 0) => [{ u: 0, pos: [x + 0.02, 1.38, z + d0], look: [x, 1.37, z], fov: 40, roll: r0 }, { u: 1, pos: [x - 0.02, 1.37, z + d1], look: [x, 1.37, z], fov: 40, roll: r1 }];
const CX = 60.15, CZ = -20;          // phone spot in the corridor
const RX = 120.0, RZ = -0.3;        // phone spot in the room (looking at the bed wall)
const pop = (f, t0) => q(M.back(ramp(f, T(t0), T(t0) + 12)), 2);
const RK = [60.4, -11.0], DM = [59.3, -12.0], DD = [59.15, -10.9];
const TWO = (a = 0) => [{ u: 0, pos: [59.95, 1.5, -16.6 + a], look: [59.75, 1.15, -10.8], fov: 42 }, { u: 1, pos: [59.95, 1.5, -16.0 + a], look: [59.75, 1.2, -10.8], fov: 40 }];
const sil = (f) => card('sil' + q(Math.sin(f * 0.05) * 3, 0), (g) => { g.save(); g.beginPath(); g.rect(0, 0, 600, 470); g.clip(); drawChar(g, CAST.raka, { headTilt: q(Math.sin(f * 0.05) * 3, 0) }); g.restore(); }, 1.5, 3.3, -57.91, 0.75, { face: [0, 0, 0], tint: '#000000', alpha: 0.88 });
const waves = (f, x, y, z, s = 0.35, flip = false) => card('snd' + (Math.floor(f / 3) % 4), (g, dw) => sound(g, dw, (Math.floor(f / 3) % 4) / 4), x, y, z, s, { asp: 1, flip });
const D1 = { t: 'Dia tahu semua yang sudah terjadi. Tapi dia tidak tahu yang belum terjadi.', time: '00.16' };
const D2 = { t: 'Lampu lorong mati sepuluh detik lagi.', time: '00.16' };
const DARK = '#3a4266';
const shots = [
  // 1 recap
  { f0: 0, light: 'tense', cam: [{ u: 0, pos: [0.6, 2.6, -50], look: [1.2, 4.4, -58], fov: 40 }, { u: 1, pos: [1.2, 3.5, -53.4], look: [1.5, 4.8, -58], fov: 35 }], world: () => ({ win7: 1 }), actors: (lf, f) => [sil(f)] },
  // 2 he knows everything Raka knows (door 7, voice waves)
  { f0: T(4.09), light: 'tense', dof: { cinf: 6 }, cam: [{ u: 0, pos: [60.4, 1.45, -8.6], look: [58.7, 1.35, -10.0], fov: 38 }, { u: 1, pos: [59.9, 1.45, -9.1], look: [58.7, 1.4, -10.0], fov: 36, roll: 3 }], actors: (lf, f) => [waves(f, 58.9, 1.0, -10.05, 0.42)] },
  // 3 Dimas steps toward the door
  { f0: T(7.01), light: 'corridor', cam: TWO(0), actors: (lf, f) => { const k = M.smooth(ramp(lf, 4, 56)); return [ch('raka', f, RK[0], 0, RK[1], { expr: 'worry', look: [0.6, 0] }),
      ch('dimas', f, lerp(DM[0], DD[0], k), 0, lerp(DM[1], DD[1], k), { expr: 'frown', step: k < 1 && k > 0 ? lf / 22 : null, look: [1, 0] }, { tint: '#e3e9ff' })]; } },
  // 4 phone buzzes
  { f0: T(9.13), light: 'corridor', dof: { cinf: 5 }, kicks: [{ f: 2, a: 0.2 }], cam: [{ u: 0, pos: [60.2, 1.3, -13.0], look: [60.4, 1.05, -11.0], fov: 38 }, { u: 1, pos: [60.22, 1.3, -12.8], look: [60.4, 1.07, -11.0], fov: 37 }],
    actors: (lf, f) => [ch('raka', f, RK[0], 0, RK[1], { expr: lf > 6 ? 'shock' : 'worry', R: 'phone', phone: true, look: [0.3, 0.7] }), card('buzz', (g, dw) => mark(g, dw, '!'), RK[0] - 0.35, 1.3, RK[1] - 0.05, 0.16, { alpha: lf > 3 ? 1 : 0 })] },
  // 5 message from one hour ahead
  { f0: T(10.72), light: 'corridor', dof: { cinf: 12 }, cam: phCam(CX, CZ, 0.6, 0.52), actors: (lf, f) => [ph({ mode: 'lock', big: '23.16', batt: 7, buzz: lf < 24 && lf % 10 < 6, notif: { who: 'raka', name: 'Raka (Saya)', text: 'Pesan dari 00.16' } }, { x: CX, z: CZ })] },
  // 6 "he knows what happened, not what hasn't"
  { f0: T(13.09), light: 'corridor', dof: { cinf: 12 }, cam: phCam(CX, CZ, 0.58, 0.48), actors: (lf, f) => [ph({ mode: 'chat', time: '23.16', batt: 7, msgs: [{ t: 'Aku kamu. Satu jam lagi.', time: '00.14' }, { ...D1, a: pop(f, 13.1) }] }, { x: CX, z: CZ })] },
  // 7 second message: corridor lamp off in ten seconds
  { f0: T(18.35), light: 'corridor', dof: { cinf: 12 }, cam: [{ u: 0, pos: [CX, 1.37, CZ + 0.56], look: [CX, 1.37, CZ], fov: 40 }, { u: 1, pos: [CX, 1.3, CZ + 0.42], look: [CX, 1.3, CZ], fov: 40, roll: 2 }],
    actors: (lf, f) => [ph({ mode: 'chat', time: '23.16', batt: 7, msgs: [{ t: 'Aku kamu. Satu jam lagi.', time: '00.14' }, D1, { ...D2, a: pop(f, 19.9) }] }, { x: CX, z: CZ })] },
  // 8 Raka pulls Dimas' arm
  { f0: T(22.69), light: 'corridor', cam: [{ u: 0, pos: [59.9, 1.45, -15.0], look: [59.75, 1.15, -10.9], fov: 40 }, { u: 1, pos: [59.9, 1.45, -14.6], look: [59.75, 1.15, -10.9], fov: 38 }],
    actors: (lf, f) => { const k = M.back(ramp(lf, 4, 18)); return [ch('raka', f, lerp(RK[0], 59.95, k), 0, lerp(RK[1], -11.2, k), { expr: 'determined', L: 'reach', look: [1, 0] }), ch('dimas', f, DD[0], 0, DD[1], { expr: lf > 10 ? 'shock' : 'frown', look: [lf > 10 ? -1 : 1, 0] }, { tint: '#e3e9ff' })]; } },
  // 9 "Dim. Look at that lamp."
  { f0: T(24.65), light: 'corridor', cam: [{ u: 0, pos: [60.3, 0.9, -14.2], look: [59.8, 1.6, -9.0], fov: 46 }, { u: 1, pos: [60.3, 0.85, -14.0], look: [59.8, 1.75, -9.0], fov: 46 }],
    actors: (lf, f) => [ch('raka', f, 59.95, 0, -11.2, { expr: 'talk', talk: f < T(27.3), R: 'up', look: [0, -1] }), ch('dimas', f, DD[0], 0, DD[1], { expr: 'worry', look: [0, -1], headTilt: 4 }, { tint: '#e3e9ff' })] },
  // 10 click
  { f0: T(27.55), light: 'corridor', lightMod: (lf) => (lf > 2 ? { hemi: 0.62, sky: '#5a6ab0', ground: '#1c1c2c', sunI: 0.2, fog: '#0a0c18', vig: 0.5, sat: 0.9 } : {}),
    cam: [{ u: 0, pos: [60.25, 1.9, -10.6], look: [60.0, 2.82, -8.0], fov: 40 }, { u: 1, pos: [60.25, 1.92, -10.5], look: [60.0, 2.82, -8.0], fov: 39 }], world: (lf) => ({ corr: lf > 2 ? 0 : 1 }) },
  // 11 dark corridor
  { f0: T(28.79), light: 'corrDark', cam: [{ u: 0, pos: [59.95, 1.5, -16.0], look: [59.6, 1.15, -10.8], fov: 40 }, { u: 1, pos: [59.95, 1.5, -15.5], look: [59.6, 1.15, -10.8], fov: 38 }], world: () => ({ corr: 0 }),
    actors: (lf, f) => [ch('raka', f, 59.95, 0, -11.2, { expr: 'scared', look: [1, 0] }, { tint: DARK }), ch('dimas', f, DD[0], 0, DD[1], { expr: 'scared', look: [1, 0] }, { tint: DARK })] },
  // 12 the voice inside stops (under-door light goes out)
  { f0: T(30.18), light: 'corrDark', dof: { cinf: 6 }, cam: [{ u: 0, pos: [60.4, 1.0, -8.4], look: [58.7, 0.8, -10.0], fov: 40 }, { u: 1, pos: [60.2, 0.95, -8.7], look: [58.7, 0.75, -10.0], fov: 38 }], world: (lf, f) => ({ corr: 0, under7: f < T(31.4) ? 1 : 0 }),
    actors: (lf, f) => [f < T(31.3) ? waves(f, 58.9, 1.0, -10.05, 0.4) : null] },
  // 13 lights back on, the door swings open by itself
  { f0: T(33.05), light: 'corridor', flash: true, cam: [{ u: 0, pos: [60.6, 1.4, -7.4], look: [58.9, 1.1, -10.0], fov: 40 }, { u: 1, pos: [60.4, 1.35, -8.0], look: [58.6, 1.1, -10.3], fov: 38 }], world: (lf, f) => ({ corr: 1, under7: 0, door7: M.smooth(ramp(f, T(34.4), T(36.2))) * 0.95 }) },
  // 14 empty room, the bed is still warm
  { f0: T(36.39), light: 'room', dof: { cinf: 4 }, cam: [{ u: 0, pos: [119.2, 1.45, 0.1], look: [121.1, 0.6, -2.8], fov: 42 }, { u: 1, pos: [120.0, 1.2, -1.0], look: [121.2, 0.6, -2.8], fov: 38 }], world: () => ({ room: 1 }),
    actors: (lf, f) => [f > T(37.5) ? card('heat' + (Math.floor(f / 3) % 6), (g, dw) => heat(g, dw, Math.floor(f / 3) * 0.6), 121.3, 0.55, -2.7, 0.32, { asp: 1, alpha: 0.9 }) : null] },
  // 15 "Oke. Ini kamu."
  { f0: T(39.2), light: 'corridor', cam: TWO(0.8), world: () => ({ door7: 0.95, under7: 0 }),
    actors: (lf, f) => [ch('raka', f, 59.95, 0, -11.2, { expr: f > T(41.9) ? 'smile' : 'worry', look: [-0.5, 0] }), ch('dimas', f, DD[0] + 0.1, 0, DD[1] - 0.6, { expr: f > T(41.0) ? 'smile' : 'sad', talk: f > T(41.0) && f < T(42.8), R: f > T(41.9) ? 'thumb' : 'hang', look: [-1, 0] }, { tint: '#ffffff' })] },
  // 16 12:12
  { f0: T(43.14), light: 'room', dof: { cinf: 12 }, cam: phCam(RX, -1.3, 0.6, 0.52), world: () => ({ room: 1 }), actors: (lf, f) => [ph({ mode: 'lock', big: '00.12', batt: 4 }, { x: RX, z: -1.3 })] },
  // 17 realization
  { f0: T(44.75), light: 'room', dof: { cinf: 5 }, cam: [{ u: 0, pos: [119.8, 1.3, -0.4], look: [119.7, 1.15, -2.3], fov: 36 }, { u: 1, pos: [119.8, 1.3, -0.6], look: [119.7, 1.16, -2.3], fov: 34 }], world: () => ({ room: 1 }),
    actors: (lf, f) => [ch('raka', f, 119.7, 0, -2.3, { expr: lf > 10 ? 'shock' : 'neutral', R: 'phone', phone: true, look: [0, lf > 10 ? 0 : 0.7] })] },
  // 18 those messages were never sent (by him)
  { f0: T(46.4), light: 'room', dof: { cinf: 12 }, cam: phCam(RX, -1.3, 0.58, 0.48), world: () => ({ room: 1 }),
    actors: (lf, f) => [ph({ mode: 'chat', time: '00.12', batt: 4, msgs: [{ t: 'Jangan angkat telepon dari Dimas.', time: '00.12' }, { t: 'Sudah kubilang. Sekarang dia sudah di kamarmu.', time: '00.14' }, { t: 'Lampu lorong mati sepuluh detik lagi.', time: '00.16' }] }, { x: RX, z: -1.3 })] },
  // 19 he types it himself
  { f0: T(49.27), light: 'room', dof: { cinf: 12 }, cam: phCam(RX, -1.3, 0.55, 0.5), world: () => ({ room: 1 }),
    actors: (lf, f) => { const txt = 'Jangan angkat telepon dari Dimas.'; const n = Math.min(txt.length, Math.max(0, Math.floor((f - T(52.4)) / 2))); return [ph({ mode: 'typing', time: '00.12', batt: 4, sub: 'mengetik…', typing: txt.slice(0, n), msgs: [{ t: 'Lampu lorong mati sepuluh detik lagi.', time: '00.16' }] }, { x: RX, z: -1.3 })]; } },
  // 20 sent. delivered at 23.12
  { f0: T(54.98), light: 'tense', dof: { cinf: 13 }, cam: [{ u: 0, pos: [RX, 1.37, -1.3 + 0.55], look: [RX, 1.37, -1.3], fov: 40 }, { u: 1, pos: [RX + 0.03, 1.33, -1.3 + 0.4], look: [RX + 0.03, 1.33, -1.3], fov: 40, roll: -3 }], world: () => ({ room: 1 }),
    actors: (lf, f) => [ph({ mode: 'chat', time: '00.12', batt: 4, msgs: [{ t: 'Lampu lorong mati sepuluh detik lagi.', time: '00.16' }, { t: 'Jangan angkat telepon dari Dimas.', time: '23.12', me: true, a: pop(f, 55.0), hl: f > T(55.9) }] }, { x: RX, z: -1.3 })] },
  // 21 what would you write?
  { f0: T(58.05), light: 'room', cam: [{ u: 0, pos: [119.7, 1.3, -0.9], look: [119.7, 1.15, -2.3], fov: 36 }, { u: 1, pos: [119.6, 1.45, 0.2], look: [119.9, 1.0, -2.3], fov: 42 }], world: () => ({ room: 1 }),
    actors: (lf, f) => { const a = q(M.back(ramp(f, T(61.1), T(61.1) + 12)), 2); return [ch('raka', f, 119.7, 0, -2.3, { expr: 'smile', R: 'phone', phone: true, L: f > T(61.1) ? 'point' : 'hang' }),
      a > 0 ? card('q' + a, (g, dw) => mark(g, dw, '?'), 120.45, 1.3, -2.3, 0.3 * a, { asp: 1 }) : null]; } },
];
const S = build(TOTAL, shots, { world: () => ({ win7: 1, under7: 1, corr: 1, room: 1 }) });
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
