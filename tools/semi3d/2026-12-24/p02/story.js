// Ada Buku yang Tidak Bisa Dibaca Siapa Pun di Dunia? (54.52 s, 1636 f). Brainova × Arka. World: world_voynich.js (markas + meja buku, vila 1912, lab, arsip perpustakaan).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, notebookOpen, notebookHand, pencilHand, torchHand } from './arka.js';
import { qCard } from './props_pintu.js';
import { CAST } from './chars.js';
import { pagesCard, globeQ, caseCard, panelsCard, carbonCard, codeCard, headlinesCard, choiceCard2 } from './props_voynich.js';
import { VL, YL, LB, CHEST, CASE } from './world.js';
const TOTAL = 1636;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.vila = { sky: '#fff1dc', ground: '#a07050', hemi: 1.3, sun: '#fff0d0', sunI: 0.9, az: 150, el: 40, fog: '#e8d8c0', fogNear: 25, fogFar: 80, skyTop: '#7ab8e8', skyHor: '#d8ecf6', sat: 1.1, vig: 0.24 };
LIGHTS.lab = { sky: '#ffffff', ground: '#b8c4c8', hemi: 1.3, sun: '#ffffff', sunI: 0.5, az: 40, el: 70, fog: '#e8eef0', fogNear: 25, fogFar: 80, skyTop: '#dde8ee', skyHor: '#eef4f6', sat: 1.04, vig: 0.22 };
LIGHTS.yale = { sky: '#c8b8a0', ground: '#2a2a30', hemi: 0.75, sun: '#ffe8c0', sunI: 0.35, az: 40, el: 70, fog: '#14161c', fogNear: 10, fogFar: 40, skyTop: '#0a0c10', skyHor: '#14161c', sat: 1.04, vig: 0.42 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const ph = (f, per = 90) => q((f / per) % 1, 2);
const VX = VL[0], YX = YL[0], LX = LB[0];
const MARKAS = { zone: 'markas', book: 1 };
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.42, o.s || 0.9, o.asp || 1.0, { noPop: o.noPop });
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
// slow floating question mark above Arka (period 2 s)
const qm = (f, a = 1, x = 0.25) => card('qm', qCard, x, q(2.0 + 0.04 * Math.sin(f / 30 * Math.PI), 3), -0.55, 0.3, { asp: 0.6, alpha: a });
// slow head shake (period 1.3 s)
const shake = (f, f0, amp = 7) => q(amp * Math.sin((f - f0) / 40 * Math.PI * 2), 0);
// cameras
const CAM_DESK = [{ u: 0, pos: [0.55, 1.6, 2.3], look: [0.25, 1.15, -0.45], fov: 50 }, { u: 1, pos: [0.5, 1.58, 2.05], look: [0.25, 1.15, -0.45], fov: 49 }];
const CAM_DESK2 = [{ u: 0, pos: [0.2, 1.45, 1.95], look: [0.12, 1.32, -0.5], fov: 48 }, { u: 1, pos: [0.18, 1.45, 1.8], look: [0.12, 1.32, -0.5], fov: 47 }];
const CAM_MH = [{ u: 0, pos: [0.2, 1.3, 2.4], look: [0.05, 1.7, -0.6], fov: 50 }, { u: 1, pos: [0.16, 1.3, 2.2], look: [0.05, 1.7, -0.6], fov: 49 }];
const CAM_MHD = [{ u: 0, pos: [0.15, 1.25, 2.6], look: [0.05, 1.85, -0.6], fov: 54 }, { u: 1, pos: [0.12, 1.25, 2.45], look: [0.05, 1.85, -0.6], fov: 53 }];
const CAM_BOARD = [{ u: 0, pos: [0.1, 1.45, 1.9], look: [0.5, 1.75, -2.4], fov: 50 }, { u: 1, pos: [0.25, 1.45, 1.6], look: [0.55, 1.75, -2.4], fov: 49 }];
const CAM_VILA = [{ u: 0, pos: [VX + 1.4, 1.5, 2.2], look: [VX + 0.0, 0.9, -1.4], fov: 48 }, { u: 1, pos: [VX + 1.25, 1.45, 1.8], look: [VX + 0.05, 0.85, -1.4], fov: 47 }];
const CAM_LAB = [{ u: 0, pos: [LX + 0.3, 1.35, 2.3], look: [LX + 0.05, 1.7, -0.6], fov: 50 }, { u: 1, pos: [LX + 0.25, 1.35, 2.1], look: [LX + 0.05, 1.7, -0.6], fov: 49 }];
const CAM_YALE = [{ u: 0, pos: [YX + 0.5, 1.75, 2.4], look: [YX + CASE[0], 1.15, CASE[2]], fov: 50 }, { u: 1, pos: [YX + 0.3, 1.6, 1.0], look: [YX + CASE[0], 1.15, CASE[2]], fov: 46 }];
const deskArka = (f, ps) => arkM(f, ps, { x: -0.05, z: -0.55 });
const torchPose = { ...POSE.penasaran, R: 'reach', propR: torchHand(0.8, 1), look: [0.5, 0.4], headTilt: -8 };
const dealer = (f, k) => ch('dealer', f, VX - 0.35, 0, -0.75, { expr: 'neutral', back: true, L: k > 0 && k < 1 ? 'reach' : 'hang', R: k > 0 ? 'reach' : 'hip' }, { s: 0.74, seed: 3, spec: CAST.unger, tint: '#3a3644' });
const shots = [
  // 1a hook (frame 0): Arka at the markas table shines his torch on an old open book
  { f0: 0, light: 'markas', world: () => MARKAS, cam: CAM_DESK,
    actors: (lf, f) => [deskArka(f, torchPose)],
    hud: (lf, f) => [hudText(f, 'NGGAK BISA DIBACA', -9, 100, 0.74, { size: 84, col: '#ffe81a' })] },
  // 1b "Tulisannya rapi, gambarnya jelas, tapi satu kata pun nggak bisa kamu baca." close-up of the pages, glyphs shimmer and drift
  { f0: 100, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_DESK2, dof: { cinf: 10 },
    actors: (lf, f) => [deskArka(f, torchPose)],
    hud: (lf, f) => { const sh = er(f, 200, 245); return [D(f, 'pg' + sh + '_' + ph(f, 90), pagesCard(sh, ph(f, 90)), 103, { y: 0.3, s: 0.78, asp: 1.0 }),
      hudText(f, 'RAPI', 106, 145, 0.85, { size: 100, col: '#ffffff' }), hudText(f, 'JELAS', 146, 195, 0.85, { size: 100, col: '#ffffff' }), hudText(f, 'TAPI NGGAK TERBACA', 205, 262, 0.85, { size: 76, col: '#ffe81a' })]; } },
  // 1c "Dan bukan cuma kamu. Seluruh dunia juga nggak bisa." Arka puzzled with ? above head, globe with question marks
  { f0: 262, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MH,
    actors: (lf, f) => [arkM(f, { expr: 'worry', L: 'hang', R: 'head', look: [-0.2, -0.3], headTilt: 6 }), qm(f, q(er(f, 266, 280) * (1 - er(f, 306, 318)), 2), 0.2)],
    hud: (lf, f) => [D(f, 'gl' + er(f, 318, 340) + '_' + ph(f, 120), globeQ(er(f, 318, 340), ph(f, 120)), 316, { y: 0.52, s: 0.7, asp: 1.0, noPop: true }), hudText(f, 'SELURUH DUNIA', 330, 390, 0.93, { size: 84, col: '#ffe81a' })] },
  // 2 "Aku nemu kasus ini. Namanya Manuskrip Voynich." case card pinned on the board
  { f0: 390, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_BOARD,
    actors: (lf, f) => [arkM(f, f < 440 ? { ...POSE.penasaran, R: 'up', look: [0.4, -0.5] } : { ...POSE.menjelaskan, R: 'up', look: [0.4, -0.5] }, { x: 0.2 })],
    hud: (lf, f) => [D(f, 'cs' + er(f, 446, 462) + '_' + ph(f, 120), caseCard(er(f, 446, 462), ph(f, 120)), 446, { y: 0.5, s: 0.62, asp: 1.0, noPop: true })] },
  // 3 "Tahun 1912, pedagang buku Wilfrid Voynich mendapatkannya di dekat Roma." generic villa room, silhouette dealer opens a chest of old books
  { f0: 500, flash: true, light: 'vila', world: (lf, f) => ({ zone: 'vila', lid: er(f, 575, 615) }), cam: CAM_VILA,
    actors: (lf, f) => [dealer(f, er(f, 570, 590))],
    hud: (lf, f) => [hudText(f, '1912 · DEKAT ROMA', 506, 663, 0.84, { size: 84, col: '#ffe81a' })] },
  // 4 "Isinya gambar tumbuhan..., peta langit..., dan perempuan berendam di cairan hijau." three panels, Arka looks from one to the next
  { f0: 663, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MHD,
    actors: (lf, f) => { const hl = f < 751 ? 0 : f < 834 ? 1 : 2; const look = [[-0.4, -0.6], [0.4, -0.6], [0, -0.4]][hl];
      return [arkM(f, { expr: 'curious', L: 'hip', R: f > 700 && f < 740 ? 'chin' : 'point', look, headTilt: [-6, 6, 0][hl] }, { x: -0.05 })]; },
    hud: (lf, f) => { const a = er(f, 672, 690), b = er(f, 752, 770), c = er(f, 836, 854), hl = f < 751 ? 0 : f < 834 ? 1 : 2;
      return [D(f, 'pn' + a + b + c + hl + '_' + ph(f, 90), panelsCard(a, b, c, hl, ph(f, 90)), 664, { y: 0.4, s: 1.06, asp: 1.0, noPop: true }), hudText(f, 'TANAMAN APA INI?', 700, 924, 0.95, { size: 74, col: '#ffe81a' })]; } },
  // 5 "Uji karbon menunjukkan kulit halamannya dibuat awal abad kelima belas." lab, microscope + timeline
  { f0: 924, flash: true, light: 'lab', world: () => ({ zone: 'lab', lever: 0, rob: 0 }), cam: CAM_LAB,
    actors: (lf, f) => [arka(f, LX + 0.0, -0.4, { ...POSE.mencatat, look: [0.2, -0.5] })],
    hud: (lf, f) => { const k = er(f, 960, 1010); return [D(f, 'cb' + k + '_' + ph(f, 90), carbonCard(k, ph(f, 90)), 928, { y: 0.42, s: 0.95, asp: 0.95 }), hudText(f, 'AWAL 1400-AN', 996, 1057, 0.94, { size: 90, col: '#ffe81a' })]; } },
  // 6 "Pemecah sandi terkenal, William Friedman, mencoba dan gagal." codebreaker silhouette + stamp, Arka shocked
  { f0: 1057, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MH,
    actors: (lf, f) => [arkM(f, f < 1146 ? { ...POSE.penasaran, R: 'up', look: [0.2, -0.5] } : { ...POSE.kaget, tuft: 1, look: [0.2, -0.4] })],
    hud: (lf, f) => { const st = er(f, 1144, 1154); return [D(f, 'cd' + st + '_' + ph(f, 90), codeCard(st, ph(f, 90)), 1060, { y: 0.45, s: 0.82, asp: 0.95 }), hudText(f, 'AHLI SANDI GAGAL', 1150, 1184, 0.93, { size: 80, col: '#ffe81a' })]; } },
  // 7 "Tiap beberapa tahun ada yang mengaku sudah memecahkannya. Sampai sekarang, belum ada yang diterima para ahli." headlines, crossed out; Arka shakes head
  { f0: 1184, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_MHD,
    actors: (lf, f) => [arkM(f, f < 1300 ? { ...POSE.penasaran, R: 'chin', look: [0.2, -0.5] } : { expr: 'smile', L: 'hip', R: 'hang', look: [0, -0.3], headTilt: shake(f, 1300) }, { x: -0.05 })],
    hud: (lf, f) => { const n = q(ramp(f, 1190, 1250) * 4, 1), x = q(ramp(f, 1305, 1355) * 4, 1); return [D(f, 'hd' + n + '_' + x + '_' + ph(f, 90), headlinesCard(n, x, ph(f, 90)), 1188, { y: 0.4, s: 1.0, asp: 0.95, noPop: true }),
      hudText(f, '"TERPECAHKAN"? BELUM', 1310, 1382, 0.95, { size: 70, col: '#ffe81a' })]; } },
  // 8 "Bukunya kini disimpan di perpustakaan Universitas Yale." generic archive room, book in a glass case
  { f0: 1382, flash: true, light: 'yale', world: () => ({ zone: 'yale', spot: 1 }), cam: CAM_YALE, dof: { cinf: 8 },
    hud: (lf, f) => [hudText(f, 'DISIMPAN DI YALE', 1416, 1478, 0.84, { size: 84, col: '#ffe81a' })] },
  // 9 loop: back at the table (frame-0 composition), Arka faces the camera; secret language vs hoax; logo
  { f0: 1478, flash: true, light: 'markas', world: () => MARKAS, cam: CAM_DESK,
    actors: (lf, f) => [deskArka(f, { expr: 'smile', L: 'hip', R: f < 1560 ? 'point' : 'wave', look: [0, 0] })],
    hud: (lf, f) => [D(f, 'ch' + er(f, 1500, 1580) + '_' + ph(f, 60), choiceCard2(er(f, 1500, 1580), ph(f, 60)), 1490, { y: 0.5, s: 0.6, asp: 1.0 }),
      hudText(f, 'RAHASIA ATAU TIPUAN?', 1486, 1600, 0.88, { size: 74, col: '#ffe81a' }), D(f, 'logo', (g, dw) => logo(g, dw), 1600, { y: 0.84, s: 0.3, asp: 1.3 })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
