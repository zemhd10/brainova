// The Buzzer / UVB-76 (53.30 s, 1599 f). World: world_radio.js
import { build, ch, card, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { freqPanel, buzzWave, cassette, micVoice, stamp, callsign, dayNight } from './props_radio.js';
const TOTAL = 1599;
LIGHTS.kamar = { sky: '#6a78b0', ground: '#2a2028', hemi: 0.55, sun: '#8a9ad8', sunI: 0.2, az: 120, el: 50, fog: '#0e1020', fogNear: 8, fogFar: 40, skyTop: '#03061a', skyHor: '#18224a', stars: 1, sat: 1.0, vig: 0.45 };
LIGHTS.salju = { sky: '#b8c8e8', ground: '#8a9ab8', hemi: 1.0, sun: '#c8d8ff', sunI: 0.6, az: 60, el: 30, fog: '#4a5a7a', fogNear: 20, fogFar: 140, skyTop: '#0a1430', skyHor: '#4a5a7a', stars: 1, sat: 0.9, vig: 0.35, shadowExt: 30 };
LIGHTS.past = { ...LIGHTS.kamar, sat: 0.3, gain: '#f0e0c8', vig: 0.6 };
const BUZZ = (f) => !(f >= 760 && f < 929);                 // the buzz stops while the human voice speaks (1997)
const pulseAt = (f) => { if (!BUZZ(f)) return 0; const ph = (f % 72) / 72; return ph < 0.35 ? q(Math.sin(ph / 0.35 * Math.PI), 1) : 0; };
const lis = (f, x, y, z, ps = {}, o = {}) => ch('pendengar', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.74, seed: 4, ...o });
const R0 = (f, extra = {}) => ({ freq: 4625, pulse: pulseAt(f), lamp: ((f / 40) % 1) < 0.7 ? 1 : 0, ...extra });
const waveHud = (f, t0, t1, y = 0.42) => { const k = pulseAt(f); return hudCard(f, 'wv' + k, (g, dw) => buzzWave(g, dw, k), t0, t1, 0, y, 0.7, 1.6, { noPop: true }); };
const shots = [
  // 1 hook: old shortwave radio on a dark desk, needle trembling, buzz pulsing
  { f0: 0, light: 'kamar', dof: { cinf: 6 }, world: (lf, f) => R0(f, { needle: 1, freq: 4625 }),
    cam: [{ u: 0, pos: [0.25, 1.15, -0.1], look: [0.0, 0.97, -1.2], fov: 40 }, { u: 1, pos: [0.2, 1.12, -0.3], look: [0.0, 0.98, -1.2], fov: 38 }],
    hud: (lf, f) => [waveHud(f, 0, 160), hudText(f, 'SIAPA\nPENDENGARNYA?', 80, 160, 0.72, { size: 115 })] },
  // 2 the dial stops at 4625
  { f0: 160, light: 'kamar', dof: { cinf: 8 }, world: (lf, f) => R0(f, { freq: lerp(4200, 4625, M.smooth(ramp(lf, 0, 60))), needle: lf < 60 ? 0.5 : 0 }),
    cam: [{ u: 0, pos: [0.13, 1.06, -0.62], look: [0.12, 1.04, -1.04], fov: 36 }, { u: 1, pos: [0.13, 1.05, -0.68], look: [0.12, 1.04, -1.04], fov: 34 }],
    hud: (lf, f) => [hudCard(f, 'fq', (g, dw) => freqPanel(g, dw, '4625 kHz'), 200, 262, 0, 0.55, 0.6, 1.6)] },
  // 3 only one thing: a short buzz, ~25 times a minute, day and night
  { f0: 262, light: 'kamar', dof: { cinf: 4 }, world: (lf, f) => R0(f),
    cam: [{ u: 0, pos: [-0.35, 1.35, 1.6], look: [0.3, 0.95, -0.9], fov: 40 }, { u: 1, pos: [-0.3, 1.32, 1.4], look: [0.3, 0.95, -0.9], fov: 38 }],
    actors: (lf, f) => [lis(f, 0.55, 0.0, -0.55, { sit: true, expr: lf > 60 ? 'skeptic' : 'neutral', look: [-0.6, 0.2] })],
    hud: (lf, f) => [waveHud(f, 262, 400), hudText(f, 'BZZZ…', 300, 333, 0.74, { size: 140 }), hudText(f, '±25× / MENIT', 334, 400, 0.74, { size: 120, col: '#ffffff' }),
      hudCard(f, 'dn' + q(ramp(f, 334, 400), 2), (g, dw) => dayNight(g, dw, q(ramp(f, 334, 400), 2)), 334, 400, -0.3, 0.4, 0.2, 1)] },
  // 4 no announcer: empty chair, the radio just buzzes
  { f0: 400, light: 'kamar', dof: { cinf: 0 }, world: (lf, f) => R0(f),
    cam: [{ u: 0, pos: [1.6, 1.7, 1.8], look: [0.0, 0.9, -1.2], fov: 42 }, { u: 1, pos: [1.4, 1.62, 1.55], look: [0.0, 0.9, -1.2], fov: 40 }],
    hud: (lf, f) => [hudText(f, 'TANPA\nPENYIAR', 412, 0, 0.72, { size: 125 })] },
  // 5 the oldest recording: 1982
  { f0: 455, light: 'kamar', dof: { cinf: 10 }, world: (lf, f) => R0(f),
    cam: [{ u: 0, pos: [0.0, 1.05, -0.3], look: [0.0, 0.97, -1.2], fov: 40 }, { u: 1, pos: [0.0, 1.04, -0.4], look: [0.0, 0.97, -1.2], fov: 38 }],
    hud: (lf, f) => [hudCard(f, 'cs' + q((f / 30) % (Math.PI * 2), 1), (g, dw) => cassette(g, dw, q((f / 30) % (Math.PI * 2), 1)), 462, 0, 0, 0.18, 1.15, 1.3), hudText(f, 'SEJAK 1982', 520, 0, 0.75, { size: 125 })] },
  // 6 people call it THE BUZZER
  { f0: 590, light: 'kamar', dof: { cinf: 7 }, world: (lf, f) => R0(f),
    cam: [{ u: 0, pos: [-0.35, 1.2, 0.3], look: [0.0, 0.97, -1.2], fov: 40 }, { u: 1, pos: [-0.3, 1.18, 0.1], look: [0.0, 0.97, -1.2], fov: 38 }],
    hud: (lf, f) => [waveHud(f, 590, 665, 0.2), hudText(f, 'THE\nBUZZER', 605, 0, 0.66, { size: 170 })] },
  // 7 1997: for the first time the buzz is interrupted...
  { f0: 665, light: 'past', flash: true, dof: { cinf: 6 }, world: (lf, f) => R0(f),
    cam: [{ u: 0, pos: [0.2, 1.15, -0.2], look: [0.0, 0.97, -1.2], fov: 40 }, { u: 1, pos: [0.18, 1.13, -0.35], look: [0.0, 0.97, -1.2], fov: 38 }],
    hud: (lf, f) => [waveHud(f, 665, 760), hudText(f, '1997', 674, 0, 0.74, { size: 180, col: '#ffffff' })] },
  // 8 ...by a human voice: a man reads a short message in Russian
  { f0: 760, light: 'past', dof: { cinf: 10 }, world: (lf, f) => R0(f, { lamp: 1 }),
    cam: [{ u: 0, pos: [-0.2, 1.1, -0.35], look: [0.0, 0.97, -1.2], fov: 40 }, { u: 1, pos: [-0.18, 1.08, -0.45], look: [0.0, 0.97, -1.2], fov: 38 }],
    hud: (lf, f) => [hudCard(f, 'mic' + q(((f - 760) % 90) / 90, 2), (g, dw) => micVoice(g, dw, q(((f - 760) % 90) / 90, 2)), 765, 925, 0, 0.12, 1.25, 1),
      hudText(f, 'SUARA\nMANUSIA', 770, 830, 0.8, { size: 120 }), hudText(f, 'BAHASA RUSIA', 832, 925, 0.8, { size: 115, col: '#ffffff' })] },
  // 9 then the buzz returns
  { f0: 925, light: 'kamar', dof: { cinf: 6 }, world: (lf, f) => R0(f),
    cam: [{ u: 0, pos: [0.25, 1.15, -0.1], look: [0.0, 0.97, -1.2], fov: 40 }, { u: 1, pos: [0.22, 1.13, -0.25], look: [0.0, 0.97, -1.2], fov: 38 }],
    hud: (lf, f) => [waveHud(f, 925, 980), hudText(f, 'KEMBALI', 932, 0, 0.74, { size: 135 })] },
  // 10 never officially confirmed: masts in a snowy forest
  { f0: 980, light: 'salju', dof: { cinf: 0 }, world: (lf, f) => R0(f),
    cam: [{ u: 0, pos: [200 + 2, 1.7, 9], look: [200, 10, -24], fov: 48 }, { u: 1, pos: [200 + 1.2, 1.9, 6.5], look: [200, 11, -24], fov: 46 }],
    hud: (lf, f) => [hudCard(f, 'stamp', (g, dw) => stamp(g, dw), 1040, 1110, 0, 0.4, 0.7, 1.4)] },
  // 11 strongest guess: Russian military communications network
  { f0: 1110, light: 'salju', dof: { cinf: 0 }, world: (lf, f) => R0(f),
    cam: [{ u: 0, pos: [200 - 14, 3, 3], look: [200, 9, -22], fov: 50 }, { u: 1, pos: [200 - 12.5, 3.2, 1.5], look: [200, 9.5, -22], fov: 48 }],
    hud: (lf, f) => [hudText(f, 'DUGAAN:\nMILITER RUSIA', 1116, 0, 0.72, { size: 115 })] },
  // 12 even its famous name was misheard: UVB-76 -> UZB-76
  { f0: 1180, light: 'kamar', dof: { cinf: 10 }, world: (lf, f) => R0(f),
    cam: [{ u: 0, pos: [0.13, 1.06, -0.62], look: [0.12, 1.04, -1.04], fov: 36 }, { u: 1, pos: [0.13, 1.05, -0.7], look: [0.12, 1.04, -1.04], fov: 34 }],
    hud: (lf, f) => [hudCard(f, 'cs' + q(ramp(f, 1260, 1300), 2), (g, dw) => callsign(g, dw, q(ramp(f, 1260, 1300), 2)), 1234, 0, 0, 0.3, 0.78, 1.25), hudText(f, 'SALAH DENGAR', 1282, 0, 0.72, { size: 125 })] },
  // 13 question: the radio at night, the listener leans in
  { f0: 1355, light: 'kamar', dof: { cinf: 5 }, world: (lf, f) => R0(f),
    cam: [{ u: 0, pos: [0.5, 1.35, 1.95], look: [0.3, 0.98, -0.8], fov: 40 }, { u: 1, pos: [0.48, 1.33, 1.7], look: [0.3, 1.0, -0.8], fov: 38 }],
    actors: (lf, f) => [lis(f, 0.55, 0.0, -0.55, { sit: true, expr: 'worry', look: [-0.6, 0.3], tilt: q(-4 * M.smooth(ramp(lf, 0, 60)), 1) })],
    hud: (lf, f) => [hudText(f, 'DENGAR ATAU\nTIDAK?', 1366, 1525, 0.72, { size: 115 }), hudCard(f, 'logo', (g, dw) => logo(g, dw), 1527, 0, 0, 0.55, 0.5, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
