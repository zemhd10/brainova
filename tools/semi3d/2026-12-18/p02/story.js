// Bintangnya Sebanyak Itu, Kenapa Langit Malam Gelap? (51.19 s, 1536 f). Brainova × Arka. World: world_arka.js (atap gedung malam + markas).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen, notebookHand } from './arka.js';
import { spyglassHand, oldBookHand, sightLines, starGlare, olbersCard, timeline, lightTravel, expand, writerCard, mixHex } from './props_langit.js';
import { RF } from './world.js';
const TOTAL = 1536;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.atap = { sky: '#8a9ad8', ground: '#2e2846', hemi: 1.15, sun: '#b8c8ff', sunI: 0.9, az: 200, el: 40, fog: '#1b2244', fogNear: 40, fogFar: 160, skyTop: '#03061a', skyHor: '#1e2758', stars: 1, sat: 1.06, vig: 0.3, shadowExt: 8 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const X = RF[0], AZ = 0.6;
const ATAP = { zone: 'atap', moonX: 0, moonY: -80, moonS: 1 };
const MKW = { zone: 'markas' };
const ark = (f, ps, o = {}) => arka(f, o.x ?? X, o.z ?? AZ, ps, o);
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
const ROOF = [{ u: 0, pos: [X + 0.45, 1.0, 3.6], look: [X - 0.25, 2.7, -6], fov: 52 }, { u: 1, pos: [X + 0.4, 1.0, 3.25], look: [X - 0.25, 2.7, -6], fov: 51 }];
const ROOFr = [{ u: 0, pos: [X + 0.4, 1.0, 3.25], look: [X - 0.25, 2.7, -6], fov: 51 }, { u: 1, pos: [X + 0.45, 1.0, 3.6], look: [X - 0.25, 2.7, -6], fov: 52 }];
const UP = { expr: 'curious', L: 'hip', R: 'up', propR: torchHand(-1.25, 1), look: [-0.4, -0.8], headTilt: -4 };
// bright-sky light for shot 3 (k = 0..1)
const brightMod = (k) => ({ skyTop: mixHex('#03061a', '#fff3cc', k), skyHor: mixHex('#1e2758', '#ffffff', k), fog: mixHex('#1b2244', '#fff6dc', k), hemi: 1.15 + 0.6 * k, stars: 1 - k, sky: mixHex('#8a9ad8', '#ffffff', k) });
const shots = [
  // 1 hook (frame 0): rooftop, dark sky with few stars; Arka points his torch upward, curious
  { f0: 0, light: 'atap', dof: { cinf: 0 }, world: () => ATAP, cam: ROOF,
    actors: (lf, f) => [ark(f, f < 117 ? UP : { ...POSE.penasaran, R: 'up', propR: torchHand(-1.25, 1), look: [0.2, -0.2] })],
    hud: (lf, f) => [hudText(f, 'LANGIT MALAM...', -9, 180, 0.88, { size: 100, col: '#ffffff' }), hudText(f, 'KENAPA GELAP?', 83, 180, 0.74, { size: 110, col: '#ffe81a' })] },
  // 2 "Kalau alam semesta tak berujung dan penuh bintang, ke mana pun kamu melihat, pasti mentok di bintang."
  { f0: 180, light: 'atap', dof: { cinf: 6 }, world: () => ATAP,
    cam: [{ u: 0, pos: [X + 0.3, 1.3, AZ + 2.3], look: [X, 1.6, AZ], fov: 46 }, { u: 1, pos: [X + 0.25, 1.3, AZ + 2.0], look: [X, 1.6, AZ], fov: 45 }],
    actors: (lf, f) => [ark(f, f < 275 ? { expr: 'curious', L: 'hip', R: 'point', look: [-0.3, -0.6] } : { expr: 'smile', L: 'point', R: 'up', look: [0.3, -0.6] }, { z: AZ - 0.4 })],
    hud: (lf, f) => [D(f, 'sl' + er(f, 230, 345), sightLines(er(f, 230, 345)), 184, { y: 0.5, s: 0.8 }), hudText(f, 'SETIAP ARAH = BINTANG', 318, 358, 0.9, { size: 76, col: '#ffe81a' })] },
  // 3 "Harusnya, langit malam seterang siang." sky turns white; Arka shields his eyes
  { f0: 358, light: 'atap', lightMod: (lf) => brightMod(q(M.smooth(ramp(lf + 358, 372, 400)), 2)), dof: { cinf: 0 }, world: () => ATAP,
    cam: [{ u: 0, pos: [X + 0.45, 1.0, 3.4], look: [X - 0.2, 2.4, -6], fov: 52 }, { u: 1, pos: [X + 0.4, 0.95, 3.1], look: [X - 0.2, 2.4, -6], fov: 51 }],
    actors: (lf, f) => [ark(f, f < 392 ? { expr: 'curious', L: 'hip', R: 'up', look: [-0.4, -0.8] } : { expr: 'shock', L: 'shock', R: 'head', tuft: 1, look: [0, 0.2], blink: 0.6 })],
    hud: (lf, f) => [f >= 380 ? D(f, 'glare', starGlare, 380, { y: 0.45, s: 1.1, asp: 1.0, noPop: true }) : null, hudText(f, 'SETERANG SIANG?!', 392, 462, 0.86, { size: 110, col: '#ff6a3a' })].map((h) => {
      if (h && h.key === 'glare') h.alpha = q(0.75 * M.smooth(ramp(f, 380, 405)), 2); return h; }) },
  // 4 "Namanya paradoks Olbers, dari astronom Jerman, Heinrich Olbers." markas, case card
  { f0: 462, flash: true, light: 'markasT', dof: { cinf: 12 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.4, 1.4, 2.3], look: [0.2, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.32, 1.38, 2.0], look: [0.2, 1.45, -0.6], fov: 45 }],
    actors: (lf, f) => [arkM(f, { ...POSE.penasaran, L: 'hold', propL: notebookOpen, R: 'point', propR: torchHand(-0.5, 1) }, { x: -0.4 })],
    hud: (lf, f) => [D(f, 'ol' + er(f, 512, 540), olbersCard(er(f, 512, 540)), 466, { y: 0.38, s: 0.95 })] },
  // 5 "Aku cari jawabannya. Ternyata alam semesta punya umur, sekitar tiga belas koma delapan miliar tahun."
  { f0: 600, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }],
    actors: (lf, f) => [arkM(f, f < 656 ? POSE.mencatat : POSE.menjelaskan, { x: -0.3 })],
    hud: (lf, f) => [hudText(f, 'AKU CARI JAWABANNYA', 604, 656, 0.9, { size: 76, col: '#ffffff' }), f >= 656 ? D(f, 'tl' + er(f, 660, 760), timeline(er(f, 660, 760)), 656, { y: 0.4, s: 0.85 }) : null,
      hudText(f, 'ALAM SEMESTA PUNYA UMUR', 656, 795, 0.9, { size: 70, col: '#ffe81a' })] },
  // 6 "Cahaya dari bintang yang terlalu jauh belum sempat sampai ke Bumi." rooftop, Arka peeks through a spyglass
  { f0: 795, flash: true, light: 'atap', dof: { cinf: 6 }, world: () => ATAP,
    cam: [{ u: 0, pos: [X + 0.35, 1.3, AZ + 2.1], look: [X, 1.62, AZ], fov: 45 }, { u: 1, pos: [X + 0.3, 1.3, AZ + 1.85], look: [X, 1.62, AZ], fov: 44 }],
    actors: (lf, f) => [ark(f, { expr: 'curious', L: 'hip', R: 'spyglass', propR: spyglassHand, look: [-0.4, -0.5], blink: f > 830 ? 0.5 : undefined }, { z: AZ - 0.3 })],
    hud: (lf, f) => [D(f, 'lt' + er(f, 805, 880) + '_' + q((f / 30) % 1, 1), lightTravel(er(f, 805, 880), q((f / 30) % 1, 1)), 798, { y: 0.5, s: 0.8 }), hudText(f, 'CAHAYANYA BELUM SAMPAI', 840, 905, 0.9, { size: 72, col: '#ffe81a' })] },
  // 7 "Alam semesta juga terus mengembang, jadi cahaya galaksi terjauh melemah dan bergeser ke warna yang tak terlihat mata."
  { f0: 905, light: 'atap', dof: { cinf: 0 }, world: () => ATAP, cam: ROOFr,
    actors: (lf, f) => [ark(f, f < 971 ? { expr: 'curious', L: 'hip', R: 'up', look: [-0.4, -0.8] } : { ...POSE.menjelaskan, R: 'up', look: [-0.3, -0.6] })],
    hud: (lf, f) => [D(f, 'ex' + er(f, 912, 1095), expand(er(f, 912, 1095)), 908, { y: 0.4, s: 0.88 }), hudText(f, 'ALAM SEMESTA MENGEMBANG', 911, 1118, 0.9, { size: 70, col: '#ffe81a' })] },
  // 8 "Yang bikin aku kaget, jawaban pertama yang diterbitkan justru datang dari penulis cerita seram, Edgar Allan Poe."
  { f0: 1118, flash: true, light: 'markasT', dof: { cinf: 10 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }],
    actors: (lf, f) => [arkM(f, f < 1166 ? { ...POSE.kaget, R: 'hold', propR: oldBookHand } : { expr: 'grin', L: 'hip', R: 'hold', propR: oldBookHand, look: [0.2, -0.2] }, { x: -0.3 })],
    hud: (lf, f) => [hudText(f, 'YANG BIKIN KAGET...', 1122, 1166, 0.9, { size: 90, col: '#ffffff' }), f >= 1166 ? D(f, 'wr' + er(f, 1170, 1195) + '_' + q((f / 40) % 1, 1), writerCard(er(f, 1170, 1195), q((f / 40) % 1, 1)), 1166, { y: 0.4, s: 0.85 }) : null,
      hudText(f, 'JAWABAN PERTAMA:', 1166, 1285, 0.9, { size: 84, col: '#ffe81a' }), hudText(f, 'EDGAR ALLAN POE', 1285, 1330, 0.9, { size: 90, col: '#ffe81a' })] },
  // 9 "Jadi, langit malam yang gelap itu bukti bahwa alam semesta punya awal. Follow Brainova..." back to the dark rooftop (loop)
  { f0: 1330, flash: true, light: 'atap', dof: { cinf: 0 }, world: () => ATAP, cam: ROOFr,
    actors: (lf, f) => [ark(f, f < 1355 ? { expr: 'smile', L: 'hip', R: 'up', propR: torchHand(-1.25, 1), look: [-0.4, -0.8] } : { expr: 'smile', L: 'hip', R: 'up', propR: torchHand(-1.25, 0), look: [-0.4, -0.8] })],
    hud: (lf, f) => [hudText(f, 'GELAP = ADA AWALNYA', 1355, 1472, 0.88, { size: 90, col: '#ffe81a' }), f >= 1472 ? D(f, 'logo', (g, dw) => logo(g, dw), 1472, { y: 0.5, s: 0.55, asp: 1.3 }) : null,
      hudText(f, 'FOLLOW BRAINOVA', 1472, 0, 0.88, { size: 100, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
