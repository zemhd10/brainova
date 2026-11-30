// Kampung Ngeri ep02 — Gorengan Terakhir
import { CUE } from './cues.js';
import { OBJECTS } from './marks.js';

// papan aturan di dinding samping dalam warung (prop episode ini; didaftarkan sebagai objek bertulisan agar check.mjs menguji framing-nya)
const PAPAN = [3.1, 1.85, -14.47];
OBJECTS.papan_gorengan = { p: PAPAN, n: [0, 0, -1], half: [0.31, 0.21], t: 1 };

const PLATE = [1.97, 0.87, -16.03], PLATE_SIDE = [1.97, 0.87, -15.5], BOOK = [2.06, 0.875, -16.05];
const papan = { id: 'sign', at: PAPAN, ry: Math.PI, lines: ['GORENGAN', 'TERAKHIR', 'JANGAN DIAMBIL!'] };
const piring1 = { id: 'gorengan', n: 1, at: PLATE, ry: 0.4 };
const piring0 = { id: 'gorengan', n: 0, at: PLATE_SIDE };
const bon = { id: 'book_open', at: BOOK, ry: -Math.PI / 2, title: 'BON GENDU', sub: 'Mulai 1996:',
  names: ['Bakwan 3', 'Tahu isi 2', 'Pisang goreng 4', 'Teh manis 5', { t: 'NUNGGAK!', big: true }] };
const warung0 = [papan, piring1], warung1 = [papan, piring0], warungBon = [papan, piring0, bon];

const ningsih = { at: 'warung.counter', expr: 'smile', arms: 'front' };
const bimo = { at: 'warung.buyer2', expr: 'flat', arms: 'belly' };
const bimoB = { at: 'warung.buyer2', expr: 'grin', hold: 'bakwan' };
const GENDU_AT = [0.15, 0, -16.75], gendu = { at: GENDU_AT, ry: 0.72 };   // berdiri di jalan depan warung, menghadap Bimo

export const EP = {
  title: 'Gorengan Terakhir',
  shots: [
    // 1. hook: warung Bu Ningsih malam
    { at: 's1', loc: 'warung', light: 'night', cam: { type: 'wide', move: 'push' }, props: warung0,
      cast: { ningsih: { ...ningsih, expr: 'grin', act: [{ type: 'tilt', at: 12, deg: 6, dur: 50 }] } } },
    // 2. insert piring: tinggal satu bakwan
    { at: 's2', loc: 'warung', cam: { type: 'free', pos: [0.95, 1.27, -16.2], look: [2.2, 1.04, -16.03], fov: 40, move: 'push' }, dof: { cinf: 6 }, props: warung0, fx: [{ type: 'steam', on: 'gorengan' }] },
    // 3. Bu Ningsih melirik ke ujung gang
    { at: 's3', loc: 'warung', cam: { type: 'mcu', on: 'ningsih', side: 'front' }, props: warung0,
      cast: { ningsih: { ...ningsih, expr: 'flat', headTurn: -0.6, look: [-0.6, 0] } } },
    // 4. Bimo pulang ronda, lapar, berjalan ke warung
    { at: 's4', loc: 'warung', cam: { type: 'free', pos: [0.75, 1.45, -19.0], look: [0.4, 1.0, -13.0], fov: 44, move: 'static' }, props: warung0, inherit: true,
      cast: { ningsih: ningsih, bimo: { ...bimo, enter: { from: [0.1, 0, -10.5], by: 'walk', until: 's5' } } } },
    // 5. Bimo menunduk ke piring
    { at: 's5', loc: 'warung', cam: { type: 'free', pos: [0.0, 1.6, -13.0], look: [1.7, 1.08, -15.47], fov: 44 }, props: warung0, inherit: true,
      cast: { bimo: { ...bimo, look: [0.3, -0.8], headTilt: 0.15, act: [{ type: 'tilt', at: CUE.s5 + 10, deg: -7, dur: 45 }] } }, fx: [{ type: 'steam', on: 'gorengan' }] },
    // 6. Bimo melirik papan
    { at: 's6', loc: 'warung', cam: { type: 'cu', on: 'bimo', side: 'left' }, props: warung0, inherit: true,
      cast: { bimo: { ...bimo, headTurn: -0.55, look: [0.5, 0.4] } } },
    // 7. insert papan: JANGAN AMBIL YANG TERAKHIR
    { at: 's6b', loc: 'warung', cam: { type: 'insert', on: 'papan_gorengan', move: 'push' }, props: warung0 },
    // 8. Bimo mengambilnya
    { at: 's7', loc: 'warung', cam: { type: 'mcu', on: 'bimo', side: 'front', move: 'push' }, props: warung1, inherit: true,
      cast: { bimo: { ...bimoB, ry: -2.6 } } },
    // 9. lampu warung berkedip, Bu Ningsih diam
    { at: 's8', loc: 'warung', cam: { type: 'medium', on: 'ningsih', side: 'front', move: 'static' }, props: warung1, inherit: true,
      cast: { ningsih: { ...ningsih, expr: 'flat', arms: 'hang' } }, world: { flicker: [CUE.s8 + 4, CUE.s8 + 16, CUE.s8 + 30] } },
    // 10. gang gelap: langkah berat Bum Bum Bum
    { at: 's9', loc: 'gang', light: 'dark', cam: { type: 'free', pos: [0.55, 1.35, -19.6], look: [0.05, 1.45, -29], fov: 42, move: 'static' },
      cast: { gendu: { at: [0.05, 0, -25.5], ry: 0, enter: { from: [0.25, 0, -31.5], by: 'hop', hops: 3, start: CUE.bum1 - 34, until: CUE.bum3 } } },
      fx: [{ type: 'pop', text: 'BUM!', at: 'bum1', near: 'gendu', size: 330, dy: 0.75, scale: 0.55, dur: 22 },
           { type: 'pop', text: 'BUM!', at: 'bum2', near: 'gendu', size: 330, dy: 0.75, dx: 0.25, scale: 0.55, dur: 22 },
           { type: 'pop', text: 'BUM!', at: 'bum3', near: 'gendu', size: 330, dy: 0.75, dx: -0.2, scale: 0.55, dur: 22 }] },
    // 11. bayangan besar berhenti di depan warung (dari balik bahu Bimo)
    { at: 's10', loc: 'warung', cam: { type: 'full', on: 'gendu', side: 'left', move: 'static' }, props: warung1,
      cast: { ningsih: { ...ningsih, expr: 'shock' }, bimo: { ...bimoB, expr: 'shock', ry: -2.45 },
        gendu: { ...gendu, enter: { from: [0.05, 0, -22.5], by: 'walk', until: CUE.s10 + 70 } } } },
    // 12. Genderuwo
    { at: 's10b', loc: 'warung', cam: { type: 'cu', on: 'gendu', side: 'left', move: 'push' }, props: warung1, inherit: true },
    // 13. matanya menatap bakwan di tangan Bimo
    { at: 's11', loc: 'warung', cam: { type: 'free', pos: [1.38, 1.38, -14.25], look: [0.25, 1.22, -16.6], fov: 42, move: 'push' }, props: warung1, inherit: true },
    // 14. Bimo membeku
    { at: 's11b', loc: 'warung', cam: { type: 'cu', on: 'bimo', side: 'right', move: 'push' }, props: warung1, inherit: true,
      fx: [{ type: 'pop', text: '!', at: 's11b', near: 'bimo', size: 500, dy: 0.42 }] },
    // 15. Bu Ningsih tersenyum
    { at: 's12', loc: 'warung', cam: { type: 'mcu', on: 'ningsih', side: 'front' }, props: warung1, inherit: true,
      cast: { ningsih: { at: 'warung.counter', ry: -1.57, expr: 'grin', hold: 'book' } } },
    // 16. membuka buku tebal
    { at: 's12b', loc: 'warung', cam: { type: 'mcu', on: 'ningsih', side: 'front' }, props: warungBon, inherit: true,
      cast: { ningsih: { at: 'warung.counter', ry: -1.57, expr: 'grin', arms: 'front' } } },
    // 17. aturannya begini: Bu Ningsih menunjuk Bimo
    { at: 's13', loc: 'warung', cam: { type: 'free', pos: [0.0, 1.6, -13.0], look: [1.7, 1.08, -15.47], fov: 44 }, props: warungBon, inherit: true,
      cast: { ningsih: { at: 'warung.counter', ry: -1.1, expr: 'grin', R: 'reach', L: 'front' }, bimo: { ...bimoB, expr: 'flat', ry: 2.1 } } },
    // 18. wajib melunasi bon: Bimo bengong
    { at: 's13c', loc: 'warung', cam: { type: 'cu', on: 'bimo', side: 'right' }, props: warungBon, inherit: true,
      cast: { bimo: { ...bimoB, expr: 'shock', ry: -2.45, headTilt: 0.18 } },
      fx: [{ type: 'pop', text: '?', at: CUE.s13c + 12, near: 'bimo', size: 420, dy: 0.42, dur: 30 }] },
    // 19. insert halaman buku: BON GENDU
    { at: 's14', loc: 'warung', cam: { type: 'free', pos: [1.78, 1.62, -15.9], look: [2.06, 0.9, -15.915], fov: 30, move: 'push' }, dof: { cinf: 5 }, props: warungBon, inherit: true },
    // 20. tiga puluh tahun belum dibayar
    { at: 's14b', loc: 'warung', cam: { type: 'cu', on: 'bimo', side: 'front', move: 'push' }, props: warungBon, inherit: true,
      fx: [{ type: 'pop', text: '30 TAHUN!', at: CUE.s14b + 20, near: 'bimo', color: '#ff4a3a', size: 135, dy: 0.25, scale: 0.17, dur: 60 }] },
    // 21. Genderuwo menepuk pundak Bimo (Bimo terduduk di bangku)
    { at: 's15', loc: 'warung', cam: { type: 'free', pos: [-1.3, 1.45, -18.45], look: [2.6, 1.15, -18.65], fov: 52 }, props: warungBon,
      cast: { ningsih: { at: 'warung.counter', ry: -1.6, expr: 'smile', arms: 'front' }, bimo: { at: 'warung.bench1', pose: 'sit', expr: 'flat', arms: 'lap', headTilt: 0.12 },
        gendu: { at: [3.1, 0, -19.15], ry: -2.1, act: [{ type: 'hit', at: [CUE.s15 + 14, CUE.s15 + 26] }] } } },
    // 22. Terima kasih, katanya
    { at: 's15b', loc: 'warung', cam: { type: 'cu', on: 'gendu', side: 'left' }, props: warungBon, inherit: true,
      cast: { gendu: { at: [3.1, 0, -19.15], ry: -2.1, act: [{ type: 'hit', at: [CUE.s15b + 10] }] } } },
    // 23. CTA: semua menoleh ke kamera
    { at: 's16', loc: 'warung', cam: { type: 'free', pos: [-1.3, 1.45, -18.45], look: [2.6, 1.15, -18.65], fov: 52, move: 'static' }, props: warung1,
      cast: { ningsih: { at: [2.95, 0, -18.05], ry: -1.57, expr: 'smile', arms: 'book', hold: 'book', act: [{ type: 'turn', at: 's16', to: 'cam' }] },
        bimo: { at: 'warung.bench1', pose: 'sit', expr: 'smile', arms: 'lap', act: [{ type: 'turn', at: 's16', to: 'cam' }] },
        gendu: { at: [3.1, 0, -19.15], ry: -2.1, act: [{ type: 'turn', at: 's16', to: 'cam' }] } },
      world: { flicker: [CUE.s16 + 45] } },
  ],
};
