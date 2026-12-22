// Lupa Mau Ambil Apa Setelah Masuk Kamar? Salahkan Pintunya (51.34 s, 1540 f). Brainova × Arka. World: world_pintu.js (kamar kos + dua ruangan + ruangan virtual + markas).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, notebookOpen, notebookHand, pencilHand } from './arka.js';
import { qCard, laptopCard, caseBoard, splitCard, forgetCard, bookCard, choiceCard } from './props_pintu.js';
import { KP, LR, VR } from './world.js';
const TOTAL = 1540;
LIGHTS.kamar = { sky: '#fff1dc', ground: '#a08a70', hemi: 1.3, sun: '#fff2dc', sunI: 0.5, az: 60, el: 60, fog: '#e8e4d8', fogNear: 25, fogFar: 80, skyTop: '#bcd8f0', skyHor: '#e8f0f6', sat: 1.08, vig: 0.22 };
LIGHTS.lab2 = { sky: '#ffffff', ground: '#b8bcc4', hemi: 1.35, sun: '#ffffff', sunI: 0.4, az: 40, el: 70, fog: '#e8eaee', fogNear: 25, fogFar: 90, skyTop: '#dde4ee', skyHor: '#eef2f6', sat: 1.0, vig: 0.22 };
LIGHTS.game = { sky: '#ffffff', ground: '#c8d8f0', hemi: 1.45, sun: '#ffffff', sunI: 0.9, az: 35, el: 62, fog: '#e4f0fc', fogNear: 30, fogFar: 120, skyTop: '#9ad0f8', skyHor: '#e4f2ff', sat: 1.1, vig: 0.16, shadowExt: 8 };
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 90) => q((f / per) % 1, 2);
const KX = KP[0], LX = LR[0], VX = VR[0];
const KAMAR = { zone: 'kamar' }, MARKAS = { zone: 'markas' }, LAB = { zone: 'lab2' };
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.42, o.s || 0.9, o.asp || 1.0, { noPop: o.noPop });
const arkK = (f, ps, o = {}) => arka(f, KX + (o.x ?? 0), o.z ?? -2.36, ps, o);
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
// floating question mark above Arka in the doorway (slow bob)
const qm = (f, a = 1) => card('qm', qCard, KX + 0.2, q(1.85 + 0.04 * Math.sin(f / 30 * Math.PI), 3), -2.3, 0.3, { asp: 0.6, alpha: a });
// slow glow pulse on the door frame (period 1.2 s, never per-frame flicker)
const pulse = (f, a, b) => q(er(f, a, a + 12) * (0.72 + 0.28 * Math.sin((f - a) / 36 * Math.PI * 2)) * (b ? 1 - er(f, b - 8, b) : 1), 2);
// avatar walk (game zone): x from x0 to x1 during [a,b], phase 1 step per 0.55 m
const walkX = (f, a, b, x0, x1) => { const k = M.smooth(ramp(f, a, b)); const x = x0 + (x1 - x0) * k; return { x: q(x, 3), ph: q(Math.abs(x - x0) / 0.55, 2), walk: f > a && f < b ? 1 : 0 }; };
// cameras
const CAM_K = [{ u: 0, pos: [KX + 0.35, 1.45, 1.9], look: [KX, 1.25, -2.4], fov: 50 }, { u: 1, pos: [KX + 0.3, 1.45, 1.35], look: [KX, 1.25, -2.4], fov: 49 }];
const CAM_KF = [{ u: 0, pos: [KX + 0.3, 1.45, 1.35], look: [KX, 1.25, -2.4], fov: 49 }, { u: 0.45, pos: [KX + 0.75, 1.6, -0.05], look: [KX - 0.1, 1.5, -2.4], fov: 46, ease: 'smooth' }, { u: 1, pos: [KX + 0.72, 1.6, -0.2], look: [KX - 0.1, 1.5, -2.4], fov: 46 }];
const CAM_KL = [{ u: 0, pos: [KX - 0.3, 1.45, 1.5], look: [KX, 1.25, -2.4], fov: 50 }, { u: 1, pos: [KX - 0.25, 1.45, 1.8], look: [KX, 1.25, -2.4], fov: 51 }];
const CAM_M = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0.1, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0.1, 1.45, -0.6], fov: 45 }];
const CAM_MH = [{ u: 0, pos: [0.2, 1.3, 2.4], look: [0.05, 1.7, -0.6], fov: 50 }, { u: 1, pos: [0.16, 1.3, 2.2], look: [0.05, 1.7, -0.6], fov: 49 }]; // Arka low in frame, HUD above
const CAM_BOARD = [{ u: 0, pos: [0.1, 1.45, 1.9], look: [0.5, 1.75, -2.4], fov: 50 }, { u: 1, pos: [0.25, 1.45, 1.6], look: [0.55, 1.75, -2.4], fov: 49 }];
const CAM_CU = [{ u: 0, pos: [0.12, 1.45, 1.2], look: [0.05, 1.75, -0.6], fov: 44 }, { u: 1, pos: [0.1, 1.45, 1.0], look: [0.05, 1.75, -0.6], fov: 43 }];
const CAM_LAB = [{ u: 0, pos: [LX + 0.75, 1.45, 1.4], look: [LX - 0.1, 1.2, -2.8], fov: 46 }, { u: 1, pos: [LX + 0.7, 1.45, 0.9], look: [LX - 0.1, 1.2, -2.8], fov: 45 }];
const CAM_G = [{ u: 0, pos: [VX, 4.4, 8.8], look: [VX, 0.6, -0.4], fov: 45 }, { u: 1, pos: [VX + 0.2, 4.2, 8.3], look: [VX, 0.6, -0.4], fov: 45 }];
const CAM_GD = [{ u: 0, pos: [VX - 2.7, 2.0, 4.0], look: [VX - 0.3, 1.25, -0.6], fov: 46 }, { u: 1, pos: [VX - 2.0, 2.0, 4.5], look: [VX + 0.7, 1.25, -0.6], fov: 46 }];
const shots = [
  // 1a hook (frame 0): Arka in the kos doorway, scratching his head, big ? above
  { f0: 0, light: 'kamar', world: () => KAMAR, cam: CAM_K,
    actors: (lf, f) => [arkK(f, { expr: f < 138 ? 'worry' : 'curious', L: 'hang', R: 'head', look: [-0.3, -0.1], headTilt: 6 }), qm(f)],
    hud: (lf, f) => [hudText(f, 'LUPA MAU\nAMBIL APA?', -9, 186, 0.8, { size: 110, col: '#ffe81a' })] },
  // 1b "Tapi pintunya." camera glides to the door frame, glow pulses slowly
  { f0: 186, light: 'kamar', world: (lf, f) => ({ ...KAMAR, frameGlow: pulse(f, 200, 0) }), cam: CAM_KF,
    actors: (lf, f) => [arkK(f, { ...POSE.penasaran, R: 'up', look: [0.3, -0.5] }), qm(f, q(1 - er(f, 186, 200), 2))],
    hud: (lf, f) => [hudText(f, 'TAPI PINTUNYA!', 205, 262, 0.82, { size: 100, col: '#ffe81a' })] },
  // 2 "Aku cari penelitiannya." markas, notebook + generic laptop
  { f0: 262, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MH,
    actors: (lf, f) => [arkM(f, f < 284 ? { ...POSE.penasaran } : { ...POSE.mencatat })],
    hud: (lf, f) => [D(f, 'lap' + ph(f, 120), laptopCard(ph(f, 120)), 272, { y: 0.45, s: 0.62, asp: 1.0 }), hudText(f, 'AKU CARI BUKTINYA', 266, 308, 0.88, { size: 84, col: '#ffffff' })] },
  // 3 "Tahun 2011, psikolog Gabriel Radvansky dari Universitas Notre Dame menguji ini." cork board
  { f0: 308, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MH,
    actors: (lf, f) => [arkM(f, f < 400 ? { ...POSE.menjelaskan, look: [0.3, -0.4] } : { ...POSE.penasaran, R: 'up', look: [0.3, -0.5] }, { x: -0.15 })],
    hud: (lf, f) => { const a = er(f, 318, 332), c = er(f, 352, 368), b = er(f, 420, 436);
      return [D(f, 'cb' + a + '_' + b + '_' + c, caseBoard(a, b, c, 0), 312, { y: 0.42, s: 0.95, asp: 0.95 }), hudText(f, '2011 · NOTRE DAME', 436, 472, 0.9, { size: 80, col: '#ffe81a' })]; } },
  // 4 "Peserta memindahkan barang antar meja di ruangan virtual." blocky game room, avatar carries a box A -> B
  { f0: 472, flash: true, light: 'game', world: (lf, f) => { const w = walkX(f, 494, 548, -1.32, 1.32);
      return { zone: 'game', divider: 0, boxA: f < 488 ? 1 : 0, boxB: f >= 552 ? 1 : 0, av: { ...w, z: -0.4, box: f >= 488 && f < 552 ? 1 : 0, ry: f < 488 ? -Math.PI / 2 : f < 552 ? Math.PI / 2 : Math.PI / 2 } }; }, cam: CAM_G,
    hud: (lf, f) => [hudText(f, 'RUANGAN VIRTUAL', 476, 568, 0.84, { size: 90, col: '#ffe81a' })] },
  // 5 "Jaraknya sama. Bedanya cuma satu: ada yang lewat pintu, ada yang tetap di ruangan yang sama." split card
  { f0: 568, flash: true, light: 'game', world: () => ({ zone: 'game', divider: 1, boxA: 1, boxB: 0, av: { x: -0.9, z: 1.2, ph: 0, walk: 0, on: false } }), cam: CAM_G, dof: { cinf: 10 },
    hud: (lf, f) => { const k = er(f, 576, 600), hl = f >= 700 ? 2 : f >= 658 ? 1 : 0;
      return [D(f, 'sp' + k + '_' + hl + '_' + ph(f, 150), splitCard(k, ph(f, 150), hl), 571, { y: 0.27, s: 1.06, asp: 0.9 }), hudText(f, 'JARAK SAMA · 1 PINTU', 616, 752, 0.9, { size: 72, col: '#ffe81a' })]; } },
  // 6 "Hasilnya, yang lewat pintu lebih banyak lupa. Lebih lambat, dan lebih sering salah." Arka shocked
  { f0: 752, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MH,
    actors: (lf, f) => [arkM(f, f < 799 ? { ...POSE.penasaran, look: [0.2, -0.3] } : { ...POSE.kaget, tuft: 1, look: [0.2, -0.4] })],
    hud: (lf, f) => { const k1 = er(f, 790, 830), k2 = er(f, 846, 858), k3 = er(f, 882, 894);
      return [D(f, 'fg' + k1 + '_' + k2 + '_' + k3 + '_' + ph(f, 60), forgetCard(k1, k2, k3, ph(f, 60)), 760, { y: 0.45, s: 0.82, asp: 0.95 }), hudText(f, 'LEBIH BANYAK LUPA', 800, 918, 0.92, { size: 80, col: '#ffe81a' })]; } },
  // 7 "Diuji lagi di ruangan sungguhan, hasilnya sama." two real rooms, Arka peeks from behind the doorway, taking notes
  { f0: 918, flash: true, light: 'lab2', world: () => LAB, cam: CAM_LAB,
    actors: (lf, f) => [arka(f, LX - 0.4, -2.8, { ...POSE.mencatat, look: [0.4, 0.2], headTilt: -8 })],
    hud: (lf, f) => [hudText(f, 'DI DUNIA NYATA?', 928, 976, 0.84, { size: 92, col: '#ffffff' }), hudText(f, 'HASILNYA SAMA', 978, 1015, 0.84, { size: 100, col: '#ffe81a' })] },
  // 8a "Penjelasannya, otak menganggap pintu sebagai batas peristiwa." Arka explains, brain-as-book appears
  { f0: 1015, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MH,
    actors: (lf, f) => [arkM(f, { ...POSE.menjelaskan, R: 'up', look: [0.2, -0.5] })],
    hud: (lf, f) => [D(f, 'bk0_' + ph(f, 90), bookCard(0, 0, ph(f, 90)), 1059, { y: 0.45, s: 0.8, asp: 1.0 }), hudText(f, 'BATAS PERISTIWA', 1100, 1142, 0.92, { size: 84, col: '#ffe81a' })] },
  // 8b "Begitu lewat, otak seperti membuka bab baru, dan rencana dari ruangan tadi jadi susah diambil." avatar walks through the door, page turns to BAB 2
  { f0: 1142, flash: true, light: 'game', world: (lf, f) => { const w = walkX(f, 1150, 1210, -1.3, 1.25); return { zone: 'game', divider: 1, boxA: 0, boxB: 0, av: { ...w, z: -0.4, box: 1, ry: Math.PI / 2 } }; }, cam: CAM_GD,
    hud: (lf, f) => { const fl = er(f, 1214, 1236), fd = er(f, 1250, 1300);
      return [D(f, 'bk' + fl + '_' + fd + '_' + ph(f, 90), bookCard(fl, fd, ph(f, 90)), 1142, { y: 0.52, s: 0.7, asp: 1.0, noPop: true }), hudText(f, 'PINTU = BAB BARU', 1220, 1335, 0.92, { size: 80, col: '#ffe81a' })]; } },
  // 9 "Jadi kalau lupa lagi, otakmu cuma ganti bab." Arka laughs, closes the notebook
  { f0: 1335, flash: true, light: 'markas', lift: 0.1, world: () => MARKAS, cam: CAM_M,
    actors: (lf, f) => [arkM(f, f < 1395 ? { ...POSE.tertawa } : { expr: 'smile', L: 'hold', R: 'belly', propL: notebookHand, look: [0, 0] })],
    hud: (lf, f) => [hudText(f, 'CUMA GANTI BAB', 1382, 1428, 0.84, { size: 100, col: '#ffe81a' })] },
  // 10 loop: back to the doorway, Arka faces the camera; DAPUR vs KAMAR; logo
  { f0: 1428, flash: true, light: 'kamar', world: () => KAMAR, cam: CAM_KL,
    actors: (lf, f) => [arkK(f, { expr: 'smile', L: 'hip', R: f < 1500 ? 'point' : 'wave', look: [0, 0] })],
    hud: (lf, f) => [D(f, 'ch' + er(f, 1440, 1490) + '_' + ph(f, 60), choiceCard(er(f, 1440, 1490), ph(f, 60)), 1436, { y: 0.36, s: 0.62, asp: 1.0 }),
      hudText(f, 'DAPUR ATAU KAMAR?', 1434, 1505, 0.86, { size: 80, col: '#ffe81a' }), D(f, 'logo', (g, dw) => logo(g, dw), 1506, { y: 0.84, s: 0.3, asp: 1.3 })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
