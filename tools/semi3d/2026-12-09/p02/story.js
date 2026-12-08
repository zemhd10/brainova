// Lampu Merah Kemuning – Part 2 tamat (58.67 s, 1760 f). World: world_kemuning.js (LOCKED, same cast/marks as part 1)
import { build, ch, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { ledCount, throttle, glare, barChip } from './props_kemuning.js';
const TOTAL = 1760;
LIGHTS.kem = { sky: '#6a7ac0', ground: '#2a2a3a', hemi: 0.95, sun: '#9fb0ff', sunI: 0.55, az: 130, el: 50, fog: '#141a38', fogNear: 25, fogFar: 120, skyTop: '#050818', skyHor: '#1e2650', stars: 1, sat: 1.06, vig: 0.34 };
LIGHTS.kemT = { ...LIGHTS.kem, hemi: 0.75, sat: 0.95, vig: 0.46, gain: '#dde4ff' };
LIGHTS.pk2 = { sky: '#ffd8a8', ground: '#4a3a3a', hemi: 1.0, sun: '#ffcf9a', sunI: 0.35, az: 60, el: 60, fog: '#1a1a30', fogNear: 20, fogFar: 80, skyTop: '#050818', skyHor: '#1e2650', stars: 1, sat: 1.0, vig: 0.36 };
LIGHTS.rw = { sky: '#fff0d8', ground: '#8a7a6a', hemi: 1.25, sun: '#ffe8c8', sunI: 0.3, az: 40, el: 70, fog: '#d8d0c0', fogNear: 25, fogFar: 80, skyTop: '#101528', skyHor: '#1c2240', sat: 1.02, vig: 0.3 };
const BX = -2, FZ = 10.35, OZ = 10.8, BZ0 = 10.2, ZB = (i) => 4.9 + 0.5 * (i - 1), PK = 80, RW = -80;
const farel = (f, ps = {}, o = {}, dz = 0) => ch('farel', f, BX, 0.35, FZ + dz, { expr: 'worry', sit: true, L: 'wheel', R: 'wheel', ...ps }, { s: 0.74, seed: 3, blob: false, ...o });
const ozi = (f, ps = {}, o = {}, dz = 0) => ch('ozi', f, BX - 0.12, 0.445, OZ + dz, { expr: 'sleep', sit: true, headTilt: 14, ...ps }, { s: 0.6, seed: 7, blob: false, ...o });
const jeki = (f, ps = {}, o = {}) => ch('jeki', f, PK - 0.6, 0.146, -2.0, { expr: 'neutral', sit: true, ...ps }, { s: 0.74, seed: 11, blob: false, ...o });
const talk = (f, spans) => spans.some(([a, b]) => f > a && f < b);
// ghosts: same names/x as part 1, standing one bar further (front = bar 7, one bar from the tyre)
const G = [['hantu', 7, -2.0, 1], ['zg1', 6, -3.3, 2], ['zg2', 5, -0.7, 4], ['zg3', 5, -2.7, 5], ['zg4', 4, -1.5, 6], ['zg5', 3, -3.1, 9]];
const KANTOR = [2, -2.2];
const ghosts = (f, a = 1, ps = {}, kantorA = 0) => { const L = G.map(([n, b, x, sd]) => ch(n, f, x, 0.05, ZB(b), { expr: 'neutral', look: [0, 0], ...(ps[n] || {}) }, { s: 0.74, seed: sd, tint: n === 'hantu' ? '#c4d0e8' : '#aebee0', alpha: q(0.86 * a, 2) }));
  if (kantorA > 0.01) L.push(ch('kantor', f, KANTOR[1], 0.05, ZB(KANTOR[0]), { expr: 'sad', look: [0, 0.8], L: 'hold', R: 'hold', ...(ps.kantor || {}) }, { s: 0.74, seed: 12, tint: '#aebee0', alpha: q(0.86 * kantorA * a, 2) }));
  return a > 0.01 ? L : []; };
const W0 = { red: 1, cd: '99' };
const carZ = (f) => f < 418 ? 60 : f < 485 ? lerp(42, 24, M.smooth(ramp(f, 418, 485))) : f < 600 ? lerp(24, 0, ramp(f, 485, 600)) : lerp(0, -1.6, M.easeOut(ramp(f, 600, 650)));
const carAt = (f) => ({ x: 0.3, z: carZ(f), lights: f < 622 ? 1 : 0, vis: 1 - ramp(f, 666, 684) });
const bikeZ = (f) => f < 984 ? BZ0 : lerp(BZ0, -6, M.smooth(ramp(f, 984, 1018)));
const shots = [
  // 1 hook: red light + people one bar from the tyre
  { f0: 0, light: 'kemT', dof: { cinf: 0 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-2.9, 2.0, 13.1], look: [-2, 1.25, 4.0], fov: 42 }, { u: 1, pos: [-2.8, 1.95, 12.6], look: [-2, 1.25, 4.0], fov: 41 }],
    actors: (lf, f) => [farel(f, { back: true }), ozi(f, { back: true }), ...ghosts(f)] },
  // 2 CU Farel: "Farel baru tahu malam itu."
  { f0: 100, lift: 0.16, light: 'kemT', dof: { cinf: 9 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-1.0, 1.62, 8.2], look: [-2.05, 1.45, 10.35], fov: 33 }, { u: 1, pos: [-1.05, 1.62, 8.4], look: [-2.05, 1.46, 10.35], fov: 32 }],
    actors: (lf, f) => [farel(f, { expr: 'scared', look: [0, -0.3], sweat: true }), ozi(f)] },
  // 3 CU Ozi slumped
  { f0: 165, lift: 0.16, light: 'kemT', dof: { cinf: 10 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [0.0, 1.32, 11.7], look: [-2.05, 1.25, 10.7], fov: 30 }, { u: 1, pos: [-0.1, 1.32, 11.6], look: [-2.05, 1.25, 10.7], fov: 29 }],
    actors: (lf, f) => [ozi(f, { headTilt: 18, tilt: 5 }), farel(f, { expr: 'scared', look: [0.6, 0.2] })] },
  // 4 low: they wait, one bar from the tyre
  { f0: 238, light: 'kemT', dof: { cinf: 6 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-0.2, 0.62, 10.7], look: [-2.3, 0.32, 8.4], fov: 44 }, { u: 1, pos: [-0.3, 0.62, 10.55], look: [-2.3, 0.33, 8.4], fov: 43 }],
    actors: (lf, f) => [farel(f, { expr: 'scared' }), ...ghosts(f)],
    hud: (lf, f) => [hudCard(f, 'chip1', (g, dw) => barChip(g, dw, 1), 300, 360, 0, 0.62, 0.56, 1.6)] },
  // 5 the hand already twisting the throttle
  { f0: 360, light: 'kemT', dof: { cinf: 8 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-0.9, 1.6, 9.0], look: [-2.0, 1.2, 9.8], fov: 40 }, { u: 1, pos: [-0.95, 1.58, 9.1], look: [-2.0, 1.2, 9.8], fov: 39 }],
    actors: (lf, f) => [farel(f, { expr: 'determined', look: [0, 0.4] }), ozi(f)],
    hud: (lf, f) => { const k = q(M.smooth(ramp(f, 376, 408)), 1); return [hudCard(f, 'thr' + k, (g, dw) => throttle(g, dw, k), 364, 0, 0, 0.1, 0.95, 1.0)]; } },
  // 6 a long horn from behind: headlights approaching
  { f0: 418, light: 'kemT', dof: { cinf: 4 }, world: (lf, f) => ({ ...W0, car: carAt(f) }),
    cam: [{ u: 0, pos: [-1.1, 1.75, 7.6], look: [-1.2, 1.2, 16], fov: 42 }, { u: 1, pos: [-1.15, 1.72, 7.8], look: [-1.1, 1.2, 16], fov: 41 }],
    actors: (lf, f) => [farel(f, { expr: f < 434 ? 'determined' : 'shock', look: [0.3, -0.2] }), ozi(f)],
    hud: (lf, f) => [hudCard(f, 'gl' + q(M.smooth(ramp(f, 424, 485)) * 0.7, 1), (g, dw) => glare(g, dw), 424, 0, 0.12, 0.1, 1.1, 0.6, { noPop: true })].map((h) => h && { ...h, alpha: q(M.smooth(ramp(f, 424, 485)) * 0.7, 1) }) },
  // 7 side wide: the black car overtakes and runs the red
  { f0: 485, light: 'kemT', dof: { cinf: 0 }, world: (lf, f) => ({ ...W0, car: carAt(f) }),
    cam: [{ u: 0, pos: [6.2, 2.4, 25], look: [-0.2, 0.9, 18.5], fov: 46 }, { u: 1, pos: [5.6, 2.7, 8.0], look: [-0.6, 0.9, 0.8], fov: 46 }],
    actors: (lf, f) => [farel(f, { expr: 'shock', look: [-0.6, 0] }), ozi(f), ...ghosts(f)] },
  // 8 in the middle of the junction its lights die... the car is gone
  { f0: 590, light: 'kemT', dof: { cinf: 0 }, world: (lf, f) => ({ ...W0, car: carAt(f) }),
    cam: [{ u: 0, pos: [-2.6, 3.6, 14.4], look: [0.2, 0.4, -0.5], fov: 40 }, { u: 1, pos: [-2.5, 3.5, 14.0], look: [0.2, 0.4, -1.0], fov: 39 }],
    actors: (lf, f) => [farel(f, { back: true }), ozi(f, { back: true }), ...ghosts(f)] },
  // 9 one new person on the zebra cross (back row)
  { f0: 705, light: 'kemT', dof: { cinf: 3 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-2.0, 4.4, 10.9], look: [-2.2, 0.7, 5.2], fov: 40 }, { u: 1, pos: [-2.05, 4.3, 10.6], look: [-2.2, 0.7, 5.2], fov: 39 }],
    actors: (lf, f) => [...ghosts(f, 1, {}, M.smooth(ramp(f, 742, 764)))] },
  // 10 CU the office man staring at his own hands
  { f0: 780, lift: 0.16, light: 'kemT', dof: { cinf: 9 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-3.7, 1.42, 3.9], look: [-2.2, 1.3, 5.4], fov: 33 }, { u: 1, pos: [-3.6, 1.42, 4.0], look: [-2.2, 1.31, 5.4], fov: 32 }],
    actors: (lf, f) => ghosts(f, 1, { kantor: { look: [0, 0.9], expr: f < 834 ? 'shock' : 'sad' } }, 1).filter((a) => a.key.startsWith('kantor')) },
  // 11a the light turns green
  { f0: 885, light: 'kem', dof: { cinf: 5 }, world: (lf, f) => ({ red: f < 897 ? 1 : 0, cd: f < 897 ? '99' : '30' }),
    cam: [{ u: 0, pos: [-0.5, 3.95, -2.4], look: [-1.3, 4.8, -5.3], fov: 31 }, { u: 1, pos: [-0.6, 4.0, -2.8], look: [-1.3, 4.81, -5.3], fov: 30 }] },
  // 11b the zebra cross is empty
  { f0: 932, light: 'kem', dof: { cinf: 0 }, world: () => ({ red: 0, cd: '29' }),
    cam: [{ u: 0, pos: [-2.9, 2.0, 13.1], look: [-2, 1.25, 4.0], fov: 42 }, { u: 1, pos: [-2.85, 1.98, 12.8], look: [-2, 1.25, 4.0], fov: 41 }],
    actors: (lf, f) => [farel(f, { back: true }), ozi(f, { back: true }), ...ghosts(f, 1 - M.smooth(ramp(f, 940, 954)), {}, 1)] },
  // 12 Farel rides off
  { f0: 978, light: 'kem', dof: { cinf: 0 }, world: (lf, f) => ({ red: 0, cd: '28', bike: { z: bikeZ(f) } }),
    cam: [{ u: 0, pos: [5.0, 2.2, 12.5], look: [-2, 1.0, 9.5], fov: 44 }, { u: 1, pos: [4.6, 2.4, 4.0], look: [-2, 1.0, -3.0], fov: 44, ease: 'smooth' }],
    actors: (lf, f) => { const dz = bikeZ(f) - BZ0; return [farel(f, { expr: 'determined' }, {}, dz), ozi(f, {}, {}, dz)]; } },
  // 13 hospital room: Ozi breathes again
  { f0: 1015, flash: true, light: 'rw', dof: { cinf: 5 }, world: () => ({ red: 0, cd: '20', bike: { z: -40 } }),
    cam: [{ u: 0, pos: [RW + 1.9, 1.5, 1.4], look: [RW + 0.3, 1.05, -2.0], fov: 40 }, { u: 1, pos: [RW + 1.7, 1.48, 1.1], look: [RW + 0.3, 1.05, -2.0], fov: 39 }],
    actors: (lf, f) => [ch('ozi', f, RW - 0.25, 0.475, -2.2, { expr: f < 1050 ? 'sleep' : 'smile', sit: true }, { s: 0.6, seed: 7, blob: false }),
      ch('farel', f, RW + 1.0, 0, -1.5, { expr: f < 1055 ? 'worry' : 'smile', look: [-0.6, 0.2] }, { s: 0.74, seed: 3 })] },
  // 14 next night at the pangkalan: "Ada yang menerobos?"
  { f0: 1095, flash: true, light: 'pk2', dof: { cinf: 4 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [PK + 3.6, 1.65, 4.3], look: [PK + 0.3, 1.0, -1.8], fov: 42 }, { u: 1, pos: [PK + 3.2, 1.6, 3.8], look: [PK + 0.3, 1.0, -1.8], fov: 41 }],
    actors: (lf, f) => [jeki(f, { look: [0.5, 0.1], talk: talk(f, [[1185, 1212]]) }), ch('farel', f, PK + 1.5, 0.2, -1.0, { expr: 'neutral', look: [-0.6, 0] }, { s: 0.74, seed: 3 })],
    hud: (lf, f) => [hudText(f, 'MALAM BERIKUTNYA', 1106, 1180, 0.72, { size: 105, col: '#ffffff' })] },
  // 15 CU Farel: "Ada, Bang."
  { f0: 1222, lift: 0.18, light: 'pk2', dof: { cinf: 9 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [PK + 0.6, 1.5, 1.1], look: [PK + 1.5, 1.45, -1.0], fov: 32 }, { u: 1, pos: [PK + 0.62, 1.5, 0.95], look: [PK + 1.5, 1.46, -1.0], fov: 31 }],
    actors: (lf, f) => [ch('farel', f, PK + 1.5, 0.2, -1.0, { expr: 'sad', look: [-0.5, 0.2], talk: talk(f, [[1229, 1252]]) }, { s: 0.74, seed: 3 })] },
  // 16 CU Jeki: "Selalu ada."
  { f0: 1262, lift: 0.2, light: 'pk2', dof: { cinf: 10 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [PK + 0.4, 1.3, 0.6], look: [PK - 0.6, 1.25, -2.0], fov: 33 }, { u: 1, pos: [PK + 0.35, 1.3, 0.4], look: [PK - 0.6, 1.26, -2.0], fov: 32 }],
    actors: (lf, f) => [jeki(f, { expr: 'sad', look: [0.4, 0.3], talk: talk(f, [[1269, 1300]]) })] },
  // 17 a week later: the new driver asks
  { f0: 1322, flash: true, light: 'pk2', dof: { cinf: 4 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [PK + 2.8, 1.6, 3.9], look: [PK - 0.4, 1.0, -1.6], fov: 42 }, { u: 1, pos: [PK + 2.5, 1.55, 3.5], look: [PK - 0.4, 1.0, -1.6], fov: 41 }],
    actors: (lf, f) => [ch('farel', f, PK + 0.4, 0.146, -2.0, { expr: 'neutral', sit: true, look: [-0.5, 0] }, { s: 0.74, seed: 3, blob: false }),
      ch('drvbaru', f, PK - 1.3, 0.2, -0.9, { expr: 'smile', look: [0.5, 0], talk: talk(f, [[1414, 1422], [1434, 1480]]), R: f > 1430 ? 'thumb' : 'hang' }, { s: 0.74, seed: 14 })],
    hud: (lf, f) => [hudText(f, 'SEMINGGU KEMUDIAN', 1330, 1405, 0.72, { size: 105, col: '#ffffff' })] },
  // 18 CU Farel opens his mouth... then closes it
  { f0: 1495, lift: 0.2, light: 'pk2', dof: { cinf: 10 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [PK + 1.1, 1.3, 0.5], look: [PK + 0.4, 1.25, -2.0], fov: 32 }, { u: 1, pos: [PK + 1.05, 1.3, 0.3], look: [PK + 0.4, 1.26, -2.0], fov: 31 }],
    actors: (lf, f) => [ch('farel', f, PK + 0.4, 0.146, -2.0, { expr: 'worry', sit: true, look: [-0.5, 0.1], mouth: f >= 1509 && f < 1552 ? 0.6 : undefined }, { s: 0.74, seed: 3, blob: false })] },
  // 19 question
  { f0: 1598, light: 'pk2', dof: { cinf: 3 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [PK + 2.8, 1.7, 4.2], look: [PK - 0.4, 1.1, -1.6], fov: 44 }, { u: 1, pos: [PK + 2.6, 1.65, 3.9], look: [PK - 0.4, 1.1, -1.6], fov: 43 }],
    actors: (lf, f) => [ch('farel', f, PK + 0.4, 0.146, -2.0, { expr: 'worry', sit: true, look: [-0.5, 0] }, { s: 0.74, seed: 3, blob: false }),
      ch('drvbaru', f, PK - 1.3, 0.2, -0.9, { expr: 'neutral', look: [0.5, 0] }, { s: 0.74, seed: 14 })],
    hud: (lf, f) => [hudText(f, 'KASIH TAHU\nATAU DIAM?', 1606, 1682, 0.72, { size: 120 })] },
  // 20 end card over the empty junction (green)
  { f0: 1682, light: 'kem', dof: { cinf: 0 }, world: () => ({ red: 1, cd: '99', bike: { z: -40 } }),
    cam: [{ u: 0, pos: [8, 9, 19], look: [-1.5, 1.2, 4], fov: 46 }, { u: 1, pos: [7.4, 8.6, 18], look: [-1.5, 1.2, 4], fov: 46 }],
    hud: (lf, f) => [hudCard(f, 'logoT', (g, dw) => logo(g, dw, 'TAMAT'), 1686, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
