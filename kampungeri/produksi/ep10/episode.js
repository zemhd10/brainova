// Kampung Ngeri ep10 — Ketukan Setinggi Kepala (debut Yaya sebagai hantu utama)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0.32, scale: 0.17, dur: 22, ...o });

// rumah: pintu di x=-3.85, z=-25 (membuka ke luar, daunnya berhenti di z=-24.55). Rumah tidak punya interior:
// "di dalam rumah" = Bimo berdiri di ambang pintu yang terbuka, kamera rapat sehingga latarnya gelap gulita.
const BD = [-3.55, 0.15, -25.0];                     // Bimo di ambang pintu, menghadap keluar
const YF = [-2.55, -0.02, -25.0];                    // Yaya melayang di depan wajah Bimo
const YK = [-3.5, 0.0, -25.0];                       // Yaya mengetuk pintu dengan dahi
const G = [2.4, 3.5];                                // cahaya Yaya di malam gelap
const bimo = (o = {}) => ({ at: BD, ry: E, expr: 'shock', L: 'hang', R: 'hang', ...o });
const yaya = (at, o = {}) => ({ at, ry: Wd, expr: 'flat', glow: G, ...o });
const knock = (cues) => ({ type: 'hit', at: cues });
const tok = (at, k) => pop('TOK!', at, [-3.72, 1.78 + 0.08 * k, -24.72 - 0.12 * k], { color: '#ffffff', size: 220, dy: 0, scale: 0.16, dur: 18 });

// kamera berulang
const OPEN_CAM = { type: 'free', pos: [-1.9, 1.38, -27.9], look: [-3.55, 1.22, -24.75], fov: 40, move: 'creep' };
const INSIDE = (pos, look, fov, move = 'push') => ({ type: 'free', pos, look, fov, move });
const YAYA_CU = (fov = 40, move = 'push') => ({ type: 'free', pos: [-3.6, 1.34, -25.04], look: [-2.55, 1.32, -25.0], fov, move });

// papan aturan Pak Wiryo di tiang depan-kiri pos ronda (objek "board_rule")
const BOARD_AT = [-2.102, 1.55, -3.78];
const papan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'TENGAH MALAM', f: 'bold 46px sans-serif' }, { t: 'PINTU DIKETUK', f: 'bold 46px sans-serif' }, { t: 'TANPA LANGKAH?', f: 'bold 46px sans-serif' },
  { t: 'JANGAN DIBUKA!', f: 'bold 50px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };
const jadwal = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'JADWAL RONDA', f: 'bold 50px sans-serif' }, { t: 'SEN: BIMO   SEL: BIMO', f: 'bold 34px sans-serif' },
  { t: 'RAB: BIMO   KAM: BIMO', f: 'bold 34px sans-serif' }, { t: 'JUM: BIMO   SAB: BIMO', f: 'bold 34px sans-serif' },
  { t: 'MINGGU: BIMO', f: 'bold 40px sans-serif', c: '#b01818' }] };

// pos ronda pagi
const WIR = [-1.35, 0, -4.3], BIMO_POS = [-0.75, 0, -5.2];

export const EP = {
  title: 'Ketukan Setinggi Kepala',
  shots: [
    // 1. cold open: rumah gelap, kepala bercahaya hijau mengetuk pintu dengan dahi
    { at: 's1', loc: 'rumah', light: 'dark', world: { rumah: 0.35 }, cam: OPEN_CAM,
      cast: { yaya: yaya(YK, { act: [knock([CUE.s1 + 56, CUE.s1 + 72, CUE.s1 + 88])] }) },
      fx: [tok(CUE.s1 + 56, 0), tok(CUE.s1 + 72, 1), tok(CUE.s1 + 88, 2)] },
    // 2. jangan dibuka: sudut rendah dari belakang, ekor cahaya di depan pintu
    { at: 'jangan', loc: 'rumah', light: 'dark', world: { rumah: 0.35 }, cam: { type: 'free', pos: [-2.55, 0.55, -25.75], look: [-3.55, 1.3, -24.95], fov: 50, move: 'push' },
      cast: { yaya: yaya(YK) } },
    // 3. pantangan kampung: Pak Wiryo menunjuk papan aturan
    { at: 's2', loc: 'pos', light: 'night', cam: { type: 'free', pos: [0.9, 1.4, -2.4], look: [-1.7, 1.15, -3.4], fov: 40, move: 'creep' },
      props: [papan], cast: { wiryo: { at: [-1.35, 0, -3.1], ry: 1.1, expr: 'flat', R: 'up' } } },
    // 4. malam itu Bimo sendirian di rumah, main HP (latar gelap = dalam rumah)
    { at: 's3', loc: 'rumah', light: 'dark', world: { door: 1 }, cam: INSIDE([-1.75, 1.2, -25.05], [-3.55, 1.05, -25.0], 41, 'creep'),
      cast: { bimo: bimo({ expr: 'flat', hold: 'phone', L: 'hang', R: undefined, look: [0, -0.5] }) } },
    // 5. Tok. Tok. Tok. — Yaya mengetuk dengan dahi (dari samping)
    { at: CUE.tok1 - 10, loc: 'rumah', light: 'dark', world: { rumah: 0.35 }, cam: { type: 'free', pos: [-3.42, 1.38, -23.15], look: [-3.62, 1.3, -25.0], fov: 40, move: 'static' },
      cast: { yaya: yaya(YK, { act: [knock([CUE.tok1, CUE.tok2, CUE.tok3])] }) },
      fx: [tok(CUE.tok1, 0), tok(CUE.tok2, 1), tok(CUE.tok3, 2)] },
    // 6. Bimo menoleh ke pintu, kaget, HP diturunkan
    { at: 's5', loc: 'rumah', light: 'dark', world: { door: 1 }, cam: INSIDE([-2.0, 1.31, -25.08], [-3.55, 1.3, -25.0], 38),
      cast: { bimo: bimo({ look: [0.45, 0.05] }) } },
    // 7. mengintip: sudut pandang Bimo dari pintu ke teras — kosong
    { at: 's6', loc: 'rumah', light: 'dark', world: { rumah: 0.35 }, cam: { type: 'free', pos: [-3.6, 1.45, -25.0], look: [0.5, 0.6, -25.5], fov: 46, move: 'creep' }, cast: {} },
    // 8. Kosong.
    { at: 'kosong', loc: 'rumah', light: 'dark', world: { rumah: 0.35 }, cam: { type: 'free', pos: [1.15, 1.5, -25.3], look: [-3.2, 1.35, -25.0], fov: 46, move: 'push' }, cast: {} },
    // 9. penasaran, pintu dibuka: Bimo muncul di ambang pintu
    { at: 's7', loc: 'rumah', light: 'dark', world: { door: [0, 1], rumah: 0.35 }, cam: { type: 'free', pos: [-1.0, 1.4, -25.9], look: [-3.5, 1.2, -24.95], fov: 42, move: 'push' },
      cast: { bimo: bimo({ expr: 'flat', enter: { from: [-4.4, 0.15, -25.0], by: 'walk', start: CUE.s7 + 42, dur: 22 } }) } },
    // 10. di depannya melayang sebuah kepala (turun pelan dari atas)
    { at: 's8', loc: 'rumah', light: 'dark', world: { door: 1, rumah: 0.35 }, cam: { type: 'free', pos: [-1.35, 1.45, -25.8], look: [-3.15, 1.3, -25.15], fov: 40, move: 'creep' },
      cast: { bimo: bimo(), yaya: yaya(YF, { enter: { from: [-2.55, 1.0, -25.0], by: 'float', face: false, start: CUE.s8 + 4, until: CUE.s8 + 56 } }) } },
    // 11. tanpa badan: sudut rendah, ekor cahaya terlihat
    { at: 'tanpa', loc: 'rumah', light: 'dark', world: { door: 1, rumah: 0.35 }, cam: { type: 'free', pos: [-3.4, 0.72, -25.55], look: [-2.6, 1.05, -25.0], fov: 50, move: 'push' }, inherit: true,
      cast: { yaya: yaya(YF) } },
    // 12. kepala itu (masih datar), dari samping
    { at: 's9', loc: 'rumah', light: 'dark', world: { door: 1, rumah: 0.35 }, cam: { type: 'free', pos: [-3.45, 1.28, -25.8], look: [-2.55, 1.32, -25.0], fov: 42, move: 'push' }, inherit: true },
    // 13. tersenyum: dari sudut pandang Bimo
    { at: 'senyum', loc: 'rumah', light: 'dark', world: { door: 1, rumah: 0.35 }, cam: YAYA_CU(50), cast: { yaya: yaya(YF, { expr: 'smile' }) } },
    // 14. lalu berbisik: Bimo kaku, wajahnya disinari cahaya hijau
    { at: 'bisik', loc: 'rumah', light: 'dark', world: { door: 1, rumah: 0.35 }, cam: { type: 'free', pos: [-2.1, 1.32, -25.55], look: [-3.55, 1.28, -25.0], fov: 38, move: 'push' },
      cast: { bimo: bimo(), yaya: yaya(YF, { expr: 'smile' }) } },
    // 15. "Mas Bimo..." Yaya tersenyum ramah, kepala dimiringkan
    { at: 'mas', loc: 'rumah', light: 'dark', world: { door: 1, rumah: 0.35 }, cam: YAYA_CU(44), cast: { yaya: yaya(YF, { expr: 'grin', headTilt: 0.25 }) } },
    // 16. kilas balik (senja/hangat): Bimo pura-pura sakit di kursi teras
    { at: 'kemarin', loc: 'rumah', light: 'dusk', cam: { type: 'free', pos: [-1.0, 1.2, -26.05], look: [-3.0, 0.92, -27.0], fov: 40, move: 'creep' },
      cast: { bimo: { at: 'rumah.chair', pose: 'sit', expr: 'sleep', arms: 'belly', headTilt: 0.25 } },
      fx: [pop('UHUK!', CUE.sakit + 2, 'bimo', { color: '#ffffff', size: 220, dx: 0.25, dy: 0.3, scale: 0.2, dur: 20 }),
           pop('UHUK!', CUE.sakit + 22, 'bimo', { color: '#ffffff', size: 220, dx: 0.3, dy: 0.42, dz: 0.2, scale: 0.2, dur: 18 })] },
    // 17. ...lalu main HP sampai subuh, cengar-cengir
    { at: 'hp', loc: 'rumah', light: 'dusk', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.3, move: 'push' },
      cast: { bimo: { at: 'rumah.chair', pose: 'sit', expr: 'grin', hold: 'phone', look: [0, -0.4] } },
      fx: [pop('04.30', CUE.hp + 8, 'bimo', { color: '#ffffff', size: 240, dx: 0.0, dy: 0.42, scale: 0.22, dur: 34 })] },
    // 18. "itu kamu, kan?" — kembali ke Bimo yang melongo
    { at: 'kamu', loc: 'rumah', light: 'dark', world: { door: 1 }, cam: INSIDE([-2.15, 1.31, -25.02], [-3.55, 1.3, -25.0], 38), cast: { bimo: bimo() } },
    // 19. ternyata itu Yaya: Yaya tersenyum lebar, Bimo pasrah
    { at: 's11', loc: 'rumah', light: 'dark', world: { door: 1, rumah: 0.35 }, cam: { type: 'free', pos: [-1.2, 1.5, -26.8], look: [-3.05, 1.28, -25.0], fov: 52, move: 'creep' },
      cast: { bimo: bimo({ expr: 'flat', ry: 1.92 }), yaya: yaya(YF, { expr: 'smile', ry: -2.6 }) },
      fx: [pop('YAYA', CUE.yaya + 4, 'yaya', { color: '#9ff0c0', size: 220, dy: 0.42, scale: 0.3, dur: 34 })] },
    // 20. kuyang paling kepo sekampung
    { at: 'kepo', loc: 'rumah', light: 'dark', world: { door: 1, rumah: 0.35 }, cam: YAYA_CU(46, 'creep'), cast: { yaya: yaya(YF, { expr: 'grin', headTilt: -0.25, look: [0.3, 0.1] }) },
      fx: [pop('KEPO', CUE.kepo + 12, 'yaya', { color: '#ff8ab0', size: 220, dy: 0.3, dz: -0.2, scale: 0.15, dur: 30 })] },
    // 21. kepalanya keliling kampung tiap malam (gang)
    { at: 's12', loc: 'gang', light: 'night', cam: { type: 'wide', move: 'creep' },
      cast: { yaya: { at: [-0.4, 0.25, -12.0], expr: 'smile', glow: [2.4, 4], enter: { from: [0.25, 0.05, -4.6], by: 'float', start: CUE.s12, until: CUE.nguping } } } },
    // 22. menguping di jendela rumah warga
    { at: 'nguping', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-2.4, 1.62, -21.95], look: [-3.5, 1.55, -23.25], fov: 40, move: 'push' },
      cast: { yaya: { at: [-3.5, 0.27, -23.3], ry: 0.25, expr: 'grin', headTilt: 0.3, look: [-0.6, 0], glow: [1.6, 3] } } },
    // 23. paginya: Pak Wiryo menunggu di pos, Bimo datang kikuk
    { at: 's13', loc: 'pos', light: 'day', cam: { type: 'free', pos: [1.8, 1.5, -3.0], look: [-1.6, 1.3, -5.1], fov: 48, move: 'static' },
      cast: { wiryo: { at: WIR, ry: 2.55, expr: 'flat', arms: 'front' },
              bimo: { at: BIMO_POS, ry: -0.59, expr: 'flat', headTilt: 0.15, enter: { from: [1.2, 0, -7.0], by: 'walk', start: CUE.s13, dur: 62 } } } },
    // 24. nama Bimo tertulis di jadwal ronda
    { at: 'nama', loc: 'pos', light: 'day', cam: { type: 'insert', on: 'board_rule', move: 'push' }, props: [jadwal], cast: {} },
    // 25. tujuh malam penuh: Bimo lemas
    { at: 'tujuh', loc: 'pos', light: 'day', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.15, move: 'push' }, props: [jadwal],
      cast: { wiryo: { at: WIR, ry: 2.55, expr: 'flat', arms: 'front' }, bimo: { at: BIMO_POS, ry: -0.3, expr: 'flat', headTilt: 0.35, look: [0, -0.6], act: [{ type: 'tilt', at: CUE.tujuh + 10, deg: 7, dur: 60 }] } } },
    // 26. malam ini, pintu rumah sebelah diketuk (kembali ke cold open)
    { at: 's15', loc: 'rumah', light: 'dark', world: { rumah: 0.35 }, cam: OPEN_CAM,
      cast: { yaya: yaya(YK, { act: [knock([CUE.ketuk, CUE.ketuk + 13, CUE.ketuk + 26])] }) },
      fx: [tok(CUE.ketuk, 0), tok(CUE.ketuk + 13, 1), tok(CUE.ketuk + 26, 2)] },
    // 27. rahasia apa yang paling kamu takut dia dengar? Yaya menoleh ke kamera
    { at: 's16', loc: 'rumah', light: 'dark', world: { rumah: 0.35 }, cam: { type: 'free', pos: [-2.25, 1.36, -25.7], look: [-3.5, 1.33, -25.0], fov: 38, move: 'push' },
      cast: { yaya: yaya(YK, { expr: 'grin', headTilt: 0.2, act: [{ type: 'turn', at: CUE.s16 + 8, to: 'cam' }] }) } },
    // 28. CTA: Bimo di ambang pintu & Yaya menoleh ke kamera
    { at: 's17', loc: 'rumah', light: 'night', world: { door: 1 }, cam: { type: 'free', pos: [-0.2, 1.42, -25.4], look: [-3.15, 1.2, -25.4], fov: 48, move: 'static' },
      cast: { bimo: bimo({ expr: 'flat', R: 'up', act: [{ type: 'turn', at: CUE.s17 + 4, to: 'cam' }] }),
              yaya: yaya([-2.75, -0.02, -25.8], { ry: -1.2, expr: 'smile', headTilt: 0.2, glow: [1.6, 3], act: [{ type: 'turn', at: CUE.s17 + 10, to: 'cam' }] }) } },
  ],
};
