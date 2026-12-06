// Kampung Ngeri ep06 — Jangan Berhitung di Pos Ronda (tuyul belajar berhitung)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0.32, scale: 0.17, dur: 22, ...o });

// papan aturan di tiang depan-kiri pos ronda (objek bertulisan "board_rule" di marks.js)
const BOARD_AT = [-2.102, 1.55, -3.78];
const papanAturan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'LEWAT JAM 12', f: 'bold 58px sans-serif' }, { t: 'DILARANG BERHITUNG', f: 'bold 44px sans-serif' },
  { t: 'KERAS-KERAS!', f: 'bold 58px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 34px sans-serif' }] };
const papanLes = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'LES MALAM', f: 'bold 50px sans-serif', y: 70 }, { t: '1 + 1 = 2', f: 'bold 104px sans-serif', c: '#1a4a8a', y: 200 },
  { t: '- guru: Pak Wiryo', f: 'italic 34px sans-serif', y: 306 }] };

// buku kas di bale (di antara bale1 dan bale2)
const BOOK_AT = [-2.36, 0.5, -4.5], BOOK_U = [-2.36, 0.5, -5.42];
const bukuKas = { id: 'book_open', at: BOOK_AT, ry: E, title: 'KAS RONDA', sub: 'Iuran malam ini:',
  names: ['Pak RT ...... 1.000', 'Bimo ......... 1.000', 'Bu Ningsih .. 1.000', '..........'] };
const bukuUcil = { id: 'book_open', at: BOOK_U, ry: E, title: 'KAS RONDA', sub: 'Diperiksa: Ucil',
  names: ['Kas awal .... 200.000', 'Masuk ......... 30.000', 'Ada ........... 180.000', { t: 'KURANG:', big: true }, { t: '50.000 !!', big: true }] };

// papan tulis kecil yang dipegang Ucil di depan dada
const slate = (p, ry, lines) => ({ id: 'sign', at: [p[0] + Math.sin(ry) * 0.17, 0.42, p[2] + Math.cos(ry) * 0.17], ry, lines });
const UCIL_S = [0.3, 0, -4.6], Wd = -PI / 2;   // Ucil berdiri di halaman pos, menghadap pos (-x): latar belakang tanpa papan
const salah = slate(UCIL_S, Wd, [{ t: '2 + 2 = 5', f: 'bold 96px sans-serif', c: '#2a2a2a', y: 180 }, { t: 'X', f: 'bold 300px sans-serif', c: '#d01818', y: 190 }]);
const benar = slate(UCIL_S, Wd, [{ t: '7 × 8 = 56', f: 'bold 92px sans-serif', c: '#1a5a2a', y: 180 }]);

const WIR = 'pos.bale2';
const wSeat = (o = {}) => ({ at: WIR, pose: 'sit', expr: 'flat', arms: 'lap', ...o });
const PEEK = [-3.95, 0.62, -4.45];           // di balik dinding gedek belakang bale: hanya ubun-ubun & mata yang menyembul
const FRONT1 = [-1.3, 0, -5.75];             // Ucil berhenti di depan bale, menghadap Pak Wiryo
const UCIL_RY = toward(FRONT1, [-2.36, 0, -5.0]);
const WIR_T = [-1.3, 0, -4.45], WIR_T_RY = toward(WIR_T, [-2.1, 0, -3.78]);   // Pak Wiryo mengajar di depan papan

const night = [papanAturan];

export const EP = {
  title: 'Jangan Berhitung di Pos Ronda',
  shots: [
    // 1. hook: pos ronda kosong, malam, kamera merayap pelan
    { at: 0, loc: 'pos', light: 'night', cam: { type: 'free', pos: [2.3, 2.5, -2.0], look: [-2.4, 1.2, -4.6], fov: 46, move: 'push' }, props: night, cast: {} },
    // 2. insert papan pantangan
    { at: 'jangan', loc: 'pos', light: 'night', cam: { type: 'insert', on: 'board_rule', move: 'push' }, props: night, cast: {} },
    // 3. Pak Wiryo menunjuk papan dengan pemukul, serius
    { at: 's2', loc: 'pos', light: 'night', cam: { type: 'medium', on: 'wiryo', side: 'front', loose: 1.3 }, props: night,
      cast: { wiryo: { at: [-1.38, 0, -4.4], ry: 0.55, expr: 'flat', hold: 'stick', act: [{ type: 'hit', at: [CUE.s2 + 10, CUE.s2 + 28] }] } } },
    // 4. malam itu: duduk sendirian di bale dengan buku kas
    { at: 's3', loc: 'pos', light: 'night', cam: { type: 'wide' }, props: night, cast: { wiryo: wSeat({ hold: 'book', look: [0, -0.5] }) } },
    // 5. Pak Wiryo lupa: menguap
    { at: 'lupa', loc: 'pos', light: 'night', cam: { type: 'mcu', on: 'wiryo', side: 'front', move: 'push' }, props: night,
      cast: { wiryo: wSeat({ expr: 'sleep', hold: 'book', headTilt: 0.2 }) },
      fx: [pop('HOAAHM', CUE.lupa + 6, 'wiryo', { color: '#ffffff', size: 170, dx: 0, dy: 0.36, scale: 0.24, dur: 34 })] },
    // 6. menghitung kas: insert buku dari atas
    { at: 's4', loc: 'pos', light: 'night', cam: { type: 'free', pos: [-1.62, 1.3, -4.6], look: [-2.36, 0.5, -4.6], fov: 40, move: 'push' }, props: [...night, bukuKas],
      cast: { wiryo: wSeat({ arms: 'reach', look: [0, -0.6], headTurn: -0.45 }) } },
    // 7. Seribu. Dua ribu. Tiga ribu. (CU, angka muncul satu per satu)
    { at: 'seribu', loc: 'pos', light: 'night', cam: { type: 'cu', on: 'wiryo', side: 'front', loose: 1.15, move: 'push' }, props: [...night, bukuKas], inherit: true,
      fx: [pop('1.000', 'seribu', 'wiryo', { dx: 0.25, dz: 0.13, dy: 0.24, dur: 30 }), pop('2.000', 'dua', 'wiryo', { dx: 0.25, dz: 0.0, dy: 0.3, dur: 30 }),
           pop('3.000', 'tiga', 'wiryo', { dx: 0.25, dz: -0.13, dy: 0.24, dur: 36 })] },
    // 8. Lalu, dari belakang bale... Pak Wiryo membeku
    { at: 's5', loc: 'pos', light: 'dark', cam: { type: 'medium', on: 'wiryo', side: 'front', move: 'push' }, props: [...night, bukuKas],
      cast: { wiryo: wSeat({ arms: 'reach', look: [0, -0.6], headTurn: -0.45, act: [{ type: 'tilt', at: CUE.s5 + 4, deg: -5, dur: 50 }] }) } },
    // 9. ada yang ikut berbisik: kamera mendorong ke dinding gedek yang gelap, ubun-ubun kecil menyembul
    { at: 'bisik', loc: 'pos', light: 'dark', cam: { type: 'free', pos: [-1.25, 1.3, -4.4], look: [-3.9, 1.32, -4.42], fov: 40, move: 'push' }, props: [...night, bukuKas],
      cast: { wiryo: wSeat({ expr: 'shock', arms: 'reach', look: [0, -0.6], headTurn: -0.45 }), ucil: { at: PEEK, ry: E, expr: 'flat' } } },
    // 10. Empat ribu. (bisikan)
    { at: 'empat', loc: 'pos', light: 'dark', cam: { type: 'free', pos: [-2.6, 1.47, -4.42], look: [-3.92, 1.5, -4.45], fov: 38, move: 'creep' }, props: [...night, bukuKas], inherit: true,
      fx: [pop('4.000?', CUE.empat + 2, [-3.55, 1.38, -4.45], { color: '#e8f0ff', size: 220, dy: 0, scale: 0.1, dur: 40 })] },
    // 11. Langkah kecil mendekat: sudut rendah di lantai, lampu pos berkedip tiap langkah
    { at: 's6', loc: 'pos', light: 'dark', cam: { type: 'free', pos: [0.75, 0.3, -4.8], look: [-1.6, 0.35, -6.0], fov: 46, move: 'static' }, props: night,
      cast: { wiryo: wSeat({ expr: 'shock', hold: 'book' }), ucil: { at: FRONT1, ry: UCIL_RY, expr: 'flat', enter: { from: [-1.95, 0, -6.9], by: 'walk', start: CUE.s6, until: 'tuyul' } } },
      world: { flicker: ['tap1', 'tap2', 'tap3'] } },
    // 12. Tuyul. (dari balik bahu Pak Wiryo)
    { at: 'tuyul', loc: 'pos', light: 'dark', cam: { type: 'medium', on: 'ucil', side: 'right', loose: 1.1, move: 'push' }, props: night,
      cast: { wiryo: wSeat({ expr: 'shock', hold: 'book' }), ucil: { at: FRONT1, ry: UCIL_RY, expr: 'flat', act: [{ type: 'tilt', at: CUE.tuyul + 2, deg: 8, dur: 28 }] } } },
    // 13. matanya menatap buku kas
    { at: 'mata', loc: 'pos', light: 'dark', cam: { type: 'cu', on: 'ucil', side: 'right', loose: 1.25, move: 'push' }, props: night, inherit: true,
      cast: { ucil: { at: FRONT1, ry: UCIL_RY, expr: 'flat', look: [0, -0.4] } } },
    // 14. Pak Wiryo memeluk bukunya erat-erat
    { at: 'peluk', loc: 'pos', light: 'dark', cam: { type: 'cu', on: 'wiryo', side: 'front', loose: 1.2, move: 'push' }, props: night, inherit: true,
      cast: { wiryo: wSeat({ expr: 'shock', hold: 'book', headTilt: -0.1 }) },
      fx: [pop('GLEK', CUE.peluk + 30, 'wiryo', { color: '#ffffff', size: 240, dx: 0.3, dy: -0.12, dz: 0.18, scale: 0.12, dur: 26 })] },
    // 15. Tuyul itu mengangkat tangan
    { at: 's9', loc: 'pos', light: 'night', cam: { type: 'free', pos: [0.21, 1.07, -2.43], look: [-1.75, 0.89, -5.23], fov: 52, move: 'static' }, props: night,
      cast: { wiryo: wSeat({ expr: 'shock', hold: 'book' }), ucil: { at: FRONT1, ry: UCIL_RY + 0.6, expr: 'grin', L: 'up', R: 'hang', act: [{ type: 'tilt', at: CUE.s9 + 20, deg: 10, dur: 20 }] } } },
    // 16. Pak, ajari saya. (sudut pandang Pak Wiryo)
    { at: 'ajari', loc: 'pos', light: 'night', cam: { type: 'pov', from: 'wiryo', on: 'ucil', fov: 44, move: 'push' }, props: night, inherit: true,
      cast: { ucil: { at: FRONT1, ry: UCIL_RY, expr: 'grin', L: 'up', R: 'hang', headTilt: 0.25 } } },
    // 17. ternyata sering salah hitung: papan 2 + 2 = 5 dicoret merah
    { at: 's10', loc: 'pos', light: 'night', cam: { type: 'medium', on: 'ucil', side: 'front', loose: 0.85, move: 'push' }, props: [...night, salah],
      cast: { ucil: { at: UCIL_S, ry: Wd, expr: 'flat', arms: 'front', look: [0, -0.5], headTilt: 0.15 } } },
    // 18. tiap malam dimarahi bosnya
    { at: 'marah', loc: 'pos', light: 'night', cam: { type: 'mcu', on: 'ucil', side: 'front', loose: 1.4 }, props: [...night, salah],
      cast: { ucil: { at: UCIL_S, ry: Wd, expr: 'shock', arms: 'front', act: [{ type: 'jump', at: CUE.marah + 6 }] } },
      fx: [pop('SALAH LAGI!', CUE.marah + 4, 'ucil', { color: '#ff3b2f', size: 115, dx: 0, dy: 0.4, scale: 0.24, dur: 38 })] },
    // 19. mengintip Bu Ningsih menghitung di warung
    { at: 's11', loc: 'warung', light: 'night', cam: { type: 'free', pos: [-1.2, 1.2, -17.0], look: [2.2, 0.95, -15.5], fov: 48, move: 'creep' },
      cast: { ningsih: { at: 'warung.counter', expr: 'flat', hold: 'book', look: [0, -0.5] }, ucil: { at: [1.7, 0, -15.0], ry: 3.1, expr: 'grin' } },
      fx: [pop('5.000... 10.000...', CUE.s11 + 10, [2.2, 1.45, -15.15], { color: '#ffe81a', size: 92, dy: 0, scale: 0.36, dur: 50 })] },
    // 20. mengintip Poci berhitung main petak umpet di beringin
    { at: 'belajar', loc: 'beringin', light: 'night', cam: { type: 'free', pos: [1.55, 1.1, -44.4], look: [0.45, 0.9, -48.5], fov: 42, move: 'creep' },
      cast: { poci: { at: [0, 0, -47.85], ry: PI, expr: 'grin' }, ucil: { at: [0.85, 0, -49.05], ry: toward([0.85, 0, -49.05], [0, 0, -47.85]), expr: 'grin' } },
      fx: [pop('1... 2... 3...', CUE.belajar + 4, [0.4, 1.45, -47.6], { color: '#ffffff', size: 160, dy: 0, scale: 0.36, dur: 44 })] },
    // 21. sekarang les tiap malam: papan 1 + 1 = 2, Ucil mencatat dan mengangguk
    { at: 's12', loc: 'pos', light: 'night', cam: { type: 'free', pos: [2.4, 1.5, -4.1], look: [-2.0, 1.3, -4.5], fov: 52, move: 'static' }, props: [papanLes],
      cast: { wiryo: { at: WIR_T, ry: 0.9, expr: 'smile', hold: 'stick', act: [{ type: 'hit', at: [CUE.s12 + 12, CUE.s12 + 40] }] },
        ucil: { at: 'pos.bale2', pose: 'sit', expr: 'smile', hold: 'book', act: [{ type: 'hit', at: [CUE.s12 + 20, CUE.s12 + 36, CUE.s12 + 52, CUE.s12 + 68] }] } } },
    // 22. Ucil makin pintar: 7 × 8 = 56
    { at: 's13', loc: 'pos', light: 'night', cam: { type: 'medium', on: 'ucil', side: 'front', loose: 0.85 }, props: [papanLes, benar],
      cast: { ucil: { at: UCIL_S, ry: Wd, expr: 'grin', arms: 'front', act: [{ type: 'jump', at: CUE.s13 + 4 }] } },
      fx: [pop('✓', CUE.s13 + 6, 'ucil', { color: '#3ee05a', size: 380, dy: 0.1, dx: -0.2, dz: -0.32, scale: 0.24, dur: 30 })] },
    // 23. kemarin: Ucil memeriksa buku kas di bale, Pak Wiryo di sebelahnya
    { at: 's14', loc: 'pos', light: 'night', cam: { type: 'free', pos: [0.81, 1.27, -5.56], look: [-2.24, 0.48, -5.41], fov: 51, move: 'push' }, props: [papanLes, bukuUcil],
      cast: { ucil: { at: 'pos.bale3', pose: 'sit', expr: 'flat', arms: 'reach', look: [0, -0.6] }, wiryo: wSeat({ expr: 'smile' }) } },
    // 24. insert: KURANG 50.000
    { at: 'kurang', loc: 'pos', light: 'night', cam: { type: 'free', pos: [-1.62, 1.3, -5.61], look: [-2.36, 0.5, -5.61], fov: 40, move: 'push' }, props: [papanLes, bukuUcil], inherit: true, cast: { ucil: null } },
    // 25. Yang pinjam... Ucil menoleh tajam
    { at: 'pinjam', loc: 'pos', light: 'night', cam: { type: 'free', pos: [-0.85, 1.45, -5.86], look: [-2.35, 1.01, -5.85], fov: 41, move: 'static' }, props: [papanLes, bukuUcil], inherit: true,
      cast: { ucil: { at: 'pos.bale3', pose: 'sit', expr: 'flat', arms: 'lap', headTurn: -0.6 } } },
    // 26. Pak Wiryo. (senyum kaku, gorengan di tangan, lampu berkedip)
    { at: 'pakw', loc: 'pos', light: 'night', cam: { type: 'cu', on: 'wiryo', side: 'front', loose: 1.25, move: 'push' }, props: [papanLes, bukuUcil], inherit: true,
      cast: { wiryo: wSeat({ expr: 'grin', hold: 'gorengan' }) }, world: { flicker: [CUE.pakw + 22] } },
    // 27. CTA: wide pos ronda, keduanya menoleh ke kamera
    { at: 's16', loc: 'pos', light: 'night', cam: { type: 'free', pos: [1.25, 1.16, -5.31], look: [-2.02, 1.42, -5.26], fov: 54, move: 'push' }, props: [papanLes, bukuUcil],
      cast: { ucil: { at: 'pos.bale3', pose: 'sit', expr: 'grin', arms: 'reach', act: [{ type: 'turn', at: CUE.s16 + 6, to: 'cam' }] },
        wiryo: wSeat({ expr: 'flat', hold: 'gorengan', headTilt: 0.15, act: [{ type: 'turn', at: CUE.s16 + 12, to: 'cam' }] }) } },
  ],
};
