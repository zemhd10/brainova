// Kampung Ngeri ep05 — Rantang Tengah Malam
import { CUE } from './cues.js';
import { OBJECTS } from './marks.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);

// papan pesan Bu Ningsih di samping meja warung (menghadap jalan, -x)
const SIGN_W = [1.72, 0, -14.5], SIGN_WH = 1.12;
OBJECTS.papan_warung = { p: [SIGN_W[0] - 0.022, SIGN_WH, SIGN_W[2]], n: [-1, 0, 0], half: [0.31, 0.21], t: 1 };
const papanWarung = { id: 'sign', at: SIGN_W, ry: Wd, post: SIGN_WH, lines: [
  { t: 'RANTANG', f: 'bold 54px sans-serif' }, { t: 'TENGAH MALAM', f: 'bold 50px sans-serif' },
  { t: 'JANGAN DIBUKA!', f: 'bold 50px sans-serif', c: '#b01818' }, { t: '- Bu Ningsih', f: 'italic 34px sans-serif' }] };
// papan "salam kenal" di halaman rumah (menghadap gang, +x)
const SIGN_K = [-1.9, 0, -29.0], SIGN_KH = 1.0;
OBJECTS.papan_kenal = { p: [SIGN_K[0] + 0.022, SIGN_KH, SIGN_K[2]], n: [1, 0, 0], half: [0.31, 0.21], t: 1 };
const papanKenal = { id: 'sign', at: SIGN_K, ry: E, post: SIGN_KH, lines: [
  { t: 'SALAM KENAL!', f: 'bold 52px sans-serif' }, { t: 'dari', f: 'italic 34px sans-serif' },
  { t: 'PENGHUNI BARU', f: 'bold 52px sans-serif', c: '#1a5a2a' }, { t: '(rumah sebelah)', f: 'italic 34px sans-serif' }] };

// rumah: rantang di depan pintu, kursi teras, genderuwo di samping kursi
const R_DOOR = { id: 'rantang', at: [-3.35, 0.15, -25.0], ry: 0.3 };
const R_OPEN = { id: 'rantang_open', at: [-2.55, 0.15, -26.45], ry: 0 };
const GOR_IN = { id: 'gorengan', at: [-2.55, 0.26, -26.45] };
const BIMO_C = 'rumah.chair';
const GEN = [-3.3, 0.15, -27.65], GEN_RY = toward(GEN, [-3.05, 0, -27.0]);
const gendu = { at: GEN, ry: GEN_RY };
const seat = (o = {}) => ({ at: BIMO_C, pose: 'sit', expr: 'flat', arms: 'lap', ...o });
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0.32, scale: 0.17, dur: 22, ...o });

export const EP = {
  title: 'Rantang Tengah Malam',
  shots: [
    // 1. hook: rantang sendirian di depan pintu tertutup, malam
    { at: 's1', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.15, 0.8, -24.15], look: [-3.4, 0.62, -25.0], fov: 50, move: 'push' }, props: [R_DOOR], cast: {} },
    // 2. jangan dibuka: lebih dekat
    { at: 's1b', loc: 'rumah', light: 'dark', cam: { type: 'free', pos: [-2.4, 0.58, -24.7], look: [-3.35, 0.3, -25.0], fov: 40, move: 'push' }, props: [R_DOOR], cast: {} },
    // 3. pesan Bu Ningsih: serius, mengacungkan jari
    { at: 's2', loc: 'warung', light: 'night', cam: { type: 'mcu', on: 'ningsih', side: 'front', loose: 1.25 }, props: [papanWarung],
      cast: { ningsih: { at: 'warung.counter', expr: 'flat', R: 'up', L: 'hang', act: [{ type: 'hit', at: [CUE.s2 + 6, CUE.s2 + 20] }] } } },
    // 4. insert papan pesan
    { at: CUE.s2b + 12, loc: 'warung', cam: { type: 'insert', on: 'papan_warung', move: 'push' }, props: [papanWarung], cast: {} },
    // 5. malam itu Bimo pulang ronda, lesu
    { at: 's3', loc: 'gang', light: 'night', cam: { type: 'free', pos: [0.35, 1.22, -5.6], look: [-0.05, 0.92, -10.2], fov: 40, move: 'pull' },
      cast: { bimo: { at: [0.1, 0, -8.6], ry: 0, expr: 'flat', headTilt: 0.15, enter: { from: [-0.25, 0, -12.6], by: 'walk', start: 's3', dur: 70 } } },
      fx: [pop('HOAAHM', CUE.s3 + 34, 'bimo', { color: '#ffffff', size: 160, dx: 0.0, dy: 0.38, scale: 0.24, dur: 30 })] },
    // 6. tiba di rumah, melihat rantang di depan pintu
    { at: 's4', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [0.95, 1.45, -23.15], look: [-2.85, 0.62, -25.1], fov: 46, move: 'creep' }, props: [R_DOOR],
      cast: { bimo: { at: 'rumah.yard', expr: 'flat', look: [0, -0.5], enter: { from: [0.3, 0, -22.4], by: 'walk', start: 's4', dur: 48 } } } },
    // 7. masih hangat: uap tipis
    { at: 'hangat', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-2.5, 0.66, -24.55], look: [-3.35, 0.36, -25.0], fov: 40, move: 'push' }, props: [R_DOOR], cast: {},
      fx: [{ type: 'steam', on: 'rantang' }] },
    // 8. Bimo lapar
    { at: 's5', loc: 'rumah', light: 'night', cam: { type: 'mcu', on: 'bimo', side: 'front', move: 'push' }, props: [R_DOOR],
      cast: { bimo: { at: 'rumah.yard', expr: 'flat', arms: 'belly' } },
      fx: [pop('KRUUUK', CUE.s5 + 12, 'bimo', { color: '#ffffff', size: 240, dx: -0.3, dy: -0.12, dz: 0.18, scale: 0.13, dur: 26 })] },
    // 9. duduk di teras, rantang di pangkuan
    { at: 'duduk', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.0, 1.2, -26.05], look: [-3.0, 0.92, -27.0], fov: 40, move: 'creep' },
      cast: { bimo: seat({ hold: 'rantang', expr: 'flat', look: [0, -0.5] }) } },
    // 10. membukanya: wajah berbinar
    { at: 'buka', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-0.95, 1.3, -26.25], look: [-2.8, 0.66, -26.75], fov: 42, move: 'push' }, props: [R_OPEN, GOR_IN],
      cast: { bimo: seat({ expr: 'smile', arms: 'reach', look: [0, -0.6] }) } },
    // 11. isinya gorengan (insert dari atas)
    { at: 's6', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.85, 1.0, -26.05], look: [-2.55, 0.22, -26.45], fov: 42, move: 'push' }, props: [R_OPEN, GOR_IN], inherit: true },
    // 12. makan semuanya
    { at: 'makan', loc: 'rumah', light: 'night', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.2 }, props: [R_OPEN],
      cast: { bimo: seat({ expr: 'grin', hold: 'gorengan', act: [{ type: 'hit', at: [CUE.makan + 8, CUE.makan + 22, CUE.makan + 36, CUE.makan + 50] }] }) },
      fx: [pop('NYAM!', CUE.makan + 6, 'bimo', { dx: 0.3, dz: 0.04, dy: 0.24 }), pop('NYAM!', CUE.makan + 32, 'bimo', { dx: 0.3, dz: -0.16, dy: 0.22 })] },
    // 13. ada yang menepuk pundaknya: tubuh berbulu besar masuk dari kanan, kepalanya di luar frame
    { at: 's7', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.35, 1.02, -26.5], look: [-3.05, 1.02, -27.12], fov: 36, move: 'creep' }, props: [R_OPEN],
      cast: { bimo: seat({ expr: 'smile', arms: 'lap' }), gendu: { ...gendu, enter: { from: [-3.3, 0.15, -28.9], by: 'walk', face: false, start: CUE.s7 + 4, dur: 50 }, act: [{ type: 'hit', at: [CUE.s7 + 66, CUE.s7 + 82] }] } } },
    // 14. Pelan.
    { at: 'pelan', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.95, 1.28, -26.7], look: [-3.08, 1.22, -27.15], fov: 38, move: 'static' }, props: [R_OPEN],
      cast: { bimo: seat({ expr: 'flat' }), gendu: { ...gendu, act: [{ type: 'hit', at: [CUE.pelan + 2] }] } } },
    // 15. Berat. (lampu teras berkedip)
    { at: 'berat', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.95, 1.28, -26.7], look: [-3.08, 1.22, -27.15], fov: 38, move: 'push' }, props: [R_OPEN],
      cast: { bimo: seat({ expr: 'shock' }), gendu: { ...gendu, act: [{ type: 'hit', at: [CUE.berat + 2] }] } }, world: { flicker: [CUE.berat + 12] } },
    // 16. Bimo menoleh
    { at: 's8', loc: 'rumah', light: 'dark', cam: { type: 'free', pos: [-1.9, 1.32, -26.72], look: [-3.05, 1.25, -27.1], fov: 40, move: 'push' }, props: [R_OPEN],
      cast: { bimo: seat({ expr: 'shock', headTurn: 0.7 }), gendu } },
    // 17. Genderuwo (sudut rendah, menjulang)
    { at: 'gendu', loc: 'rumah', light: 'dark', cam: { type: 'free', pos: [-2.7, 0.85, -26.7], look: [-3.3, 1.62, -27.65], fov: 54, move: 'push' }, props: [R_OPEN],
      cast: { gendu } },
    // 18. besar sekali: Bimo kecil di kursi, Gendu menjulang
    { at: 'besar', loc: 'rumah', light: 'dark', cam: { type: 'free', pos: [-0.55, 1.3, -25.95], look: [-3.1, 1.12, -27.3], fov: 44, move: 'pull' }, props: [R_OPEN],
      cast: { bimo: seat({ expr: 'shock', headTurn: 0.7 }), gendu } },
    // 19. matanya menatap rantang kosong
    { at: 's9', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.9, 0.9, -26.0], look: [-2.55, 0.2, -26.45], fov: 42, move: 'push' }, props: [R_OPEN], inherit: true },
    // 20. mata Gendu
    { at: 'kosong', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-2.7, 1.85, -26.5], look: [-3.3, 1.6, -27.65], fov: 40, move: 'push' }, props: [R_OPEN], inherit: true },
    // 21. dia membungkuk
    { at: 's10', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.05, 1.35, -26.25], look: [-3.15, 1.25, -27.3], fov: 42, move: 'creep' }, props: [R_OPEN],
      cast: { bimo: seat({ expr: 'shock', headTurn: 0.7 }), gendu: { ...gendu, act: [{ type: 'lean', at: CUE.s10 + 4, deg: 14, dur: 30 }] } } },
    // 22. lalu berbisik: Bimo kaku, wajah Gendu dekat
    { at: 'bisik', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.6, 1.42, -26.6], look: [-3.12, 1.38, -27.2], fov: 36, move: 'push' }, props: [R_OPEN],
      cast: { bimo: seat({ expr: 'shock', headTurn: 0.7 }), gendu: { ...gendu, act: [{ type: 'lean', at: CUE.s10, deg: 14, dur: 1 }] } } },
    // 23. Enak? (kepala dimiringkan, polos)
    { at: 'enak', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.1, 1.78, -26.3], look: [-3.15, 1.52, -27.3], fov: 34, move: 'push' }, props: [R_OPEN],
      cast: { bimo: seat({ expr: 'shock', headTurn: 0.7 }), gendu: { at: GEN, ry: 0.7, act: [{ type: 'lean', at: CUE.s10, deg: 14, dur: 1 }] } },
      fx: [pop('ENAK?', CUE.enak + 2, 'gendu', { dy: 0.2, dx: 0.5, dz: 0.5, scale: 0.14, dur: 38 })] },
    // 24. ternyata tetangga baru: Gendu berdiri lagi, melompat kecil senang
    { at: 's11', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [0.9, 1.5, -24.7], look: [-2.9, 1.0, -26.9], fov: 46, move: 'creep' }, props: [R_OPEN, papanKenal],
      cast: { bimo: seat({ expr: 'flat', headTurn: 0.5 }), gendu: { ...gendu, act: [{ type: 'jump', at: CUE.s11 + 26 }, { type: 'jump', at: CUE.s11 + 44 }] } } },
    // 25. itu rantang kenalan: papan salam kenal
    { at: 'kenalan', loc: 'rumah', light: 'night', cam: { type: 'insert', on: 'papan_kenal', move: 'push' }, props: [R_OPEN, papanKenal], inherit: true },
    // 26. rantang tidak boleh kembali kosong: Gendu menyodorkan rantang
    { at: 's12', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.2, 1.4, -27.95], look: [-3.1, 1.18, -27.2], fov: 42, move: 'push' },
      cast: { bimo: seat({ expr: 'flat', headTurn: 0.5 }), gendu: { at: GEN, ry: 0.9, hold: 'rantang', act: [{ type: 'hit', at: [CUE.s12 + 20] }] } } },
    // 27. Bimo menelan ludah
    { at: 'boleh', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.8, 1.42, -26.55], look: [-3.05, 1.25, -27.05], fov: 36, move: 'push' }, inherit: true,
      cast: { bimo: seat({ expr: 'shock' }) },
      fx: [pop('GLEK', CUE.boleh + 26, 'bimo', { color: '#ffffff', size: 240, dx: 0.32, dy: -0.12, dz: 0.16, scale: 0.12, dur: 26 })] },
    // 28. jam satu malam, Bimo lari ke warung membawa rantang
    { at: 's13', loc: 'gang', light: 'night', cam: { type: 'free', pos: [0.55, 1.3, -18.3], look: [-0.35, 0.95, -23.0], fov: 42, move: 'static' },
      cast: { bimo: { at: [0.25, 0, -20.4], ry: 0.1, expr: 'shock', hold: 'rantang', enter: { from: [-1.3, 0, -24.6], by: 'run', start: 's13', dur: 32 } } },
      fx: [pop('01.00', CUE.s13 + 2, [0.0, 1.55, -22.0], { color: '#ffffff', size: 260, dy: 0.0, scale: 0.34, dur: 33 })] },
    // 29. di warung: Bu Ningsih mengisi rantang dengan gorengan
    { at: 'lari', loc: 'warung', light: 'night', cam: { type: 'two', on: ['ningsih', 'bimo'], loose: 0.9, move: 'push' }, props: [papanWarung, { id: 'gorengan', at: [2.15, 0.86, -15.5] }],
      cast: { ningsih: { at: 'warung.counter', expr: 'grin', R: 'reach', L: 'front', act: [{ type: 'hit', at: [CUE.lari + 14, CUE.lari + 34, CUE.lari + 54] }] }, bimo: { at: 'warung.buyer', expr: 'flat', hold: 'rantang', act: [{ type: 'hit', at: [CUE.lari + 24, CUE.lari + 44] }] } } },
    // 30. besoknya: rantang datang lagi (pagi, pintu terbuka)
    { at: 's14', loc: 'rumah', light: 'day', cam: { type: 'free', pos: [-0.95, 1.25, -24.55], look: [-3.3, 0.85, -25.0], fov: 44, move: 'push' }, world: { door: 1 },
      props: [{ id: 'rantang', at: [-2.85, 0.15, -25.0], ry: 0.3 }],
      cast: { bimo: { at: [-3.45, 0.15, -25.0], ry: E, expr: 'flat', look: [0, -0.6] } },
      fx: [pop('LAGI?!', CUE.s14 + 28, 'bimo', { dy: 0.18, dx: 0.35, dz: 0.2, scale: 0.15, dur: 36 })] },
    // 31. lusa juga (senja), Bimo pasrah
    { at: 'lusa', loc: 'rumah', light: 'dusk', cam: { type: 'mcu', on: 'bimo', side: 'front', move: 'push' }, world: { door: 1 },
      props: [{ id: 'rantang', at: [-2.85, 0.15, -25.0], ry: 0.3 }],
      cast: { bimo: { at: [-3.45, 0.15, -25.0], ry: E, expr: 'flat', headTilt: 0.2, look: [0, -0.6] } } },
    // 32. dua minggu tukar rantang: saling membungkuk sopan
    { at: 's15', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-1.6, 1.45, -21.0], look: [-2.35, 1.05, -24.4], fov: 44, move: 'creep' },
      cast: { bimo: { at: [-1.75, 0, -24.4], ry: -1.25, expr: 'smile', hold: 'rantang', act: [{ type: 'lean', at: CUE.s15 + 14, deg: 18, dur: 18 }] },
        gendu: { at: [-2.95, 0.15, -24.4], ry: 1.25, hold: 'rantang', act: [{ type: 'lean', at: CUE.s15 + 20, deg: 18, dur: 18 }] } } },
    // 33. yang untung cuma Bu Ningsih
    { at: 's16', loc: 'warung', light: 'night', cam: { type: 'mcu', on: 'ningsih', side: 'front' }, props: [papanWarung, { id: 'gorengan', at: [2.15, 0.86, -15.5], n: 2 }],
      cast: { ningsih: { at: 'warung.counter', expr: 'grin', hold: 'book' } },
      fx: [pop('KA-CHING!', CUE.s16 + 10, 'ningsih', { color: '#ffd21a', size: 170, dy: 0.26, dx: -0.3, scale: 0.17, dur: 40 })] },
    // 34. CTA: Bimo & Gendu di teras, makan gorengan, menoleh ke kamera
    { at: 's17', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-0.6, 1.3, -26.15], look: [-3.1, 1.1, -27.25], fov: 46, move: 'push' }, props: [R_OPEN],
      cast: { bimo: seat({ expr: 'smile', hold: 'gorengan', act: [{ type: 'turn', at: CUE.s17 + 6, to: 1.24 }] }),
        gendu: { at: GEN, ry: GEN_RY, hold: 'rantang', act: [{ type: 'turn', at: CUE.s17 + 12, to: 1.06 }] } } },
  ],
};
