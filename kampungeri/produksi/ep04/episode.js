// Kampung Ngeri ep04 — Jangan Tidur Saat Ronda
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2;
const F = (s) => ({ t: s, f: 'bold 54px sans-serif' });

// papan aturan Pak Wiryo di tiang depan-kiri pos ronda (objek bertulisan "board_rule" di marks.js)
const BOARD_AT = [-2.102, 1.55, -3.78];
const papanAturan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'YANG TIDUR', f: 'bold 56px sans-serif' }, { t: 'SAAT RONDA', f: 'bold 56px sans-serif' },
  { t: 'AKAN DIGANTIKAN!', f: 'bold 54px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 36px sans-serif' }] };
// papan baru: jadwal ronda, nama BIMO dicoret diganti POCI
const papanJadwal = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'JADWAL RONDA', f: 'bold 58px sans-serif', y: 62 },
  { t: 'BIMO', f: 'bold 64px sans-serif', c: '#5a4a3a', y: 150 },
  { t: '———', f: 'bold 66px sans-serif', c: '#c01818', y: 150 },
  { t: 'diganti:', f: 'italic 34px sans-serif', y: 214 },
  { t: 'POCI', f: 'bold 78px sans-serif', c: '#1a6a2a', y: 288 }] };
const buku = { id: 'book_open', at: [-2.42, 0.5, -4.15], ry: E, title: 'BUKU RONDA', sub: 'Laporan jaga:',
  names: ['Jam 02 - AMAN', 'Jam 03 - AMAN', 'Jam 04 - AMAN', 'Subuh - AMAN'] };

const night = [papanAturan], nightBook = [papanAturan, buku], day = [papanJadwal];

// posisi Poci
const POCI_K = [-1.6, 0, -5.75], RY_K = -2.16;                  // dekat kentongan, membelakangi Bimo
const stickAt = (p, ry, d = 0.22) => ({ id: 'stick', at: [p[0] + Math.sin(ry) * d, 0.42, p[2] + Math.cos(ry) * d], ry });
const POCI_B = [-1.78, 0, -4.4];                                 // berdiri di samping Bimo (sampai subuh)
const POCI_D = [-1.2, 0, -4.78], RY_D = 0.75;                    // pagi: di depan pos, bangga
const BIMO = 'pos.bale2';
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const BIMO_HEAD = [-2.36, 1.17, -5.0];
const WIR = [-1.3, 0, -4.25];                                    // Pak Wiryo pagi hari
const TILT_AT = [-1.75, 0, -5.85], TILT_CAM = { type: 'free', pos: [0.55, 1.0, -5.85], look: [-1.75, 0.62, -5.85], fov: 40, move: 'static' };
const BIMO_C = [-1.05, 0, -5.0];                                 // CTA: Bimo menyerahkan gorengan

export const EP = {
  title: 'Jangan Tidur Saat Ronda',
  shots: [
    // 1. hook: pos ronda malam dari atas, bale kosong, kentongan berayun sendiri
    { at: 's1', loc: 'pos', light: 'night', cam: { type: 'free', pos: [2.4, 2.7, -1.9], look: [-2.5, 1.15, -5.0], fov: 46, move: 'creep' }, props: night, cast: {},
      world: { kentongan: [6, 40, 78] } },
    // 2. Pak Wiryo menunjuk papan pos, serius
    { at: 's2', loc: 'pos', cam: { type: 'medium', on: 'wiryo', side: 'front', loose: 1.3 }, props: night,
      cast: { wiryo: { at: [-1.38, 0, -4.4], ry: 0.55, expr: 'flat', R: 'reach', act: [{ type: 'hit', at: [CUE.s2 + 8, CUE.s2 + 24] }] } } },
    // 3. insert papan: YANG TIDUR SAAT RONDA AKAN DIGANTIKAN
    { at: 's2b', loc: 'pos', cam: { type: 'insert', on: 'board_rule', move: 'push' }, props: night, cast: {} },
    // 4. malam itu Bimo jaga sendirian
    { at: 's3', loc: 'pos', cam: { type: 'wide' }, props: night,
      cast: { bimo: { at: BIMO, pose: 'sit', expr: 'flat', hold: 'phone', look: [0, -0.5], act: [{ type: 'tilt', at: CUE.s3 + 4, deg: 5, dur: 70 }] } } },
    // 5. jam dua pagi, mata berat
    { at: 's4', loc: 'pos', cam: { type: 'cu', on: 'bimo', side: 'front', move: 'push' }, props: night,
      cast: { bimo: { at: BIMO, pose: 'sit', expr: 'flat', hold: 'phone', headTilt: 0.18, look: [0, -0.6] } } },
    // 6. Bimo tertidur
    { at: 's4b', loc: 'pos', cam: { type: 'medium', on: 'bimo', side: 'right', move: 'push' }, props: night,
      cast: { bimo: { at: BIMO, pose: 'sit', expr: 'sleep', arms: 'lap', headTilt: 0.3, act: [{ type: 'tilt', at: CUE.s4b, deg: 7, dur: 36 }] } }, fx: [{ type: 'pop', text: 'Zz', at: CUE.s4b + 6, near: 'bimo', color: '#ffffff', size: 260, dy: 0.32, dx: 0.12, scale: 0.32, dur: 16 },
           { type: 'pop', text: 'Zzz', at: CUE.s4b + 22, near: 'bimo', color: '#ffffff', size: 260, dy: 0.36, dx: 0.14, scale: 0.38, dur: 20 }] },
    // 7. kentongan berbunyi sendiri: Tok. Tok.
    { at: 's5', loc: 'pos', light: 'dark', cam: { type: 'insert', on: 'kentongan', move: 'push' }, props: night, inherit: true, world: { kentongan: ['tok1', 'tok2'] },
      fx: [{ type: 'pop', text: 'TOK!', at: 'tok1', near: 'kentongan', size: 300, dx: 0.0, dy: 0.32, scale: 0.18, dur: 26 }] },
    // 8. Bimo terbangun kaget
    { at: 'tok2', loc: 'pos', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', move: 'push' }, props: night,
      cast: { bimo: { at: BIMO, pose: 'sit', expr: 'shock', arms: 'lap' } },
      fx: [{ type: 'pop', text: 'TOK!', at: 'tok2', near: 'bimo', size: 300, dy: 0.24, dx: 0.1, scale: 0.16, dur: 24 }] },
    // 9. di depannya berdiri pocong (dari balik bahu Bimo), lampu berkedip
    { at: 's6', loc: 'pos', light: 'dark', cam: { type: 'free', pos: [-1.95, 1.45, -4.1], look: [-1.66, 0.62, -5.75], fov: 56, move: 'push' }, props: [...night, stickAt(POCI_K, RY_K, 0.3)],
      cast: { bimo: { at: BIMO, pose: 'sit', expr: 'shock', arms: 'lap' }, poci: { at: POCI_K, ry: RY_K, expr: 'smile' } },
      world: { flicker: [CUE.s6 + 26] } },
    // 10. memegang pemukul (profil)
    { at: 's6b', loc: 'pos', light: 'dark', cam: { type: 'free', pos: [-0.75, 1.45, -6.7], look: [-1.98, 0.88, -5.38], fov: 40, move: 'push' },
      props: [...night, stickAt(POCI_K, RY_K, 0.3)], inherit: true },
    // 11. buku ronda di bale sudah terisi
    { at: 's7', loc: 'pos', light: 'dark', cam: { type: 'free', pos: [-1.45, 1.5, -4.29], look: [-2.42, 0.5, -4.29], fov: 40, move: 'push' }, props: nightBook, inherit: true },
    // 12. pocong menoleh pelan (POV Bimo)
    { at: 's8', loc: 'pos', light: 'dark', cam: { type: 'pov', from: 'bimo', on: 'poci', fov: 58, move: 'static' }, props: nightBook, inherit: true,
      cast: { poci: { at: POCI_K, ry: RY_K, expr: 'smile', act: [{ type: 'turn', at: CUE.s8 + 6, to: 'cam' }] } } },
    // 13. lalu tersenyum
    { at: 'senyum', loc: 'pos', light: 'dark', cam: { type: 'pov', from: 'bimo', on: 'poci', fov: 58, move: 'push' }, props: nightBook, inherit: true,
      cast: { poci: { at: POCI_K, ry: toward(POCI_K, BIMO_HEAD), expr: 'grin' } } },
    // 14. Bimo kaku sampai subuh, Poci berjaga di sampingnya
    { at: 's9', loc: 'pos', light: 'night', cam: { type: 'free', pos: [-0.35, 1.15, -3.75], look: [-2.07, 0.9, -4.7], fov: 42, move: 'pull' }, props: [...nightBook, stickAt(POCI_B, 1.05)],
      cast: { bimo: { at: BIMO, pose: 'sit', expr: 'shock', arms: 'lap' }, poci: { at: POCI_B, ry: 1.05, expr: 'smile' } } },
    { at: 'subuh', loc: 'pos', light: 'dusk', cam: { type: 'free', pos: [-0.35, 1.15, -3.75], look: [-2.07, 0.9, -4.7], fov: 42, move: 'push' }, props: [...nightBook, stickAt(POCI_B, 1.05)], inherit: true },
    // 15. paginya Pak Wiryo membaca buku ronda; Bimo lemas di bale
    { at: 's10', loc: 'pos', light: 'day', cam: { type: 'free', pos: [1.75, 1.25, -4.75], look: [-1.83, 1.0, -4.62], fov: 56, move: 'push' }, props: night,
      cast: { bimo: { at: BIMO, pose: 'sit', expr: 'flat', arms: 'lap', headTilt: 0.22, act: [{ type: 'tilt', at: CUE.s10 + 10, deg: 6, dur: 70 }] },
        wiryo: { at: WIR, ry: 2.0, expr: 'flat', hold: 'book', act: [{ type: 'turn', at: CUE.s10 + 20, to: 1.6 }] } } },
    // 16. Rapi. Lengkap. (CU Pak Wiryo)
    { at: 's11', loc: 'pos', light: 'day', cam: { type: 'mcu', on: 'wiryo', side: 'front' }, props: night, inherit: true,
      cast: { wiryo: { at: WIR, ry: 2.0, expr: 'flat', hold: 'book', look: [0, -0.5] } },
      fx: [{ type: 'pop', text: '✓', at: 's11', near: 'wiryo', color: '#3ee05a', size: 380, dy: 0.34, dx: -0.16, scale: 0.16, dur: 60 },
           { type: 'pop', text: '✓', at: 'lengkap', near: 'wiryo', color: '#3ee05a', size: 380, dy: 0.34, dx: 0.0, scale: 0.16, dur: 30 }] },
    // 17. tidak ada jam yang bolong: tersenyum puas
    { at: 'bolong', loc: 'pos', light: 'day', cam: { type: 'free', pos: [-0.1, 1.2, -3.5], look: [-1.3, 1.04, -4.25], fov: 40, move: 'push' }, props: night, inherit: true,
      cast: { wiryo: { at: WIR, ry: 1.05, expr: 'smile', hold: 'book' } },
      fx: [{ type: 'pop', text: '✓', at: CUE.bolong + 14, near: 'wiryo', color: '#3ee05a', size: 380, dy: 0.3, dx: 0.14, scale: 0.13, dur: 36 }] },
    // 18. insert papan baru: JADWAL RONDA, BIMO dicoret -> POCI
    { at: 's12', loc: 'pos', light: 'day', cam: { type: 'insert', on: 'board_rule', move: 'push' }, props: day, cast: {} },
    // 19. Poci melompat masuk, bangga
    { at: 's12b', loc: 'pos', light: 'day', cam: { type: 'full', on: 'poci', side: 'front', loose: 0.9 }, props: day,
      cast: { bimo: { at: BIMO, pose: 'sit', expr: 'flat', arms: 'lap', headTilt: 0.22 }, wiryo: { at: WIR, ry: 2.3, expr: 'smile', hold: 'book' },
        poci: { at: POCI_D, ry: RY_D, expr: 'grin', enter: { from: [0.3, 0, -8.6], by: 'hop', hops: 5, face: false, start: CUE.s12b + 4, dur: 52 } } } },
    // 20. Pak Wiryo menepuk pundak Poci: lebih rajin
    { at: 's13', loc: 'pos', light: 'day', cam: { type: 'two', on: ['wiryo', 'poci'], loose: 1.15 }, props: [...day, stickAt(POCI_D, RY_D)], inherit: true,
      cast: { wiryo: { at: WIR, ry: 2.55, expr: 'smile', R: 'reach', L: 'hang', act: [{ type: 'hit', at: [CUE.s13 + 10, CUE.s13 + 24, CUE.s13 + 38] }] },
        poci: { at: POCI_D, ry: RY_D, expr: 'grin' } } },
    // 21. tidak pernah tidur saat jaga: Poci bangga melompat kecil
    { at: 's13b', loc: 'pos', light: 'day', cam: { type: 'mcu', on: 'poci', side: 'right', move: 'creep' }, props: [...day, stickAt(POCI_D, RY_D)], inherit: true,
      cast: { wiryo: null, poci: { at: POCI_D, ry: RY_D, expr: 'grin', act: [{ type: 'jump', at: CUE.s13b + 18 }] } } },
    // 22. soalnya susah rebahan: Poci memiringkan badan ke bale, kaku
    { at: 's14', loc: 'pos', light: 'day', cam: TILT_CAM, props: day, inherit: true,
      cast: { poci: { at: TILT_AT, ry: E, expr: 'smile', act: [{ type: 'tilt', at: CUE.s14 + 2, deg: 34, dur: 14 }] } } },
    // 23. memantul tegak lagi
    { at: 'rebahan', loc: 'pos', light: 'day', cam: TILT_CAM, props: day, inherit: true,
      cast: { poci: { at: TILT_AT, ry: E, expr: 'grin', act: [{ type: 'jump', at: 'rebahan' }] } },
      fx: [{ type: 'pop', text: '?!', at: CUE.rebahan + 4, near: 'poci', size: 360, dy: 0.27, dx: 0.12, scale: 0.15, dur: 30 }] },
    // 24. Bimo kini tukang antar gorengan (gang malam)
    { at: 's15', loc: 'gang', light: 'night', cam: { type: 'free', pos: [0.3, 1.2, -5.5], look: [-0.05, 0.92, -9.6], fov: 40, move: 'pull' },
      cast: { bimo: { at: [0, 0, -8.2], ry: 0, expr: 'flat', hold: 'gorengan', headTilt: 0.12, enter: { from: [-0.2, 0, -11.2], by: 'walk', start: 's15', dur: 52 } } } },
    // 25. CTA: Poci berjaga, Bimo menyerahkan gorengan, Pak Wiryo malah tertidur; Poci & Bimo menoleh ke kamera
    { at: 's16', loc: 'pos', light: 'night', cam: { type: 'free', pos: [2.25, 1.1, -5.75], look: [-1.67, 0.92, -4.95], fov: 56, move: 'push' }, props: [papanJadwal, stickAt(POCI_K, 1.2, 0.22)],
      cast: { poci: { at: POCI_K, ry: toward(POCI_K, BIMO_C), expr: 'grin', act: [{ type: 'turn', at: CUE.s16 + 10, to: 'cam' }] },
        bimo: { at: BIMO_C, ry: toward(BIMO_C, POCI_K), expr: 'flat', hold: 'gorengan', act: [{ type: 'turn', at: CUE.s16 + 4, to: 'cam' }] },
        wiryo: { at: 'pos.bale1', pose: 'sit', expr: 'sleep', arms: 'lap', headTilt: 0.25, act: [{ type: 'tilt', at: CUE.s16 + 20, deg: -7, dur: 50 }] } },
      fx: [{ type: 'pop', text: 'Zzz', at: CUE.s16 + 2, near: 'wiryo', color: '#ffffff', size: 260, dy: 0.34, dx: 0.08, scale: 0.36, dur: 72 }] },
  ],
};
