// Lampu Merah Kemuning – Part 1 (65.61 s, 1968 f). World: world_kemuning.js (LOCKED for part 1-2)
import { build, ch, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { inhalerHand, ledCount, inhalerBig, barChip } from './props_kemuning.js';
const TOTAL = 1968;
LIGHTS.kem = { sky: '#6a7ac0', ground: '#2a2a3a', hemi: 0.95, sun: '#9fb0ff', sunI: 0.55, az: 130, el: 50, fog: '#141a38', fogNear: 25, fogFar: 120, skyTop: '#050818', skyHor: '#1e2650', stars: 1, sat: 1.06, vig: 0.34 };
LIGHTS.kemT = { ...LIGHTS.kem, hemi: 0.75, sat: 0.95, vig: 0.46, gain: '#dde4ff' };
LIGHTS.pk = { sky: '#ffe0b0', ground: '#5a4a3a', hemi: 0.95, sun: '#ffd8a0', sunI: 0.3, az: 60, el: 60, fog: '#2a2230', fogNear: 20, fogFar: 70, skyTop: '#0a0a18', skyHor: '#2a2438', stars: 1, sat: 0.72, vig: 0.45, gain: '#ffe6c8' };
// locked marks (see world_kemuning.js)
const BX = -2, FZ = 10.35, OZ = 10.8, ZB = (i) => 4.9 + 0.5 * (i - 1), LED = [-1.15, 4.9, -5.3], PK = 80;
const farel = (f, ps = {}, o = {}) => ch('farel', f, BX, 0.35, FZ, { expr: 'worry', sit: true, L: 'wheel', R: 'wheel', ...ps }, { s: 0.74, seed: 3, blob: false, ...o });
const ozi = (f, ps = {}, o = {}) => ch('ozi', f, BX - 0.12, 0.445, OZ, { expr: 'worry', sit: true, ...ps }, { s: 0.6, seed: 7, blob: false, ...o });
const jeki = (f, ps = {}, o = {}) => ch('jeki', f, PK - 0.6, 0.146, -2.0, { expr: 'frown', sit: true, ...ps }, { s: 0.74, seed: 11, blob: false, ...o });
const talk = (f, spans) => spans.some(([a, b]) => f > a && f < b);
// ghosts on the zebra cross: [name, bar at reveal, x, seed]
const G = [['hantu', 6, -2.0, 1], ['zg1', 5, -3.3, 2], ['zg2', 4, -0.7, 4], ['zg3', 4, -2.7, 5], ['zg4', 3, -1.5, 6], ['zg5', 2, -3.1, 9]];
const STEP0 = 1317, STEP1 = 1347;
const adv = (f) => M.smooth(ramp(f, STEP0, STEP1));
const ghosts = (f, a = 1, ps = {}) => G.map(([n, b, x, sd]) => { const k = adv(f); const z = ZB(b + k);
  return ch(n, f, x, 0.05, z, { expr: 'neutral', look: [0, 0], step: k > 0.01 && k < 0.99 ? k : null, ...(ps[n] || {}) }, { s: 0.74, seed: sd, tint: n === 'hantu' ? '#c4d0e8' : '#aebee0', alpha: q(0.86 * a, 2) }); });
const cdP1 = (f) => (f < 87 ? '99' : '98');
const W0 = { red: 1, cd: '99' };
const shots = [
  // 1 hook: red light, LED "99"
  { f0: 0, light: 'kem', dof: { cinf: 6 }, world: (lf, f) => ({ ...W0, cd: cdP1(f) }),
    cam: [{ u: 0, pos: [-0.9, 3.45, -1.7], look: [-1.55, 4.8, -5.3], fov: 36 }, { u: 1, pos: [-1.0, 3.55, -2.3], look: [-1.55, 4.82, -5.3], fov: 34 }] },
  // 2 countdown insert: 03 02 01 -> 99, "3X"
  { f0: 72, light: 'kem', dof: { cinf: 8 }, world: () => ({ ...W0, cd: '99' }),
    cam: [{ u: 0, pos: [-0.6, 3.3, -1.2], look: [-1.5, 4.7, -5.3], fov: 40 }, { u: 1, pos: [-0.7, 3.35, -1.6], look: [-1.5, 4.72, -5.3], fov: 39 }],
    hud: (lf, f) => { const t = f < 106 ? '03' : f < 120 ? '02' : f < 139 ? '01' : '99';
      return [hudCard(f, 'led' + t, (g, dw) => ledCount(g, dw, t), 76, 0, 0, 0.12, 0.62, 1.15), hudText(f, '3X', 113, 0, 0.66, { size: 200, col: '#ffffff' })]; } },
  // 3 wide establishing: empty junction, 2 a.m.
  { f0: 195, light: 'kem', dof: { cinf: 0 }, world: () => ({ ...W0, cd: '97' }),
    cam: [{ u: 0, pos: [5.5, 7.0, 22], look: [-2.6, 1.0, 5.5], fov: 46 }, { u: 1, pos: [4.8, 6.5, 20.6], look: [-2.6, 1.0, 5.6], fov: 45 }],
    actors: (lf, f) => [farel(f), ozi(f)],
    hud: (lf, f) => [hudText(f, 'JAM 02.00', 209, 245, 0.7, { size: 130, col: '#ffffff' })] },
  // 4 side medium on the bike: Farel (ojol) + Ozi
  { f0: 245, light: 'kem', dof: { cinf: 6 }, world: () => ({ ...W0, cd: '96' }),
    cam: [{ u: 0, pos: [1.4, 1.4, 11.7], look: [-2, 1.05, 10.5], fov: 38 }, { u: 1, pos: [1.2, 1.38, 11.4], look: [-2, 1.05, 10.5], fov: 37 }],
    actors: (lf, f) => [farel(f, { expr: 'worry', look: [0.4, 0] }), ozi(f, { expr: 'worry', look: [0.5, 0.3], R: 'hold', propR: inhalerHand })],
    hud: (lf, f) => [hudText(f, 'FAREL', 252, 320, 0.72, { size: 110, col: '#7cff8a' }), hudText(f, 'OZI', 341, 378, 0.72, { size: 110, col: '#ff8a7a' })] },
  // 5 CU Ozi wheezing, empty inhaler
  { f0: 378, lift: 0.18, light: 'kem', dof: { cinf: 10 }, world: () => ({ ...W0, cd: '93' }),
    cam: [{ u: 0, pos: [0.2, 1.3, 11.5], look: [-2.1, 1.3, 10.8], fov: 30 }, { u: 1, pos: [0.1, 1.3, 11.4], look: [-2.1, 1.3, 10.8], fov: 29 }],
    actors: (lf, f) => [ozi(f, { expr: f < 440 ? 'worry' : 'scared', sweat: true, look: [0.3, 0.6], R: 'hold', propR: inhalerHand, headTilt: 4 }), farel(f, { expr: 'worry', look: [0.5, 0] })],
    hud: (lf, f) => [hudCard(f, 'inh', (g, dw) => inhalerBig(g, dw, 0), 440, 495, 0, 0.42, 0.62, 0.8)] },
  // 6 over the shoulder: the hospital is one turn away across the junction
  { f0: 495, light: 'kem', dof: { cinf: 0 }, world: () => ({ ...W0, cd: '90' }),
    cam: [{ u: 0, pos: [-1.0, 2.1, 13.6], look: [-6, 3.0, -6], fov: 42 }, { u: 1, pos: [-1.2, 2.2, 13.4], look: [-10.5, 5.0, -10], fov: 40, ease: 'smooth' }],
    actors: (lf, f) => [farel(f, { back: true }), ozi(f, { back: true })] },
  // 7 empty roads, high wide
  { f0: 578, light: 'kem', dof: { cinf: 0 }, world: () => ({ ...W0, cd: '88' }),
    cam: [{ u: 0, pos: [9, 14, 20], look: [-1.5, 0, 4], fov: 50 }, { u: 1, pos: [8.4, 13.4, 19], look: [-1.5, 0, 4.2], fov: 50 }],
    actors: (lf, f) => [farel(f), ozi(f)] },
  // 8 memory: pangkalan ojol, Bang Jeki on the bench
  { f0: 624, flash: true, light: 'pk', dof: { cinf: 4 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [PK + 3.8, 1.7, 4.6], look: [PK, 1.0, -2], fov: 44 }, { u: 1, pos: [PK + 3.4, 1.65, 4.0], look: [PK, 1.0, -2], fov: 43 }],
    actors: (lf, f) => [jeki(f, { expr: 'neutral', look: [0.5, 0.2] }), ch('farel', f, PK + 1.5, 0.2, -1.0, { expr: 'smile', look: [-0.6, 0] }, { s: 0.74, seed: 3 })],
    hud: (lf, f) => [hudText(f, 'BANG JEKI', 664, 712, 0.72, { size: 110, col: '#ffffff' })] },
  // 9a CU Jeki: "Perempatan Kemuning, jam dua pagi. Tunggu sampai hijau, sesepi apa pun."
  { f0: 712, lift: 0.2, light: 'pk', dof: { cinf: 9 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [PK + 0.4, 1.3, 0.6], look: [PK - 0.6, 1.25, -2.0], fov: 34 }, { u: 1, pos: [PK + 0.35, 1.3, 0.35], look: [PK - 0.6, 1.26, -2.0], fov: 33 }],
    actors: (lf, f) => [jeki(f, { expr: 'frown', look: [0.5, 0], talk: talk(f, [[720, 752], [761, 781], [803, 833], [842, 868]]), R: f > 800 ? 'point' : 'hang' })],
    hud: (lf, f) => [hudText(f, 'TUNGGU\nSAMPAI HIJAU', 812, 880, 0.74, { size: 120 })] },
  // 9b closer: "Yang menerobos, tidak pernah sampai di seberang."
  { f0: 880, lift: 0.2, light: 'pk', dof: { cinf: 11 }, lightMod: () => ({ gain: '#f4dcc0', vig: 0.55 }), world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [PK - 0.05, 1.32, 0.0], look: [PK - 0.6, 1.3, -2.0], fov: 32 }, { u: 1, pos: [PK - 0.1, 1.32, -0.15], look: [PK - 0.6, 1.31, -2.0], fov: 31 }],
    actors: (lf, f) => [jeki(f, { expr: 'worry', look: [0.3, 0], talk: talk(f, [[886, 910], [918, 958]]), R: 'point' })],
    hud: (lf, f) => [hudText(f, 'TIDAK PERNAH\nSAMPAI', 920, 985, 0.74, { size: 115, col: '#ff6a5a' })] },
  // 10 back at the light: 03, 02, 01 -> 99
  { f0: 985, flash: true, light: 'kem', dof: { cinf: 5 }, world: (lf, f) => ({ ...W0, cd: f < 1024 ? '03' : f < 1054 ? '02' : f < 1090 ? '01' : '99' }),
    cam: [{ u: 0, pos: [-0.5, 3.95, -2.4], look: [-1.3, 4.85, -5.3], fov: 31 }, { u: 1, pos: [-0.6, 4.0, -2.8], look: [-1.3, 4.86, -5.3], fov: 30 }] },
  // 11 CU Farel: "Sembilan puluh sembilan lagi."
  { f0: 1100, lift: 0.16, light: 'kemT', dof: { cinf: 9 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-1.0, 1.62, 8.2], look: [-2.05, 1.45, 10.35], fov: 33 }, { u: 1, pos: [-1.05, 1.62, 8.4], look: [-2.05, 1.46, 10.35], fov: 32 }],
    actors: (lf, f) => [farel(f, { expr: 'shock', look: [0, -0.4] }), ozi(f, { expr: 'sleep', headTilt: 10 })] },
  // 12 reveal over the shoulder: people standing on the zebra cross
  { f0: 1155, light: 'kemT', dof: { cinf: 0 }, world: () => ({ ...W0, cd: '98' }),
    cam: [{ u: 0, pos: [-2.9, 2.0, 13.4], look: [-2, 1.0, 5.6], fov: 42 }, { u: 1, pos: [-2.8, 1.92, 12.8], look: [-2, 1.0, 5.6], fov: 41 }],
    actors: (lf, f) => [farel(f, { back: true }), ozi(f, { back: true }), ...ghosts(f, M.smooth(ramp(f, 1176, 1204)))] },
  // 13 low along the zebra: "Setiap kali angka itu kembali, mereka maju satu garis."
  { f0: 1240, light: 'kemT', dof: { cinf: 3 }, world: () => ({ ...W0, cd: '99' }),
    cam: [{ u: 0, pos: [1.9, 0.55, 9.9], look: [-2.0, 0.75, 6.0], fov: 46 }, { u: 1, pos: [1.7, 0.55, 9.7], look: [-2.0, 0.75, 6.2], fov: 45 }],
    actors: (lf, f) => [farel(f, { expr: 'scared' }), ozi(f, { expr: 'sleep', headTilt: 10 }), ...ghosts(f)],
    hud: (lf, f) => { const t = f < 1285 ? '01' : '99'; return [hudCard(f, 'led' + t, (g, dw) => ledCount(g, dw, t), 1250, 1312, 0, 0.6, 0.42, 1.15)]; } },
  // 14 low CU tyre: the front one is one bar away
  { f0: 1380, light: 'kemT', dof: { cinf: 6 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-0.2, 0.62, 10.7], look: [-2.3, 0.32, 8.4], fov: 44 }, { u: 1, pos: [-0.3, 0.62, 10.55], look: [-2.3, 0.33, 8.4], fov: 43 }],
    actors: (lf, f) => [farel(f, { expr: 'scared' }), ...ghosts(f)],
    hud: (lf, f) => [hudCard(f, 'chip1', (g, dw) => barChip(g, dw, 1), 1416, 1470, 0, 0.62, 0.56, 1.6)] },
  // 15 medium: his jacket is an ojol jacket, like Farel's
  { f0: 1470, light: 'kemT', dof: { cinf: 4 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [0.9, 1.5, 11.9], look: [-2, 1.15, 8.9], fov: 40 }, { u: 1, pos: [0.75, 1.48, 11.6], look: [-2, 1.15, 8.9], fov: 39 }],
    actors: (lf, f) => [farel(f, { expr: 'scared', look: [-0.5, 0] }), ozi(f, { expr: 'sleep', headTilt: 10 }), ...ghosts(f, 1, { hantu: { look: [0.5, 0] } })] },
  // 16 CU the ghost driver whispers: "Terobos saja, Mas. Kami juga dulu begitu."
  { f0: 1580, lift: 0.18, light: 'kemT', dof: { cinf: 10 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-1.35, 1.48, 9.6], look: [-2.0, 1.42, 7.9], fov: 31 }, { u: 1, pos: [-1.4, 1.48, 9.45], look: [-2.0, 1.43, 7.9], fov: 30 }],
    actors: (lf, f) => ghosts(f, 1, { hantu: { expr: 'smile', look: [0.3, 0], talk: talk(f, [[1588, 1622], [1656, 1690]]) } }).slice(0, 1) },
  // 17 CU Ozi slumped on Farel's back: no more breathing sound
  { f0: 1716, lift: 0.16, light: 'kemT', dof: { cinf: 10 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [0.0, 1.32, 11.7], look: [-2.05, 1.25, 10.7], fov: 30 }, { u: 1, pos: [-0.1, 1.32, 11.6], look: [-2.05, 1.25, 10.7], fov: 29 }],
    actors: (lf, f) => [ozi(f, { expr: 'sleep', headTilt: 18, tilt: 5, L: 'hang', R: 'hang' }), farel(f, { expr: f > 1760 ? 'scared' : 'worry', look: [0.6, 0.2], sweat: f > 1760 })] },
  // 18 question over the junction
  { f0: 1828, light: 'kemT', dof: { cinf: 0 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-3.3, 2.6, 14.6], look: [-2, 1.7, 2], fov: 44 }, { u: 1, pos: [-3.2, 2.5, 14.1], look: [-2, 1.7, 2], fov: 43 }],
    actors: (lf, f) => [farel(f, { back: true }), ozi(f, { back: true }), ...ghosts(f)],
    hud: (lf, f) => [hudText(f, 'TEROBOS\nATAU TUNGGU?', 1836, 1898, 0.72, { size: 120 })] },
  // 19 end card
  { f0: 1898, light: 'kem', dof: { cinf: 0 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [8, 9, 19], look: [-1.5, 1.2, 4], fov: 46 }, { u: 1, pos: [7.4, 8.6, 18], look: [-1.5, 1.2, 4], fov: 46 }],
    actors: (lf, f) => [farel(f), ozi(f, { expr: 'sleep' }), ...ghosts(f)],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1900, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
