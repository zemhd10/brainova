// Kampung Ngeri ep08 — Petak Umpet Waktu Magrib (debut Mbah Gombel)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0.32, scale: 0.17, dur: 22, ...o });

// beringin: batang di z=-49 (x -0.6..0.6). Ucil berhitung menghadap batang, Bimo sembunyi di sisi kiri batang.
const UCIL_AT = [0.35, 0, -47.7];
const BIMO_HIDE = [-1.15, 0, -49.5];
const GOMBEL_BEHIND = [-1.75, 0, -50.35];
const BIMO_PEEK = toward(BIMO_HIDE, UCIL_AT);
const ucil = (o = {}) => ({ at: UCIL_AT, ry: PI, expr: 'flat', ...o });
const bimoH = (o = {}) => ({ at: BIMO_HIDE, ry: BIMO_PEEK, expr: 'grin', ...o });
const gombelB = (o = {}) => ({ at: GOMBEL_BEHIND, ry: toward(GOMBEL_BEHIND, BIMO_HIDE), expr: 'flat', ...o });

// gang: dituntun pulang (berjalan ke +z, dari arah beringin menuju rumah)
const G_BIMO = [0.4, 0, -30.0], G_GOMBEL = [-0.35, 0, -30.3];
const walk = (from, start, dur) => ({ from, by: 'walk', start, dur });

// rumah: Mbah Gombel mengetuk dari teras, menghadap pintu
const TERAS = [-2.75, 0.15, -24.1];
const gombelT = (o = {}) => ({ at: TERAS, ry: toward(TERAS, [-3.8, 0.15, -25.0]), expr: 'flat', ...o });

export const EP = {
  title: 'Petak Umpet Waktu Magrib',
  shots: [
    // 1. cold open: senja di beringin, Mbah Gombel berdiri di bawah pohon, tangan terangkat
    { at: 's1', loc: 'beringin', light: 'dusk', cam: { type: 'free', pos: [0.45, 1.3, -42.6], look: [0.6, 1.7, -47.8], fov: 44, move: 'creep' },
      cast: { gombel: { at: 'beringin.under', ry: 0, expr: 'flat', arms: 'up' } } },
    // 2. Bimo merasa sudah besar
    { at: 's2', loc: 'beringin', light: 'dusk', cam: { type: 'free', pos: [0.95, 1.3, -46.3], look: [0.2, 1.15, -44.2], fov: 46, move: 'push' },
      cast: { bimo: { at: [0.2, 0, -44.2], ry: toward([0.2, 0, -44.2], [0.95, 0, -46.3]), expr: 'grin' } } },
    // 3. azan magrib: Ucil berhitung menghadap pohon, Bimo mengendap ke balik batang
    { at: 's3', loc: 'beringin', light: 'dusk', cam: { type: 'free', pos: [1.9, 1.7, -42.4], look: [-0.3, 1.0, -48.6], fov: 52, move: 'creep' },
      cast: { ucil: ucil(), bimo: bimoH({ enter: walk([0.2, 0, -44.0], CUE.s3, 60) }) } },
    // 4. sembunyi di balik beringin
    { at: 'sembunyi', loc: 'beringin', light: 'dusk', cam: { type: 'medium', on: 'bimo', side: 'right', loose: 1.1, move: 'push' }, inherit: true,
      cast: { bimo: bimoH() } },
    // 5. satu, dua, tiga: Ucil menghadap batang
    { at: 's4', loc: 'beringin', light: 'dusk', cam: { type: 'mcu', on: 'ucil', side: 'right', move: 'push' }, inherit: true,
      fx: [pop('1', CUE.s4 + 2, 'ucil', { color: '#ffe81a', size: 420, dy: 0.35, scale: 0.16 }),
           pop('2', CUE.dua + 2, 'ucil', { color: '#ffe81a', size: 420, dy: 0.35, scale: 0.16 }),
           pop('3', CUE.tiga + 2, 'ucil', { color: '#ffe81a', size: 420, dy: 0.35, scale: 0.16 })] },
    // 6. hitungan berhenti: Ucil menoleh kaget lalu lari
    { at: 's5', loc: 'beringin', light: 'dusk', cam: { type: 'free', pos: [1.6, 1.25, -44.6], look: [0.2, 0.7, -47.6], fov: 50, move: 'static' }, inherit: true,
      cast: { ucil: ucil({ expr: 'shock', act: [{ type: 'turn', at: CUE.s5 + 4, to: 'cam' }],
        exit: { to: [2.6, 0, -43.2], by: 'run', start: CUE.s5 + 30, dur: 28 } }) } },
    // 7. suara nenek tepat di belakang telinga: Bimo membeku, Mbah Gombel di belakangnya
    { at: 's6', loc: 'beringin', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.35, move: 'push' },
      cast: { bimo: bimoH({ expr: 'shock' }), gombel: gombelB() } },
    // 8. "Sudah magrib. Kok belum pulang?"
    { at: 's7', loc: 'beringin', light: 'dark', cam: { type: 'mcu', on: 'gombel', side: 'left', loose: 1.1, move: 'push' }, inherit: true,
      cast: { gombel: gombelB({ arms: 'up' }) },
      fx: [pop('?!', CUE.pulang1 + 4, 'gombel', { color: '#ffffff', size: 320, dy: 0.42, scale: 0.16, dur: 28 })] },
    // 9. Mbah Gombel (nama)
    { at: 's8', loc: 'beringin', light: 'dark', cam: { type: 'free', pos: [-0.6, 1.4, -46.4], look: [-1.45, 1.25, -49.9], fov: 44, move: 'static' }, inherit: true },
    // 10. Bimo pasrah menunggu disembunyikan
    { at: 's9', loc: 'beringin', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.2, move: 'push' }, inherit: true,
      cast: { bimo: bimoH({ expr: 'sleep', headTilt: 0.12 }), gombel: gombelB() } },
    // 11. ternyata dituntun pulang, diomeli sepanjang gang
    { at: 's10', loc: 'gang', light: 'dusk', cam: { type: 'free', pos: [1.0, 1.4, -27.2], look: [0.0, 1.1, -32.5], fov: 50, move: 'creep' },
      cast: { bimo: { at: G_BIMO, ry: 0, expr: 'flat', enter: walk([0.4, 0, -35.5], CUE.s10, 120) },
              gombel: { at: G_GOMBEL, ry: 0, expr: 'flat', enter: walk([-0.35, 0, -35.8], CUE.s10, 120) } } },
    // 12. "Tugas sekolahnya sudah dikerjakan belum?"
    { at: 's11', loc: 'gang', light: 'dusk', cam: { type: 'two', on: ['gombel', 'bimo'], side: 'front', move: 'push' },
      cast: { bimo: { at: G_BIMO, ry: 0.35, expr: 'shock' }, gombel: { at: G_GOMBEL, ry: -0.5, expr: 'flat', arms: 'up' } },
      fx: [pop('?', CUE.s11 + 8, 'gombel', { color: '#ffe81a', size: 420, dy: 0.42, scale: 0.16, dur: 30 })] },
    // 13. bagi Mbah Gombel, umur 23 masih bayi
    { at: 's12', loc: 'gang', light: 'dusk', cam: { type: 'mcu', on: 'gombel', side: 'front', move: 'creep' }, inherit: true,
      cast: { gombel: { at: G_GOMBEL, ry: -0.5, expr: 'smile' } },
      fx: [pop('23 = BAYI', CUE.bayi + 2, 'gombel', { color: '#ffffff', size: 170, dy: 0.45, scale: 0.34, dur: 40 })] },
    // 14. sejak malam itu, setiap magrib: Mbah Gombel datang ke teras rumah Bimo
    { at: 's13', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [0.6, 1.4, -23.0], look: [-2.9, 0.95, -24.8], fov: 46, move: 'creep' }, world: { door: 0 },
      cast: { gombel: gombelT({ enter: walk([0.2, 0, -27.2], CUE.s13, 75) }) } },
    // 15. pintu diketuk lalu terbuka
    { at: 'ketuk', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [-0.4, 1.4, -23.3], look: [-3.1, 1.1, -24.8], fov: 44, move: 'push' }, world: { door: [0, 1] },
      cast: { gombel: gombelT({ arms: 'up', act: [{ type: 'hit', at: ['ketuk', CUE.ketuk + 9] }] }) } },
    // 16. absen!
    { at: 'absen', loc: 'rumah', light: 'night', cam: { type: 'mcu', on: 'bimo', side: 'front', loose: 1.1, move: 'push' }, world: { door: 1 }, inherit: true,
      cast: { gombel: gombelT({ arms: 'up' }), bimo: { at: 'rumah.door', ry: E, expr: 'flat' } },
      fx: [pop('ABSEN!', CUE.absen + 2, 'bimo', { color: '#ffe81a', size: 180, dy: 0.45, scale: 0.3, dur: 34 })] },
    // 17. di kampungmu, dulu dilarang main apa?
    { at: 's14', loc: 'rumah', light: 'night', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.25, move: 'push' }, world: { door: 1 }, inherit: true,
      cast: { bimo: { at: 'rumah.door', ry: E, expr: 'flat', headTilt: -0.1 } } },
    // 18. CTA: Bimo, Mbah Gombel, Ucil menoleh ke kamera
    { at: 's15', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [0.9, 1.3, -22.4], look: [-2.4, 0.85, -24.6], fov: 54, move: 'static' }, world: { door: 1 },
      cast: { bimo: { at: 'rumah.door', ry: E, expr: 'smile', act: [{ type: 'turn', at: CUE.s15 + 6, to: 'cam' }] },
              gombel: gombelT({ expr: 'grin', act: [{ type: 'turn', at: CUE.s15 + 10, to: 'cam' }] }),
              ucil: { at: 'rumah.yard', ry: Wd, expr: 'grin', act: [{ type: 'turn', at: CUE.s15 + 14, to: 'cam' }] } } },
  ],
};
