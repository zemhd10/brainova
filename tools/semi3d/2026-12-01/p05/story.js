// Jari keriput = perintah saraf (46.20 s, 1386 f). World: world_bath.js
import { build, ch, card, sec, ramp, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { hudText, hudCard, hand, mark2, skinSection, bars, tread, nerveMap, notebook } from './props_bv.js';
const TOTAL = 1386;
LIGHTS.bath = { sky: '#ffffff', ground: '#b8c8d0', hemi: 1.35, sun: '#ffffff', sunI: 0.5, az: 40, el: 70, fog: '#e0eef2', fogNear: 25, fogFar: 80, skyTop: '#dfefff', skyHor: '#eef6fa', sat: 1.06, vig: 0.22 };
LIGHTS.lab = { sky: '#ffffff', ground: '#c0c8d0', hemi: 1.35, sun: '#ffffff', sunI: 0.45, az: 40, el: 70, fog: '#e8eef2', fogNear: 25, fogFar: 80, skyTop: '#e9eef4', skyHor: '#f4f6f8', sat: 1.04, vig: 0.22 };
const bima = (f, ps = {}, y = -0.45) => ch('bima', f, 0.05, y, -1.95, { expr: 'smile', ...ps }, { blob: false, shadow: false, seed: 3 });
const doc = (f, x, z, ps = {}) => ch('doc', f, x, 0, z, { expr: 'talk', ...ps }, { seed: 6 });
const tubCam = (d0 = 1.4, d1 = 1.1) => [{ u: 0, pos: [0.3, 1.15, -1.95 + d0 + 1.3], look: [0.05, 0.8, -1.95], fov: 40 }, { u: 1, pos: [0.25, 1.15, -1.95 + d1 + 1.3], look: [0.05, 0.82, -1.95], fov: 39 }];
const labCam = (x, z, l, d = 0.4) => [{ u: 0, pos: [x, 1.5, z], look: l, fov: 42 }, { u: 1, pos: [x, 1.5, z - d], look: l, fov: 41 }];
const handCard = (f, k, t0, t1, x, y, s, o = {}) => hudCard(f, 'hd' + q(k, 1) + JSON.stringify(o), (g, dw) => hand(g, dw, k, o), t0, t1, x, y, s, 0.8);
const shots = [
  // 1 wrinkly fingers after a long soak
  { f0: 0, light: 'bath', dof: { cinf: 6 }, cam: tubCam(1.6, 1.2),
    actors: (lf, f) => [bima(f, { expr: f < 30 ? 'smile' : 'shock', R: 'up', L: 'hang', look: [0.6, -0.6] })],
    hud: (lf, f) => [handCard(f, M.smooth(ramp(f, 4, 50)), 2, 0, 0, 0.42, 0.95), hudText(f, 'JARI KERIPUT?', 6, 0, 0.88, { size: 140 })] },
  // 2 not water getting in…
  { f0: 66, light: 'bath', dof: { cinf: 10 }, cam: tubCam(1.2, 1.0),
    actors: (lf, f) => [bima(f, { expr: 'skeptic', R: 'up', look: [0.6, -0.6] })],
    hud: (lf, f) => [handCard(f, 1, 66, 0, 0, 0.42, 0.9, { drops: true }), hudCard(f, 'x1', (g, dw) => mark2(g, dw, false), 100, 0, 0, 0.42, 0.6, 1), hudText(f, 'BUKAN KEMASUKAN AIR', 70, 0, 0.88, { size: 110 })] },
  // 3 …a command from the nerves
  { f0: 126, light: 'lab', dof: { cinf: 14 }, cam: labCam(58.75, 2.4, [58.6, 1.2, -1.0]),
    actors: (lf, f) => [doc(f, 58.6, -0.8, { R: 'point' })],
    hud: (lf, f) => [hudCard(f, 'nm' + q(M.smooth(ramp(f, 130, 172)), 2), (g, dw) => nerveMap(g, dw, M.smooth(ramp(f, 130, 172))), 126, 0, 0, 0.36, 0.88, 1.05), hudText(f, 'PERINTAH SARAF', 132, 0, 0.88, { size: 130 })] },
  // 4 people used to think the skin soaked up water and swelled — not so
  { f0: 186, light: 'lab', dof: { cinf: 10 }, cam: labCam(58.75, 2.0, [58.6, 1.3, -1.2]),
    actors: (lf, f) => [doc(f, 58.6, -1.2, { expr: f < 294 ? 'talk' : 'shock', talk: f < 285, R: 'chin', L: 'hip' })],
    hud: (lf, f) => { const sw = M.smooth(ramp(f, 230, 285)); return [hudCard(f, 'sp' + q(sw, 1), (g, dw) => { g.save(); g.translate(dw / 2, 0); g.scale(1 + 0.25 * sw, 1); g.translate(-dw / 2, 0); hand(g, dw, 0, { drops: true, skinCol: sw > 0.5 ? '#f8c8b0' : undefined }); g.restore(); }, 190, 0, 0, 0.42, 0.9, 0.8),
      hudText(f, 'MENYERAP AIR?', 190, 294, 0.88, { size: 130, col: '#ffffff' }), hudCard(f, 'x2', (g, dw) => mark2(g, dw, false), 294, 0, 0, 0.42, 0.6, 1), hudText(f, 'BUKAN BEGITU', 296, 0, 0.88, { size: 140 })]; } },
  // 5 nerves narrow the blood vessels; the skin above folds
  { f0: 338, light: 'lab', dof: { cinf: 14 }, cam: labCam(59.4, 2.2, [59.0, 1.4, -3.5], 0.5),
    actors: (lf, f) => [doc(f, 0 + 60.4, -2.6, { R: 'point', talk: f < 449, look: [-0.8, 0] })],
    hud: (lf, f) => { const k = M.smooth(ramp(f, 380, 450)), w = M.smooth(ramp(f, 455, 492)); return [hudCard(f, 'ss' + q(k, 2) + q(w, 2), (g, dw) => skinSection(g, dw, k, true, w), 340, 0, 0, 0.36, 0.9, 1.05),
      hudText(f, 'PEMBULUH MENYEMPIT', 390, 458, 0.88, { size: 110 }), hudText(f, 'KULIT BERLIPAT', 458, 0, 0.88, { size: 130 })]; } },
  // 6 the evidence is strange — since the 1930s
  { f0: 511, lift: 0.22, light: 'lab', dof: { cinf: 10 }, cam: labCam(58.75, 2.0, [58.6, 1.35, -0.8]),
    actors: (lf, f) => [doc(f, 58.6, -0.8, { expr: f < 543 ? 'skeptic' : 'talk', talk: f > 543 && f < 623, R: f < 543 ? 'chin' : 'hold', L: 'hip' })],
    hud: (lf, f) => [hudText(f, 'BUKTINYA ANEH', 514, 545, 0.86, { size: 130, col: '#ffffff' }), hudText(f, 'SEJAK 1930-AN', 547, 0, 0.86, { size: 140 }),
      hudCard(f, 'nb30', (g, dw) => notebook(g, dw, ['Catatan 1930-an', 'Saraf rusak =', { t: 'TIDAK keriput', col: '#e0362f' }], 1), 560, 0, 0, 0.4, 0.75, 0.95)] },
  // 7 fingers with damaged nerves don't wrinkle
  { f0: 632, lift: 0.22, light: 'lab', dof: { cinf: 16 }, cam: labCam(58.75, 2.0, [58.6, 1.35, -0.8], 0.3),
    actors: (lf, f) => [doc(f, 58.6, -0.8, { R: 'point' })],
    hud: (lf, f) => [handCard(f, M.smooth(ramp(f, 640, 690)), 634, 0, -0.27, 0.36, 0.7, { nerve: 'ok' }), handCard(f, 0, 650, 0, 0.27, 0.36, 0.7, { nerve: 'cut' }),
      hudText(f, 'SARAF OK', 640, 0, 0.82, { size: 150, lh: 0.06, x: -0.27, col: '#ffffff' }), hudText(f, 'SARAF RUSAK', 655, 0, 0.82, { size: 150, lh: 0.06, x: 0.27, col: '#ff6a50' }), hudText(f, 'TETAP MULUS', 690, 0, -0.05, { size: 150, lh: 0.065, x: 0.27 })] },
  // 8 so why does the body bother?
  { f0: 732, lift: 0.22, light: 'lab', dof: { cinf: 8 }, cam: labCam(60.25, 1.6, [60.0, 1.4, -0.3], 0.3),
    actors: (lf, f) => [ch('bima', f, 60.0, 0, -0.3, { expr: 'skeptic', L: 'head', look: [0.3, -0.5] }, { seed: 3 })],
    hud: (lf, f) => [hudText(f, 'KENAPA?', 740, 0, 0.82, { size: 180 })] },
  // 9 2013, Newcastle University: volunteers move wet marbles
  { f0: 800, light: 'lab', dof: { cinf: 4 }, world: (lf, f) => ({ marbles: ramp(f, 860, 940) }),
    cam: [{ u: 0, pos: [60.3, 1.7, 2.6], look: [60.0, 1.0, 0.3], fov: 42 }, { u: 1, pos: [60.25, 1.6, 2.1], look: [60.0, 1.0, 0.3], fov: 40 }],
    actors: (lf, f) => [ch('bima', f, 60.0, 0, -0.35, { expr: 'determined', R: [qa2(70 + 20 * Math.sin(f * Math.PI * 2 / 36)), 60], L: [60, 50], look: [0, 0.8] }, { seed: 3 }), doc(f, 61.2, -0.6, { expr: 'smile', L: 'hold', R: 'hip' })],
    hud: (lf, f) => [hudText(f, '2013', 804, 843, 0.84, { size: 180 }), hudText(f, 'UNIVERSITAS NEWCASTLE', 845, 0, 0.86, { size: 105 }), hudText(f, 'KELERENG BASAH', 880, 0, 0.72, { size: 110, col: '#8fd3ea' })] },
  // 10 wrinkled fingers: 12% faster
  { f0: 951, light: 'lab', dof: { cinf: 16 }, cam: labCam(60.25, 2.2, [60.0, 1.1, 0.0], 0.3), world: () => ({ marbles: 1 }),
    actors: (lf, f) => [ch('bima', f, 60.0, 0, -0.35, { expr: 'grin', L: 'thumb' }, { seed: 3 })],
    hud: (lf, f) => [hudCard(f, 'b1' + q(M.smooth(ramp(f, 955, 990)), 2), (g, dw) => bars(g, dw, 20, 20 + 12 * M.smooth(ramp(f, 955, 990)), 'MULUS', 'KERIPUT', 'KECEPATAN'), 953, 0, 0, 0.36, 0.85, 1.05), hudText(f, '12% LEBIH CEPAT', 992, 0, 0.88, { size: 130 })] },
  // 11 dry objects: no difference
  { f0: 1045, light: 'lab', dof: { cinf: 16 }, cam: labCam(60.25, 2.2, [60.0, 1.1, 0.0], 0.3), world: () => ({ marbles: 0 }),
    actors: (lf, f) => [ch('bima', f, 60.0, 0, -0.35, { expr: 'skeptic', L: 'shrug', R: 'shrug' }, { seed: 3 })],
    hud: (lf, f) => [hudCard(f, 'b2', (g, dw) => bars(g, dw, 20, 20, 'MULUS', 'KERIPUT', 'BENDA KERING'), 1047, 0, 0, 0.36, 0.85, 1.05), hudText(f, 'SAMA SAJA', 1076, 0, 0.88, { size: 140 })] },
  // 12 like tyre tread for your fingers — anti-slip
  { f0: 1114, light: 'bath', dof: { cinf: 14 }, cam: tubCam(1.4, 1.1),
    actors: (lf, f) => [bima(f, { expr: 'grin', R: 'up', look: [0.6, -0.6] })],
    hud: (lf, f) => [hudCard(f, 'tr', tread, 1118, 0, -0.27, 0.4, 0.6, 0.9), handCard(f, 1, 1130, 0, 0.27, 0.4, 0.62), hudText(f, 'KEMBANGAN BAN', 1120, 1210, 0.84, { size: 120 }), hudText(f, 'ANTI LICIN', 1210, 0, 0.84, { size: 150 })] },
  // 13 feature or coincidence?
  { f0: 1254, light: 'bath', dof: { cinf: 6 }, cam: tubCam(1.8, 1.4),
    actors: (lf, f) => [bima(f, { expr: 'skeptic', R: 'up', L: 'chin', look: [0.4, -0.6] })],
    hud: (lf, f) => [hudText(f, 'FITUR CANGGIH…\nATAU KEBETULAN?', 1258, 0, 0.8, { size: 120 }), hudText(f, 'TULIS KOMENTARMU', 1361, 0, 0.58, { size: 115, col: '#ffffff' })] },
];
function qa2(a) { return Math.round(a / 5) * 5; }
shots.forEach((s) => { s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
