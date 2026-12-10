// Suara di Rekaman (47.78 s, 1433 f). World: world_suara.js. Tokoh remaja generik (Dafa) + 2 teman + dokter THT generik.
import { build, ch, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { voiceNote, headPaths, freqBars } from './props_suara.js';
import { twoChoices } from './props_ojol.js';
import { KL } from './world.js';
const TOTAL = 1433;
LIGHTS.siang = { sky: '#fff4e0', ground: '#a08a70', hemi: 1.25, sun: '#fff0d8', sunI: 0.5, az: 70, el: 55, fog: '#e8dcc8', fogNear: 25, fogFar: 80, skyTop: '#7ab0e8', skyHor: '#e8f0f8', sat: 1.06, vig: 0.24 };
LIGHTS.siangT = { ...LIGHTS.siang, hemi: 1.0, sat: 0.95, vig: 0.4 };
LIGHTS.klinik = { sky: '#f4fffc', ground: '#8aa8a4', hemi: 1.25, sun: '#ffffff', sunI: 0.5, az: 50, el: 65, fog: '#dcecea', fogNear: 20, fogFar: 60, skyTop: '#c8e0e0', skyHor: '#e8f4f4', sat: 1.04, vig: 0.24 };
const dafa = (f, x, z, ps = {}, o = {}) => ch('dafa', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.74, seed: 3, ...o });
const t1 = (f, ps = {}) => ch('teman1', f, -0.55, 0, -0.35, { expr: 'smile', look: [0.6, 0], ...ps }, { s: 0.72, seed: 7 });
const t2 = (f, ps = {}) => ch('teman2', f, 1.15, 0, -0.35, { expr: 'smile', look: [-0.6, 0], ...ps }, { s: 0.74, seed: 11 });
const dok = (f, ps = {}) => ch('tht', f, KL[0] + 0.2, 0, -1.9, { expr: 'smile', ...ps }, { s: 0.74, seed: 13 });
const talk = (f, spans) => spans.some(([a, b]) => f > a && f < b);
const WK = { zone: 'kamar' };
const PH = (f) => q((f / 30) % 10, 2); // slow animation phase for diagrams
const CU = [{ u: 0, pos: [0.3, 1.35, 2.5], look: [0.3, 1.2, 0.3], fov: 36 }, { u: 1, pos: [0.3, 1.35, 2.3], look: [0.3, 1.2, 0.3], fov: 35 }];
const shots = [
  // 1 hook: Dafa cringes at his own voice note
  { f0: 0, light: 'siang', dof: { cinf: 8 }, world: () => WK, cam: CU,
    actors: (lf, f) => [dafa(f, 0.3, 0.3, { expr: 'scared', look: [0.4, 0.5], R: 'phone', phone: true, L: 'head' })],
    hud: (lf, f) => [hudCard(f, 'vn' + q(Math.min(1, f / 80), 2), (g, dw) => voiceNote(g, dw, Math.min(1, f / 80)), 0, 0, 0, 0.5, 0.95, 1.0, { noPop: true }), hudText(f, 'IHH!', 20, 88, 0.12, { size: 130, col: '#ffffff', x: 0.3, rot: 0.1 })] },
  // 2 closer to what other people hear: friends
  { f0: 88, light: 'siang', dof: { cinf: 0 }, world: () => WK,
    cam: [{ u: 0, pos: [0.3, 1.65, 2.9], look: [0.3, 1.0, 0.0], fov: 62 }, { u: 1, pos: [0.3, 1.62, 2.75], look: [0.3, 1.0, 0.0], fov: 60 }],
    actors: (lf, f) => [dafa(f, 0.3, 0.3, { expr: 'skeptic', look: [-0.4, 0], R: 'phone', phone: true }), t1(f, { expr: f > 120 ? 'smile' : 'neutral' }), t2(f, { expr: f > 120 ? 'grin' : 'neutral', L: f > 130 ? 'thumb' : 'hang' })],
    hud: (lf, f) => [hudText(f, 'ORANG LAIN', 120, 188, 0.72, { size: 115, col: '#ffe81a' })] },
  // 3 two paths
  { f0: 188, light: 'siangT', dof: { cinf: 12 }, world: () => WK, cam: CU,
    actors: (lf, f) => [dafa(f, 0.3, 0.3, { talk: true, look: [0.2, 0] })],
    hud: (lf, f) => [hudCard(f, 'hp2' + PH(f), (g, dw) => headPaths(g, dw, 'both', PH(f)), 192, 0, 0, 0.2, 1.15, 1.0)] },
  // 4 through the air
  { f0: 324, light: 'siangT', dof: { cinf: 12 }, world: () => WK, cam: CU,
    actors: (lf, f) => [dafa(f, 0.3, 0.3, { talk: true, look: [0.2, 0] })],
    hud: (lf, f) => [hudCard(f, 'hpa' + PH(f), (g, dw) => headPaths(g, dw, 'air', PH(f)), 324, 0, 0, 0.2, 1.15, 1.0, { noPop: true })] },
  // 5 through the bones of the head
  { f0: 407, light: 'siangT', dof: { cinf: 12 }, world: () => WK, cam: CU,
    actors: (lf, f) => [dafa(f, 0.3, 0.3, { talk: true, look: [0.2, 0] })],
    hud: (lf, f) => [hudCard(f, 'hpb' + PH(f), (g, dw) => headPaths(g, dw, 'bone', PH(f)), 407, 0, 0, 0.2, 1.15, 1.0, { noPop: true }), hudText(f, 'IKUT BERGETAR', 474, 530, -0.18, { size: 95, col: '#ffffff' })] },
  // 6 the ENT doctor + low tones
  { f0: 530, light: 'klinik', dof: { cinf: 6 }, world: () => ({ zone: 'klinik' }),
    cam: [{ u: 0, pos: [KL[0] + 0.6, 1.5, 0.9], look: [KL[0] - 0.3, 1.3, -2.2], fov: 44 }, { u: 1, pos: [KL[0] + 0.5, 1.5, 0.6], look: [KL[0] - 0.3, 1.3, -2.2], fov: 42 }],
    actors: (lf, f) => [dok(f, { talk: talk(f, [[534, 560], [580, 640]]), L: f > 560 ? 'point' : 'hang', look: [-0.4, 0] })],
    hud: (lf, f) => [hudText(f, 'DOKTER THT', 534, 578, 0.75, { size: 115, col: '#ffffff' }), hudCard(f, 'fb1' + q(ramp(f, 590, 625), 2), (g, dw) => freqBars(g, dw, 'head', ramp(f, 590, 625)), 584, 0, 0, 0.35, 0.95, 1.0)] },
  // 7 heavier and fuller in your head
  { f0: 659, light: 'siang', dof: { cinf: 8 }, world: () => WK, cam: CU,
    actors: (lf, f) => [dafa(f, 0.3, 0.3, { expr: 'smile', look: [0.3, -0.4], L: 'head', R: 'belly', talk: talk(f, [[690, 750]]) })],
    hud: (lf, f) => [hudText(f, 'BERAT', 700, 786, 0.78, { size: 150, col: '#f07a1e', x: -0.2 }), hudText(f, '& PENUH', 722, 786, 0.62, { size: 110, col: '#ffffff', x: 0.15 })] },
  // 8 the mic only gets the air path -> thinner, higher
  { f0: 786, light: 'siangT', dof: { cinf: 12 }, world: () => WK,
    cam: [{ u: 0, pos: [1.4, 1.35, -0.6], look: [2.4, 0.9, -2.6], fov: 40 }, { u: 1, pos: [1.5, 1.3, -0.9], look: [2.4, 0.9, -2.6], fov: 38 }],
    hud: (lf, f) => f < 852 ? [hudCard(f, 'hpm' + PH(f), (g, dw) => headPaths(g, dw, 'mic', PH(f)), 788, 0, 0, 0.2, 1.15, 1.0)]
      : [hudCard(f, 'fb2' + q(ramp(f, 852, 885), 2), (g, dw) => freqBars(g, dw, 'mic', ramp(f, 852, 885)), 852, 0, 0, 0.25, 1.05, 1.0, { noPop: true }), hudText(f, 'TIPIS & TINGGI', 870, 947, -0.3, { size: 100, col: '#2f8fe8' })] },
  // 9 that version is what your friends hear
  { f0: 947, light: 'siang', dof: { cinf: 0 }, world: () => WK,
    cam: [{ u: 0, pos: [0.3, 1.65, 2.9], look: [0.3, 1.0, 0.0], fov: 62 }, { u: 1, pos: [0.3, 1.62, 2.75], look: [0.3, 1.0, 0.0], fov: 60 }],
    actors: (lf, f) => [dafa(f, 0.3, 0.3, { talk: talk(f, [[950, 1050]]), look: [0.3, 0], L: 'wave' }), t1(f, { expr: 'smile' }), t2(f, { expr: 'smile' })],
    hud: (lf, f) => [hudText(f, 'YANG DIDENGAR\nTEMAN-TEMANMU', 1000, 1080, 0.74, { size: 92, col: '#ffe81a' })] },
  // 10 the voice you've known all your life?
  { f0: 1080, light: 'siang', dof: { cinf: 4 }, world: () => WK,
    cam: [{ u: 0, pos: [-1.6, 1.6, 2.8], look: [0.3, 1.0, 0.3], fov: 44 }, { u: 1, pos: [-1.2, 1.5, 2.3], look: [0.3, 1.05, 0.3], fov: 40 }],
    actors: (lf, f) => [dafa(f, 0.3, 0.3, { expr: 'worry', look: [-0.3, -0.3], L: 'chin' })],
    hud: (lf, f) => [hudText(f, 'SEUMUR HIDUP?', 1090, 1169, 0.74, { size: 105, col: '#ffffff' })] },
  // 11 only you hear it (sting)
  { f0: 1169, light: 'siangT', dof: { cinf: 10 }, lightMod: () => ({ vig: 0.5 }), world: () => WK,
    cam: [{ u: 0, pos: [0.3, 1.35, 2.2], look: [0.3, 1.25, 0.3], fov: 34 }, { u: 1, pos: [0.3, 1.35, 1.95], look: [0.3, 1.25, 0.3], fov: 32 }],
    actors: (lf, f) => [dafa(f, 0.3, 0.3, { expr: 'shock', look: [0, 0], L: 'head', R: 'head' })],
    hud: (lf, f) => [hudText(f, 'CUMA KAMU', 1172, 1240, 0.74, { size: 130, col: '#ffe81a' })] },
  // 12 team cringe or team fine?
  { f0: 1240, light: 'siang', dof: { cinf: 6 }, world: () => WK,
    cam: [{ u: 0, pos: [0.3, 1.35, 2.6], look: [0.3, 1.1, 0.3], fov: 38 }, { u: 1, pos: [0.3, 1.35, 2.45], look: [0.3, 1.1, 0.3], fov: 37 }],
    actors: (lf, f) => [dafa(f, 0.3, 0.3, { expr: f < 1305 ? 'scared' : 'grin', L: f < 1305 ? 'head' : 'thumb', R: 'phone', phone: true })],
    hud: (lf, f) => [hudCard(f, 'tim', (g, dw) => twoChoices(g, dw, 'TIM NGERI', 'TIM BIASA', '#c0281e', '#2f8fe8'), 1244, 1365, 0, 0.42, 0.62, 1.0)] },
  // 13 end logo
  { f0: 1365, light: 'siang', dof: { cinf: 0 }, world: () => WK,
    cam: [{ u: 0, pos: [0.3, 1.65, 2.9], look: [0.3, 1.0, 0.0], fov: 62 }, { u: 1, pos: [0.3, 1.62, 2.75], look: [0.3, 1.0, 0.0], fov: 60 }],
    actors: (lf, f) => [dafa(f, 0.3, 0.3, { expr: 'grin', L: 'wave' }), t1(f), t2(f)],
    hud: (lf, f) => [hudCard(f, 'logo', (g, dw) => logo(g, dw, ''), 1368, 0, 0, 0.5, 0.5, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
