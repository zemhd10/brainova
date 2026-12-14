// UJI Semmelweis — "Dokter yang Ditertawakan karena Minta Cuci Tangan" (struktur paradoks ala referensi Pak Joko).
// Brainova × Arka. World: world_wina.js (bangsal Wina 1846, ruang jenazah, RS modern + markas Arka).
// Waktu kalimat (detik) ada di T[]; diisi dari work/words.json VO (lihat timing.py). TOTAL = durasi VO × 30.
import { build, ch, M, q, LIGHTS, ramp } from './slib.js';
import { hudText, hudCard } from './props_bv.js';
import { arka, POSE, notebookOpen, torchHand } from './arka.js';
import { hospital, wards, match, path, drop, choice } from './props_semmel.js';
import { WB, JZ, RS, WASH } from './world.js';
// sentence starts (s): 0 hook,1 tersinggung,2 padahal,3 kok bisa,4 aku cek,5 wina,6 ruang dokter,7 ruang bidan,8 berlutut,9 sahabat,10 gejala sama,
// 11 sadar,12 dokter datang,13 tanpa cuci,14 wajibkan,15 anjlok,16 tidak terima,17 meninggal,18 sekarang,19 kamu ikut,20 tulis komentarmu
export const T = [0.0, 2.88, 4.62, 7.2, 8.05, 9.47, 12.17, 16.28, 18.27, 21.91, 26.12, 28.27, 29.44, 33.15, 34.87, 37.05, 39.87, 42.48, 45.31, 48.37, 51.17];
const DUR = 52.62; // VO 51,82 dtk + 0,8 dtk ekor hening
const TOTAL = Math.round(DUR * 30);
const F = (i, d = 0) => Math.max(0, Math.round((T[i] + d) * 30));
LIGHTS.bangsal = { sky: '#dfe8f4', ground: '#8a7a64', hemi: 1.2, sun: '#e8f0ff', sunI: 0.7, az: 160, el: 50, fog: '#cfd8e4', fogNear: 14, fogFar: 50, skyTop: '#9fb8d8', skyHor: '#dfe8f2', sat: 1.02, vig: 0.32 };
LIGHTS.bangsalW = { ...LIGHTS.bangsal, sky: '#fff2dc', sun: '#ffe8c8', sat: 1.08, vig: 0.28 };
LIGHTS.bangsalD = { ...LIGHTS.bangsal, hemi: 0.75, sunI: 0.35, sat: 0.8, vig: 0.5 };
LIGHTS.jenazah = { sky: '#6a7090', ground: '#2a2a30', hemi: 0.7, sun: '#ffd8a0', sunI: 0.35, az: 30, el: 70, fog: '#14161e', fogNear: 8, fogFar: 26, skyTop: '#0c0e16', skyHor: '#1a1c26', sat: 0.95, vig: 0.5 };
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.rsmodern = { sky: '#ffffff', ground: '#c8d4dc', hemi: 1.3, sun: '#ffffff', sunI: 0.6, az: 60, el: 70, fog: '#e8f0f4', fogNear: 14, fogFar: 40, skyTop: '#e8f4fa', skyHor: '#ffffff', sat: 1.05, vig: 0.22 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const X = WB[0], JX = JZ[0], RX = RS[0];
const BW = (o = {}) => ({ zone: 'bangsal', tone: 'cold', basin: 0, rule: 0, torn: 0, ...o });
const MKW = { zone: 'markas' };
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const sm = (f, ps, x, z, o = {}) => ch('semmel', f, x, 0, z, { expr: 'neutral', ...ps }, { s: 0.72, seed: 3, ...o });
const dk = (n, f, ps, x, z, o = {}) => ch(n, f, x, 0, z, { expr: 'skeptic', ...ps }, { s: 0.72, seed: n.length + 5, ...o });
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
const WX = X + WASH[0], WZ = WASH[2];
const MKMED = [{ u: 0, pos: [0.35, 1.38, 2.3], look: [0, 1.5, -0.6], fov: 46 }, { u: 1, pos: [0.28, 1.36, 2.0], look: [0, 1.5, -0.6], fov: 45 }];
const MKLOW = [{ u: 0, pos: [0.3, 1.5, 2.6], look: [0, 1.82, -0.6], fov: 50 }, { u: 1, pos: [0.25, 1.5, 2.35], look: [0, 1.82, -0.6], fov: 49 }];
const shots = [
  // S0 hook: dokter generik di samping baskom, menunjuk tangannya; Arka mengamati di depan kiri
  { f0: 0, light: 'bangsal', dof: { cinf: 6 }, world: () => BW({ basin: 0.6 }), lift: 0.15,
    cam: [{ u: 0, pos: [WX - 1.3, 1.45, WZ + 3.6], look: [WX - 1.0, 1.25, WZ - 0.1], fov: 46 }, { u: 1, pos: [WX - 1.25, 1.45, WZ + 3.2], look: [WX - 1.0, 1.25, WZ - 0.1], fov: 45 }],
    actors: (lf, f) => [sm(f, { expr: 'determined', L: 'hip', R: 'up', look: [-0.4, 0] }, WX - 0.55, WZ - 0.1), arka(f, WX - 1.55, WZ + 0.2, POSE.penasaran)],
    hud: (lf, f) => [hudText(f, 'CUMA CUCI TANGAN?', -9, F(1), 0.82, { size: 96, col: '#ffe81a' })] },
  // S1 tiga dokter senior melipat tangan
  { f0: F(1, -0.1), flash: true, light: 'bangsal', dof: { cinf: 6 }, world: () => BW({ basin: 0.6 }),
    cam: [{ u: 0, pos: [X + 0.05, 1.45, 4.4], look: [X + 0.05, 1.2, 0.2], fov: 44 }, { u: 1, pos: [X + 0.05, 1.45, 4.0], look: [X + 0.05, 1.2, 0.2], fov: 43 }],
    actors: (lf, f) => [dk('dok19a', f, { expr: 'frown', L: 'cross', R: 'cross' }, X - 0.5, 0.5), dk('dok19b', f, { expr: 'skeptic', L: 'cross', R: 'cross' }, X + 0.05, -0.2), dk('dok19c', f, { expr: lf > 20 ? 'grin' : 'skeptic', L: 'hip', R: 'cross' }, X + 0.6, 0.5)],
    hud: (lf, f) => [hudText(f, '"KAMI BERSIH!"', F(1, 0.3), F(2), 0.8, { size: 100, col: '#ffffff' })] },
  // S2–S3 Arka penasaran close-up: "Padahal itu menyelamatkan ribuan ibu. Kok bisa?"
  { f0: F(2, -0.1), flash: true, light: 'bangsal', dof: { cinf: 10 }, world: () => BW({ basin: 0.6 }), lift: 0.22,
    cam: [{ u: 0, pos: [X - 1.9, 1.45, 2.4], look: [X - 2.2, 1.35, 0.6], fov: 40 }, { u: 1, pos: [X - 1.95, 1.42, 2.1], look: [X - 2.2, 1.35, 0.6], fov: 39 }],
    actors: (lf, f) => [arka(f, X - 2.2, 0.6, f < F(3) ? { expr: 'curious', L: 'hip', R: 'chin', look: [0.3, 0] } : POSE.kaget)],
    hud: (lf, f) => [hudText(f, 'RIBUAN IBU', F(2, 1.3), F(3), 0.82, { size: 110, col: '#ffffff' }), hudText(f, 'KOK BISA?', F(3), F(4), 0.82, { size: 140, col: '#ffe81a' })] },
  // S4–S5 markas: Arka membuka arsip; kartu fasad RS Wina 1846
  { f0: F(4, -0.1), flash: true, light: 'markasT', dof: { cinf: 12 }, world: () => MKW, cam: MKLOW,
    actors: (lf, f) => [arkM(f, f < F(5) ? POSE.mencatat : { ...POSE.menjelaskan, look: [0.4, -0.5] })],
    hud: (lf, f) => [hudText(f, 'ARSIP', F(4, 0.1), F(5), 0.86, { size: 120, col: '#ffe81a' }), D(f, 'hs' + q(((f - F(5)) / 120) % 1, 2), hospital(q(((f - F(5)) / 120) % 1, 2)), F(5), { y: 0.5, s: 0.7, asp: 0.75 })] },
  // S6–S7 kartu dua ruang bersalin di atas bangsal
  { f0: F(6, -0.1), flash: true, light: 'bangsal', dof: { cinf: 14 }, world: () => BW(),
    cam: [{ u: 0, pos: [X, 1.6, 3.6], look: [X, 0.9, -1.9], fov: 52 }, { u: 1, pos: [X, 1.6, 3.2], look: [X, 0.9, -1.9], fov: 51 }],
    actors: () => [],
    hud: (lf, f) => [D(f, 'wd' + (f < F(6, 1.6) ? 0 : 1) + (f < F(7) ? 1 : 2), wards(f < F(6, 1.6) ? 0 : 1, f < F(7) ? 1 : 2), F(6), { y: 0.25, s: 1.0, asp: 1.0 })] },
  // S8 ibu-ibu memohon (ketakutan, menggeleng) di depan pintu ruang dokter
  { f0: F(8, -0.1), flash: true, light: 'bangsal', dof: { cinf: 8 }, world: () => BW(), lift: 0.12,
    cam: [{ u: 0, pos: [X + 2.4, 1.35, 2.9], look: [X + 3.6, 1.1, 0.2], fov: 44 }, { u: 1, pos: [X + 2.5, 1.35, 2.6], look: [X + 3.6, 1.1, 0.2], fov: 43 }],
    actors: (lf, f) => [ch('ibu19', f, X + 3.3, 0, 0.5, { expr: 'scared', L: 'chin', R: 'chin', headTilt: Math.round(Math.sin(f / 9) * 6) }, { s: 0.68, seed: 11 }),
      ch('ibu19b', f, X + 4.2, 0, 0.9, { expr: 'sad', L: 'chin', R: 'chin', headTilt: Math.round(Math.sin(f / 10 + 1) * 5) }, { s: 0.66, seed: 12 })],
    hud: (lf, f) => [hudText(f, 'JANGAN RUANG DOKTER!', F(8, 0.4), F(9), 0.82, { size: 84, col: '#ffffff' })] },
  // S9 ruang jenazah: sahabatnya tergores pisau (tanpa darah)
  { f0: F(9, -0.1), flash: true, light: 'jenazah', dof: { cinf: 8 }, world: () => ({ zone: 'jenazah', lamp: 0.45 }), lift: 0.1,
    cam: [{ u: 0, pos: [JX - 0.5, 1.75, 3.5], look: [JX + 0.15, 1.05, -0.3], fov: 48 }, { u: 1, pos: [JX - 0.45, 1.75, 3.1], look: [JX + 0.15, 1.05, -0.3], fov: 46 }],
    actors: (lf, f) => [ch('kollet', f, JX + 0.5, 0, 0.35, f < F(9, 2.0) ? { expr: 'neutral', L: 'reach', R: 'reach', look: [-0.3, 0.6] } : { expr: 'shock', L: 'up', R: 'shock', look: [0.3, -0.2] }, { s: 0.72, seed: 9 })],
    hud: (lf, f) => [hudText(f, '1847', F(9), F(9, 2.0), 0.62, { size: 120, col: '#ffffff' }), hudText(f, 'TERGORES!', F(9, 2.0), F(10), 0.84, { size: 110, col: '#ffe81a' })] },
  // S10 markas: dua berkas, gejala sama; Arka kaget
  { f0: F(10, -0.1), flash: true, light: 'markasT', dof: { cinf: 14 }, world: () => MKW, cam: MKLOW,
    actors: (lf, f) => [arkM(f, f < F(10, 1.6) ? { expr: 'curious', L: 'hip', R: 'point', look: [0.2, -0.6] } : POSE.kaget)],
    hud: (lf, f) => [D(f, 'mt' + er(f, F(10, 0.3), F(10, 1.8)), match(er(f, F(10, 0.3), F(10, 1.8))), F(10), { y: 0.5, s: 0.7, asp: 1.0 })] },
  // S11 Semmelweis sadar: close-up kaget, kartu SADAR!
  { f0: F(11, -0.1), flash: true, light: 'bangsal', dof: { cinf: 12 }, world: () => BW(), lift: 0.22,
    cam: [{ u: 0, pos: [X + 0.1, 1.55, 1.6], look: [X - 0.1, 1.45, 0.0], fov: 38 }, { u: 1, pos: [X + 0.1, 1.55, 1.4], look: [X - 0.1, 1.45, 0.0], fov: 37 }],
    actors: (lf, f) => [sm(f, { expr: 'shock', L: 'up', R: 'chin', look: [0, -0.3] }, X - 0.1, 0.0)],
    hud: (lf, f) => [hudText(f, 'SADAR!', F(11), F(12), 0.84, { size: 150, col: '#ffe81a' })] },
  // S12–S13 jejak dari ruang jenazah ke ranjang ibu
  { f0: F(12, -0.1), flash: true, light: 'markasT', dof: { cinf: 16 }, world: () => MKW, cam: MKLOW,
    actors: (lf, f) => [arkM(f, { expr: 'worry', L: 'hip', R: 'point', look: [0.3, -0.6] })],
    hud: (lf, f) => [D(f, 'pt' + er(f, F(12, 0.2), F(13, 0.2)), path(er(f, F(12, 0.2), F(13, 0.2))), F(12), { y: 0.5, s: 0.7, asp: 1.0 })] },
  // S14 aturan baru: baskom kaporit, dokter antre cuci tangan
  { f0: F(14, -0.1), flash: true, light: 'bangsalW', dof: { cinf: 6 }, world: (lf, f) => BW({ tone: 'warm', basin: 1, rule: er(f, F(14, 0.3), F(14, 1.0)) }),
    cam: [{ u: 0, pos: [WX - 2.4, 1.5, WZ + 2.4], look: [WX - 0.3, 1.2, WZ - 0.4], fov: 46 }, { u: 1, pos: [WX - 2.2, 1.5, WZ + 2.1], look: [WX - 0.3, 1.2, WZ - 0.4], fov: 45 }],
    actors: (lf, f) => [sm(f, { expr: 'smile', L: 'reach', R: 'reach', look: [0.3, 0.7] }, WX - 0.5, WZ - 0.05), dk('dok19b', f, { expr: 'neutral', L: 'hang', R: 'hang' }, WX - 1.5, WZ + 0.3), dk('dok19c', f, { expr: 'bored', L: 'hang', R: 'hang' }, WX - 2.4, WZ + 0.5)],
    hud: (lf, f) => [hudText(f, 'WAJIB CUCI TANGAN', F(14, 0.1), F(15), 0.84, { size: 90, col: '#ffffff' }), hudText(f, 'PAKAI KAPORIT', F(14, 0.9), F(15), 0.72, { size: 90, col: '#7dffb0' })] },
  // S15 grafik anjlok
  { f0: F(15, -0.1), flash: true, light: 'markas', dof: { cinf: 16 }, world: () => MKW, cam: MKLOW,
    actors: (lf, f) => [arkM(f, POSE.menjelaskan)],
    hud: (lf, f) => [D(f, 'dr' + er(f, F(15, 0.1), F(15, 2.2)), drop(er(f, F(15, 0.1), F(15, 2.2))), F(15), { y: 0.5, s: 0.7, asp: 1.0 })] },
  // S16 dokter senior menolak; kertas aturan dirobek jatuh
  { f0: F(16, -0.1), flash: true, light: 'bangsal', dof: { cinf: 6 }, world: (lf, f) => BW({ basin: 1, rule: 1, torn: er(f, F(16, 1.6), F(16, 2.6)) }),
    cam: [{ u: 0, pos: [WX - 1.75, 1.5, WZ + 4.3], look: [WX - 1.75, 1.2, WZ - 0.2], fov: 46 }, { u: 1, pos: [WX - 1.75, 1.5, WZ + 3.9], look: [WX - 1.75, 1.2, WZ - 0.2], fov: 45 }],
    actors: (lf, f) => [dk('dok19a', f, { expr: 'frown', L: 'hip', R: f < F(16, 1.4) ? 'point' : 'reach', look: [0.5, -0.3] }, WX - 1.1, WZ - 0.1), dk('dok19c', f, { expr: 'frown', L: 'cross', R: 'cross' }, WX - 1.75, WZ + 0.3), dk('dok19b', f, { expr: 'skeptic', L: 'cross', R: 'cross' }, WX - 2.4, WZ - 0.1)],
    hud: (lf, f) => [hudText(f, '"PEMBAWA PENYAKIT?"', F(16, 0.6), F(17), 0.82, { size: 92, col: '#ffffff' })] },
  // S17 bangsal redup, Semmelweis sendirian di samping baskom
  { f0: F(17, -0.1), flash: true, light: 'bangsalD', dof: { cinf: 10 }, world: () => BW({ basin: 0.3 }),
    cam: [{ u: 0, pos: [WX - 2.0, 1.6, WZ + 2.8], look: [WX - 0.5, 1.2, WZ - 0.2], fov: 46 }, { u: 1, pos: [WX - 2.4, 1.7, WZ + 3.5], look: [WX - 0.5, 1.2, WZ - 0.2], fov: 50 }],
    actors: (lf, f) => [sm(f, { expr: 'sad', L: 'hang', R: 'hang', look: [0.2, 0.6] }, WX - 0.5, WZ - 0.1)],
    hud: (lf, f) => [hudText(f, 'DITERTAWAKAN', F(17, 1.6), F(18), 0.84, { size: 110, col: '#ffffff' })] },
  // S18 rumah sakit modern: Arka cuci tangan
  { f0: F(18, -0.1), flash: true, light: 'rsmodern', dof: { cinf: 6 }, world: () => ({ zone: 'rsmodern' }), lift: 0.12,
    cam: [{ u: 0, pos: [RX + 1.3, 1.5, -0.2], look: [RX + 0.1, 1.2, -2.5], fov: 46 }, { u: 1, pos: [RX + 1.2, 1.5, -0.5], look: [RX + 0.1, 1.2, -2.5], fov: 45 }],
    actors: (lf, f) => [arka(f, RX - 0.05, -2.05, { expr: 'smile', L: 'reach', R: 'reach', look: [-0.6, 0.6] })],
    hud: (lf, f) => [hudText(f, 'SEKARANG', F(18), F(18, 1.5), 0.84, { size: 110, col: '#ffffff' }), hudText(f, 'ATURAN PERTAMA', F(18, 1.5), F(19), 0.84, { size: 100, col: '#ffe81a' })] },
  // S19–S20 Arka menghadap kamera, dua pilihan
  { f0: F(19, -0.1), flash: true, light: 'rsmodern', dof: { cinf: 12 }, world: () => ({ zone: 'rsmodern' }), lift: 0.05,
    cam: [{ u: 0, pos: [RX + 0.1, 1.4, 1.6], look: [RX + 0.1, 1.3, -1.4], fov: 46 }, { u: 1, pos: [RX + 0.1, 1.4, 1.3], look: [RX + 0.1, 1.3, -1.4], fov: 45 }],
    actors: (lf, f) => [arka(f, RX + 0.1, -1.2, f < F(20) ? { expr: 'grin', L: 'hip', R: 'point', look: [0, 0] } : { ...POSE.menjelaskan, look: [0, 0] })],
    hud: (lf, f) => [D(f, 'ch', choice(0), F(19, 0.1), { y: 0.4, s: 0.78, asp: 1.0 }), hudText(f, 'TULIS KOMENTARMU', F(20), 0, 0.84, { size: 96, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
