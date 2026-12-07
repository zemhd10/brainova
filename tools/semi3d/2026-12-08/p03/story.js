// Mesin Nomor Empat – Part 1 (58.19 s, 1746 f). World: world_laundry.js (LOCKED for part 1-2)
import { build, ch, card, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo, rings } from './props_bv.js';
import { toteHand, phoneHand, jacketHand, sticker, timerCard, porthole, phoneCard } from './props_laundry.js';
const TOTAL = 1746;
LIGHTS.laundry = { sky: '#fff0d0', ground: '#a08a68', hemi: 1.2, sun: '#ffe2a8', sunI: 0.4, az: 50, el: 70, fog: '#3a3448', fogNear: 18, fogFar: 70, skyTop: '#070a1e', skyHor: '#1e2444', stars: 0, sat: 1.06, vig: 0.3, gain: '#fff6e8' };
LIGHTS.laundryT = { ...LIGHTS.laundry, hemi: 0.95, sat: 0.95, vig: 0.42, gain: '#f4ecf0' };
LIGHTS.kilas = { ...LIGHTS.laundry, hemi: 1.4, sat: 1.12, vig: 0.24, gain: '#fff0d8', lift: '#100800' };
const M4 = [0.4, 0, -2.35], IQ = [0.95, 0, -1.6], RT = [2.15, 0, 0.8];
const iqbal = (f, x, z, ps = {}, o = {}) => ch('iqbal', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.74, seed: 5, ...o });
const ratih = (f, x, z, ps = {}, o = {}) => ch('ratih', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.73, seed: 7, ...o });
const talk = (f, spans) => spans.some(([a, b]) => f > a && f < b);
// timer 35:00 at f686 -> 05:00 at f1547, minutes only
const timerAt = (f) => { const m = f < 686 ? 35 : f >= 1547 ? 5 : Math.round(lerp(35, 5, (f - 686) / (1547 - 686))); return String(m).padStart(2, '0') + ':00'; };
const Wf = (f, x = {}) => ({ timer: timerAt(f), spin: 1, drumClothes: 1, ...x });
const shots = [
  // 1 hook: Mbak Ratih looks at me like a stranger, machine 4 spinning behind her
  { f0: 0, lift: 0.18, light: 'laundryT', dof: { cinf: 9 }, world: (lf, f) => Wf(f),
    cam: [{ u: 0, pos: [1.7, 1.5, 2.2], look: [1.3, 1.35, -0.2], fov: 36 }, { u: 1, pos: [1.68, 1.5, 2.0], look: [1.3, 1.36, -0.2], fov: 35 }],
    actors: (lf, f) => [ratih(f, 1.3, -0.2, { expr: f < 70 ? 'neutral' : 'smile', look: [0.3, 0], talk: talk(f, [[70, 108]]), headTilt: 5 })],
    hud: (lf, f) => [hudText(f, 'MAS SIAPA?', 74, 140, 0.76, { size: 130 })] },
  // 2 flashback: half an hour ago, laughing while sorting laundry
  { f0: 140, flash: true, light: 'kilas', dof: { cinf: 4 }, world: () => ({ timer: '--:--', spin: 0, drumClothes: 0 }),
    cam: [{ u: 0, pos: [2.62, 1.6, 2.85], look: [2.62, 1.1, 0.7], fov: 50 }, { u: 1, pos: [2.6, 1.55, 2.7], look: [2.62, 1.1, 0.7], fov: 48 }],
    actors: (lf, f) => { return [ratih(f, 2.3, 0.85, { expr: 'laugh', R: 'reach', look: [0.6, 0], headTilt: 4 * Math.sin(lf * 0.14) }), iqbal(f, 2.95, 0.85, { expr: 'grin', L: 'reach', look: [-0.6, 0] })]; },
    hud: (lf, f) => [hudText(f, '30 MENIT LALU', 146, 245, 0.8, { size: 115, col: '#ffffff' })] },
  // 3a I load our laundry into machine 4 (jacket mustard + green flannel visible in the tote)
  { f0: 245, light: 'laundry', dof: { cinf: 5 }, world: (lf, f) => ({ timer: '35:00', spin: 0, drumClothes: f >= 330 ? 1 : 0, door4: 1 }),
    cam: [{ u: 0, pos: [1.9, 1.3, 0.2], look: [0.5, 0.75, -2.1], fov: 40 }, { u: 1, pos: [1.75, 1.25, 0.0], look: [0.5, 0.72, -2.1], fov: 38 }],
    actors: (lf, f) => [iqbal(f, IQ[0], IQ[2], { expr: f > 329 ? 'smile' : 'neutral', R: f < 330 ? 'hold' : 'reach', propR: f < 330 ? toteHand : jacketHand(0), look: [-0.5, 0.4] })],
    hud: (lf, f) => [hudText(f, 'MESIN 4', 258, 390, 0.8, { size: 130 })] },
  // 3b door closed; then I read the yellow sticker on the door
  { f0: 390, light: 'laundry', dof: { cinf: 8 }, world: (lf, f) => ({ timer: '35:00', spin: 0, drumClothes: 1, door4: 1 - M.smooth(ramp(lf, 0, 14)) }),
    cam: [{ u: 0, pos: [1.25, 1.2, -0.9], look: [0.6, 0.62, -2.3], fov: 36 }, { u: 1, pos: [1.1, 1.0, -1.15], look: [0.6, 0.58, -2.33], fov: 32 }],
    actors: (lf, f) => [iqbal(f, 1.75, -1.55, { expr: f > 440 ? 'worry' : 'neutral', look: [-0.6, 0.6] })] },
  // 4 sticker close-up, lines appear with the VO
  { f0: 478, light: 'laundryT', dof: { cinf: 12 }, world: () => ({ timer: '35:00', spin: 0, drumClothes: 1 }),
    cam: [{ u: 0, pos: [0.6, 0.8, -1.5], look: [0.55, 0.55, -2.33], fov: 34 }, { u: 1, pos: [0.6, 0.78, -1.6], look: [0.55, 0.55, -2.33], fov: 33 }],
    hud: (lf, f) => { const k = f >= 616 ? 1 : f >= 546 ? 0.67 : 0.34; return [hudCard(f, 'stk' + k, (g, dw) => sticker(g, dw, k), 482, 0, 0, 0.12, 1.1, 0.85)]; } },
  // 5 timer 35:00
  { f0: 680, light: 'laundry', dof: { cinf: 10 }, world: (lf, f) => Wf(f),
    cam: [{ u: 0, pos: [0.34, 0.95, -1.45], look: [0.33, 0.84, -2.36], fov: 32 }, { u: 1, pos: [0.34, 0.93, -1.6], look: [0.33, 0.84, -2.36], fov: 31 }],
    hud: (lf, f) => [hudText(f, '35:00', 690, 0, 0.72, { size: 160, col: '#5aff8a', lh: 0.17 })] },
  // 6 every spin, Mbak Ratih gets more confused: she forgets our cat's name
  { f0: 745, light: 'laundry', dof: { cinf: 6 }, world: (lf, f) => Wf(f),
    cam: [{ u: 0, pos: [3.3, 1.45, 2.3], look: [RT[0] + 0.3, 1.25, RT[2]], fov: 40 }, { u: 1, pos: [3.15, 1.43, 2.15], look: [RT[0] + 0.3, 1.27, RT[2]], fov: 38 }],
    actors: (lf, f) => [ratih(f, RT[0], RT[2], { expr: f < 800 ? 'worry' : 'skeptic', L: 'head', R: 'phone', phone: true, look: [0.3, 0.5] })],
    hud: (lf, f) => [f >= 800 ? hudCard(f, 'cat', (g, dw) => phoneCard(g, dw, 'cat', 1), 800, 880, 0.3, 0.1, 0.8, 0.65) : null] },
  // 7 "Lalu nama Bapak." her face, losing it
  { f0: 880, lift: 0.18, light: 'laundryT', dof: { cinf: 9 }, world: (lf, f) => Wf(f),
    cam: [{ u: 0, pos: [2.9, 1.45, 2.0], look: [RT[0], 1.35, RT[2]], fov: 34 }, { u: 1, pos: [2.82, 1.45, 1.9], look: [RT[0], 1.36, RT[2]], fov: 33 }],
    actors: (lf, f) => [ratih(f, RT[0], RT[2], { expr: 'sad', L: 'chin', look: [-0.2, 0.3] })] },
  // 8 "Lalu namaku." she stares at me, empty
  { f0: 930, lift: 0.18, light: 'laundryT', dof: { cinf: 10 }, world: (lf, f) => Wf(f),
    cam: [{ u: 0, pos: [1.75, 1.45, 1.75], look: [RT[0], 1.36, RT[2]], fov: 33 }, { u: 1, pos: [1.78, 1.45, 1.65], look: [RT[0], 1.37, RT[2]], fov: 32 }],
    actors: (lf, f) => [ratih(f, RT[0], RT[2], { expr: 'neutral', look: [-0.4, 0] }, { tint: '#eae6ee' })] },
  // 9 I press stop. It doesn't stop. I pull the door. Locked.
  { f0: 1005, light: 'laundryT', dof: { cinf: 5 }, world: (lf, f) => Wf(f, { stop: f > 1009 && f < 1070 ? ((f - 1009) % 20 < 10 ? 1 : 0) : 0 }),
    cam: [{ u: 0, pos: [2.0, 1.35, -0.4], look: [0.7, 0.8, -2.1], fov: 40 }, { u: 1, pos: [1.85, 1.3, -0.6], look: [0.7, 0.8, -2.1], fov: 38 }],
    actors: (lf, f) => [iqbal(f, IQ[0] - 0.05, IQ[2], { expr: f < 1088 ? 'worry' : 'scared', R: f < 1088 ? 'point' : 'reach', L: f > 1088 ? 'reach' : 'hang', look: [-0.6, 0.5], sweat: f > 1088 })],
    hud: (lf, f) => [hudText(f, 'TERKUNCI', 1135, 0, 0.8, { size: 140 })] },
  // 10 behind the glass: the jacket spins and slowly fades to white
  { f0: 1180, light: 'laundryT', dof: { cinf: 14 }, world: (lf, f) => Wf(f, { jacket: M.smooth(ramp(f, 1216, 1316)) }),
    cam: [{ u: 0, pos: [0.42, 0.62, -1.6], look: [0.4, 0.45, -2.35], fov: 36 }, { u: 1, pos: [0.42, 0.6, -1.7], look: [0.4, 0.45, -2.35], fov: 35 }],
    hud: (lf, f) => { const t = q(M.smooth(ramp(f, 1216, 1316)), 2); const a = q(-(f % 90) / 90 * Math.PI * 2, 2); return [hudCard(f, 'ph' + a + t, (g, dw) => porthole(g, dw, a, t, { sticker: true }), 1182, 0, 0, 0.1, 1.15, 1)]; } },
  // 11 Mbak Ratih stands and takes her bag
  { f0: 1345, light: 'laundry', dof: { cinf: 0 }, world: (lf, f) => Wf(f),
    cam: [{ u: 0, pos: [-1.6, 1.7, 1.6], look: [1.8, 1.1, 1.0], fov: 44 }, { u: 1, pos: [-1.4, 1.65, 1.45], look: [1.8, 1.1, 1.1], fov: 42 }],
    actors: (lf, f) => { const t = M.smooth(ramp(lf, 45, 85)); return [ratih(f, lerp(RT[0], 2.25, t), lerp(RT[2], 1.9, t), { expr: 'neutral', step: t > 0 && t < 1 ? lf / 18 : null, R: 'hold', look: [0.4, 0] }),
      iqbal(f, IQ[0] - 0.2, -1.2, { expr: 'scared', look: [0.6, 0] })]; } },
  // 12 at the door: "Saya pulang dulu, Mas. Permisi." the bell chimes
  { f0: 1430, lift: 0.12, light: 'laundry', dof: { cinf: 6 }, world: (lf, f) => Wf(f, { shopDoor: M.smooth(ramp(f, 1488, 1505)), bell: f > 1488 ? 1 : 0 }),
    cam: [{ u: 0, pos: [1.0, 1.45, 0.5], look: [2.3, 1.3, 2.4], fov: 38 }, { u: 1, pos: [1.05, 1.43, 0.65], look: [2.3, 1.3, 2.4], fov: 37 }],
    actors: (lf, f) => [ratih(f, 2.3, 2.4, { expr: 'smile', look: [-0.5, 0], talk: talk(f, [[1436, 1465], [1473, 1487]]), headTilt: f > 1474 ? 8 : 0 })] },
  // 13 timer 05:00
  { f0: 1515, light: 'laundryT', dof: { cinf: 10 }, world: (lf, f) => Wf(f),
    cam: [{ u: 0, pos: [0.34, 0.95, -1.45], look: [0.33, 0.84, -2.36], fov: 32 }, { u: 1, pos: [0.34, 0.93, -1.6], look: [0.33, 0.84, -2.36], fov: 31 }],
    hud: (lf, f) => [hudText(f, '05:00', 1548, 0, 0.72, { size: 160, col: '#5aff8a', lh: 0.17 })] },
  // 14 question: Iqbal between the door and machine 4
  { f0: 1580, lift: 0.12, light: 'laundryT', dof: { cinf: 4 }, world: (lf, f) => Wf(f, { shopDoor: 0.6 }),
    cam: [{ u: 0, pos: [-1.8, 1.5, 1.2], look: [1.2, 1.2, 0.2], fov: 42 }, { u: 1, pos: [-1.65, 1.48, 1.1], look: [1.2, 1.2, 0.2], fov: 41 }],
    actors: (lf, f) => [iqbal(f, 1.2, 0.2, { expr: 'scared', look: [M.smooth(ramp(lf, 0, 40)) * 1.4 - 0.7, 0] })],
    hud: (lf, f) => [hudText(f, 'KEJAR ATAU\nTUNGGU?', 1588, 1672, 0.78, { size: 120 })] },
  // 15 end card
  { f0: 1672, light: 'laundry', dof: { cinf: 0 }, world: (lf, f) => Wf(f, { shopDoor: 0.6 }),
    cam: [{ u: 0, pos: [-3.0, 2.0, 2.2], look: [1.0, 1.0, -0.8], fov: 50 }, { u: 1, pos: [-2.8, 1.95, 2.0], look: [1.0, 1.0, -0.8], fov: 48 }],
    actors: (lf, f) => [iqbal(f, 1.2, 0.2, { expr: 'scared', look: [0.6, 0] })],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1674, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
