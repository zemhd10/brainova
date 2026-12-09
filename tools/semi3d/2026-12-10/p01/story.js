// Jangan Matikan Komputer Anda – Part 1 (55.79 s, 1674 f). World: world_kantor.js (LOCKED for part 1-2)
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { screenCard, chatPhone, evacMap, coffeeHand, phoneHandC } from './props_kompu.js';
import { CAST, OL, fillStroke } from './chars.js';
const TOTAL = 1674;
LIGHTS.kantor = { sky: '#5a78c8', ground: '#1a1c2a', hemi: 0.7, sun: '#8aa4ff', sunI: 0.3, az: 120, el: 60, fog: '#0c1224', fogNear: 22, fogFar: 110, skyTop: '#03050d', skyHor: '#141c3a', stars: 0.6, sat: 1.02, vig: 0.36 };
LIGHTS.kantorT = { ...LIGHTS.kantor, hemi: 0.55, sat: 0.94, vig: 0.46, gain: '#dfe6ff' };
LIGHTS.koridor = { ...LIGHTS.kantor, sky: '#8a9ac8', hemi: 0.8, fogNear: 14, fogFar: 60 };
LIGHTS.lobi = { sky: '#ffe8c8', ground: '#4a4038', hemi: 0.8, sun: '#ffe0b0', sunI: 0.3, az: 60, el: 60, fog: '#1a1820', fogNear: 18, fogFar: 60, skyTop: '#05060c', skyHor: '#141826', stars: 0.5, sat: 0.9, vig: 0.42, gain: '#fff0dc' };
const GX = 2.55, GZ = 0.25; // Gendis standing spot in the aisle next to her desk
const NB = { ...CAST.gendis, bag: null };
const gendis = (f, x, z, ps = {}, o = {}) => { const c = ch('gendis', f, x, 0, z, { expr: 'worry', ...ps }, { s: 0.74, seed: 4, ...o, spec: o.nobag ? NB : undefined }); if (o.nobag) c.key += 'nb'; return c; };
const harun = (f, ps = {}, o = {}) => ch('harun', f, -60, 0, -1.65, { expr: 'worry', ...ps }, { s: 0.78, seed: 9, ...o });
const talk = (f, spans) => spans.some(([a, b]) => f > a && f < b);
// update percent shown on every monitor
const pctAt = (f) => { if (f < 438) return 0; if (f < 470) return 1; if (f < 790) return Math.min(19, 1 + Math.floor((f - 470) / 18));
  if (f < 907) return Math.min(49, 20 + Math.floor((f - 800) / 4) * (f > 800 ? 1 : 0)); if (f < 1013) return Math.min(79, 50 + Math.max(0, Math.floor((f - 920) / 3)));
  if (f < 1454) return Math.min(96, 80 + Math.max(0, Math.floor((f - 1030) / 16))); return 97; };
const scrAt = (f) => (f < 1290 ? { mode: 'warn', pct: pctAt(f), ang: q(f * 0.07, 2) } : { mode: 'user', pct: pctAt(f), snooze: 0.3 });
const W0 = (f) => ({ zone: 'office', scr: scrAt(f), neon: 0, corrNeon: 0.6, lamp: 1 });
const walkTo = (f, f0, f1, a, b) => { const t = ramp(f, f0, f1); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
const stepPh = (f, f0, speed = 1.6, stride = 0.8) => q(((Math.max(0, f - f0) / 30) * speed / (2 * stride)) % 1, 2);
const bagDraw = (g, dw) => { g.beginPath(); g.roundRect(dw / 2 - 180, 520, 360, 300, 70); fillStroke(g, '#8a8e96', 10); g.beginPath(); g.roundRect(dw / 2 - 120, 650, 240, 130, 30); fillStroke(g, '#767a82', 8);
  g.strokeStyle = OL; g.lineWidth = 26; g.beginPath(); g.moveTo(dw / 2 - 100, 540); g.quadraticCurveTo(dw / 2, 400, dw / 2 + 100, 540); g.stroke(); g.strokeStyle = '#8a8e96'; g.lineWidth = 14; g.stroke(); };
const shots = [
  // 1 hook: rows of blue monitors, all at once
  { f0: 0, light: 'kantor', dof: { cinf: 5 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [-3.0, 1.22, 1.75], look: [-1.0, 1.04, -0.6], fov: 40 }, { u: 1, pos: [-2.85, 1.24, 1.55], look: [-0.9, 1.04, -0.6], fov: 38 }],
    hud: (lf, f) => [hudText(f, 'JANGAN\nMATIKAN', 8, 72, 0.7, { size: 125, col: '#ffffff' })] },
  // 2 wide: every monitor on floor 9
  { f0: 72, light: 'kantor', dof: { cinf: 0 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.4, 2.7, 4.6], look: [-1.2, 0.8, -2.6], fov: 52 }, { u: 1, pos: [3.0, 2.55, 4.3], look: [-1.2, 0.8, -2.6], fov: 50 }],
    hud: (lf, f) => [hudText(f, 'LANTAI 9', 95, 160, 0.72, { size: 120, col: '#ffffff' })] },
  // 3 "Bersamaan." low dolly along row 2
  { f0: 165, light: 'kantor', dof: { cinf: 4 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [-0.1, 1.3, 1.15], look: [-2.6, 1.0, -0.65], fov: 46 }, { u: 1, pos: [0.3, 1.3, 1.15], look: [-2.4, 1.0, -0.65], fov: 45 }] },
  // 4 wall clock 23.00
  { f0: 195, light: 'kantor', dof: { cinf: 6 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [-4.3, 2.0, -0.55], look: [-5.99, 2.2, -1.0], fov: 38 }, { u: 1, pos: [-4.45, 2.02, -0.6], look: [-5.99, 2.2, -1.0], fov: 37 }],
    hud: (lf, f) => [hudText(f, '23.00', 205, 240, 0.72, { size: 160, col: '#ffffff' })] },
  // 5 Gendis in the aisle, backpack + coffee
  { f0: 240, light: 'kantor', dof: { cinf: 7 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [2.95, 1.42, 3.3], look: [2.45, 1.18, 0.2], fov: 40 }, { u: 1, pos: [2.9, 1.42, 2.9], look: [2.45, 1.2, 0.2], fov: 39 }],
    actors: (lf, f) => [gendis(f, GX, GZ, { expr: f < 300 ? 'shock' : 'worry', look: [-0.4, 0], R: 'hold', propR: coffeeHand })],
    hud: (lf, f) => [hudText(f, 'GENDIS', 250, 288, 0.72, { size: 115, col: '#7cff9a' }), hudText(f, 'SENDIRIAN', 292, 330, 0.72, { size: 120, col: '#ffffff' })] },
  // 6 she didn't turn any on
  { f0: 330, light: 'kantor', dof: { cinf: 0 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [5.3, 2.6, 4.4], look: [0.8, 0.8, -1.4], fov: 46 }, { u: 1, pos: [5.1, 2.5, 4.1], look: [0.8, 0.8, -1.4], fov: 45 }],
    actors: (lf, f) => [gendis(f, GX, GZ, { expr: 'scared', look: [-0.6, -0.2], L: f > 345 ? 'shrug' : 'hang', R: f > 345 ? 'shrug' : 'hold', propR: f > 345 ? null : coffeeHand })] },
  // 7 CU her monitor: Memperbarui 1%
  { f0: 395, light: 'kantorT', dof: { cinf: 12 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.0, 1.5, 2.6], look: [-0.6, 1.0, -1.6], fov: 40 }, { u: 1, pos: [2.9, 1.5, 2.4], look: [-0.6, 1.0, -1.6], fov: 39 }],
    hud: (lf, f) => [hudCard(f, 'scr' + JSON.stringify(scrAt(f)), screenCard(scrAt(f)), 398, 0, 0, 0.18, 1.08 + lf * 0.0006, 1, { noPop: true }), hudText(f, '1%', 440, 470, 0.8, { size: 170, col: '#ffe81a' })] },
  // 8 phone buzzes
  { f0: 470, lift: 0.16, light: 'kantor', dof: { cinf: 10 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [2.95, 1.45, 1.95], look: [2.55, 1.35, 0.25], fov: 34 }, { u: 1, pos: [2.92, 1.45, 1.8], look: [2.55, 1.36, 0.25], fov: 33 }],
    actors: (lf, f) => [gendis(f, GX, GZ, { expr: 'worry', look: [0.3, 0.5], R: 'phone', propR: phoneHandC })],
    hud: (lf, f) => [hudCard(f, 'chat0', (g, dw) => chatPhone(g, dw, 0), 486, 0, 0.26, 0.42, 0.62, 1)] },
  // 9 Pak Harun at the lobby desk
  { f0: 520, lift: 0.1, light: 'lobi', dof: { cinf: 7 }, world: (lf, f) => ({ ...W0(f), zone: 'lobby', lobbyLit: 0.2 }),
    cam: [{ u: 0, pos: [-59.3, 1.45, 1.4], look: [-60, 1.5, -1.5], fov: 38 }, { u: 1, pos: [-59.35, 1.45, 1.2], look: [-60, 1.51, -1.5], fov: 37 }],
    actors: (lf, f) => [harun(f, { expr: 'worry', look: [0.2, 0.5], R: 'phone', propR: phoneHandC })],
    hud: (lf, f) => [hudText(f, 'PAK HARUN', 524, 550, 0.72, { size: 110, col: '#ffffff' })] },
  // 10 chat: "Mbak, jangan dimatikan. Tahun lalu ada yang cabut kabelnya."
  { f0: 550, lift: 0.16, light: 'kantorT', dof: { cinf: 12 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [2.9, 1.42, 1.5], look: [2.55, 1.38, 0.25], fov: 32 }, { u: 1, pos: [2.88, 1.42, 1.4], look: [2.55, 1.38, 0.25], fov: 31 }],
    actors: (lf, f) => [gendis(f, GX, GZ, { expr: f < 620 ? 'worry' : 'scared', look: [0.3, 0.5], R: 'phone', propR: phoneHandC })],
    hud: (lf, f) => [hudCard(f, 'chat' + (f < 618 ? 1 : 2), (g, dw) => chatPhone(g, dw, f < 618 ? 1 : 2), 552, 0, 0, 0.2, 1.1, 1), hudText(f, 'JANGAN\nDIMATIKAN', 580, 650, 0.82, { size: 95, col: '#ffe81a' })] },
  // 11 Pak Harun CU: "Orangnya ikut padam."
  { f0: 650, lift: 0.18, light: 'lobi', dof: { cinf: 10 }, lightMod: () => ({ vig: 0.55 }), world: (lf, f) => ({ ...W0(f), zone: 'lobby', lobbyLit: 0.2 }),
    cam: [{ u: 0, pos: [-59.7, 1.55, 0.2], look: [-60, 1.5, -1.65], fov: 32 }, { u: 1, pos: [-59.72, 1.55, 0.05], look: [-60, 1.5, -1.65], fov: 31 }],
    actors: (lf, f) => [harun(f, { expr: f < 676 ? 'worry' : 'scared', look: [0.1, 0], talk: talk(f, [[655, 667], [678, 706]]), sweat: f > 680 })],
    hud: (lf, f) => [hudCard(f, 'chat3', (g, dw) => chatPhone(g, dw, 3), 652, 0, 0.27, 0.45, 0.6, 1), hudText(f, 'IKUT PADAM', 680, 722, 0.82, { size: 120, col: '#ff5a4a' })] },
  // 12 she decides to go home: fast walk to the corridor
  { f0: 722, light: 'kantor', dof: { cinf: 0 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [0.6, 1.6, 4.4], look: [2.5, 1.0, 0.8], fov: 46 }, { u: 1, pos: [0.9, 1.6, 4.5], look: [3.7, 1.05, 4.2], fov: 46 }],
    actors: (lf, f) => { const [x, z] = walkTo(f, 726, 775, [GX, GZ + 0.2], [3.75, 4.3]); return [gendis(f, x, z, { expr: 'worry', look: [0.6, 0], L: 'cross', R: 'cross', step: stepPh(f, 726, 2.0) })]; } },
  // 13 20%: stair door becomes wall
  { f0: 775, light: 'koridor', dof: { cinf: 4 }, world: (lf, f) => ({ ...W0(f), stair: M.smooth(ramp(f, 838, 882)) }),
    cam: [{ u: 0, pos: [4.9, 1.6, 12.8], look: [2.8, 1.2, 9.0], fov: 44 }, { u: 1, pos: [4.85, 1.58, 12.4], look: [2.8, 1.18, 9.0], fov: 43 }],
    actors: (lf, f) => [gendis(f, 4.39, 11.25, { expr: f < 858 ? 'worry' : 'shock', look: [-0.6, 0], L: 'cross', R: f > 820 && f < 850 ? 'reach' : 'cross' })],
    hud: (lf, f) => [hudText(f, '20%', 790, 836, 0.76, { size: 190, col: '#ffe81a' })] },
  // 14 50%: lift buttons vanish
  { f0: 895, light: 'koridor', dof: { cinf: 4 }, world: (lf, f) => ({ ...W0(f), stair: 1, liftBtn: M.smooth(ramp(f, 950, 984)) }),
    cam: [{ u: 0, pos: [3.0, 1.5, 10.6], look: [5.0, 1.15, 12.9], fov: 46 }, { u: 1, pos: [3.05, 1.48, 10.8], look: [5.0, 1.15, 12.9], fov: 45 }],
    actors: (lf, f) => [gendis(f, 4.4, 11.65, { expr: f < 965 ? 'worry' : 'shock', look: [0.6, 0], R: f > 930 && f < 960 ? 'point' : 'cross', L: 'cross' })],
    hud: (lf, f) => [hudText(f, '50%', 907, 950, 0.76, { size: 190, col: '#ffe81a' })] },
  // 15 80%: evacuation map, exits erased one by one
  { f0: 1000, light: 'koridor', dof: { cinf: 9 }, world: (lf, f) => ({ ...W0(f), stair: 1, liftBtn: 1 }),
    cam: [{ u: 0, pos: [4.7, 1.55, 16.6], look: [2.9, 1.4, 15.4], fov: 40 }, { u: 1, pos: [4.6, 1.55, 16.4], look: [2.9, 1.4, 15.4], fov: 39 }],
    actors: (lf, f) => [gendis(f, 3.7, 16.3, { expr: 'scared', look: [-0.6, -0.2], L: 'cross', R: 'cross' })],
    hud: (lf, f) => { const ex = 3 - M.smooth(ramp(f, 1062, 1074)) - M.smooth(ramp(f, 1088, 1100)); const k = q(ex, 2);
      return [hudText(f, '80%', 1013, 1046, 0.76, { size: 190, col: '#ffe81a' }), hudCard(f, 'map' + k, (g, dw) => { g.save(); g.translate(20, 130); evacMap(g, dw - 40, (dw - 40) * 0.75, k, 1); g.restore(); }, 1046, 0, 0, 0.32, 0.9, 1.25)]; } },
  // 16 end of the corridor: EXIT sign blinking (slow pulse)
  { f0: 1125, light: 'koridor', dof: { cinf: 0 }, world: (lf, f) => ({ ...W0(f), stair: 1, liftBtn: 1, exitGlow: q(0.55 + 0.45 * Math.cos((f - 1125) * 0.15), 2) }),
    cam: [{ u: 0, pos: [4.0, 1.65, 14.2], look: [4.0, 1.55, 25], fov: 40 }, { u: 1, pos: [4.0, 1.62, 14.8], look: [4.0, 1.6, 25], fov: 38 }],
    actors: (lf, f) => [gendis(f, 3.35, 17.2, { back: true })] },
  // 17 Gendis runs (backpack slips off)
  { f0: 1195, light: 'koridor', dof: { cinf: 0 }, world: (lf, f) => ({ ...W0(f), stair: 1, liftBtn: 1 }),
    cam: [{ u: 0, pos: [4.35, 1.3, 23.0], look: [4.0, 1.1, 14], fov: 40 }, { u: 1, pos: [4.3, 1.28, 22.6], look: [4.0, 1.1, 14], fov: 40 }],
    actors: (lf, f) => { const z = 15.4 + 3.6 * ramp(f, 1200, 1240); const nb = f >= 1222;
      return [gendis(f, 4.1, z, { expr: 'scared', L: 'run', R: 'run', step: stepPh(f, 1200, 2.4, 1.0) }, { nobag: nb }), nb ? card('bag', bagDraw, 3.6, 0.02, 17.6, 0.36, { asp: 1 }) : null]; } },
  // 18 behind her, every monitor changes
  { f0: 1240, light: 'koridor', dof: { cinf: 0 }, world: (lf, f) => ({ ...W0(f), stair: 1, liftBtn: 1 }),
    cam: [{ u: 0, pos: [4.6, 2.15, 23.5], look: [3.9, 1.05, 2.0], fov: 24 }, { u: 1, pos: [4.55, 2.12, 23.1], look: [3.9, 1.05, 2.0], fov: 22 }],
    actors: (lf, f) => [gendis(f, 4.1, 20.6, { back: true }, { nobag: true }), card('bag', bagDraw, 3.6, 0.02, 17.6, 0.36, { asp: 1 })] },
  // 19 CU dialog: "Pengguna baru ditemukan: Gendis. Pasang sekarang?"
  { f0: 1325, light: 'kantorT', dof: { cinf: 12 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.0, 1.5, 2.6], look: [-0.6, 1.0, -1.6], fov: 40 }, { u: 1, pos: [2.9, 1.5, 2.4], look: [-0.6, 1.0, -1.6], fov: 39 }],
    hud: (lf, f) => [hudCard(f, 'scr' + JSON.stringify(scrAt(f)), screenCard(scrAt(f)), 1325, 0, 0, 0.16, 1.08 + lf * 0.0005, 1), hudText(f, 'PASANG\nSEKARANG?', 1414, 1440, 0.8, { size: 110, col: '#ffe81a' })] },
  // 20 97%: the EXIT sign starts to fade
  { f0: 1440, light: 'koridor', dof: { cinf: 0 }, world: (lf, f) => ({ ...W0(f), stair: 1, liftBtn: 1, exitGlow: q(1 - 0.75 * M.smooth(ramp(f, 1456, 1496)), 2) }),
    cam: [{ u: 0, pos: [4.0, 1.6, 17.4], look: [4.0, 1.7, 25], fov: 40 }, { u: 1, pos: [4.0, 1.6, 18.2], look: [4.0, 1.75, 25], fov: 38 }],
    actors: (lf, f) => [gendis(f, 3.4, 20.6, { back: true }, { nobag: true })],
    hud: (lf, f) => [hudText(f, '97%', 1454, 1500, 0.76, { size: 210, col: '#ff5a4a' })] },
  // 21 run to the last door, or pull the plug?
  { f0: 1500, lift: 0.14, light: 'koridor', dof: { cinf: 8 }, world: (lf, f) => ({ ...W0(f), stair: 1, liftBtn: 1, exitGlow: 0.25 }),
    cam: [{ u: 0, pos: [3.55, 1.5, 22.6], look: [4.25, 1.3, 20.2], fov: 36 }, { u: 1, pos: [3.6, 1.5, 22.3], look: [4.25, 1.3, 20.2], fov: 35 }],
    actors: (lf, f) => [gendis(f, 4.25, 20.2, { expr: 'scared', look: [f < 1550 ? -0.6 : 0.6, 0], L: 'cross', R: f < 1545 ? 'point' : 'cross', sweat: true }, { nobag: true })],
    hud: (lf, f) => [hudText(f, 'LARI\nATAU CABUT?', 1512, 1585, 0.76, { size: 115 })] },
  // 22 the plugs under her desk
  { f0: 1550, light: 'kantorT', dof: { cinf: 7 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [1.9, 0.4, 0.08], look: [1.6, 0.06, -0.62], fov: 50 }, { u: 1, pos: [1.88, 0.38, 0.02], look: [1.6, 0.06, -0.62], fov: 49 }] },
  // 23 end: monitors at 97% + logo
  { f0: 1585, light: 'kantor', dof: { cinf: 0 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.2, 2.5, 4.4], look: [-1.0, 0.9, -2.4], fov: 50 }, { u: 1, pos: [2.9, 2.4, 4.1], look: [-1.0, 0.9, -2.4], fov: 49 }],
    hud: (lf, f) => [hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1596, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
