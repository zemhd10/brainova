// Bayanganku Telat – Part 3: Lima Menit (61.80 s, 1854 f). World: world_laras.js (LOCKED)
import { build, ch, card, sec, ramp, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { hudText, hudCard, ringPhone, logo, bookHand, rings } from './props_bv.js';
import { wallShadow, groundShadow } from './lag.js';
import { OL, ell, fillStroke, ball, drawChar, CAST } from './chars.js';
const TOTAL = 1854;
LIGHTS.morning = { sky: '#e8f2ff', ground: '#8a7a6a', hemi: 1.25, sun: '#fff2d8', sunI: 1.5, az: 70, el: 35, fog: '#d8e6f2', fogNear: 30, fogFar: 200, skyTop: '#6aa6e0', skyHor: '#f2e8d8', sat: 1.06, vig: 0.2, shadowExt: 10 };
LIGHTS.campus = { sky: '#d8ecff', ground: '#7a8a5a', hemi: 1.2, sun: '#fff4dc', sunI: 1.7, az: 100, el: 55, fog: '#cfe4f4', fogNear: 40, fogFar: 260, skyTop: '#4d8fd6', skyHor: '#d6eaf6', sat: 1.08, vig: 0.2, shadowExt: 16 };
LIGHTS.campusGold = { sky: '#ffe0b8', ground: '#7a6a4a', hemi: 1.1, sun: '#ffc078', sunI: 1.6, az: 200, el: 22, fog: '#f0c8a0', fogNear: 40, fogFar: 240, skyTop: '#6a7ab8', skyHor: '#ffc890', sat: 1.12, vig: 0.28, shadowExt: 16 };
LIGHTS.kitchen = { sky: '#fff1dc', ground: '#a08a70', hemi: 1.25, sun: '#ffd9a8', sunI: 0.5, az: 40, el: 70, fog: '#e8dcc8', fogNear: 25, fogFar: 80, skyTop: '#f0c890', skyHor: '#f8dcb0', sat: 1.05, vig: 0.26 };
const qa = (a) => Math.round(a / 5) * 5;
const wave = (f) => ({ R: [140, qa(150 + 20 * Math.sin(f * Math.PI * 2 / 45))], L: 'hang' });
const LX = 60.0, LZ = 4.0; // Laras on the field centre circle
const SD = -1.0; // sun shadow direction on campus
// the shadow's walk: gate (z=-25.5) -> stone (z=-14, 1012) -> Laras (1366)
const shZ = (f) => (f < 1012 ? lerp(-25.5, -14.15, ramp(f, 836, 1012)) : f < 1050 ? -14.15 + 0.25 * M.smooth(ramp(f, 1012, 1050)) : f < 1288 ? lerp(-13.9, -2.0, ramp(f, 1050, 1288)) : lerp(-2.0, LZ, M.smooth(ramp(f, 1288, 1366))));
const shX = (f) => (f < 1288 ? 60.05 : lerp(60.05, LX, ramp(f, 1288, 1366)));
const shPs = (f) => { const walking = f < 1366 && !(f >= 1012 && f < 1050); const p = { step: walking ? (f - 836) / 30 * 1.2 / 1.4 : null, L: walking ? 'walk' : 'hang', R: walking ? 'walk' : 'hang' };
  if (f >= 981 && f < 1010) Object.assign(p, wave(f)); if (f >= 1012 && f < 1050) Object.assign(p, { L: 'shock', R: 'shock', tilt: q(-14 * Math.sin(Math.PI * ramp(f, 1012, 1050)), 0) }); return p; };
const fieldShadow = (f, o = {}) => groundShadow('laras', f, shX(f), 0.16, shZ(f), shPs(f), { dir: f < 1288 ? Math.PI : lerp(Math.PI, SD + Math.PI * 2, M.smooth(ramp(f, 1288, 1366))), s: 0.75, alpha: o.alpha ?? 0.55 });
const glowRing = (k) => (g, dw) => { g.strokeStyle = `rgba(255,240,170,${1 - k})`; g.lineWidth = 40 * (1 - k) + 6; ell(g, dw / 2, 500, 120 + k * 380, (120 + k * 380) * 0.9); g.stroke(); };
const timeline = (k) => (g, dw) => {
  g.beginPath(); g.roundRect(30, 120, dw - 60, 760, 50); fillStroke(g, 'rgba(255,255,255,0.95)', 10);
  g.strokeStyle = '#2a2030'; g.lineWidth = 14; g.beginPath(); g.moveTo(100, 560); g.lineTo(dw - 100, 560); g.stroke();
  g.beginPath(); g.moveTo(dw - 100, 560); g.lineTo(dw - 140, 530); g.moveTo(dw - 100, 560); g.lineTo(dw - 140, 590); g.stroke();
  const xNow = 330, xL = 330 + (dw - 520) * k;
  g.fillStyle = '#2a2030'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.fillText('SEKARANG', xNow, 680);
  g.save(); g.translate(xNow - 75, 300); g.scale(0.25, 0.25); g.filter = 'brightness(0)'; g.globalAlpha = 0.6; drawChar(g, CAST.laras, {}); g.restore();
  g.save(); g.translate(xL - 75, 300); g.scale(0.25, 0.25); drawChar(g, CAST.laras, { expr: 'worry' }); g.restore();
  ball(g, xNow, 560, 22, '#e0362f'); ball(g, xL, 560, 22, '#ffe81a');
  if (k > 0.5) { g.fillStyle = '#e0362f'; g.font = 'bold 64px sans-serif'; g.fillText('+5 MENIT', xL, 680); }
};
const shots = [
  // 1 recap: kitchen – Mama smiles at the doorway, Laras unseen beside her
  { f0: 0, light: 'kitchen', dof: { cinf: 3 },
    cam: [{ u: 0, pos: [120.4, 1.5, 1.9], look: [120.4, 1.1, -2.4], fov: 54 }, { u: 1, pos: [120.4, 1.5, 1.5], look: [120.4, 1.12, -2.4], fov: 53 }],
    actors: (lf, f) => [ch('mama', f, 119.75, 0, -1.95, { expr: 'smile', look: [1, 0] }, { seed: 9 }), ch('laras', f, 120.3, 0, -1.6, { expr: 'sad', look: [-0.7, 0] }, { shadow: false }),
      ch('laras', f, 121.25, 0, -3.25, { expr: 'smile' }, { tint: '#bfe3ff', alpha: 0.3, blob: false, shadow: false })],
    hud: (lf, f) => [hudText(f, 'BEBERAPA DETIK\nLEBIH CEPAT', 30, 0, 0.78, { size: 120 })] },
  // 2 morning terrace: no shadow on the wall at all — it is 5 minutes behind
  { f0: 179, light: 'morning', dof: { cinf: 4 }, world: () => ({ tLamp: 0 }),
    cam: [{ u: 0, pos: [0.3, 1.3, 3.6], look: [0.3, 1.2, -1.3], fov: 46 }, { u: 1, pos: [0.3, 1.32, 3.0], look: [0.3, 1.25, -1.3], fov: 44 }],
    actors: (lf, f) => [ch('laras', f, -0.1, 0, -0.9, { expr: f < 208 ? 'neutral' : 'scared', look: [0.7, 0], L: 'hang', R: f < 208 ? 'hang' : 'shock' }, { shadow: false })],
    hud: (lf, f) => [hudText(f, '5 MENIT', 210, 0, 0.82, { size: 160 }), hudCard(f, 'q', (g, dw) => { g.font = 'bold 600px sans-serif'; g.textAlign = 'center'; g.lineWidth = 30; g.strokeStyle = OL; g.strokeText('?', dw / 2, 760); g.fillStyle = '#ffffff'; g.fillText('?', dw / 2, 760); }, 225, 0, 0.3, 0.2, 0.35, 0.7)] },
  // 3 Haikal finally gets it
  { f0: 261, lift: 0.22, light: 'campus', dof: { cinf: 9 },
    cam: [{ u: 0, pos: [58.0, 1.5, 5.3], look: [57.7, 1.35, 2.95], fov: 38 }, { u: 1, pos: [58.0, 1.5, 4.9], look: [57.7, 1.38, 2.95], fov: 37 }],
    actors: (lf, f) => [ch('haikal', f, 57.6, 0, 2.95, { expr: f < 300 ? 'shock' : 'talk', talk: (f > 307 && f < 347) || (f > 358 && f < 385), L: 'hold', propL: bookHand, R: f < 300 ? 'head' : 'point', look: [0.6, 0] })],
    hud: (lf, f) => [hudCard(f, 'bulb', (g, dw) => { ell(g, dw / 2, 420, 220, 240); fillStroke(g, '#ffe81a', 18); g.fillStyle = '#c9ccd4'; g.fillRect(dw / 2 - 90, 640, 180, 120); g.strokeRect(dw / 2 - 90, 640, 180, 120); }, 268, 330, 0.28, 0.65, 0.35, 1),
      hudText(f, 'KAMU YANG KECEPETAN', 360, 0, 0.84, { size: 120 })] },
  // 4 timeline: the shadow is the only part of her still in the present
  { f0: 399, light: 'campus', dof: { cinf: 16 },
    cam: [{ u: 0, pos: [58.4, 1.35, 6.2], look: [58.0, 1.1, 3.0], fov: 40 }, { u: 1, pos: [58.35, 1.38, 5.7], look: [58.0, 1.12, 3.0], fov: 39 }],
    actors: (lf, f) => [ch('haikal', f, 57.6, 0, 2.95, { expr: 'talk', talk: f < 490, R: 'point', look: [0.6, 0] }), ch('laras', f, 58.45, 0, 3.15, { expr: 'shock', look: [-0.6, 0] }, { seed: 5 })],
    hud: (lf, f) => [hudCard(f, 'tl' + q(M.smooth(ramp(f, 405, 470)), 2), timeline(M.smooth(ramp(f, 405, 470))), 401, 0, 0, 0.5, 0.78, 1.3)] },
  // 5 "Terus, caranya balik?"
  { f0: 514, lift: 0.22, light: 'campus', dof: { cinf: 9 },
    cam: [{ u: 0, pos: [58.7, 1.55, 5.2], look: [58.45, 1.42, 3.15], fov: 38 }, { u: 1, pos: [58.7, 1.55, 4.9], look: [58.45, 1.44, 3.15], fov: 37 }],
    actors: (lf, f) => [ch('laras', f, 58.45, 0, 3.15, { expr: 'worry', talk: (f > 516 && f < 549), L: 'chin', look: [-0.6, 0] }, { seed: 5 })] },
  // 6 "If moving adds to the delay, you have to stay still. Until it catches up."
  { f0: 573, lift: 0.22, light: 'campus', dof: { cinf: 8 },
    cam: [{ u: 0, pos: [58.0, 1.5, 5.3], look: [57.75, 1.35, 2.95], fov: 38 }, { u: 1, pos: [58.1, 1.5, 4.8], look: [57.85, 1.38, 2.95], fov: 37 }],
    actors: (lf, f) => [ch('haikal', f, 57.6, 0, 2.95, { expr: f < 640 ? 'talk' : 'determined', talk: (f > 575 && f < 649) || (f > 661 && f < 693), R: f < 621 ? 'point' : 'hip', L: 'hold', propL: bookHand, look: [0.6, 0] })],
    hud: (lf, f) => [hudText(f, 'HARUS DIAM', 623, 0, 0.84, { size: 150 }), hudText(f, 'SAMPAI DIA NYUSUL', 663, 0, 0.7, { size: 110, col: '#ffffff' })] },
  // 7 noon: Laras stands perfectly still in the middle of the field (crane down)
  { f0: 718, light: 'campus', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [60.6, 9.0, 16.0], look: [60.0, 0.5, 2.0], fov: 46 }, { u: 1, pos: [60.4, 2.6, 11.0], look: [60.0, 0.7, 3.0], fov: 44 }],
    actors: (lf, f) => [ch('laras', f, LX, 0, LZ, { expr: 'determined' }, { shadow: false }), ch('haikal', f, 61.5, 0, 5.2, { expr: 'worry', L: 'hold', propL: bookHand, look: [-0.7, 0] }, { s: 0.75 })] },
  // 8 the shadow walks in through the gate, repeating her morning
  { f0: 834, light: 'campus', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [61.4, 4.6, -18.0], look: [60.0, 0.3, -25.0], fov: 46 }, { u: 1, pos: [61.2, 4.0, -15.0], look: [60.0, 0.3, -21.0], fov: 46 }],
    actors: (lf, f) => [fieldShadow(f, { alpha: 0.6 })],
    hud: (lf, f) => [hudText(f, 'MASUK GERBANG', 838, 950, 0.84, { size: 130, col: '#ffffff' })] },
  // 9 follow: walking, waving, tripping on the same stone
  { f0: 950, light: 'campus', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [61.6, 3.6, -11.0], look: [60.1, 0.2, -17.5], fov: 44 }, { u: 1, pos: [61.4, 3.2, -9.6], look: [60.1, 0.2, -14.0], fov: 44 }],
    actors: (lf, f) => [fieldShadow(f, { alpha: 0.6 })],
    hud: (lf, f) => [hudText(f, 'BERJALAN', 952, 981, 0.84, { size: 140, col: '#ffffff' }), hudText(f, 'MELAMBAI', 981, 1012, 0.84, { size: 140, col: '#ffffff' }), hudText(f, 'TERSANDUNG', 1012, 0, 0.84, { size: 140, col: '#ffffff' })] },
  // 10 five minutes. itchy nose
  { f0: 1063, lift: 0.22, light: 'campus', dof: { cinf: 10 },
    cam: [{ u: 0, pos: [60.15, 1.6, 6.1], look: [60.0, 1.5, 4.0], fov: 38 }, { u: 1, pos: [60.12, 1.6, 5.6], look: [60.0, 1.52, 4.0], fov: 36 }],
    actors: (lf, f) => [ch('laras', f, LX, 0, LZ, { expr: f < 1111 ? 'determined' : 'worry', sweat: f > 1111, look: [0, 0.4] }, { shadow: false }),
      f >= 1115 ? card('itch', (g, dw) => { g.strokeStyle = '#e0362f'; g.lineWidth = 22; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(dw / 2 - 160 + i * 160, 300); g.quadraticCurveTo(dw / 2 - 120 + i * 160, 380, dw / 2 - 160 + i * 160, 460); g.stroke(); } }, LX + 0.2, 1.3, LZ + 0.05, 0.12, { asp: 1 }) : null],
    hud: (lf, f) => [hudText(f, '5 MENIT', 1067, 1111, 0.84, { size: 150 }), hudText(f, 'GATAL…', 1113, 0, 0.84, { size: 140 })] },
  // 11 legs trembling (slow sway + tremble marks, no frame jitter)
  { f0: 1150, light: 'campus', dof: { cinf: 9 },
    cam: [{ u: 0, pos: [60.3, 0.7, 6.0], look: [60.0, 0.55, 4.0], fov: 40 }, { u: 1, pos: [60.28, 0.72, 5.7], look: [60.0, 0.55, 4.0], fov: 39 }],
    actors: (lf, f) => [ch('laras', f, LX, 0, LZ, { expr: 'worry', sweat: true, tilt: q(2 * Math.sin(f * Math.PI * 2 / 36), 0) }, { shadow: false }),
      card('trem', (g, dw) => { g.strokeStyle = '#2a2030'; g.lineWidth = 16; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(dw / 2 + s * (260 + i * 50), 380 + i * 90); g.lineTo(dw / 2 + s * (300 + i * 50), 420 + i * 90); g.stroke(); } }, LX, 0.25, LZ + 0.06, 0.32, { asp: 1 })],
    hud: (lf, f) => [hudText(f, 'GEMETAR', 1154, 0, 0.84, { size: 140, col: '#ffffff' })] },
  // 12 Haikal whispers
  { f0: 1204, lift: 0.22, light: 'campus', dof: { cinf: 9 },
    cam: [{ u: 0, pos: [61.75, 1.55, 7.0], look: [61.5, 1.42, 5.2], fov: 38 }, { u: 1, pos: [61.72, 1.55, 6.7], look: [61.5, 1.44, 5.2], fov: 37 }],
    actors: (lf, f) => [ch('haikal', f, 61.5, 0, 5.2, { expr: 'worry', talk: (f > 1206 && f < 1220) || (f > 1253 && f < 1266), L: 'chin', look: [-0.8, 0] }, { s: 0.75 })],
    hud: (lf, f) => [hudText(f, '"JANGAN GERAK"', 1208, 1250, 0.84, { size: 120, col: '#ffffff' }), hudText(f, '"DIKIT LAGI"', 1254, 0, 0.84, { size: 130, col: '#ffffff' })] },
  // 13 the shadow arrives and attaches to her feet
  { f0: 1286, light: 'campus', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [61.3, 3.4, 8.8], look: [60.0, 0.3, 1.5], fov: 46 }, { u: 1, pos: [61.0, 3.0, 8.4], look: [60.0, 0.4, 3.0], fov: 44 }],
    actors: (lf, f) => [ch('laras', f, LX, 0, LZ, { expr: f < 1366 ? 'worry' : 'smile' }, { shadow: false }), fieldShadow(f, { alpha: 0.55 }),
      f >= 1366 && f < 1400 ? card('gr' + q(ramp(f, 1366, 1400), 2), glowRing(ramp(f, 1366, 1400)), LX, 0.2, LZ, 1.6, { asp: 1, face: [-Math.PI / 2, 0, 0] }) : null],
    hud: (lf, f) => [hudText(f, 'MENEMPEL', 1368, 0, 0.84, { size: 150 })] },
  // 14 phone rings: Mama
  { f0: 1384, lift: 0.22, light: 'campus', dof: { cinf: 12 },
    cam: [{ u: 0, pos: [60.25, 1.6, 6.0], look: [60.0, 1.45, 4.0], fov: 40 }, { u: 1, pos: [60.22, 1.6, 5.7], look: [60.0, 1.47, 4.0], fov: 39 }],
    actors: (lf, f) => [ch('laras', f, LX, 0, LZ, { expr: f < 1440 ? 'shock' : 'smile', R: f < 1445 ? 'phone' : 'ear', phone: true, look: [0.3, 0.5] }, { shadow: false })],
    hud: (lf, f) => [f < 1450 ? hudCard(f, 'rp' + Math.floor(f / 4), (g, dw) => ringPhone(g, dw, 'Mama', f / 30), 1388, 1450, 0, 0.42, 0.95, 0.62) : null] },
  // 15 Mama on the phone in the kitchen: "Laras? Mama kok tiba-tiba kangen, ya."
  { f0: 1452, lift: 0.22, light: 'kitchen', dof: { cinf: 8 },
    cam: [{ u: 0, pos: [120.0, 1.45, 0.9], look: [119.75, 1.25, -1.95], fov: 40 }, { u: 1, pos: [119.95, 1.45, 0.5], look: [119.75, 1.27, -1.95], fov: 39 }],
    actors: (lf, f) => [ch('mama', f, 119.75, 0, -1.95, { expr: 'smile', talk: (f > 1456 && f < 1470) || (f > 1480 && f < 1513), R: 'ear', phone: true, L: 'belly' }, { seed: 9 })],
    hud: (lf, f) => [hudText(f, '"MAMA KANGEN"', 1482, 0, 0.84, { size: 130, col: '#ffffff' })] },
  // 16 on time this time
  { f0: 1541, light: 'campus', dof: { cinf: 6 },
    cam: [{ u: 0, pos: [60.9, 1.8, 7.6], look: [60.1, 1.0, 4.0], fov: 42 }, { u: 1, pos: [60.8, 1.75, 7.0], look: [60.1, 1.0, 4.0], fov: 42 }],
    actors: (lf, f) => [ch('laras', f, LX, 0, LZ, { expr: 'laugh', R: 'ear', phone: true, L: 'belly' }, { shadow: false }), groundShadow('laras', f, LX, 0.16, LZ, { R: 'ear', phone: true, L: 'belly' }, { dir: SD, s: 0.75, alpha: 0.5 })],
    hud: (lf, f) => [hudText(f, 'TEPAT WAKTU ✓', 1567, 0, 0.84, { size: 140 })] },
  // 17 golden hour: question
  { f0: 1648, light: 'campusGold', dof: { cinf: 0 },
    cam: [{ u: 0, pos: [61.6, 2.6, 9.5], look: [60.0, 0.6, 3.5], fov: 44 }, { u: 1, pos: [61.2, 3.4, 10.4], look: [60.0, 0.5, 3.5], fov: 46 }],
    actors: (lf, f) => [ch('laras', f, LX, 0, LZ, { expr: 'smile', look: [0.4, 0.6] }, { shadow: false }), groundShadow('laras', f, LX, 0.16, LZ, {}, { dir: 2.4, s: 0.95, alpha: 0.55 }),
      ch('haikal', f, 61.3, 0, 5.0, { expr: 'smile', L: 'hold', propL: bookHand }, { s: 0.75 })],
    hud: (lf, f) => [hudText(f, 'TUNGGU DIA…\nATAU TINGGALKAN?', 1652, 1783, 0.7, { size: 120 }), hudText(f, 'FOLLOW', 1783, 0, 0.86, { size: 150, col: '#ffffff' }), hudCard(f, 'logoF', (g, dw) => logo(g, dw, 'CERITA LAINNYA'), 1783, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { s._hud = s.hud; });
const S = build(TOTAL, shots, { world: () => ({ tripod: false }) });
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
