// Bayanganku Telat – Part 2: Tiga Detik (65.43 s, 1963 f). World: world_laras.js (LOCKED)
import { build, ch, card, sec, ramp, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { hudText, hudCard, stopwatch, chart, notebook, bookHand, rings, logo } from './props_bv.js';
import { wallShadow, groundShadow } from './lag.js';
const TOTAL = 1963;
LIGHTS.terrace = { sky: '#9aa4d8', ground: '#3a3048', hemi: 1.0, sun: '#ffd9a0', sunI: 0.55, az: 80, el: 60, fog: '#1b2244', fogNear: 20, fogFar: 90, skyTop: '#0a0e28', skyHor: '#2c3466', stars: 1, sat: 1.06, vig: 0.3 };
LIGHTS.morning = { sky: '#e8f2ff', ground: '#8a7a6a', hemi: 1.25, sun: '#fff2d8', sunI: 1.5, az: 70, el: 35, fog: '#d8e6f2', fogNear: 30, fogFar: 200, skyTop: '#6aa6e0', skyHor: '#f2e8d8', sat: 1.06, vig: 0.2, shadowExt: 10 };
LIGHTS.campus = { sky: '#d8ecff', ground: '#7a8a5a', hemi: 1.2, sun: '#fff4dc', sunI: 1.7, az: 100, el: 55, fog: '#cfe4f4', fogNear: 40, fogFar: 260, skyTop: '#4d8fd6', skyHor: '#d6eaf6', sat: 1.08, vig: 0.2, shadowExt: 16 };
LIGHTS.kitchen = { sky: '#fff1dc', ground: '#a08a70', hemi: 1.25, sun: '#ffd9a8', sunI: 0.5, az: 40, el: 70, fog: '#e8dcc8', fogNear: 25, fogFar: 80, skyTop: '#f0c890', skyHor: '#f8dcb0', sat: 1.05, vig: 0.26 };
LIGHTS.kitchenCold = { ...LIGHTS.kitchen, hemi: 1.0, sat: 0.85, gain: '#e4e8ff', vig: 0.4 };
const qa = (a) => Math.round(a / 5) * 5;
const dance = (f) => { const w = f * Math.PI * 2 / 60; return { L: [qa(110 + 50 * Math.sin(w)), qa(60 + 60 * Math.sin(w + 0.8))], R: [qa(110 - 50 * Math.sin(w)), qa(60 - 60 * Math.sin(w + 0.8))], tilt: q(3 * Math.sin(w), 0), expr: 'grin' }; };
const wave = (f) => { const w = f * Math.PI * 2 / 45; return { R: [qa(140), qa(150 + 20 * Math.sin(w))], L: 'hang', expr: 'smile' }; };
const KX = 120, MAMA = [119.75, -1.95], DOOR = [121.25, -3.25];
const kitCam = { u: 0, pos: [120.45, 1.5, 1.85], look: [120.45, 1.1, -2.4], fov: 50 };
const mama = (f, ps = {}) => ch('mama', f, MAMA[0], 0, MAMA[1], { expr: 'smile', L: 'hold', R: 'belly', ...ps }, { seed: 9 });
// Laras path in the kitchen: door -> beside Mama (walk 741..800)
const larasPos = (f) => { const k = M.smooth(ramp(f, 741, 800)); return [lerp(DOOR[0], 120.3, k), lerp(DOOR[1], -1.6, k)]; };
const larasPs = (f) => (f < 741 ? (f >= 680 && f < 725 ? { ...wave(f), talk: f >= 687 && f < 722 } : { expr: 'smile' }) : f < 800 ? { expr: 'smile', step: (f - 741) / 30 * 1.1 / 1.4, L: 'walk', R: 'walk' } : { expr: 'smile' });
const shots = [
  // 1 recap: terrace dance, shadow late
  { f0: 0, light: 'terrace', dof: { cinf: 5 }, world: () => ({ rec: 1 }),
    cam: [{ u: 0, pos: [0.3, 1.3, 3.8], look: [0.3, 1.2, -1.3], fov: 46 }, { u: 1, pos: [0.32, 1.32, 3.2], look: [0.3, 1.25, -1.3], fov: 44 }],
    actors: (lf, f) => [ch('laras', f, -0.1, 0, -0.9, dance(f), { shadow: false }), wallShadow('laras', f - 15, 0.68, 0.06, -1.955, dance(f - 15), { s: 0.84 })],
    hud: (lf, f) => [hudCard(f, 'c' + q(ramp(f, 95, 170), 2), (g, dw) => chart(g, dw, [0.5, 0.7, 0.9, 1.5], M.smooth(ramp(f, 95, 170)), ['0,5', '0,7', '0,9', '?']), 95, 186, 0, 0.5, 0.75, 1.05)] },
  // 2 morning: three seconds late
  { f0: 186, light: 'morning', dof: { cinf: 4 }, world: () => ({ tLamp: 0, tripod: false }),
    cam: [{ u: 0, pos: [0.3, 1.3, 3.6], look: [0.3, 1.2, -1.3], fov: 46 }, { u: 1, pos: [0.3, 1.32, 3.1], look: [0.3, 1.25, -1.3], fov: 44 }],
    actors: (lf, f) => [ch('laras', f, -0.1, 0, -0.9, f < 200 ? { expr: 'neutral' } : { ...wave(f), expr: 'worry' }, { shadow: false }),
      wallShadow('laras', f - 90, 0.68, 0.06, -1.955, f - 90 < 200 ? { expr: 'neutral' } : wave(f - 90), { s: 0.84, alpha: 0.42 })],
    hud: (lf, f) => [hudCard(f, 'sw3', (g, dw) => stopwatch(g, dw, 3.0, { col: '#ff8a5a' }), 209, 0, 0.28, 0.66, 0.5, 1), hudText(f, '3 DETIK', 212, 0, 0.86, { size: 150 })] },
  // 3 Haikal writes in his little notebook, finds a pattern
  { f0: 274, light: 'campus', dof: { cinf: 14 },
    cam: [{ u: 0, pos: [58.3, 1.35, 6.2], look: [58.0, 1.1, 3.0], fov: 40 }, { u: 1, pos: [58.25, 1.4, 5.6], look: [58.0, 1.15, 3.0], fov: 38 }],
    actors: (lf, f) => [ch('haikal', f, 57.6, 0, 2.95, { expr: f < 348 ? 'neutral' : 'shock', L: 'hold', propL: bookHand, R: f < 348 ? 'chin' : 'point', look: [0, 0.6] }), ch('laras', f, 58.45, 0, 3.15, { expr: 'worry', look: [-0.6, 0.2] }, { seed: 5 })],
    hud: (lf, f) => [hudCard(f, 'nb' + Math.floor(Math.min(1, ramp(f, 280, 345)) * 5) + (f >= 352 ? 'h' : ''), (g, dw) => notebook(g, dw, ['Sen  0,5', 'Sel  0,7', 'Rab  0,9', 'Kam  1,4', f >= 352 ? { t: 'Hari ini 3,0 !', col: '#e0362f' } : 'Hari ini 3,0'], Math.min(1, ramp(f, 280, 345))), 278, 0, 0, 0.48, 0.85, 0.95)] },
  // 4 "the delay grows fastest on the days you move most" – "you danced 3 hours, right?"
  { f0: 412, light: 'campus', dof: { cinf: 8 },
    cam: [{ u: 0, pos: [58.0, 1.45, 5.4], look: [57.75, 1.3, 2.95], fov: 38 }, { u: 0.55, pos: [58.1, 1.45, 5.3], look: [57.85, 1.3, 2.95], fov: 38 }, { u: 1, pos: [58.7, 1.5, 5.0], look: [58.4, 1.35, 3.1], fov: 38 }],
    actors: (lf, f) => [ch('haikal', f, 57.6, 0, 2.95, { expr: 'talk', talk: (f > 415 && f < 495) || (f > 517 && f < 565), L: 'hold', propL: bookHand, R: f < 500 ? 'point' : 'hip', look: [0.6, 0] }),
      ch('laras', f, 58.45, 0, 3.15, { expr: f < 530 ? 'worry' : 'grin', L: f > 530 ? 'head' : 'hang', look: [-0.6, 0] }, { seed: 5 })],
    hud: (lf, f) => [hudText(f, 'GERAK ↑  JEDA ↑', 440, 517, 0.8, { size: 130 }), hudText(f, 'DANCE 3 JAM', 520, 0, 0.8, { size: 140 })] },
  // 5 evening: Laras at the kitchen doorway, "Ma, Laras pulang!"
  { f0: 590, light: 'kitchen', dof: { cinf: 3 },
    cam: [{ u: 0, pos: [121.0, 1.45, 1.2], look: [121.2, 1.2, -3.0], fov: 42 }, { u: 1, pos: [120.6, 1.5, 1.8], look: [120.8, 1.15, -2.6], fov: 46 }],
    actors: (lf, f) => { const z = lerp(-4.2, DOOR[1], M.smooth(ramp(f, 600, 650))); const w = f < 650;
      return [ch('laras', f, DOOR[0], 0, f < 741 ? z : DOOR[1], w ? { expr: 'smile', step: (f - 600) / 30 * 1.1 / 1.4, L: 'walk', R: 'walk' } : larasPs(f)), mama(f)]; },
    hud: (lf, f) => [hudText(f, '"MA, LARAS PULANG!"', 690, 0, 0.82, { size: 120, col: '#ffffff' })] },
  // 6 she walks straight in; her floor shadow stays at the door (3 s late)
  { f0: 741, light: 'kitchen', dof: { cinf: 2 },
    cam: [kitCam, { u: 1, pos: [120.45, 1.5, 1.5], look: [120.45, 1.1, -2.4], fov: 49 }],
    actors: (lf, f) => { const p = larasPos(f), pp = larasPos(f - 90);
      return [mama(f), ch('laras', f, p[0], 0, p[1], larasPs(f), { shadow: false }), groundShadow('laras', f - 90, pp[0], 0.04, pp[1] + 0.25, larasPs(f - 90), { dir: Math.PI - 0.2, s: 0.75, alpha: 0.45 })]; } },
  // 7 Mama is cooking, doesn't answer
  { f0: 812, lift: 0.22, light: 'kitchen', dof: { cinf: 9 },
    cam: [{ u: 0, pos: [119.85, 1.55, 0.1], look: [119.6, 1.35, -1.95], fov: 38 }, { u: 1, pos: [119.8, 1.55, -0.3], look: [119.6, 1.37, -1.95], fov: 37 }],
    actors: (lf, f) => [mama(f, { expr: 'smile', R: [qa(40 + 10 * Math.sin(f * 0.1)), -100], look: [-0.3, 0.6] }), ch('laras', f, 120.3, 0, -1.6, { expr: f < 857 ? 'smile' : 'worry', look: [-0.7, 0], talk: false }, { shadow: false })] },
  // 8 three seconds later Mama turns… not to Laras
  { f0: 902, light: 'kitchen', dof: { cinf: 4 },
    cam: [kitCam, { u: 1, pos: [120.35, 1.5, 1.5], look: [120.4, 1.15, -2.3], fov: 48 }],
    actors: (lf, f) => [mama(f, { expr: f < 946 ? 'neutral' : 'smile', look: f < 946 ? [-0.3, 0.6] : [1, -0.2], headTilt: f < 946 ? 0 : -8 }), ch('laras', f, 120.3, 0, -1.6, { expr: f < 990 ? 'worry' : 'shock', look: [-0.7, 0] }, { shadow: false }),
      groundShadow('laras', f, DOOR[0], 0.04, DOOR[1] + 0.25, { expr: 'smile' }, { dir: Math.PI - 0.2, s: 0.75, alpha: 0.45 })],
    hud: (lf, f) => [hudText(f, 'BUKAN KE LARAS', 992, 0, 0.82, { size: 130, col: '#ffffff' })] },
  // 9a Mama smiles at the door (kitchen wide)
  { f0: 1040, light: 'kitchen', dof: { cinf: 4 },
    cam: [kitCam, { u: 1, pos: [120.5, 1.5, 1.4], look: [120.55, 1.15, -2.4], fov: 48 }],
    actors: (lf, f) => [mama(f, { expr: 'smile', look: [1, -0.2], headTilt: -8 }), ch('laras', f, 120.3, 0, -1.6, { expr: 'shock', look: [-0.7, 0] }, { shadow: false }),
      groundShadow('laras', f, DOOR[0], 0.04, DOOR[1] + 0.25, { expr: 'smile' }, { dir: Math.PI - 0.2, s: 0.75, alpha: 0.45 })],
    hud: (lf, f) => [hudText(f, 'KE ARAH PINTU', 1044, 0, 0.82, { size: 130, col: '#ffffff' })] },
  // 9b the doorway: where Laras stood 3 s ago (ghost) and where the shadow lingers
  { f0: 1099, light: 'kitchen', dof: { cinf: 4 },
    cam: [{ u: 0, pos: [120.75, 1.5, -0.3], look: [121.2, 1.1, -3.1], fov: 44 }, { u: 1, pos: [120.85, 1.45, -0.8], look: [121.25, 1.05, -3.1], fov: 42 }],
    actors: (lf, f) => [f >= 1100 ? ch('laras', f, DOOR[0], 0, DOOR[1], { ...wave(f), talk: false }, { tint: '#bfe3ff', alpha: q(0.35 * ramp(f, 1100, 1120), 2), blob: false, shadow: false }) : null,
      groundShadow('laras', f, DOOR[0], 0.04, DOOR[1] + 0.25, { expr: 'smile' }, { dir: Math.PI - 0.2, s: 0.75, alpha: 0.55 })],
    hud: (lf, f) => [hudText(f, '3 DETIK YANG LALU', 1102, 1184, 0.82, { size: 120 }), hudText(f, 'BAYANGANNYA', 1188, 0, 0.82, { size: 130, col: '#ffffff' })] },
  // 10 "Eh, sudah pulang. Sini, makan."
  { f0: 1257, lift: 0.22, light: 'kitchen', dof: { cinf: 8 },
    cam: [{ u: 0, pos: [119.9, 1.55, 0.2], look: [119.5, 1.35, -1.95], fov: 38 }, { u: 1, pos: [119.85, 1.55, -0.2], look: [119.5, 1.38, -1.95], fov: 36 }],
    actors: (lf, f) => [mama(f, { expr: 'smile', talk: (f > 1258 && f < 1287) || (f > 1305 && f < 1325), L: 'hang', R: f > 1300 ? 'reach' : 'belly', look: [1, 0] }), ch('laras', f, 120.3, 0, -1.6, { expr: 'sad', look: [-0.7, 0] }, { shadow: false })] },
  // 11 Laras touches Mama's shoulder; no reaction
  { f0: 1348, light: 'kitchen', dof: { cinf: 5 },
    cam: [{ u: 0, pos: [120.0, 1.5, 1.4], look: [119.75, 1.2, -1.8], fov: 40 }, { u: 1, pos: [120.25, 1.5, 1.0], look: [119.75, 1.25, -1.8], fov: 39 }],
    actors: (lf, f) => { const x = lerp(120.3, 120.25, M.smooth(ramp(f, 1350, 1375))), z = lerp(-1.6, -1.75, M.smooth(ramp(f, 1350, 1375)));
      return [mama(f, { expr: 'smile', look: [1, 0], R: 'belly' }), ch('laras', f, x, 0, z, { expr: 'worry', L: f > 1362 && f < 1440 ? [70, 40] : 'hang', look: [-0.8, 0] }, { shadow: false })]; },
    hud: (lf, f) => [hudText(f, 'TIDAK ADA REAKSI', 1412, 0, 0.82, { size: 125, col: '#ffffff' })] },
  // 12 three seconds later Mama flinches, stares at the empty air beside her
  { f0: 1461, light: 'kitchen', dof: { cinf: 4 },
    cam: [{ u: 0, pos: [120.1, 1.5, 1.5], look: [119.8, 1.2, -1.8], fov: 42 }, { u: 1, pos: [120.05, 1.52, 1.0], look: [119.75, 1.25, -1.85], fov: 40 }],
    actors: (lf, f) => { const x = lerp(120.25, 120.5, M.smooth(ramp(f, 1440, 1480))), z = lerp(-1.75, -1.0, M.smooth(ramp(f, 1440, 1480)));
      const j = f >= 1505 && f < 1521 ? 0.06 * Math.sin(Math.PI * (f - 1505) / 16) : 0;
      return [ch('mama', f, MAMA[0], j, MAMA[1], { expr: f < 1505 ? 'smile' : 'shock', L: f < 1505 ? 'hold' : 'shock', R: f < 1505 ? 'belly' : 'shock', look: f < 1540 ? [1, 0] : [0.7, 0.3] }, { seed: 9 }),
        ch('laras', f, x, 0, z, { expr: 'sad', look: [-0.8, 0] }, { shadow: false })]; },
    hud: (lf, f) => [hudCard(f, 'q?', (g, dw) => { g.font = 'bold 600px sans-serif'; g.textAlign = 'center'; g.lineWidth = 30; g.strokeStyle = '#2a2030'; g.strokeText('?', dw / 2, 760); g.fillStyle = '#ffe81a'; g.fillText('?', dw / 2, 760); }, 1545, 0, -0.05, 0.35, 0.35, 0.7)] },
  // 13 for Mama, Laras hasn't arrived yet; the delay keeps growing
  { f0: 1615, light: 'kitchenCold', dof: { cinf: 2 },
    cam: [{ u: 0, pos: [120.35, 1.6, 1.4], look: [120.35, 1.1, -2.4], fov: 50 }, { u: 1, pos: [120.4, 1.75, 1.9], look: [120.4, 1.05, -2.4], fov: 50 }],
    actors: (lf, f) => [mama(f, { expr: 'worry', look: [1, 0] }), ch('laras', f, 120.5, 0, -1.0, { expr: 'sad', look: [0.2, 0.4] }, { shadow: false }),
      ch('laras', f, DOOR[0], 0, DOOR[1], { expr: 'smile' }, { tint: '#bfe3ff', alpha: 0.3, blob: false, shadow: false }),
      groundShadow('laras', f, DOOR[0], 0.04, DOOR[1] + 0.25, { expr: 'smile' }, { dir: Math.PI - 0.2, s: 0.75, alpha: 0.5 })],
    hud: (lf, f) => [hudText(f, 'BELUM SAMPAI', 1648, 1712, 0.84, { size: 140, col: '#ffffff' }), hudCard(f, 'sw' + Math.floor(f / 3), (g, dw) => stopwatch(g, dw, 3 + Math.max(0, f - 1714) / 120, { col: '#ff8a5a' }), 1714, 0, 0.3, 0.62, 0.45, 1), hudText(f, 'TERUS NAIK', 1716, 0, 0.88, { size: 130 })] },
  // 14 question + BRAINOVA part 3
  { f0: 1785, lift: 0.22, light: 'kitchenCold', dof: { cinf: 9 },
    cam: [{ u: 0, pos: [120.6, 1.55, 0.9], look: [120.5, 1.42, -1.0], fov: 38 }, { u: 1, pos: [120.6, 1.55, 0.7], look: [120.5, 1.44, -1.0], fov: 37 }],
    actors: (lf, f) => [ch('laras', f, 120.5, 0, -1.0, { expr: 'worry', look: [0, 0] }, { shadow: false })],
    hud: (lf, f) => [hudText(f, 'CERITA KE MAMA…\nATAU CARI SENDIRI?', 1789, 1891, 0.68, { size: 120 }), hudCard(f, 'logo3', (g, dw) => logo(g, dw, 'PART 3 SEGERA'), 1891, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { s._hud = s.hud; });
const S = build(TOTAL, shots, { world: () => ({ tripod: false }) });
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
