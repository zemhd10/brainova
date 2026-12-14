// Hujan Daging di Kentucky 1876 (42.17 s, 1265 f). Brainova × Arka. World: world_arka.js (desa 1876 + markas).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard } from './props_bv.js';
import { twoChoices } from './props_ojol.js';
import { arka, POSE, torchHand, notebookOpen } from './arka.js';
import { archive, chunk5, tasteBubble, samples, vulture, bigQ } from './props_daging.js';
import { DS } from './world.js';
const TOTAL = 1265;
LIGHTS.desa = { sky: '#d8ecff', ground: '#8a9a60', hemi: 1.15, sun: '#fff2d8', sunI: 1.8, az: 130, el: 45, fog: '#d8ecf8', fogNear: 40, fogFar: 180, skyTop: '#4a90e0', skyHor: '#d8ecf8', sat: 1.1, vig: 0.2, shadowExt: 12 };
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const X = DS[0], AZ = 0.4;
// umbrella in Arka's right hand ('reach' pose -> hand ~0.54 m right, 0.8 m up)
const UMB = { on: 1, x: 0.46, y: 0.83, z: AZ + 0.03, s: 0.85 }; // local to the desa zone
const desa = (meatOn, umb, k = 1) => ({ zone: 'desa', meat: { on: meatOn, k }, umb: umb ? UMB : null });
const MKW = { zone: 'markas' };
const ark = (f, ps, o = {}) => arka(f, o.x ?? X, o.z ?? AZ, ps, o);
const arkM = (f, ps) => arka(f, 0, -0.6, ps);
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
const UMBP = (expr = 'shock') => ({ expr, L: 'shock', R: 'shrug', look: [-0.2, -0.6], tuft: 1 });
const HOOK = [{ u: 0, pos: [X + 0.6, 1.3, AZ + 3.1], look: [X + 0.2, 1.45, AZ - 1], fov: 50 }, { u: 1, pos: [X + 0.5, 1.3, AZ + 2.8], look: [X + 0.2, 1.45, AZ - 1], fov: 49 }];
const MKMED = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0, 1.5, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0, 1.5, -0.6], fov: 45 }];
const vult = (f, i, sick = false) => { const a = f * 0.012 + i * 2.1, r = 1.6 + i * 0.5; const fl = q(0.5 + 0.5 * Math.sin(f * 0.16 + i), 1);
  return card('vu' + fl + (sick ? 's' : ''), vulture(fl, sick), X + Math.cos(a) * r, 3.9 + i * 0.6, -1.6 + Math.sin(a) * r * 0.5, 1.15, { asp: 1.1 }); };
const shots = [
  // 1 hook: 3 Maret 1876, umbrella, cartoon meat falling (frame 0)
  { f0: 0, light: 'desa', dof: { cinf: 2 }, world: () => desa(1, 1), cam: HOOK,
    actors: (lf, f) => [ark(f, f < 233 ? UMBP('curious') : UMBP('shock'))],
    hud: (lf, f) => [hudText(f, '3 MARET 1876', 0, 82, 0.88, { size: 110, col: '#ffffff' }), hudText(f, 'KENTUCKY, AMERIKA', 82, 171, 0.88, { size: 90, col: '#ffffff' }),
      hudText(f, 'BUKAN AIR...', 171, 233, 0.88, { size: 120, col: '#ffffff' }), hudText(f, 'HUJAN DAGING?!', 233, 274, 0.88, { size: 110, col: '#ff7a8a' })] },
  // 2 "Aku nemu laporannya, dan ini kejadian nyata." archive in the markas
  { f0: 274, flash: true, light: 'markasT', dof: { cinf: 12 }, world: () => MKW, cam: MKMED,
    actors: (lf, f) => [arkM(f, { expr: 'curious', L: 'hold', propL: notebookOpen, R: 'point', propR: torchHand(-0.6, 1) })],
    hud: (lf, f) => [D(f, 'ar' + er(f, 308, 320), archive(er(f, 308, 320)), 276, { y: 0.38, s: 0.85 }), hudText(f, 'KEJADIAN NYATA', 308, 361, 0.88, { size: 110, col: '#ffe81a' })] },
  // 3 "Selama beberapa menit, potongan daging merah berjatuhan di Olympia Springs, Bath County." wide village
  { f0: 361, light: 'desa', dof: { cinf: 0 }, world: () => desa(1, 0),
    cam: [{ u: 0, pos: [X - 2.5, 2.2, 7.5], look: [X, 1.8, -4], fov: 52 }, { u: 1, pos: [X + 1.5, 2.0, 6.8], look: [X, 1.8, -4], fov: 50 }],
    actors: (lf, f) => [ark(f, { expr: 'shock', L: 'shock', R: 'shock', look: [0, -0.6] }, { x: X + 0.3, z: 1.0 })],
    hud: (lf, f) => [hudText(f, 'BEBERAPA MENIT', 363, 397, 0.88, { size: 100, col: '#ffffff' }), hudText(f, 'OLYMPIA SPRINGS', 397, 508, 0.88, { size: 100, col: '#ffe81a' }), hudText(f, 'BATH COUNTY, KENTUCKY', 466, 508, 0.76, { size: 70, col: '#ffffff' })] },
  // 4 "Kebanyakan seukuran lima kali lima sentimeter." chunk + ruler
  { f0: 508, light: 'desa', dof: { cinf: 8 }, world: () => desa(1, 0, 0.4),
    cam: [{ u: 0, pos: [X + 0.25, 1.5, AZ + 1.6], look: [X, 1.6, AZ], fov: 44 }, { u: 1, pos: [X + 0.2, 1.5, AZ + 1.35], look: [X, 1.6, AZ], fov: 43 }],
    actors: (lf, f) => [ark(f, { expr: 'curious', L: 'hold', R: 'hold', look: [0, -0.3] })],
    hud: (lf, f) => [D(f, 'c5' + er(f, 525, 560), chunk5(er(f, 525, 560)), 509, { y: 0.45, s: 0.7 })] },
  // 5 "Dua pria nekat mencicipinya. Katanya, rasanya mirip daging rusa atau domba." two generic 1870s men
  { f0: 591, flash: true, light: 'desa', dof: { cinf: 3 }, world: () => desa(0, 0),
    cam: [{ u: 0, pos: [X + 0.2, 1.4, 3.9], look: [X + 0.1, 1.45, 0.4], fov: 50 }, { u: 1, pos: [X + 0.1, 1.4, 3.5], look: [X + 0.1, 1.45, 0.4], fov: 49 }],
    actors: (lf, f) => [ch('farmer', f, X - 0.35, 0, 0.3, { expr: f < 640 ? 'skeptic' : 'worry', L: 'hold', R: 'chin', talk: f >= 605 && f < 640 }, { s: 0.76, seed: 4 }),
      ch('photog', f, X + 0.4, 0, 0.3, { expr: f < 650 ? 'grin' : 'skeptic', L: 'hip', R: 'mouth', talk: f >= 600 && f < 630 }, { s: 0.77, seed: 9 }),
      ark(f, { expr: 'worry', L: 'cross', R: 'mouth', look: [-0.6, 0] }, { x: X + 1.25, z: 0.0 })],
    hud: (lf, f) => [hudText(f, 'DICICIPI!', 594, 651, 0.88, { size: 120, col: '#ffe81a' }),
      D(f, 'tb0', tasteBubble(0), 668, { x: -0.25, y: 0.55, s: 0.42, asp: 1.1, t1: 734 }), D(f, 'tb1', tasteBubble(1), 690, { x: 0.25, y: 0.55, s: 0.42, asp: 1.1, t1: 734 }),
      hudText(f, 'RASA RUSA? DOMBA?', 668, 734, 0.88, { size: 80, col: '#ffffff' })] },
  // 6 "Tujuh sampel diperiksa. Hasilnya: jaringan paru-paru, otot, dan tulang rawan."
  { f0: 734, flash: true, light: 'markasT', dof: { cinf: 12 }, world: () => MKW, cam: MKMED,
    actors: (lf, f) => [arkM(f, POSE.mencatat)],
    hud: (lf, f) => { const n = f < 795 ? 0 : f < 829 ? 1 : f < 842 ? 2 : 3; return [D(f, 'sp' + n, samples(n), 735, { y: 0.32, s: 0.95, noPop: f > 760 })]; } },
  // 7 "Lalu dari mana asalnya?" looking up at the clear sky
  { f0: 882, flash: true, light: 'desa', dof: { cinf: 0 }, world: () => desa(0, 0),
    cam: [{ u: 0, pos: [X + 0.4, 0.9, AZ + 2.6], look: [X, 2.4, AZ - 2], fov: 50 }, { u: 1, pos: [X + 0.35, 0.9, AZ + 2.3], look: [X, 2.6, AZ - 2], fov: 49 }],
    actors: (lf, f) => [ark(f, { expr: 'curious', L: 'hip', R: 'head', look: [0, -0.9], headTilt: -6 })],
    hud: (lf, f) => [D(f, 'q', bigQ, 886, { y: 0.55, s: 0.6, asp: 0.8 }), hudText(f, 'DARI MANA?', 886, 938, 0.88, { size: 120, col: '#ffe81a' })] },
  // 8 "Seorang dokter waktu itu punya jawaban paling masuk akal, sekaligus paling jorok: muntahan burung nasar ..."
  { f0: 938, light: 'desa', dof: { cinf: 0 }, world: () => desa(0, 0),
    cam: [{ u: 0, pos: [X + 0.3, 1.2, 4.2], look: [X + 0.2, 2.6, -2], fov: 54 }, { u: 1, pos: [X + 0.2, 1.1, 3.8], look: [X + 0.1, 3.0, -2], fov: 54 }],
    actors: (lf, f) => [ch('unger', f, X - 0.4, 0, 0.6, { expr: 'smile', L: 'hip', R: 'up', look: [0.2, -0.8] }, { s: 0.76, seed: 6 }),
      ark(f, f < 1074 ? { expr: 'curious', L: 'hip', R: 'chin', look: [-0.4, -0.3] } : { expr: 'worry', L: 'belly', R: 'mouth', look: [0, -0.8] }, { x: X + 0.45, z: 0.6 }),
      vult(f, 0, f >= 1080), vult(f, 1), vult(f, 2)],
    hud: (lf, f) => [hudText(f, 'KATA DOKTER:', 940, 1021, 0.88, { size: 100, col: '#ffffff' }), hudText(f, 'PALING JOROK...', 1021, 1074, 0.88, { size: 100, col: '#ffe81a' }), hudText(f, 'MUNTAHAN NASAR', 1074, 1171, 0.88, { size: 100, col: '#b8f06a' })] },
  // 9 "Kalau kamu ada di sana, berani ikut mencicipi? Tulis komentarmu." back to the umbrella (loop)
  { f0: 1171, flash: true, light: 'desa', dof: { cinf: 2 }, world: () => desa(1, 1), cam: [{ u: 0, pos: [X + 0.5, 1.3, AZ + 2.8], look: [X + 0.2, 1.45, AZ - 1], fov: 49 }, { u: 1, pos: [X + 0.6, 1.3, AZ + 3.1], look: [X + 0.2, 1.45, AZ - 1], fov: 50 }],
    actors: (lf, f) => [ark(f, f < 1235 ? UMBP('grin') : UMBP('curious'))],
    hud: (lf, f) => [hudCard(f, 'ch', (g, dw) => twoChoices(g, dw, 'CICIPI', 'KABUR', '#e0703a', '#2bb3a3'), 1173, 0, 0, 0.6, 0.6, 1.0),
      hudText(f, 'FOLLOW BRAINOVA', 1240, 0, 0.88, { size: 100, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
