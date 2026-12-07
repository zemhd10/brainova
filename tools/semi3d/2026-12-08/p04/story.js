// Mesin Nomor Empat – Part 2 (64.85 s, 1945 f). World: world_laundry.js (LOCKED, same cast & marks as part 1) + halte at x=40
import { build, ch, card, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { CAST } from './chars.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { phoneHand, jacketHand, porthole, phoneCard, flannel, mix, MUSTARD, WHITE } from './props_laundry.js';
const TOTAL = 1945;
LIGHTS.laundry = { sky: '#fff0d0', ground: '#a08a68', hemi: 1.2, sun: '#ffe2a8', sunI: 0.4, az: 50, el: 70, fog: '#3a3448', fogNear: 18, fogFar: 70, skyTop: '#070a1e', skyHor: '#1e2444', stars: 0, sat: 1.06, vig: 0.3, gain: '#fff6e8' };
LIGHTS.laundryT = { ...LIGHTS.laundry, hemi: 0.95, sat: 0.95, vig: 0.42, gain: '#f4ecf0' };
LIGHTS.street = { sky: '#8a9ad0', ground: '#2a2a3a', hemi: 0.95, sun: '#c8d4ff', sunI: 0.5, az: 120, el: 55, fog: '#1a2240', fogNear: 14, fogFar: 80, skyTop: '#050820', skyHor: '#1e2850', stars: 1, sat: 1.02, vig: 0.36 };
const M4 = [0.4, 0, -2.35], IQ = [0.95, 0, -1.6], HX = 40;
const iqbal = (f, x, z, ps = {}, o = {}) => ch('iqbal', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.74, seed: 5, ...o });
const ratih = (f, x, z, ps = {}, o = {}) => ch('ratih', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.73, seed: 7, ...o });
const ratihJ = (f, x, z, t, ps = {}, o = {}) => { const c = mix(WHITE, MUSTARD, t); const a = ch('ratih', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.73, seed: 7, spec: { ...CAST.ratih, top: 'jacket', col: c, inner: '#f4f1ea', pads: c }, ...o }); a.key += c; return a; };
const talk = (f, spans) => spans.some(([a, b]) => f > a && f < b);
const W0 = { timer: '00:05', spin: 1, drumClothes: 1, jacket: 0.9 };
const Wd = { timer: '00:00', spin: 0, drumClothes: 0, door4: 1 };
const shots = [
  // 1 hook: machine 4's glass, the jacket almost white, my reflection
  { f0: 0, light: 'laundryT', dof: { cinf: 14 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [0.42, 0.62, -1.6], look: [0.4, 0.45, -2.35], fov: 36 }, { u: 1, pos: [0.42, 0.6, -1.7], look: [0.4, 0.45, -2.35], fov: 35 }],
    hud: (lf, f) => { const a = q(-(f % 90) / 90 * Math.PI * 2, 2); return [hudCard(f, 'ph' + a, (g, dw) => porthole(g, dw, a, 0.88, { face: true, sticker: true }), 0, 0, 0, 0.1, 1.15, 1, { noPop: true }), hudText(f, 'MESIN 4', 6, 110, 0.82, { size: 130 })]; } },
  // 2 the bus stop: I catch up with Mbak Ratih and show her our photo
  { f0: 110, light: 'street', dof: { cinf: 0 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [HX - 1.5, 1.6, 4.2], look: [HX + 0.2, 1.1, -0.8], fov: 44 }, { u: 1, pos: [HX - 1.3, 1.55, 3.8], look: [HX + 0.2, 1.1, -0.8], fov: 42 }],
    actors: (lf, f) => { const t = M.smooth(ramp(lf, 0, 55)); return [ratih(f, HX + 0.6, -0.9, { expr: 'neutral', look: [-0.5, 0] }),
      iqbal(f, lerp(HX - 4, HX - 0.35, t), lerp(0.4, -0.7, t), { expr: t < 1 ? 'worry' : 'worry', step: t < 1 ? lf / 14 : null, R: f > 172 ? 'reach' : 'run', propR: f > 172 ? phoneHand : null, sweat: true, look: [0.5, 0] })]; } },
  // 3 she frowns: "Ini foto saya sendirian, Mas."
  { f0: 240, lift: 0.18, light: 'street', dof: { cinf: 9 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [HX - 0.4, 1.5, 0.6], look: [HX + 0.6, 1.36, -0.9], fov: 34 }, { u: 1, pos: [HX - 0.35, 1.5, 0.45], look: [HX + 0.6, 1.37, -0.9], fov: 33 }],
    actors: (lf, f) => [ratih(f, HX + 0.6, -0.9, { expr: f < 280 ? 'skeptic' : 'frown', look: [-0.4, 0.3], talk: talk(f, [[281, 330], [357, 370]]) })] },
  // 4 the phone: in the photo my spot is empty
  { f0: 370, light: 'street', dof: { cinf: 12 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [HX - 0.6, 1.0, 0.5], look: [HX - 0.35, 0.8, -0.7], fov: 36 }, { u: 1, pos: [HX - 0.58, 0.98, 0.4], look: [HX - 0.35, 0.8, -0.7], fov: 35 }],
    actors: (lf, f) => [iqbal(f, HX - 0.35, -0.7, { expr: 'shock', R: 'phone', phone: true, look: [0.2, 0.6] })],
    hud: (lf, f) => { const k = q(M.smooth(ramp(f, 430, 470)), 1); return [hudCard(f, 'pp' + k, (g, dw) => phoneCard(g, dw, 'photo', k), 372, 0, 0, 0.12, 1.15, 0.65), hudText(f, 'TEMPATKU\nKOSONG', 440, 495, 0.82, { size: 115 })]; } },
  // 5a I run back along the wet sidewalk to the laundromat
  { f0: 495, light: 'street', dof: { cinf: 0 }, world: () => ({ ...W0 }),
    cam: [{ u: 0, pos: [-1.0, 1.5, 9.6], look: [-3.6, 1.0, 3.9], fov: 44 }, { u: 1, pos: [-0.6, 1.45, 9.2], look: [1.8, 1.0, 3.9], fov: 42 }],
    actors: (lf, f) => { const t = ramp(lf, 0, 59); return [iqbal(f, lerp(-4.5, 2.4, t), 3.9, { expr: 'determined', step: lf / 14, L: 'run', R: 'run', look: [0.6, 0] })]; } },
  // 5b I don't open the door. I wait.
  { f0: 554, light: 'laundryT', dof: { cinf: 4 }, world: () => ({ ...W0, timer: '00:04' }),
    cam: [{ u: 0, pos: [2.2, 1.45, 0.3], look: [0.7, 0.95, -1.8], fov: 42 }, { u: 1, pos: [2.0, 1.4, 0.1], look: [0.7, 0.95, -1.8], fov: 40 }],
    actors: (lf, f) => [iqbal(f, IQ[0], IQ[2] + 0.1, { expr: 'determined', L: 'pocket', R: 'pocket', look: [-0.5, 0.3] })] },
  // 6 "Tiga. Dua. Satu."
  { f0: 645, light: 'laundryT', dof: { cinf: 10 }, world: (lf, f) => ({ ...W0, timer: f >= 719 ? '00:01' : f >= 689 ? '00:02' : '00:03' }),
    cam: [{ u: 0, pos: [0.34, 0.95, -1.45], look: [0.33, 0.84, -2.36], fov: 32 }, { u: 1, pos: [0.34, 0.93, -1.62], look: [0.33, 0.84, -2.36], fov: 31 }],
    hud: (lf, f) => [hudText(f, '3', 652, 689, 0.7, { size: 220, lh: 0.25 }), hudText(f, '2', 689, 719, 0.7, { size: 220, lh: 0.25 }), hudText(f, '1', 719, 750, 0.7, { size: 220, lh: 0.25 })] },
  // 7 the machine stops, the door opens by itself, the jacket comes out white
  { f0: 750, light: 'laundry', dof: { cinf: 5 }, world: (lf, f) => ({ timer: '00:00', spin: f < 757 ? 1 : 0, drumClothes: f < 853 ? 1 : 0, jacket: 1, door4: M.back(ramp(f, 803, 828)) }),
    cam: [{ u: 0, pos: [2.1, 1.3, -0.2], look: [0.6, 0.75, -2.0], fov: 40 }, { u: 1, pos: [1.95, 1.27, -0.35], look: [0.6, 0.75, -2.0], fov: 38 }],
    actors: (lf, f) => [iqbal(f, IQ[0], IQ[2] + 0.1, { expr: f < 853 ? 'shock' : 'worry', R: f < 853 ? 'hang' : 'hold', propR: f < 853 ? null : jacketHand(1), look: [-0.5, 0.4] })],
    hud: (lf, f) => [hudText(f, 'TANPA WARNA', 930, 0, 0.8, { size: 120, col: '#ffffff' })] },
  // 8 the bell chimes: Mbak Ratih comes in, hesitant
  { f0: 970, light: 'laundry', dof: { cinf: 3 }, world: (lf, f) => ({ ...Wd, bell: 1, shopDoor: M.smooth(ramp(f, 973, 995)) * (1 - M.smooth(ramp(f, 1040, 1070))) }),
    cam: [{ u: 0, pos: [0.6, 1.5, -0.6], look: [2.4, 1.3, 2.6], fov: 42 }, { u: 1, pos: [0.7, 1.48, -0.4], look: [2.4, 1.3, 2.4], fov: 40 }],
    actors: (lf, f) => { const t = M.smooth(ramp(f, 1000, 1075)); return [ratih(f, lerp(2.45, 2.2, t), lerp(3.6, 1.7, t), { expr: 'worry', step: t > 0 && t < 1 ? lf / 22 : null, look: [-0.4, 0] })]; } },
  // 9 "Maaf, jaket saya ketinggalan."
  { f0: 1085, light: 'laundry', dof: { cinf: 6 }, world: () => ({ ...Wd }),
    cam: [{ u: 0, pos: [1.45, 1.45, 2.75], look: [1.45, 1.1, 0.55], fov: 44 }, { u: 1, pos: [1.45, 1.43, 2.6], look: [1.45, 1.1, 0.55], fov: 43 }],
    actors: (lf, f) => [ratih(f, 1.75, 0.9, { expr: 'smile', R: 'point', look: [-0.6, 0.2], talk: talk(f, [[1086, 1140]]) }), iqbal(f, 1.15, 0.2, { expr: 'worry', R: 'hold', propR: jacketHand(1), look: [0.6, 0] })] },
  // 10 she puts it on: the colour flows back; her eyes wet
  { f0: 1155, lift: 0.1, light: 'laundry', dof: { cinf: 7 }, world: () => ({ ...Wd }),
    cam: [{ u: 0, pos: [2.0, 1.45, 2.6], look: [1.75, 1.2, 0.8], fov: 38 }, { u: 1, pos: [1.98, 1.43, 2.45], look: [1.75, 1.22, 0.8], fov: 37 }],
    actors: (lf, f) => { const on = f >= 1180; const t = q(M.smooth(ramp(f, 1206, 1242)), 2); return [on ? ratihJ(f, 1.75, 0.8, t, { expr: f > 1260 ? 'sad' : 'neutral', look: [0, 0.3], L: f < 1205 ? 'cross' : 'hang' }) : ratih(f, 1.75, 0.8, { R: 'hold', propR: jacketHand(1), look: [0, 0.3] })]; },
    hud: (lf, f) => [hudText(f, 'WARNANYA\nKEMBALI', 1210, 1300, 0.82, { size: 115, col: '#ffd23a' })] },
  // 11 "Iqbal? Kok aku ninggalin kamu?"
  { f0: 1300, lift: 0.18, light: 'laundry', dof: { cinf: 9 }, world: () => ({ ...Wd }),
    cam: [{ u: 0, pos: [1.25, 1.48, 2.0], look: [1.75, 1.37, 0.8], fov: 34 }, { u: 1, pos: [1.3, 1.48, 1.85], look: [1.75, 1.38, 0.8], fov: 33 }],
    actors: (lf, f) => [ratihJ(f, 1.75, 0.8, 1, { expr: f < 1340 ? 'shock' : 'sad', look: [-0.3, 0], talk: talk(f, [[1311, 1325], [1344, 1390]]) })],
    hud: (lf, f) => [hudText(f, 'IQBAL?', 1312, 1400, 0.8, { size: 140 })] },
  // 12 I hug her. Relief.
  { f0: 1400, light: 'laundry', dof: { cinf: 4 }, world: () => ({ ...Wd }),
    cam: [{ u: 0, pos: [1.6, 1.5, 3.0], look: [1.55, 1.15, 0.8], fov: 40 }, { u: 1, pos: [1.6, 1.48, 2.8], look: [1.55, 1.15, 0.8], fov: 38 }],
    actors: (lf, f) => { const t = M.smooth(ramp(lf, 0, 16)); return [ratihJ(f, 1.75, 0.8, 1, { expr: 'smile', L: 'reach', R: 'reach', blink: 1 }), iqbal(f, lerp(1.05, 1.42, t), lerp(0.75, 0.86, t), { expr: 'smile', L: 'reach', R: 'reach', blink: 1 })]; } },
  // 13 then she turns to the empty waiting chair
  { f0: 1480, light: 'laundryT', dof: { cinf: 5 }, world: () => ({ ...Wd, shopDoor: 0 }),
    cam: [{ u: 0, pos: [0.4, 1.2, 0.6], look: [1.25, 0.6, 2.45], fov: 38 }, { u: 1, pos: [0.45, 1.15, 0.8], look: [1.25, 0.6, 2.45], fov: 36 }] },
  // 14 "Bapak mana? Tadi kan kita bertiga."
  { f0: 1555, light: 'laundry', dof: { cinf: 4 }, world: () => ({ ...Wd }),
    cam: [{ u: 0, pos: [3.3, 1.45, 0.0], look: [1.6, 1.0, 1.6], fov: 44 }, { u: 1, pos: [3.2, 1.43, 0.1], look: [1.6, 1.0, 1.6], fov: 42 }],
    actors: (lf, f) => [ratihJ(f, 2.1, 1.1, 1, { expr: 'smile', R: f > 1600 ? 'point' : 'hang', look: [-0.3, 0.2], talk: talk(f, [[1561, 1595], [1612, 1651]]) })],
    hud: (lf, f) => [hudText(f, 'KITA BERTIGA?', 1614, 1660, 0.8, { size: 120 })] },
  // 15 the flannel shirt I washed too, faded grey... "Bapak?"
  { f0: 1660, light: 'laundryT', dof: { cinf: 12 }, world: () => ({ ...Wd, basket: 1, flan: 1 }),
    cam: [{ u: 0, pos: [2.3, 1.55, 1.05], look: [2.3, 0.95, 0.2], fov: 34 }, { u: 1, pos: [2.3, 1.45, 0.85], look: [2.3, 0.95, 0.2], fov: 32 }],
    hud: (lf, f) => [hudCard(f, 'fl', (g, dw) => flannel(g, dw, 1), 1672, 1742, 0, 0.0, 1.2, 1.0), hudText(f, 'PUDAR', 1690, 1742, 0.8, { size: 130, col: '#ffffff' })] },
  { f0: 1742, lift: 0.18, light: 'laundryT', dof: { cinf: 10 }, world: () => ({ ...Wd, basket: 1, flan: 1 }),
    cam: [{ u: 0, pos: [1.6, 1.48, 1.1], look: [1.1, 1.36, -0.4], fov: 34 }, { u: 1, pos: [1.58, 1.48, 1.0], look: [1.1, 1.37, -0.4], fov: 33 }],
    actors: (lf, f) => [iqbal(f, 1.1, -0.4, { expr: 'neutral', look: [0.3, 0] }, { tint: '#eae6ee' })],
    hud: (lf, f) => [hudText(f, 'BAPAK?', 1748, 1778, 0.8, { size: 140 })] },
  // 16 question: Iqbal and the empty chair
  { f0: 1778, light: 'laundryT', dof: { cinf: 3 }, world: () => ({ ...Wd, basket: 1, flan: 1 }),
    cam: [{ u: 0, pos: [-0.6, 1.5, -0.6], look: [1.0, 0.9, 1.8], fov: 44 }, { u: 1, pos: [-0.5, 1.48, -0.4], look: [1.0, 0.9, 1.8], fov: 42 }],
    actors: (lf, f) => [iqbal(f, 0.55, 1.2, { expr: 'worry', look: [0.6, 0.3] })],
    hud: (lf, f) => [hudText(f, 'TANYA ATAU\nPURA-PURA?', 1785, 1874, 0.8, { size: 120 })] },
  // 17 end card
  { f0: 1874, light: 'laundry', dof: { cinf: 0 }, world: () => ({ ...Wd, basket: 1, flan: 1 }),
    cam: [{ u: 0, pos: [-3.0, 2.0, 2.4], look: [1.4, 1.0, 0.4], fov: 52 }, { u: 1, pos: [-2.8, 1.95, 2.2], look: [1.4, 1.0, 0.4], fov: 50 }],
    actors: (lf, f) => [iqbal(f, 0.55, 1.2, { expr: 'worry', look: [0.6, 0.3] }), ratihJ(f, 2.1, 1.1, 1, { expr: 'smile', look: [-0.4, 0] })],
    hud: (lf, f) => [hudCard(f, 'logo', (g, dw) => logo(g, dw, 'TAMAT'), 1876, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
