// Perang Emu 1932 (50.26 s, 1508 f). World: world_emu.js
import { build, ch, card, sec, ramp, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { hudText, hudCard, calendar, emu, herd, puffSmoke, logo } from './props_bv.js';
import { OL, ell, fillStroke, ball, drawChar, CAST } from './chars.js';
const TOTAL = 1508;
LIGHTS.outback = { sky: '#fff0d8', ground: '#a0784a', hemi: 1.2, sun: '#fff0d0', sunI: 1.9, az: 60, el: 48, fog: '#f0dcc0', fogNear: 60, fogFar: 420, skyTop: '#5c9ad8', skyHor: '#f6e2c4', sat: 1.08, vig: 0.22, shadowExt: 18 };
LIGHTS.outbackGold = { sky: '#ffd9a8', ground: '#7a5038', hemi: 1.05, sun: '#ffb867', sunI: 1.7, az: 200, el: 16, fog: '#e8a87a', fogNear: 50, fogFar: 380, skyTop: '#5a6aa8', skyHor: '#ffb67a', sat: 1.12, vig: 0.3, shadowExt: 18 };
const ph = (f, k = 3) => (Math.floor(f / k) % 8) / 8;
const emuCard = (f, x, z, pose = 'walk', o = {}) => card('e' + pose + (o.flip ? 'f' : '') + ph(f + (o.off || 0), o.k || 3), (g, dw) => emu(g, dw / 2 - 40, 990, 0.95, ph(f + (o.off || 0), o.k || 3), pose, o.flip), x, o.y || 0, z, o.s || 0.8, { asp: 0.8, blob: true, shadow: true, flip: false, blobW: 0.8 });
const herdCard = (id, f, list, x, z, s = 2, o = {}) => card('h' + id + ph(f, o.k || 3), herd(list, ph(f, o.k || 3)), x, o.y || 0, z, s, { asp: o.asp || 3, shadow: false, fog: true });
const H1 = [[0.12, 0.95, 0.36, 0], [0.3, 0.9, 0.33, 0.3], [0.45, 0.97, 0.38, 0.6], [0.62, 0.92, 0.34, 0.15], [0.8, 0.96, 0.37, 0.45], [0.22, 0.85, 0.3, 0.7, 'peck'], [0.7, 0.86, 0.3, 0.2, 'peck'], [0.92, 0.88, 0.31, 0.5]];
const H2 = [[0.08, 0.9, 0.32, 0.1], [0.25, 0.95, 0.34, 0.4, 'peck'], [0.4, 0.88, 0.31, 0.8], [0.55, 0.96, 0.35, 0.25, 'peck'], [0.72, 0.9, 0.32, 0.55], [0.9, 0.94, 0.33, 0.05]];
const MER = (f, x, z, ps = {}, o = {}) => ch('meredith', f, x, 0, z, { expr: 'determined', ...ps }, { seed: 4, ...o });
const GUN = (f, x, z, ps = {}, o = {}) => ch('gunner', f, x, 0, z, { expr: 'neutral', ...ps }, { seed: 7, ...o });
const march = (f, f0) => ({ step: (f - f0) / 30 * 1.1 / 1.4, L: 'walk', R: 'walk' });
const tank = (g, dw) => { g.save(); g.translate(dw / 2, 560);
  g.beginPath(); g.roundRect(-330, 40, 660, 170, 85); fillStroke(g, '#5e6a3a', 12); for (let i = 0; i < 6; i++) { ell(g, -250 + i * 100, 125, 42, 42); fillStroke(g, '#3a3c30', 8); }
  g.beginPath(); g.roundRect(-260, -90, 520, 140, 30); fillStroke(g, '#6e7a46', 12); g.beginPath(); g.roundRect(-140, -200, 280, 130, 40); fillStroke(g, '#7a8650', 12);
  g.fillStyle = '#4a4e3a'; g.fillRect(120, -160, 330, 46); g.strokeStyle = OL; g.lineWidth = 10; g.strokeRect(120, -160, 330, 46); g.restore();
  emu(g, dw / 2 - 20, 380, 0.42, 0, 'look'); };
const shots = [
  // 1 1932: soldiers march out with a machine gun
  { f0: 0, light: 'outback', dof: { cinf: 3 },
    cam: [{ u: 0, pos: [61.8, 1.3, 6.5], look: [60.6, 1.0, 1.0], fov: 42 }, { u: 1, pos: [61.3, 1.35, 4.8], look: [60.4, 1.0, 0.0], fov: 42 }],
    actors: (lf, f) => [MER(f, 60.2, lerp(2.4, 0.6, ramp(f, 0, 127)), { ...march(f, 0), expr: 'determined' }), GUN(f, 61.0, lerp(3.2, 1.4, ramp(f, 0, 127)), { ...march(f, 4), R: 'hold' })],
    hud: (lf, f) => [hudText(f, '1932', 6, 0, 0.8, { size: 200 })] },
  // 2 "Musuhnya? Burung." — an emu pops up in front of them
  { f0: 127, light: 'outback', dof: { cinf: 6 },
    cam: [{ u: 0, pos: [60.9, 1.45, 3.0], look: [60.5, 1.3, 0.3], fov: 40 }, { u: 1, pos: [60.85, 1.45, 2.7], look: [60.5, 1.3, 0.3], fov: 39 }],
    actors: (lf, f) => [MER(f, 60.2, 0.6, { expr: f < 152 ? 'skeptic' : 'shock', look: f < 152 ? [-0.8, 0] : [0.7, 0], L: f < 152 ? 'hang' : 'shock', R: f < 152 ? 'hip' : 'shock' }), GUN(f, 59.4, 0.2, { expr: f < 152 ? 'neutral' : 'shock', look: [0.8, 0] }),
      f >= 150 ? emuCard(f, lerp(62.4, 61.1, M.back(ramp(f, 150, 162))), 1.0, 'look', { flip: true, s: 0.8 }) : null],
    hud: (lf, f) => [hudText(f, 'MUSUHNYA?', 130, 152, 0.82, { size: 140, col: '#ffffff' }), hudText(f, 'BURUNG?!', 154, 0, 0.82, { size: 160 })] },
  // 3 title: the Emu War — wide field with the herd
  { f0: 179, light: 'outback', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [2.0, 2.4, 6.0], look: [0, 1.2, -12], fov: 46 }, { u: 1, pos: [1.6, 2.0, 4.0], look: [0, 1.1, -12], fov: 46 }],
    world: () => ({ fence: 0 }),
    actors: (lf, f) => [herdCard('a', f, H1, -1, -11, 2.2), herdCard('b', f, H2, 4, -15, 2.2)],
    hud: (lf, f) => [hudText(f, 'PERANG EMU', 182, 0, 0.76, { size: 170 })] },
  // 4 after WWI: veterans became wheat farmers in Western Australia
  { f0: 229, light: 'outback', dof: { cinf: 4 },
    cam: [{ u: 0, pos: [-3.2, 1.5, 0.5], look: [-5.5, 1.6, -18], fov: 44 }, { u: 1, pos: [-3.6, 1.6, -1.6], look: [-6.0, 1.7, -18], fov: 44 }],
    world: () => ({ fence: 0 }),
    actors: (lf, f) => [ch('farmer', f, -4.0, 0, -3.4, { expr: 'smile', L: 'hip', R: f > 300 ? 'wave' : 'hang' }, { seed: 2 })],
    hud: (lf, f) => [hudText(f, 'PERANG DUNIA I', 232, 300, 0.84, { size: 130, col: '#ffffff' }), hudText(f, 'LADANG GANDUM\nAUSTRALIA BARAT', 300, 0, 0.78, { size: 120 })] },
  // 5 ~20,000 emus arrive over the fields
  { f0: 383, light: 'outback', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [1.0, 3.2, 4.0], look: [0, 1.0, -14], fov: 46 }, { u: 1, pos: [0.8, 2.6, 2.2], look: [0, 1.0, -12], fov: 46 }],
    world: () => ({ fence: 0 }),
    actors: (lf, f) => { const z0 = lerp(-26, -14, M.smooth(ramp(f, 383, 454))); return [herdCard('a', f, H1, -3, z0, 2.4), herdCard('b', f, H2, 3.5, z0 - 3, 2.4), herdCard('c', f, H1, 0, z0 - 7, 2.4), herdCard('d', f, H2, -6, z0 - 10, 2.4)]; },
    hud: (lf, f) => [hudText(f, '±20.000 EMU', 400, 0, 0.82, { size: 150 })] },
  // 6 eating the wheat, breaking the fence
  { f0: 454, light: 'outback', dof: { cinf: 5 },
    cam: [{ u: 0, pos: [3.4, 1.7, 2.2], look: [1.2, 0.9, -6.5], fov: 42 }, { u: 1, pos: [3.1, 1.65, 1.4], look: [1.2, 0.9, -6.5], fov: 42 }],
    world: (lf, f) => ({ fence: M.back(ramp(f, 488, 505)), eaten: f > 470 ? 1 : 0 }),
    actors: (lf, f) => [emuCard(f, 0.4, -7.5, 'peck', { off: 0 }), emuCard(f, 2.0, -8.4, 'peck', { off: 5, flip: true }), emuCard(f, lerp(2.4, 1.6, ramp(f, 480, 505)), lerp(-6.2, -4.9, ramp(f, 480, 505)), f < 505 ? 'run' : 'walk', { off: 2 })],
    hud: (lf, f) => [hudText(f, 'GANDUM HABIS', 458, 500, 0.84, { size: 130, col: '#ffffff' }), hudText(f, 'PAGAR RUSAK', 500, 0, 0.84, { size: 140, col: '#ffffff' })] },
  // 7 the government sends Major Meredith…
  { f0: 535, lift: 0.22, light: 'outback', dof: { cinf: 5 },
    cam: [{ u: 0, pos: [60.4, 1.55, 3.8], look: [60.0, 1.35, 0.6], fov: 40 }, { u: 1, pos: [60.4, 1.55, 3.3], look: [60.0, 1.38, 0.6], fov: 39 }],
    actors: (lf, f) => [MER(f, 60.0, 0.6, { expr: 'determined', R: f > 545 ? [150, -160] : 'hang' })],
    hud: (lf, f) => [hudText(f, 'MAYOR MEREDITH', 540, 0, 0.84, { size: 130 })] },
  // 8 …a small squad, two Lewis guns, ten thousand rounds
  { f0: 587, light: 'outback', dof: { cinf: 4 },
    cam: [{ u: 0, pos: [60.2, 1.8, 5.0], look: [60.0, 1.0, 0.0], fov: 44 }, { u: 0.3, pos: [60.3, 1.4, 3.0], look: [60.1, 0.5, 0.4], fov: 42 }, { u: 0.62, pos: [59.7, 1.4, 2.4], look: [58.2, 0.5, -1.2], fov: 42 }, { u: 1, pos: [59.7, 1.5, 2.6], look: [57.7, 0.5, -1.5], fov: 42 }],
    actors: (lf, f) => [MER(f, 60.0, -1.2, {}), GUN(f, 59.2, -0.5, { R: 'hold' }), GUN(f, 61.0, -0.6, { R: 'hold' }, { seed: 11 })],
    hud: (lf, f) => [hudText(f, 'PASUKAN KECIL', 589, 617, 0.84, { size: 130, col: '#ffffff' }), hudText(f, '2 SENAPAN LEWIS', 619, 664, 0.84, { size: 130 }), hudText(f, '10.000 PELURU', 666, 0, 0.84, { size: 140 })] },
  // 9 the result: chaos
  { f0: 708, light: 'outback', dof: { cinf: 6 },
    cam: [{ u: 0, pos: [60.3, 1.5, 4.4], look: [60.1, 1.2, 0.8], fov: 42 }, { u: 1, pos: [60.3, 1.5, 3.9], look: [60.1, 1.22, 0.8], fov: 41 }],
    actors: (lf, f) => [MER(f, 59.6, 0.8, { expr: 'shock', L: 'head', R: 'head', look: [0, -0.4] }), GUN(f, 60.6, 1.0, { expr: 'scared', L: 'shrug', R: 'shrug' })],
    hud: (lf, f) => [hudText(f, 'KACAU!', 712, 0, 0.82, { size: 180 })] },
  // 10 emus split into small groups every time they're shot at (overhead, puffs = shots)
  { f0: 762, light: 'outback', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [0.5, 5.0, 0.5], look: [0, 0, -10], fov: 46 }, { u: 1, pos: [0.4, 5.8, 1.2], look: [0, 0, -10.5], fov: 48 }],
    world: () => ({ fence: 1, eaten: 1 }),
    actors: (lf, f) => { const k = M.easeOut(ramp(f, 775, 830)); const grp = [[-1, 0], [1, 0.2], [0, -1], [0.8, -0.9], [-0.9, -0.8], [0, 1]];
      return [...grp.map(([dx, dz], i) => emuCard(f, dx * 6 * k + (i - 2.5) * 0.25, -10 + dz * 5 * k, k > 0.05 && k < 0.95 ? 'run' : 'walk', { off: i * 3, flip: dx < 0, s: 0.95 })),
        f >= 770 && f < 800 ? card('pf' + q(ramp(f, 770, 800), 1), (g, dw) => puffSmoke(g, dw, ramp(f, 770, 800)), 0, 0.3, -2.5, 0.5, { asp: 1 }) : null,
        f >= 805 && f < 835 ? card('pf2' + q(ramp(f, 805, 835), 1), (g, dw) => puffSmoke(g, dw, ramp(f, 805, 835)), 1.2, 0.3, -2.5, 0.5, { asp: 1 }) : null]; },
    hud: (lf, f) => [hudText(f, 'BERPENCAR!', 766, 0, 0.84, { size: 150 })] },
  // 11 one gun jams
  { f0: 844, light: 'outback', dof: { cinf: 9 },
    cam: [{ u: 0, pos: [59.0, 1.15, 3.0], look: [59.25, 0.7, 0.6], fov: 42 }, { u: 1, pos: [59.05, 1.1, 2.7], look: [59.25, 0.7, 0.6], fov: 41 }],
    world: () => ({ jam: 0 }),
    actors: (lf, f) => [GUN(f, 58.65, 0.95, { expr: f < 862 ? 'determined' : 'shock', L: f < 862 ? 'reach' : 'shock', R: f < 862 ? 'reach' : 'head', look: [0.3, 0.7] }), f >= 860 ? card('jm' + q(Math.min(1, ramp(f, 860, 900)) * 0.6, 2), (g, dw) => puffSmoke(g, dw, Math.min(1, ramp(f, 860, 900)) * 0.6), 59.45, 0.62, 0.75, 0.32, { asp: 1 }) : null],
    hud: (lf, f) => [hudText(f, 'MACET!', 866, 0, 0.82, { size: 180 })] },
  // 12 Meredith: "invulnerable like tanks"
  { f0: 911, lift: 0.22, light: 'outback', dof: { cinf: 8 },
    cam: [{ u: 0, pos: [60.35, 1.6, 3.4], look: [60.0, 1.42, 0.6], fov: 40 }, { u: 1, pos: [60.3, 1.6, 3.0], look: [60.0, 1.44, 0.6], fov: 38 }],
    actors: (lf, f) => [MER(f, 60.0, 0.6, { expr: 'talk', talk: f > 945 && f < 1035, R: f > 960 ? 'point' : 'hip', L: 'hip' })],
    hud: (lf, f) => [hudCard(f, 'tank', tank, 960, 0, 0, 0.52, 0.72, 1.3), hudText(f, 'KEBAL SEPERTI TANK', 1000, 0, 0.88, { size: 115 })] },
  // 13 10 Dec 1932: operation stopped
  { f0: 1055, light: 'outbackGold', dof: { cinf: 4 },
    cam: [{ u: 0, pos: [60.6, 1.5, 5.0], look: [60.2, 1.0, 0.5], fov: 44 }, { u: 1, pos: [60.7, 1.7, 5.8], look: [60.2, 1.0, 0.0], fov: 46 }],
    actors: (lf, f) => [MER(f, 60.0, lerp(0.6, -1.4, ramp(f, 1110, 1166)), f < 1110 ? { expr: 'sad', L: 'hang' } : { ...march(f, 1110), expr: 'sad' }), GUN(f, 61.0, 0.4, { expr: 'sad' })],
    hud: (lf, f) => [hudCard(f, 'cal10', (g, dw) => calendar(g, dw, 'DES 1932', '10', 'DIHENTIKAN'), 1058, 0, 0, 0.5, 0.7, 1)] },
  // 14 Meredith claims almost 1,000; historians doubt it
  { f0: 1166, lift: 0.22, light: 'outbackGold', dof: { cinf: 8 },
    cam: [{ u: 0, pos: [60.6, 1.5, 3.8], look: [60.4, 1.3, 0.6], fov: 42 }, { u: 1, pos: [60.6, 1.5, 3.4], look: [60.4, 1.32, 0.6], fov: 41 }],
    actors: (lf, f) => [MER(f, 60.0, 0.6, { expr: 'smile', R: 'thumb', talk: false }), f >= 1238 ? ch('doc', f, 61.0, 0, 0.8, { expr: 'skeptic', L: 'hip', R: 'chin' }, { seed: 6 }) : null],
    hud: (lf, f) => [hudText(f, '±1.000 EMU?', 1172, 0, 0.84, { size: 140 }), hudText(f, 'DIRAGUKAN', 1244, 0, 0.66, { size: 150, col: '#ff6a50' })] },
  // 15 one thing is clear: the emus are still there
  { f0: 1305, light: 'outbackGold', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [1.0, 1.8, 3.0], look: [0, 1.1, -12], fov: 46 }, { u: 1, pos: [0.8, 1.7, 2.0], look: [0, 1.1, -12], fov: 46 }],
    world: () => ({ fence: 1, eaten: 1 }),
    actors: (lf, f) => [herdCard('a', f, H1, -1, -11, 2.2, { k: 4 }), herdCard('b', f, H2, 4, -15, 2.2, { k: 4 }), emuCard(f, 0.6, -2.5, 'look', { s: 0.8 })],
    hud: (lf, f) => [hudText(f, 'EMU TETAP ADA', 1320, 0, 0.82, { size: 140 })] },
  // 16 who won? soldiers vs emus
  { f0: 1370, light: 'outbackGold', dof: { cinf: 3 },
    cam: [{ u: 0, pos: [60.55, 1.5, 4.9], look: [60.55, 1.2, 0.6], fov: 44 }, { u: 1, pos: [60.55, 1.5, 4.4], look: [60.55, 1.22, 0.6], fov: 43 }],
    actors: (lf, f) => [MER(f, 60.0, 0.6, { expr: f > 1430 && f < 1450 ? 'grin' : 'skeptic', look: [0.7, 0], L: 'hip', R: 'hip' }), emuCard(f, 61.2, 0.6, 'look', { flip: true, s: 0.8 })],
    hud: (lf, f) => [hudText(f, 'SIAPA MENANG?', 1384, 1430, 0.84, { size: 140 }), hudText(f, 'TENTARA', 1430, 0, 0.7, { size: 130, col: '#ffffff', x: -0.28 }), hudText(f, 'EMU', 1455, 0, 0.7, { size: 150, x: 0.32 }),
      hudText(f, 'TULIS KOMENTARMU', 1488, 0, 0.86, { size: 120 })] },
];
shots.forEach((s) => { s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
