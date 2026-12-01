// Sinyal Wow! 1977 (56.85 s, 1706 f). World: world_wow.js (Big Ear origin, ruang kontrol x=-220, luar angkasa x=400)
import { build, ch, card, sec, ramp, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { printout, signal, dateCard, freqCard, attempts, stamp, pill, timer } from './props_wow.js';
import { OL, fillStroke } from './chars.js';
const TOTAL = 1706;
LIGHTS.ohio = { sky: '#8a96d0', ground: '#2a3040', hemi: 1.05, sun: '#b8c4ff', sunI: 0.7, az: 120, el: 50, fog: '#141a3a', fogNear: 60, fogFar: 260, skyTop: '#03051a', skyHor: '#1f2a5a', stars: 1, sat: 1.06, vig: 0.32, shadowExt: 40 };
LIGHTS.office77 = { sky: '#fff1dc', ground: '#a08a70', hemi: 1.25, sun: '#ffe9c8', sunI: 0.4, az: 40, el: 70, fog: '#e8dcc8', fogNear: 25, fogFar: 80, skyTop: '#101528', skyHor: '#1c2240', sat: 1.05, vig: 0.26 };
LIGHTS.space = { sky: '#8090ff', ground: '#202040', hemi: 1.0, sun: '#ffffff', sunI: 0.9, az: 60, el: 30, fog: '#000010', fogNear: 500, fogFar: 1400, skyTop: '#02020c', skyHor: '#0a0820', stars: 1, sat: 1.12, vig: 0.36 };
const EHMAN = { skin: '#f1d2b8', hair: 'short', hairCol: '#6a5038', top: 'vest', col: '#6a7a5a', inner: '#f2eee0', pads: '#9aa880', pants: '#5a4a3a', shoes: '#3a2a22', glasses: true };
function paperHand(g, x, y) { g.save(); g.translate(x, y); g.rotate(-0.25); g.beginPath(); g.roundRect(-20, -120, 130, 170, 6); fillStroke(g, '#eef6e8', 5);
  g.fillStyle = '#c9e3c2'; for (let i = 0; i < 4; i++) g.fillRect(-16, -110 + i * 40, 122, 18); g.strokeStyle = '#d0302a'; g.lineWidth = 5; g.beginPath(); g.ellipse(45, -40, 14, 40, 0, 0, 7); g.stroke(); g.restore(); }
const ehman = (f, x, z, ps = {}, o = {}) => ch('ehman', f, x, 0, z, { expr: 'neutral', ...ps }, { spec: EHMAN, seed: 4, ...o });
const RX = -220; // control room
const sigCard = (f, key, spike, t0, t1, o = {}) => hudCard(f, key + q(spike, 2), (g, dw) => signal(g, dw, spike, o), t0, t1, 0, o.y ?? 0.38, o.s ?? 0.78, 1.05);
const shots = [
  // 1 hook: Big Ear at night, waves fall from the sky; 72 DETIK on screen from frame 0
  { f0: 0, light: 'ohio', dof: { cinf: 0 }, world: () => ({ waves: 1 }),
    cam: [{ u: 0, pos: [34, 9, -26], look: [0, 4, 8], fov: 50 }, { u: 1, pos: [30, 8, -22], look: [0, 4.5, 8], fov: 49 }],
    hud: (lf, f) => [hudText(f, '72 DETIK', -9, 0, 0.8, { size: 170 }), hudCard(f, 'tm' + Math.floor(Math.min(72, f / 130 * 72)), (g, dw) => timer(g, dw, Math.min(72, f / 130 * 72)), -9, 0, 0, 0.5, 0.5, 1.1, { noPop: true })] },
  // 2 …then it never came back: sky, flat graph
  { f0: 146, light: 'ohio', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [3, 1.6, -10], look: [0, 16, 14], fov: 56 }, { u: 1, pos: [3, 1.6, -11.5], look: [0, 17, 14], fov: 56 }],
    hud: (lf, f) => [sigCard(f, 'flat', 0, 150, 0, { flat: true, title: 'SETELAH ITU…', col: '#8fa0c8' }), hudText(f, 'TIDAK PERNAH\nKEMBALI', 160, 0, 0.84, { size: 120, col: '#ffffff' })] },
  // 3 15 Agustus 1977 — aerial over the telescope
  { f0: 232, light: 'ohio', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [44, 30, -58], look: [0, 2, 0], fov: 46 }, { u: 1, pos: [34, 27, -62], look: [0, 2, 2], fov: 46 }],
    hud: (lf, f) => [hudCard(f, 'date', (g, dw) => dateCard(g, dw, '15', 'AGUSTUS', '1977'), 236, 0, 0, 0.42, 0.72, 0.9)] },
  // 4 Big Ear, Ohio, Amerika — low glide along the fence
  { f0: 300, light: 'ohio', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [-34, 5, 22], look: [-4, 5, -6], fov: 50 }, { u: 1, pos: [-33, 6.5, -6], look: [0, 4.5, -2], fov: 50 }],
    hud: (lf, f) => [hudCard(f, 'pillBE', (g, dw) => pill(g, dw, 'BIG EAR · OHIO, AS'), 304, 0, 0, 0.7, 0.5, 2.2)] },
  // 5 a signal far stronger than the sky background
  { f0: 372, light: 'ohio', dof: { cinf: 0 }, world: () => ({ waves: 1 }),
    cam: [{ u: 0, pos: [-30, 7, -18], look: [0, 6, 10], fov: 50 }, { u: 1, pos: [-27, 7.5, -15], look: [0, 6.5, 10], fov: 49 }],
    hud: (lf, f) => [sigCard(f, 'sp', M.back(ramp(f, 390, 440), 1.2), 374, 0, { tag: 'SINYAL!' }), hudText(f, 'JAUH LEBIH KUAT', 425, 0, 0.84, { size: 130 })] },
  // 6 days later: astronomer Jerry Ehman reads the printout
  { f0: 490, light: 'office77', dof: { cinf: 8 },
    cam: [{ u: 0, pos: [RX + 0.2, 1.45, 2.2], look: [RX + 0.9, 1.1, -2.4], fov: 44 }, { u: 1, pos: [RX + 0.45, 1.42, 1.3], look: [RX + 0.95, 1.12, -2.4], fov: 42 }],
    actors: (lf, f) => [ehman(f, RX + 0.9, -2.1, { expr: f < 560 ? 'neutral' : 'skeptic', L: 'hold', propL: paperHand, look: [-0.4, 0.6] })],
    hud: (lf, f) => [hudText(f, 'BEBERAPA HARI\nKEMUDIAN', 494, 556, 0.82, { size: 120, col: '#ffffff' }), hudCard(f, 'pillJE', (g, dw) => pill(g, dw, 'JERRY EHMAN', '#2f5fb8'), 556, 0, 0, 0.78, 0.42, 1.9)] },
  // 7 he circles the code 6, E, Q, U, J, 5
  { f0: 603, light: 'office77', dof: { cinf: 14 },
    cam: [{ u: 0, pos: [RX + 0.6, 1.6, 0.3], look: [RX + 0.9, 1.45, -2.1], fov: 40 }, { u: 1, pos: [RX + 0.7, 1.6, -0.1], look: [RX + 0.9, 1.47, -2.1], fov: 39 }],
    actors: (lf, f) => [ehman(f, RX + 0.9, -2.1, { expr: 'skeptic', L: 'hold', propL: paperHand, look: [-0.3, 0.7] })],
    hud: (lf, f) => { const k = [645, 675, 699, 723, 742, 767].filter((t) => f >= t).length; return [hudCard(f, 'po' + k, (g, dw) => printout(g, dw, k), 606, 0, 0, 0.3, 1.12, 0.75)]; } },
  // 8 red circle + "Wow!"
  { f0: 790, light: 'office77', dof: { cinf: 14 },
    cam: [{ u: 0, pos: [RX + 0.75, 1.62, -0.2], look: [RX + 0.9, 1.5, -2.1], fov: 38 }, { u: 1, pos: [RX + 0.8, 1.62, -0.5], look: [RX + 0.9, 1.5, -2.1], fov: 37 }],
    actors: (lf, f) => [ehman(f, RX + 0.9, -2.1, { expr: f < 860 ? 'skeptic' : 'shock', L: 'hold', propL: paperHand, R: f < 860 ? 'hang' : 'shock' })],
    hud: (lf, f) => { const c = q(M.smooth(ramp(f, 800, 845)), 2), w = q(M.smooth(ramp(f, 858, 880)), 2); return [hudCard(f, 'pw' + c + '_' + w, (g, dw) => printout(g, dw, 6, c, w), 790, 0, 0, 0.3, 1.12, 0.75, { noPop: true })]; } },
  // 9 it came from the direction of Sagittarius
  { f0: 900, light: 'space', dof: { cinf: 0 }, world: () => ({}),
    cam: [{ u: 0, pos: [399, 3.2, -12], look: [400, 4.3, -40], fov: 52 }, { u: 1, pos: [400.5, 3.6, -15], look: [400, 4.5, -40], fov: 52 }],
    hud: (lf, f) => [hudText(f, 'SAGITARIUS', 897, 0, 0.84, { size: 140 })] },
  // 10 near the hydrogen frequency
  { f0: 966, light: 'space', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [402, 4.5, -18], look: [403, 4.5, -40], fov: 50 }, { u: 1, pos: [402.5, 4.6, -20], look: [403, 4.6, -40], fov: 50 }],
    hud: (lf, f) => [hudCard(f, 'fq' + q(((f - 966) / 90) % 1, 2), (g, dw) => freqCard(g, dw, ((f - 966) / 90) % 1), 970, 0, 0, 0.42, 0.7, 0.9)] },
  // 11 the frequency other civilisations might use to say hello
  { f0: 1025, light: 'space', dof: { cinf: 0 }, world: () => ({ hello: 1, sgrLines: 0.3 }),
    cam: [{ u: 0, pos: [398, 7, -6], look: [393, 6, -30], fov: 46 }, { u: 1, pos: [398, 6.8, -9], look: [393.5, 6, -30], fov: 45 }],
    hud: (lf, f) => [hudText(f, 'UNTUK MENYAPA?', 1040, 0, 0.84, { size: 130 })] },
  // 12 listened to again and again — silence
  { f0: 1168, light: 'ohio', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [-10, 2.4, -32], look: [0, 6, 28], fov: 50 }, { u: 1, pos: [-8.5, 2.6, -27], look: [0, 6.5, 28], fov: 49 }],
    hud: (lf, f) => { const n = [1185, 1203, 1220, 1236, 1252].reduce((a, t) => a + clamp((f - t) / 8), 0);
      return [hudCard(f, 'at' + q(n, 1), (g, dw) => attempts(g, dw, n), 1172, 1282, 0, 0.4, 0.78, 1.05), f >= 1282 ? sigCard(f, 'sil', 0, 1282, 0, { flat: true, col: '#8fa0c8', title: 'HASILNYA' }) : null, hudText(f, 'SUNYI', 1284, 0, 0.84, { size: 170, col: '#ffffff' })]; } },
  // 13 2024: a hydrogen cloud that suddenly lit up?
  { f0: 1320, light: 'space', dof: { cinf: 0 }, world: (lf, f) => ({ cloud: M.smooth(ramp(f, 1405, 1460)), sgrLines: 0.5 }),
    cam: [{ u: 0, pos: [404, 4.6, -16], look: [405, 4.8, -38], fov: 50 }, { u: 1, pos: [405, 4.8, -20], look: [406, 5, -38], fov: 48 }],
    hud: (lf, f) => [hudText(f, 'TAHUN 2024', 1317, 1364, 0.84, { size: 140, col: '#ffffff' }), hudText(f, 'AWAN HIDROGEN?', 1366, 0, 0.84, { size: 130 })] },
  // 14 but it is not proven
  { f0: 1470, light: 'space', dof: { cinf: 0 }, world: (lf, f) => ({ cloud: 1 - 0.5 * M.smooth(ramp(f, 1490, 1530)), sgrLines: 0.5 }),
    cam: [{ u: 0, pos: [405, 4.8, -20], look: [406, 5, -38], fov: 48 }, { u: 1, pos: [405.3, 4.9, -21.5], look: [406, 5, -38], fov: 48 }],
    hud: (lf, f) => [hudCard(f, 'stamp', (g, dw) => stamp(g, dw, 'BELUM', 'TERBUKTI'), 1478, 0, 0, 0.42, 0.8, 1.05)] },
  // 15 nature… or someone saying hello once? + BRAINOVA
  { f0: 1534, light: 'ohio', dof: { cinf: 0 }, world: () => ({ waves: 1 }),
    cam: [{ u: 0, pos: [8, 3, -26], look: [0, 6, 12], fov: 50 }, { u: 1, pos: [22, 12, -30], look: [0, 6, 10], fov: 52 }],
    hud: (lf, f) => [hudText(f, 'ALAM\nATAU SESEORANG?', 1542, 1674, 0.72, { size: 140 }), hudCard(f, 'logoK', (g, dw) => logo(g, dw, 'TULIS KOMENTARMU'), 1674, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
