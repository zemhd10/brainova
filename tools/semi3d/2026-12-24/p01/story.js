// Petir Tak Menyambar Tempat yang Sama Dua Kali? Aku Cek (48.07 s, 1442 f). Brainova × Arka. World: world_petir.js (rumah malam hujan + kota badai + markas).
import { build, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, notebookOpen, notebookHand, pencilHand, torchHand } from './arka.js';
import { mitosStamp, noaaCard, counterCard, leaderCard, calCard } from './props_petir.js';
import { mixHex } from './props_kelimutu.js';
import { RM, NY, TREE } from './world.js';
const TOTAL = 1442;
LIGHTS.rumah = { sky: '#7f8cc8', ground: '#2a2a3a', hemi: 1.0, sun: '#a9b8ff', sunI: 0.45, az: 120, el: 55, fog: '#1a2040', fogNear: 18, fogFar: 90, skyTop: '#0a0e26', skyHor: '#2a3460', sat: 1.06, vig: 0.32 };
LIGHTS.kota = { sky: '#7f8cc8', ground: '#2a2a3a', hemi: 1.05, sun: '#a9b8ff', sunI: 0.5, az: 140, el: 50, fog: '#1c2244', fogNear: 80, fogFar: 520, skyTop: '#0c1028', skyHor: '#2e3666', sat: 1.04, vig: 0.3, shadowExt: 8 };
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 90) => q((f / per) % 1, 2);
const RX = RM[0], NX = NY[0];
// one lightning pulse: full for 2 f, then fades over 10 f (single pulse, never alternating)
const pulse = (d) => (d < 0 || d >= 12 ? 0 : d < 2 ? 1 : 1 - (d - 2) / 10);
const strike = (f, list) => { let a = 0, v = 0; list.forEach((s, i) => { const p = pulse(f - s); if (p > a) { a = p; v = i; } }); return { a: q(a, 2), v }; };
const flashMod = (list, base, f0) => (lf) => { const f = lf + f0; const a = strike(f, list).a * 0.85; if (a <= 0) return {};
  return { hemi: base.hemi + 0.9 * a, skyTop: mixHex(base.skyTop, '#5a64a8', a), skyHor: mixHex(base.skyHor, '#a8b4e8', a) }; };
// absolute-frame strikes per scene
const RUMAH_STRIKES = [40, 1378];
const RAIN = { zone: 'rumah', rain: 1 };
const rumahW = (band) => (lf, f) => { const s = strike(f, RUMAH_STRIKES); return { ...RAIN, rainBand: band, bolt: { a: s.a, v: s.v + 1, x: 9, y0: 80, y1: 2, z: -90 } }; };
const kotaW = (list, o = {}) => (lf, f) => { const s = strike(f, list); return { zone: 'kota', bolt: { a: s.a, v: s.v }, glowTip: q(Math.max(s.a, o.glow || 0), 2) }; };
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.42, o.s || 0.9, o.asp || 1.0, { noPop: o.noPop });
const arkR = (f, ps, o = {}) => arka(f, RX + (o.x ?? -0.3), o.z ?? -1.3, ps, { y: 0.15, ...o });
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const arkN = (f, ps, o = {}) => arka(f, NX + (o.x ?? -0.7), o.z ?? -1.2, ps, o);
// cameras
const CAM_H = [{ u: 0, pos: [RX - 0.4, 1.55, 3.7], look: [RX + 0.25, 1.4, -0.6], fov: 50 }, { u: 1, pos: [RX - 0.38, 1.55, 3.45], look: [RX + 0.25, 1.4, -0.6], fov: 49 }];
const CAM_SCAR = [{ u: 0, pos: [RX - 0.38, 1.55, 3.45], look: [RX + 0.25, 1.4, -0.6], fov: 49 }, { u: 0.55, pos: [RX + 0.1, 1.4, 2.45], look: [TREE[0] + RX, 1.1, TREE[2]], fov: 44, ease: 'smooth' }, { u: 1, pos: [RX + 0.12, 1.4, 2.3], look: [TREE[0] + RX, 1.1, TREE[2]], fov: 43 }];
const CAM_PORCH = [{ u: 0, pos: [RX - 1.55, 1.5, -2.5], look: [RX - 0.25, 1.4, -1.15], fov: 48 }, { u: 1, pos: [RX - 1.45, 1.5, -2.38], look: [RX - 0.25, 1.4, -1.15], fov: 47 }];
const CAM_H2 = [{ u: 0, pos: [RX - 0.45, 1.5, 3.1], look: [RX + 0.15, 1.35, -0.8], fov: 50 }, { u: 1, pos: [RX - 0.5, 1.5, 3.25], look: [RX + 0.15, 1.35, -0.8], fov: 51 }];
const CAM_N1 = [{ u: 0, pos: [NX, 1.3, 3.3], look: [NX - 1, 12, -60], fov: 58 }, { u: 1, pos: [NX + 0.05, 1.3, 3.0], look: [NX - 0.8, 12.5, -60], fov: 57 }];
const CAM_N2 = [{ u: 0, pos: [NX + 0.05, 1.3, 3.0], look: [NX + 0.2, 12.5, -60], fov: 55 }, { u: 1, pos: [NX + 0.1, 1.3, 2.7], look: [NX + 0.8, 13.5, -60], fov: 51 }];
const CAM_N3 = [{ u: 0, pos: [NX + 1.0, 2.3, -1.6], look: [NX + 7, 26, -110], fov: 50 }, { u: 1, pos: [NX + 1.2, 2.3, -1.9], look: [NX + 7.5, 27, -110], fov: 48 }];
const CAM_MH = [{ u: 0, pos: [0.2, 1.3, 2.4], look: [0.05, 1.7, -0.6], fov: 50 }, { u: 1, pos: [0.16, 1.3, 2.2], look: [0.05, 1.7, -0.6], fov: 49 }];
const CAM_MHD = [{ u: 0, pos: [0.15, 1.25, 2.6], look: [0.05, 1.85, -0.6], fov: 54 }, { u: 1, pos: [0.12, 1.25, 2.45], look: [0.05, 1.85, -0.6], fov: 53 }];
const KOTA_A = [600], KOTA_B = [652, 676, 700, 724], KOTA_C = [1090, 1112, 1140, 1164, 1188, 1212];
const shots = [
  // 1a hook (frame 0): rainy night, Arka under the porch, torch on the scarred tree; distant flash
  { f0: 0, light: 'rumah', world: rumahW([-0.6, 1.6]), cam: CAM_H, lightMod: flashMod(RUMAH_STRIKES, LIGHTS.rumah, 0),
    actors: (lf, f) => [arkR(f, { ...POSE.penasaran, R: 'reach', propR: torchHand(0.15, 1), look: [0.4, 0.1] })],
    hud: (lf, f) => [hudText(f, 'SAMA DUA KALI?', -9, 118, 0.72, { size: 100, col: '#ffe81a' })] },
  // 1b "Jadi pohon depan rumah yang pernah kena, sekarang aman dong?" push in to the burn scar
  { f0: 118, light: 'rumah', world: rumahW([-0.6, 0.6]), cam: CAM_SCAR,
    actors: (lf, f) => [arkR(f, { ...POSE.penasaran, R: 'reach', propR: torchHand(0.15, 1), look: [0.4, 0.1] })],
    hud: (lf, f) => [hudText(f, 'PERNAH KENA', 190, 240, 0.74, { size: 96, col: '#ffffff' }), hudText(f, 'AMAN DONG?', 242, 272, 0.74, { size: 104, col: '#ffe81a' })] },
  // 1c "Aku cek. Ternyata itu mitos." close on Arka under the porch, rain + yard behind; stamp MITOS?
  { f0: 272, flash: true, light: 'rumah', lift: 0.12, world: rumahW([-0.55, 4.3]), cam: CAM_PORCH,
    actors: (lf, f) => [arkR(f, f < 340 ? { ...POSE.mencatat, look: [0.1, 0.4] } : { ...POSE.kaget, tuft: 1 })],
    hud: (lf, f) => [D(f, 'mit' + er(f, 352, 362), mitosStamp(er(f, 352, 362)), 352, { y: 0.55, s: 0.85, asp: 1.0, noPop: true })] },
  // 2 "Badan cuaca Amerika, NOAA, menulis: petir bisa, dan sering, menyambar tempat yang sama berulang kali." markas board card
  { f0: 366, flash: true, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MH,
    actors: (lf, f) => [arkM(f, f < 420 ? { ...POSE.penasaran, look: [0.2, -0.5], R: 'up' } : { ...POSE.mencatat })],
    hud: (lf, f) => { const k = er(f, 418, 432), hl = er(f, 447, 470);
      return [D(f, 'nq' + k + '_' + hl + '_' + ph(f, 120), noaaCard(k, hl, ph(f, 120)), 372, { y: 0.4, s: 1.0, asp: 1.0 }), hudText(f, 'BISA & SERING', 462, 554, 0.93, { size: 84, col: '#ffe81a' })]; } },
  // 3a "Buktinya, Empire State Building di New York." storm city, Arka on a rooftop looks up at the tower
  { f0: 554, flash: true, light: 'kota', world: kotaW(KOTA_A), cam: CAM_N1, lightMod: flashMod(KOTA_A, LIGHTS.kota, 554),
    actors: (lf, f) => [arkN(f, { ...POSE.penasaran, R: 'point', look: [0.5, -0.6], headTilt: -4 })],
    hud: (lf, f) => [hudText(f, 'NEW YORK', 584, 636, 0.88, { size: 96, col: '#ffffff' })] },
  // 3b "Gedung itu disambar rata-rata sekitar dua puluh lima kali setahun." counter 1 -> ±25 with strikes, Arka shocked
  { f0: 636, light: 'kota', world: kotaW(KOTA_B), cam: CAM_N2, lightMod: flashMod(KOTA_B, LIGHTS.kota, 636),
    actors: (lf, f) => [arkN(f, f < 708 ? { ...POSE.penasaran, R: 'point', look: [0.5, -0.6] } : { ...POSE.kaget, tuft: 1, look: [0.4, -0.5] })],
    hud: (lf, f) => { const n = f < 652 ? 0 : Math.max(1, Math.round(1 + 24 * M.smooth(ramp(f, 652, 716)))); const s = strike(f, KOTA_B);
      return [D(f, 'cn' + n + '_' + (s.a > 0.3 ? 1 : 0) + '_' + ph(f, 60), counterCard(f >= 716 ? '±25' : String(n), s.a, ph(f, 60)), 648, { x: -0.27, y: 0.64, s: 0.42, asp: 1.0 })]; } },
  // 4a "Kenapa?" markas
  { f0: 748, flash: true, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MH,
    actors: (lf, f) => [arkM(f, { ...POSE.penasaran, R: 'chin', look: [0.2, -0.3] })],
    hud: (lf, f) => [hudText(f, 'KENAPA?', 754, 782, 0.6, { size: 120, col: '#ffe81a' })] },
  // 4b diagram: leader down, streamers up, meet; tall + alone highlighted
  { f0: 782, flash: true, light: 'markas', world: () => ({ zone: 'markas' }), cam: CAM_MHD,
    actors: (lf, f) => [arkM(f, { ...POSE.menjelaskan, R: 'up', look: [0.2, -0.5] }, { x: -0.2 })],
    hud: (lf, f) => { const k1 = er(f, 786, 818), k2 = er(f, 850, 905), k3 = er(f, 921, 934), hl = er(f, 964, 1000);
      return [D(f, 'ld' + k1 + '_' + k2 + '_' + k3 + '_' + hl + '_' + ph(f, 60), leaderCard(k1, k2, k3, hl, ph(f, 60)), 784, { y: 0.36, s: 1.08, asp: 0.9 }), hudText(f, 'JALUR KE ATAS', 880, 1068, 0.94, { size: 76, col: '#ffe81a' })]; } },
  // 5a "Dan gedungnya nggak pindah ke mana-mana." tower wide; calendar starts
  { f0: 1068, flash: true, light: 'kota', world: kotaW(KOTA_C), cam: CAM_N3, lightMod: flashMod(KOTA_C, LIGHTS.kota, 1068),
    hud: (lf, f) => [hudText(f, 'TEMPATNYA TETAP', 1080, 1132, 0.9, { size: 84, col: '#ffe81a' })] },
  // 5b "Jadi badai berikutnya, petir datang lagi ke tempat yang sama." storms counted on the calendar, Arka shakes his head, smiling
  { f0: 1132, light: 'kota', world: kotaW(KOTA_C), cam: CAM_N1, lightMod: flashMod(KOTA_C, LIGHTS.kota, 1132),
    actors: (lf, f) => [arkN(f, { expr: 'smile', L: 'hip', R: 'belly', look: [0.3, -0.4], headTilt: q(7 * Math.sin((f - 1132) / 40 * Math.PI * 2), 0) })],
    hud: (lf, f) => { const n = 1 + KOTA_C.filter((s) => f >= s).length; return [D(f, 'cal' + n + '_' + ph(f, 90), calCard(n, ph(f, 90)), 1134, { x: -0.27, y: 0.62, s: 0.48, asp: 1.0 })]; } },
  // 6 "Artinya, tempat yang pernah kena bukan jaminan aman." back at the scarred tree: Arka steps back, closes the notebook
  { f0: 1226, flash: true, light: 'rumah', world: rumahW([-0.6, 1.2]), cam: CAM_H2,
    actors: (lf, f) => { const k = er(f, 1262, 1290); return [arkR(f, f < 1300 ? { ...POSE.menjelaskan, R: 'point', look: [0.4, 0.1], step: k > 0 && k < 1 ? k * 2 : null } : { expr: 'neutral', L: 'hold', R: 'hang', propL: notebookHand, look: [0.3, 0.1] }, { x: -0.3 - 0.4 * k })]; },
    hud: (lf, f) => [hudText(f, 'BUKAN JAMINAN AMAN', 1300, 1366, 0.74, { size: 74, col: '#ffe81a' })] },
  // 7 loop: frame-0 composition, Arka faces the camera, flash, logo
  { f0: 1366, flash: true, light: 'rumah', world: rumahW([-0.6, 1.6]), cam: CAM_H, lightMod: flashMod(RUMAH_STRIKES, LIGHTS.rumah, 1366),
    actors: (lf, f) => [arkR(f, { expr: 'smile', L: 'hip', R: f < 1400 ? 'point' : 'wave', look: [0, 0] })],
    hud: (lf, f) => [D(f, 'logo', (g, dw) => logo(g, dw), 1390, { y: 0.76, s: 0.3, asp: 1.3 })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
