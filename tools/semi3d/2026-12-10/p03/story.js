// Kretek Jari 50 Tahun (48.17 s, 1445 f). World: world_kretek.js. Donald Unger = generic old-doctor illustration (not a portrait).
import { build, ch, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { twoHands, xray, bonesRub, jointSection, bubbleWave, splitCard } from './props_kretek.js';
const TOTAL = 1445;
LIGHTS.study = { sky: '#fff0d8', ground: '#8a6a4a', hemi: 1.15, sun: '#ffe8c0', sunI: 0.6, az: 30, el: 55, fog: '#e8d8bc', fogNear: 20, fogFar: 60, skyTop: '#7ab0e8', skyHor: '#e8f0f8', sat: 1.06, vig: 0.26 };
LIGHTS.studyT = { ...LIGHTS.study, hemi: 0.95, sat: 0.92, vig: 0.42 };
LIGHTS.mri = { sky: '#f4f8ff', ground: '#8a98a8', hemi: 1.2, sun: '#ffffff', sunI: 0.5, az: 50, el: 65, fog: '#dce8f2', fogNear: 20, fogFar: 60, skyTop: '#c8d8e8', skyHor: '#e8f0f8', sat: 1.04, vig: 0.24 };
LIGHTS.stage = { sky: '#ffd8b8', ground: '#2a2030', hemi: 0.75, sun: '#fff0c8', sunI: 0.5, az: 90, el: 70, fog: '#140c18', fogNear: 10, fogFar: 40, skyTop: '#050308', skyHor: '#140c18', sat: 1.08, vig: 0.42 };
const unger = (f, x, z, ps = {}, o = {}) => ch('unger', f, x, o.y || 0, z, { expr: 'smile', ...ps }, { s: 0.74, seed: 6, ...o });
const nel = (f, x, z, ps = {}) => ch('peneliti', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.74, seed: 12 });
const talk = (f, spans) => spans.some(([a, b]) => f > a && f < b);
// crack pulses: short 10-frame bend + burst (no fast flicker)
const crack = (f, hits) => { for (const h of hits) { const d = f - h; if (d >= 0 && d < 14) return q(d < 5 ? d / 5 : 1 - (d - 5) / 9, 2); } return 0; };
const HITS = [8, 46, 84, 130, 176];
const WS = { zone: 'study', xray: 0 };
const BG = (pos, look, fov = 40) => [{ u: 0, pos, look, fov }, { u: 1, pos: [pos[0] * 0.98 + look[0] * 0.02, pos[1], pos[2] * 0.98 + look[2] * 0.02], look, fov: fov - 1 }];
const shots = [
  // 1 hook: left hand cracks, right hand still
  { f0: 0, light: 'studyT', dof: { cinf: 12 }, world: () => WS, cam: BG([0.2, 1.7, 0.6], [0.2, 0.8, -1.2], 44),
    hud: (lf, f) => { const k = crack(f, HITS); return [hudCard(f, 'h2' + k, (g, dw) => twoHands(g, dw, k), 0, 0, 0, 0.12, 1.1, 1, { noPop: true }), hudText(f, 'SETIAP HARI', 30, 96, 0.82, { size: 100, col: '#ffffff' })]; } },
  // 2 fifty years: counter
  { f0: 96, light: 'studyT', dof: { cinf: 12 }, world: () => WS, cam: BG([0.2, 1.7, 0.5], [0.2, 0.8, -1.2], 43),
    hud: (lf, f) => { const k = crack(f, HITS); const yr = Math.min(50, 1 + Math.floor(ramp(f, 100, 150) * 49));
      return [hudCard(f, 'h2' + k, (g, dw) => twoHands(g, dw, k), 96, 0, 0, 0.12, 1.1, 1, { noPop: true }), hudText(f, yr + ' TAHUN', 100, 160, 0.82, { size: 140, col: '#ffe81a' })]; } },
  // 3 the right hand never
  { f0: 160, light: 'studyT', dof: { cinf: 12 }, world: () => WS, cam: BG([0.2, 1.7, 0.45], [0.2, 0.8, -1.2], 42),
    hud: (lf, f) => { const k = crack(f, HITS); const r = q(M.smooth(ramp(f, 168, 185)), 2);
      return [hudCard(f, 'h2r' + k + r, (g, dw) => twoHands(g, dw, k, { ring: r }), 160, 0, 0, 0.12, 1.1, 1, { noPop: true }), hudText(f, 'TIDAK PERNAH', 175, 215, 0.82, { size: 100, col: '#7cff9a' })]; } },
  // 4 "Namanya Donald Unger." old doctor in his study raises his left hand
  { f0: 215, light: 'study', dof: { cinf: 6 }, world: () => WS,
    cam: [{ u: 0, pos: [1.3, 1.5, 2.6], look: [0.3, 1.15, 0.0], fov: 42 }, { u: 1, pos: [1.1, 1.5, 2.3], look: [0.3, 1.15, 0.0], fov: 40 }],
    actors: (lf, f) => [unger(f, 0.3, 0.0, { expr: 'smile', L: f > 228 ? 'up' : 'hang', talk: false })],
    hud: (lf, f) => [hudText(f, 'DONALD UNGER', 225, 270, 0.78, { size: 100, col: '#ffffff' })] },
  // 5 the warning everybody hears: arthritis?
  { f0: 270, lift: 0.16, light: 'study', dof: { cinf: 9 }, world: () => WS,
    cam: [{ u: 0, pos: [0.9, 1.5, 1.6], look: [0.3, 1.4, 0.0], fov: 34 }, { u: 1, pos: [0.85, 1.5, 1.45], look: [0.3, 1.4, 0.0], fov: 33 }],
    actors: (lf, f) => [unger(f, 0.3, 0.0, { expr: f < 350 ? 'skeptic' : 'frown', look: [0.4, -0.3], R: 'chin', L: 'hang' })],
    hud: (lf, f) => [hudText(f, 'MITOS?', 285, 350, 0.78, { size: 150, col: '#ffe81a' }), hudText(f, 'RADANG\nSENDI?', 358, 415, 0.78, { size: 125, col: '#ff5a4a' })] },
  // 6 x-ray: no arthritis, left or right
  { f0: 415, light: 'study', dof: { cinf: 8 }, world: (lf) => ({ ...WS, xray: M.smooth(ramp(lf, 0, 12)) }),
    cam: [{ u: 0, pos: [-1.6, 1.6, 1.4], look: [-3.6, 1.4, -0.6], fov: 44 }, { u: 1, pos: [-1.8, 1.6, 1.2], look: [-3.6, 1.4, -0.6], fov: 43 }],
    actors: (lf, f) => [unger(f, -2.6, 0.2, { expr: f < 480 ? 'neutral' : 'smile', look: [-0.5, 0], L: 'point' })],
    hud: (lf, f) => { const cl = q(ramp(f, 528, 540), 2), cr = q(ramp(f, 552, 564), 2);
      return [hudCard(f, 'xr' + cl + cr, (g, dw) => xray(g, dw, cl, cr), 430, 0, 0, 0.3, 0.95, 1.1), hudText(f, 'TIDAK ADA\nRADANG SENDI', 483, 528, 0.86, { size: 90, col: '#7cff9a' })]; } },
  // 7 where does the sound come from? not bones rubbing
  { f0: 580, light: 'studyT', dof: { cinf: 14 }, world: () => WS, cam: BG([1.5, 1.6, 1.8], [-1.0, 1.2, -2.0], 44),
    hud: (lf, f) => { const ph = q((f - 580) * 0.12, 2), x = q(ramp(f, 650, 664), 2);
      return [hudCard(f, 'br' + ph + x, (g, dw) => bonesRub(g, dw, ph, x), 584, 0, 0, 0.2, 1.0, 1.1), hudText(f, 'DARI MANA?', 590, 645, 0.82, { size: 110, col: '#ffe81a' }), hudText(f, 'BUKAN TULANG', 652, 700, 0.82, { size: 105, col: '#ff5a4a' })]; } },
  // 8 2015, Canada: a finger cracked inside an MRI scanner
  { f0: 700, flash: true, light: 'mri', dof: { cinf: 3 }, world: (lf) => ({ zone: 'mri', bed: 0.15 + 0.85 * M.smooth(ramp(lf, 20, 90)), mon: 0 }),
    cam: [{ u: 0, pos: [63.2, 2.2, 3.6], look: [60.2, 0.9, -0.8], fov: 46 }, { u: 1, pos: [62.4, 1.7, 2.9], look: [60.4, 0.95, -0.7], fov: 44 }],
    actors: (lf, f) => [nel(f, 61.1, 0.1, { expr: 'neutral', look: [-0.6, 0.2], L: 'point' })],
    hud: (lf, f) => [hudText(f, 'MRI 2015', 708, 770, 0.8, { size: 130, col: '#ffffff' }), hudText(f, 'KANADA', 772, 840, 0.8, { size: 120, col: '#ff5a4a' })] },
  // 9 joint section: pulled apart, fluid can't fill the space, gas cavity in an instant
  { f0: 840, light: 'studyT', dof: { cinf: 14 }, world: () => ({ zone: 'mri', bed: 1, mon: 0 }),
    cam: [{ u: 0, pos: [61.0, 1.5, 1.2], look: [61.9, 1.45, 0.0], fov: 38 }, { u: 1, pos: [61.1, 1.5, 1.05], look: [61.9, 1.45, 0.0], fov: 37 }],
    hud: (lf, f) => { const sep = q(M.smooth(ramp(f, 868, 900)), 2), gas = f < 980 ? 0 : q(M.back(ramp(f, 980, 990)), 2);
      return [hudCard(f, 'js' + sep + gas, (g, dw) => jointSection(g, dw, sep, gas, { arrows: f > 865 && f < 905 }), 842, 0, 0, 0.18, 1.02, 1.1),
        hudText(f, 'DITARIK', 866, 900, 0.86, { size: 110, col: '#ffe81a' }), hudText(f, 'CAIRAN\nPELUMAS', 902, 975, 0.86, { size: 95, col: '#9ad0ff' }), hudText(f, 'RONGGA GAS', 985, 1050, 0.86, { size: 110, col: '#ffffff' })]; } },
  // 10 the sound is born when the bubble forms, not when it pops
  { f0: 1050, light: 'studyT', dof: { cinf: 14 }, world: () => ({ zone: 'mri', bed: 1, mon: 1 }),
    cam: [{ u: 0, pos: [61.1, 1.5, 1.05], look: [61.9, 1.45, 0.0], fov: 37 }, { u: 1, pos: [61.2, 1.5, 0.95], look: [61.9, 1.45, 0.0], fov: 36 }],
    hud: (lf, f) => { const k = q(ramp(f, 1080, 1108), 2), x = q(ramp(f, 1136, 1150), 2), ph = q(((f - 1050) * 0.03) % 1, 2);
      return [hudCard(f, 'bw' + k + x + ph, (g, dw) => bubbleWave(g, dw, k, x, ph), 1052, 0, 0, 0.18, 1.02, 1.1), hudText(f, 'SAAT\nTERBENTUK', 1105, 1134, 0.86, { size: 100, col: '#7cff9a' }), hudText(f, 'BUKAN\nSAAT PECAH', 1136, 1185, 0.86, { size: 100, col: '#ff5a4a' })]; } },
  // 11 Ig Nobel: on stage with a cartoon trophy
  { f0: 1185, flash: true, light: 'stage', dof: { cinf: 3 }, world: () => ({ zone: 'stage', spot: 1 }),
    cam: [{ u: 0, pos: [121.2, 1.9, 3.8], look: [120.1, 1.6, -1.0], fov: 44 }, { u: 1, pos: [120.9, 1.85, 3.0], look: [120.2, 1.7, -1.0], fov: 41 }],
    actors: (lf, f) => [unger(f, 120, -1.0, { expr: f > 1215 ? 'grin' : 'smile', L: f > 1205 ? 'up' : 'hang', look: [0.2, 0] }, { y: 0.8 })],
    hud: (lf, f) => [hudText(f, 'IG NOBEL', 1235, 1265, 0.8, { size: 150, col: '#ffe81a' })] },
  // 12 question: team crack or team cringe?
  { f0: 1265, light: 'studyT', dof: { cinf: 12 }, world: () => WS, cam: BG([0.2, 1.7, 0.6], [0.2, 0.8, -1.2], 44),
    hud: (lf, f) => { const k = crack(f, [1290, 1330]); return [hudCard(f, 'sp' + k, (g, dw) => splitCard(g, dw, k), 1268, 0, 0, 0.12, 0.98, 1.1), hudText(f, 'KRETEK\nATAU NGILU?', 1276, 1365, 0.84, { size: 105 })]; } },
  // 13 end card + loop to the left hand
  { f0: 1365, light: 'studyT', dof: { cinf: 12 }, world: () => WS, cam: BG([0.2, 1.7, 0.6], [0.2, 0.8, -1.2], 43),
    hud: (lf, f) => { const k = crack(f, [1395, 1425]); return [hudCard(f, 'h2' + k, (g, dw) => twoHands(g, dw, k, { labels: false }), 1365, 0, 0, -0.05, 0.85, 1, { noPop: true }), hudCard(f, 'logoF', (g, dw) => logo(g, dw, ''), 1372, 0, 0, 0.66, 0.5, 1.6)]; } },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
