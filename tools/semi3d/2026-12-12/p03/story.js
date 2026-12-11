// Darahmu Tidak Pernah Biru (41.60 s, 1248 f). World: world_suara.js (kamar remaja siang). Tokoh remaja generik Rio (rambut ikal, kaus kuning).
import { build, ch, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { wrist, veinInside, lungs, sun, skinCut, noble } from './props_darah.js';
import { twoChoices } from './props_ojol.js';
const TOTAL = 1248;
LIGHTS.siang = { sky: '#fff4e0', ground: '#a08a70', hemi: 1.25, sun: '#fff0d8', sunI: 0.5, az: 70, el: 55, fog: '#e8dcc8', fogNear: 25, fogFar: 80, skyTop: '#7ab0e8', skyHor: '#e8f0f8', sat: 1.06, vig: 0.24 };
LIGHTS.siangT = { ...LIGHTS.siang, hemi: 1.0, sat: 0.95, vig: 0.4 };
const rio = (f, ps = {}, o = {}) => ch('rio', f, 0.3, 0, 0.3, { expr: 'neutral', ...ps }, { s: 0.74, seed: 6, ...o });
const WK = { zone: 'kamar' };
const PHs = (f) => q((f / 30) % 20, 1);
const CU = [{ u: 0, pos: [0.3, 1.35, 2.5], look: [0.3, 1.2, 0.3], fov: 36 }, { u: 1, pos: [0.3, 1.35, 2.3], look: [0.3, 1.2, 0.3], fov: 35 }];
const MED = [{ u: 0, pos: [0.6, 1.5, 2.9], look: [0.3, 1.0, 0.2], fov: 46 }, { u: 1, pos: [0.55, 1.48, 2.75], look: [0.3, 1.0, 0.2], fov: 45 }];
const panel = (fn) => (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = '#fffaf0'; g.fill(); g.lineWidth = 10; g.strokeStyle = '#2a2030'; g.stroke(); g.save(); g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip(); fn(g, dw); g.restore(); };
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, o.panel ? panel(fn) : fn, t0, o.t1 || 0, 0, o.y ?? 0.18, o.s || 1.02, 1.0, { noPop: o.noPop });
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const shots = [
  // 1 hook: wrist with blue-looking veins, big red cross over "DARAH BIRU"
  { f0: 0, light: 'siangT', dof: { cinf: 12 }, world: () => WK, cam: CU,
    actors: (lf, f) => [rio(f, { expr: 'skeptic', look: [0.2, 0.7], L: 'hold' })],
    hud: (lf, f) => [D(f, 'w', (g, dw) => wrist(g, dw, { label: 'DARAH BIRU', cross: 1 }), 0, { panel: 1, noPop: true, s: 1.02 + 0.06 * ramp(f, 0, 147) }),
      hudText(f, 'TIDAK PERNAH', 20, 71, 0.9, { size: 110, col: '#ffffff' }), hudText(f, 'BAHKAN DI URAT', 76, 147, 0.9, { size: 100, col: '#ffffff' })] },
  // 2 "Coba lihat pergelangan tanganmu." Rio turns his hand over and looks
  { f0: 147, light: 'siang', dof: { cinf: 8 }, world: () => WK, cam: CU,
    actors: (lf, f) => [rio(f, { expr: f < 170 ? 'neutral' : 'skeptic', look: [0.3, 0.8], L: f < 165 ? 'hang' : 'hold', headTilt: 6 })],
    hud: (lf, f) => [hudText(f, 'LIHAT\nPERGELANGANMU', 150, 196, 0.86, { size: 90, col: '#ffe81a' })] },
  // 3 "Garis kebiruan itu vena."
  { f0: 196, light: 'siangT', dof: { cinf: 12 }, world: () => WK, cam: CU,
    actors: (lf, f) => [rio(f, { expr: 'skeptic', look: [0.3, 0.8], L: 'hold' })],
    hud: (lf, f) => [D(f, 'wv' + er(f, 200, 222), (g, dw) => wrist(g, dw, { vena: er(f, 200, 222) }), 197, { panel: 1 })] },
  // 4 inside the vein: dark red, not blue
  { f0: 253, light: 'siangT', dof: { cinf: 14 }, world: () => WK, cam: CU,
    actors: (lf, f) => [rio(f, { expr: 'shock', look: [0.3, 0.6], L: 'hold' })],
    hud: (lf, f) => [D(f, 'vi' + PHs(f), (g, dw) => veinInside(g, dw, PHs(f)), 254, { panel: 1 }), hudText(f, 'TANPA OKSIGEN', 262, 307, 0.86, { size: 95, col: '#ffffff' }),
      hudText(f, 'MERAH GELAP', 307, 349, 0.86, { size: 120, col: '#ff6a6a' }), hudText(f, 'BUKAN BIRU', 349, 379, 0.86, { size: 120, col: '#ffffff' })] },
  // 5 from the lungs: bright red
  { f0: 379, light: 'siangT', dof: { cinf: 14 }, world: () => WK, cam: CU,
    actors: (lf, f) => [rio(f, { expr: 'smile', look: [0.3, 0.6] })],
    hud: (lf, f) => [D(f, 'lu' + PHs(f), (g, dw) => lungs(g, dw, PHs(f)), 380, { panel: 1 }), hudText(f, 'MERAH TERANG', 420, 462, 0.88, { size: 115, col: '#ff3a3a' })] },
  // 6 "Lalu kenapa terlihat biru?" scratches head
  { f0: 462, light: 'siang', dof: { cinf: 0 }, world: () => WK, cam: MED,
    actors: (lf, f) => [rio(f, { expr: 'skeptic', look: [0.4, -0.3], L: 'head', headTilt: 8 })],
    hud: (lf, f) => [hudText(f, 'KENAPA BIRU?', 466, 514, 0.84, { size: 110, col: '#7aa8ff' })] },
  // 7 "Karena cahaya." sun with rainbow rays
  { f0: 514, light: 'siangT', dof: { cinf: 12 }, world: () => WK, cam: MED,
    actors: (lf, f) => [rio(f, { expr: 'grin', look: [0.4, -0.3], L: 'point' })],
    hud: (lf, f) => [D(f, 'sun' + PHs(f), (g, dw) => sun(g, dw, PHs(f)), 515, { panel: 1 }), hudText(f, 'KARENA CAHAYA', 518, 556, 0.88, { size: 105, col: '#ffe81a' })] },
  // 8 red light goes deep, absorbed in the vein
  { f0: 556, light: 'siangT', dof: { cinf: 14 }, world: () => WK, cam: CU,
    actors: (lf, f) => [rio(f, { expr: 'neutral', look: [0.3, 0.6] })],
    hud: (lf, f) => [D(f, 'sr' + er(f, 562, 650) + PHs(f), (g, dw) => skinCut(g, dw, 'red', er(f, 562, 650), PHs(f)), 557), hudText(f, 'MERAH: DISERAP', 640, 682, 0.9, { size: 95, col: '#ff5a4a' })] },
  // 9 blue light shallow, bounced back
  { f0: 682, light: 'siangT', dof: { cinf: 14 }, world: () => WK, cam: CU,
    actors: (lf, f) => [rio(f, { expr: 'neutral', look: [0.3, 0.6] })],
    hud: (lf, f) => [D(f, 'sb' + er(f, 690, 800) + PHs(f), (g, dw) => skinCut(g, dw, 'blue', er(f, 690, 800), PHs(f)), 682, { noPop: true }), hudText(f, 'BIRU: MEMANTUL', 760, 834, 0.9, { size: 95, col: '#7aa8ff' })] },
  // 10 more blue reaches your eye
  { f0: 834, light: 'siangT', dof: { cinf: 14 }, world: () => WK, cam: CU,
    actors: (lf, f) => [rio(f, { expr: 'shock', look: [0.3, 0.2] })],
    hud: (lf, f) => [D(f, 'se' + er(f, 840, 905) + PHs(f), (g, dw) => skinCut(g, dw, 'eye', er(f, 840, 905), PHs(f)), 834, { noPop: true }), hudText(f, 'LEBIH BANYAK BIRU', 870, 941, 0.9, { size: 85, col: '#7aa8ff' })] },
  // 11 "berdarah biru": pale noble, scroll "sangre azul"
  { f0: 941, light: 'siangT', dof: { cinf: 14 }, world: () => WK, cam: MED,
    actors: (lf, f) => [rio(f, { expr: 'grin', look: [0.3, 0.2] })],
    hud: (lf, f) => [D(f, 'nb' + er(f, 1030, 1052), (g, dw) => noble(g, dw, er(f, 1030, 1052)), 943), hudText(f, 'BERDARAH BIRU', 946, 1027, 0.9, { size: 95, col: '#ffe81a' }),
      hudText(f, 'BANGSAWAN SPANYOL', 1030, 1132, 0.9, { size: 85, col: '#ffffff' })] },
  // 12 question: believed or knew?
  { f0: 1132, light: 'siang', dof: { cinf: 4 }, world: () => WK, cam: MED,
    actors: (lf, f) => [rio(f, { expr: 'skeptic', look: [0.3, 0.8], L: 'hold' })],
    hud: (lf, f) => [hudCard(f, 'ch2', (g, dw) => twoChoices(g, dw, 'PERCAYA', 'SUDAH TAHU', '#3a7ae8', '#17a55a'), 1134, 1227, 0, 0.42, 0.62, 1.0)] },
  // 13 end: wrist again + logo
  { f0: 1227, light: 'siangT', dof: { cinf: 12 }, world: () => WK, cam: CU,
    actors: (lf, f) => [rio(f, { expr: 'smile', look: [0.3, 0.8], L: 'hold' })],
    hud: (lf, f) => [D(f, 'wend', (g, dw) => wrist(g, dw, {}), 1227, { panel: 1, noPop: true, y: 0.0 }), hudCard(f, 'logo', (g, dw) => logo(g, dw), 1228, 0, 0, 0.62, 0.5, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
