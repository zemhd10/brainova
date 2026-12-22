// Dentuman dari Indonesia Ini Terdengar Hampir 5.000 Km? (46.90 s, 1407 f). Brainova × Arka. World: world_krakatau.js (pulau Samudra Hindia + kapal 1883 + gunung api VL + pantai malam + markas).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, notebookOpen, notebookHand } from './arka.js';
import { CAST } from './chars.js';
import { oceanMap, dateCard, logCard, candleCard, baroCard, globeCard } from './props_krakatau.js';
import { PL, SH, VL, PT, DECK } from './world.js';
const TOTAL = 1407;
LIGHTS.pulau = { sky: '#d8eeff', ground: '#8aa0a0', hemi: 1.15, sun: '#fff2d8', sunI: 1.8, az: 200, el: 40, fog: '#cfe6f6', fogNear: 80, fogFar: 600, skyTop: '#3f8ee0', skyHor: '#d8eefa', sat: 1.1, vig: 0.2, waterDeep: '#1f6a98', waterShal: '#3fa8c8', glint: '#8ad0ec', shadowExt: 14 };
LIGHTS.ash = { sky: '#a8a8b0', ground: '#4a4a52', hemi: 1.0, sun: '#d0ccc4', sunI: 0.7, az: 70, el: 40, fog: '#7a7880', fogNear: 40, fogFar: 520, skyTop: '#3a3a44', skyHor: '#8a8690', sat: 0.88, vig: 0.34, waterDeep: '#2a3440', waterShal: '#46525e', glint: '#5a6672', shadowExt: 18 };
LIGHTS.vulk = { sky: '#ffd9b0', ground: '#6a5a48', hemi: 1.1, sun: '#fff0d8', sunI: 1.6, az: 60, el: 35, fog: '#e8c8a8', fogNear: 60, fogFar: 260, skyTop: '#5a7ab0', skyHor: '#f0c8a0', sat: 1.1, vig: 0.25, shadowExt: 40 };
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.pantai = { ...LIGHTS.night, hemi: 0.95, vig: 0.4, sat: 0.95 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 90) => q((f / per) % 1, 2);
const PX = PL[0], SX = SH[0], VX = VL[0], TX = PT[0];
const MARKAS = { zone: 'markas' };
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.42, o.s || 0.9, o.asp || 1.0, { noPop: o.noPop });
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
// 19th-century island police officer, seen from behind (no face): navy coat, cap
const OFFICER = { ...CAST.harun, hair: 'captain', hairCol: '#2a1e16', col: '#253a66', pads: '#d9b24a', pants: '#253048', top: 'coat', nametag: null, ht: false, mous: null };
const officer = (f) => ch('harun', f, PX + 0.1, 0.64, -11.2, { back: true, L: 'hang', R: 'hang' }, { s: 0.74, seed: 3, spec: OFFICER, blob: false });
// far rings (hook): 4 rings expanding from the horizon, period 2.4 s, staggered
const farRings = (f) => { const r = [0, 1, 2, 3].map((i) => q(6 + (((f / 72) + i / 4) % 1) * 150, 1)); const fade = [0, 1, 2, 3].map((i) => q(0.9 * (1 - (((f / 72) + i / 4) % 1)), 2)); return { z: -260, y: 0, r, fade, a: 1 }; };
// loop: one big ring sweeping toward and past the camera over the island
const nearRings = (f, a) => { const t = ramp(f, a, a + 60); return { z: q(-40 + 52 * t, 2), y: 0, r: [18, 15.5, 13], fade: [0.85, 0.5, 0.3], a: q(1 - ramp(f, a + 50, a + 62), 2) }; };
const CAM_DOCK = [{ u: 0, pos: [PX + 0.25, 1.75, -5.4], look: [PX - 0.1, 1.55, -40], fov: 50 }, { u: 1, pos: [PX + 0.22, 1.75, -7.0], look: [PX - 0.1, 1.55, -40], fov: 49 }];
const CAM_ISL = [{ u: 0, pos: [PX + 2.6, 1.7, -14.5], look: [PX, 1.3, -8.5], fov: 52 }, { u: 1, pos: [PX + 2.3, 1.7, -14.0], look: [PX, 1.3, -8.5], fov: 51 }];
const CAM_MH = [{ u: 0, pos: [0.2, 1.3, 2.4], look: [0.05, 1.7, -0.6], fov: 50 }, { u: 1, pos: [0.16, 1.3, 2.2], look: [0.05, 1.7, -0.6], fov: 49 }];
const CAM_M = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }];
const CAM_V = [{ u: 0, pos: [VX + 6, 5, 48], look: [VX, 11, -12], fov: 50 }, { u: 1, pos: [VX + 3, 6, 43], look: [VX, 14, -12], fov: 52 }];
const CAM_SHIP = [{ u: 0, pos: [SX + 7, 2.6, 14], look: [SX, 3.3, 0], fov: 48 }, { u: 1, pos: [SX + 6.4, 2.6, 13], look: [SX, 3.3, 0], fov: 47 }];
const CAM_DECK = [{ u: 0, pos: [SX + 4.0, 2.9, 6.6], look: [SX + 1.5, 2.75, 1.7], fov: 50 }, { u: 1, pos: [SX + 3.8, 2.9, 6.2], look: [SX + 1.5, 2.75, 1.7], fov: 49 }];
const CAM_BEACH = [{ u: 0, pos: [TX + 2.4, 1.3, 4.3], look: [TX - 0.4, 1.25, -0.8], fov: 46 }, { u: 1, pos: [TX + 2.2, 1.3, 3.9], look: [TX - 0.4, 1.25, -0.8], fov: 45 }];
const RY = -0.6, cR = Math.cos(RY), sR = Math.sin(RY);
const crew = (f, x, seed, z = 0.6) => ch('sailor', f, SX + x * cR + z * sR, q(DECK + 0.07 + Math.sin(ph(f, 105) * Math.PI * 2) * 0.06, 3), -x * sR + z * cR, { expr: 'scared', L: 'ear', R: 'ear', blink: 0.6 }, { s: 0.42, seed, blob: false });
const shipW = (f) => ({ zone: 'kapal', ship: { x: 0, bob: ph(f, 105), ry: RY }, ash: 1 });
const shots = [
  // 1 hook (frame 0): officer on the jetty facing east, yellow sound rings rising from the horizon
  { f0: 0, light: 'pulau', world: (lf, f) => ({ zone: 'pulau', wave: farRings(f) }), cam: CAM_DOCK,
    actors: (lf, f) => [officer(f)],
    hud: (lf, f) => [hudText(f, 'DUAR...\nMERIAM?', -9, 180, 0.8, { size: 120, col: '#ffe81a' })] },
  // 2 "Sumbernya ternyata di Indonesia. Hampir lima ribu kilometer jauhnya." map + Arka shocked
  { f0: 180, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MH,
    actors: (lf, f) => [arkM(f, f < 230 ? { ...POSE.penasaran, look: [0.2, -0.4] } : { ...POSE.kaget, tuft: 1, look: [0.2, -0.4] })],
    hud: (lf, f) => [D(f, 'om' + er(f, 276, 330) + '_' + ph(f, 120), oceanMap(er(f, 276, 330), ph(f, 120)), 184, { y: 0.4, s: 0.92, asp: 1.1 }), hudText(f, 'INDONESIA?!', 236, 290, 0.92, { size: 90, col: '#ffffff' }), hudText(f, '±5.000 KM', 300, 352, 0.92, { size: 110, col: '#ffe81a' })] },
  // 3a "Aku telusuri catatannya. 27 Agustus 1883, sekitar jam sepuluh pagi."
  { f0: 352, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MH,
    actors: (lf, f) => [arkM(f, f < 377 ? { ...POSE.penasaran } : { ...POSE.mencatat })],
    hud: (lf, f) => [D(f, 'dc' + er(f, 404, 418) + '_' + ph(f, 120), dateCard(er(f, 404, 418), ph(f, 120)), 402, { y: 0.48, s: 0.7, asp: 1.0, noPop: true }), hudText(f, '27 AGUSTUS 1883', 418, 538, 0.9, { size: 84, col: '#ffe81a' })] },
  // 3b "Gunung Krakatau di Selat Sunda meledak." volcano island erupts (no gore)
  { f0: 538, flash: true, light: 'vulk', world: (lf, f) => ({ zone: 'volcano', erupt: er(f, 592, 640) }), cam: CAM_V,
    hud: (lf, f) => [hudText(f, 'KRAKATAU', 552, 600, 0.86, { size: 120, col: '#ffffff' }), hudText(f, 'MELEDAK!', 602, 632, 0.86, { size: 130, col: '#ffe81a' })] },
  // 4a "Di kapal Norham Castle, sekitar enam puluh empat kilometer dari sana," ship on a grey sea, ash cloud on the horizon
  { f0: 632, flash: true, light: 'ash', world: (lf, f) => shipW(f), cam: CAM_SHIP, dof: { cinf: 0 },
    actors: (lf, f) => [crew(f, 1.6, 4), crew(f, 3.3, 5, 0.3), crew(f, -2.4, 6)],
    hud: (lf, f) => [hudText(f, 'NORHAM CASTLE', 642, 686, 0.86, { size: 90, col: '#ffffff' }), hudText(f, '±64 KM', 688, 728, 0.86, { size: 120, col: '#ffe81a' })] },
  // 4b "kaptennya menulis: gendang telinga lebih dari separuh awaknya pecah." log book + crew covering ears
  { f0: 728, flash: true, light: 'ash', world: (lf, f) => shipW(f), cam: CAM_DECK, dof: { cinf: 8 },
    actors: (lf, f) => [crew(f, 1.6, 4), crew(f, 3.3, 5, 0.3), crew(f, 2.4, 7, -0.5)],
    hud: (lf, f) => { const k = q(ramp(f, 772, 850), 2); return [D(f, 'lg' + k + '_' + ph(f, 90), logCard(k, ph(f, 90)), 732, { y: 0.46, s: 0.68, asp: 1.0 }), hudText(f, 'TELINGA PECAH', 822, 870, 0.9, { size: 100, col: '#ffe81a' })]; } },
  // 5 "Letusan dan tsunaminya menewaskan lebih dari tiga puluh ribu orang." quiet night shore, small candle, Arka bows his head
  { f0: 870, flash: true, light: 'pantai', world: () => ({ zone: 'pantai', tide: 1.6 }), cam: CAM_BEACH,
    actors: (lf, f) => [arka(f, TX, 0.0, { expr: 'sad', L: 'hang', R: 'hold', propR: notebookHand, look: [0, 0.6], headTilt: 8 }, { y: 0.05 })],
    hud: (lf, f) => [D(f, 'cd' + ph(f, 45), candleCard(ph(f, 45)), 880, { x: 0.36, y: 0.38, s: 0.32, asp: 0.6 }), hudText(f, '>30.000 KORBAN', 898, 972, 0.86, { size: 96, col: '#ffffff' })] },
  // 6 "Tapi yang bikin aku merinding, alat pengukur tekanan udara di sekitar lima puluh kota mencatat gelombangnya berulang kali, sampai lima hari."
  { f0: 972, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MH,
    actors: (lf, f) => [arkM(f, f < 1024 ? { expr: 'scared', L: 'cross', R: 'cross', look: [0, 0] } : { ...POSE.menjelaskan, R: 'up', look: [0.2, -0.5] })],
    hud: (lf, f) => { const n = Math.round(50 * ramp(f, 1084, 1150)); return [D(f, 'br' + n + '_' + q(ramp(f, 1110, 1130), 1) + '_' + ph(f, 90), baroCard(ramp(f, 1110, 1130), n, ph(f, 90)), 1026, { y: 0.42, s: 0.95, asp: 0.95 }),
      hudText(f, 'MERINDING...', 980, 1022, 0.9, { size: 90, col: '#ffffff' }), hudText(f, '±50 KOTA', 1090, 1186, 0.9, { size: 100, col: '#ffe81a' }), hudText(f, 'SAMPAI 5 HARI', 1188, 1228, 0.9, { size: 100, col: '#ffe81a' })]; } },
  // 7 "Gelombang dari Selat Sunda itu mengelilingi bumi tiga sampai empat kali." globe with the wave circling, counter
  { f0: 1228, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MH,
    actors: (lf, f) => [arkM(f, { ...POSE.kaget, tuft: 1, look: [0.2, -0.5] })],
    hud: (lf, f) => { const t = q(f <= 1300 ? 3.5 * ramp(f, 1234, 1300) : 3.5 + (f - 1300) / 40, 2); const n = f >= 1312 ? 4 : Math.min(3, Math.floor(t)); return [D(f, 'gl' + t + '_' + n + '_' + ph(f, 60), globeCard(t, n, ph(f, 60)), 1230, { y: 0.34, s: 0.9, asp: 0.95 }),
      hudText(f, '3–4× KELILING BUMI', 1296, 1345, 0.92, { size: 76, col: '#ffe81a' })]; } },
  // 8 loop: back to the island, the ring sweeps over the jetty; Arka on the jetty points at the viewer; logo
  { f0: 1345, flash: true, light: 'pulau', world: (lf, f) => ({ zone: 'pulau', wave: nearRings(f, 1345) }), cam: CAM_ISL,
    actors: (lf, f) => [arka(f, PX - 0.05, -9.3, { expr: 'smile', L: 'hip', R: 'point', look: [0, 0] }, { y: 0.64, blob: false })],
    hud: (lf, f) => [hudText(f, 'FOLLOW BRAINOVA', 1350, 0, 0.88, { size: 88, col: '#ffe81a' }), D(f, 'logo', (g, dw) => logo(g, dw), 1356, { y: 0.66, s: 0.3, asp: 1.3 })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
