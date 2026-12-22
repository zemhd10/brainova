// Kampung Ngeri ep23 — Ambil Saja Anak Ini (Mbah Gombel mengembalikan Bimo)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });
const MIST = (at, o = {}) => ({ type: 'mist', at, ...o });
const note = (at, p, o = {}) => pop('♪', at, p, { color: '#cdd6f0', size: 260, scale: 0.2, dur: 30, ...o });

// ---- beringin: Mbah Gombel sebelum twist = siluet gelap di balik batang (z=-49, x -0.6..0.6), tangan terangkat ----
const G_HID = [0.3, 0, -50.0], G0 = [1.22, 0, -49.65];
const sil = (at, o = {}) => ({ at, ry: -0.3, expr: 'flat', arms: 'up', shade: '#3a3350', ...o });
const COLD = free([-0.2, 1.2, -43.4], [0.75, 1.8, -49.4], 48, 'creep');
const cold = (at, o = {}) => ({ at, loc: 'beringin', light: 'dark', cam: COLD, world: { sway: 0.6 }, cast: { gombel: sil(G0) },
  fx: [MIST([0.3, 0.0, -47.6], { spread: 4, w: 0.5, alpha: 0.6 })], ...o });

// ---- papan pantangan di tiang pos ronda (objek "board_rule") ----
const BOARD_AT = [-2.102, 1.55, -3.78];
const papan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'MAGRIB DILARANG', f: 'bold 50px sans-serif' }, { t: 'BILANG:', f: 'bold 50px sans-serif' },
  { t: '"AMBIL SAJA', f: 'bold 56px sans-serif', c: '#b01818' }, { t: 'ANAK INI!"', f: 'bold 56px sans-serif', c: '#b01818' }] };

// ---- warung ----
const GOR = { id: 'gorengan', at: [2.08, 0.85, -16.35], ry: 0.3 };
const GOR1 = { id: 'gorengan', n: 1, at: [2.06, 0.85, -16.0], ry: 0.5 };
const ning = (o = {}) => ({ at: 'warung.counter', expr: 'flat', ...o });
const bimoW = (o = {}) => ({ at: 'warung.buyer', ry: E + 0.55, expr: 'grin', hold: 'gorengan', ...o });
const WSIDE = (move = 'push', fov = 46) => free([1.55, 1.35, -18.4], [1.32, 1.05, -16.05], fov, move);
const WTWO = (move = 'push', fov = 44) => free([0.0, 1.25, -19.3], [1.9, 0.8, -16.0], fov, move);

// ---- Bu Ningsih mencari: HP menyala sebagai senter ----
const nt = (at, o = {}) => ({ at, ry: PI, expr: 'flat', L: 'phone', torch: true, ...o });
const GP = [-0.1, 0, -31.8];                                     // ujung gang, menghadap lapangan
const NB1 = [-1.2, 0, -43.7];                                    // di depan beringin
const NB2 = [-0.15, 0, -45.4], GB = [-0.05, 0, -44.86];           // Mbah Gombel tepat di belakangnya

// ---- setelah twist ----
const NT = [0.6, 0, -44.55], GT = [-0.62, 0, -46.35], BT = [0.15, 0, -46.15];
const gom = (o = {}) => ({ at: GT, ry: toward(GT, NT), expr: 'flat', ...o });
const bim = (o = {}) => ({ at: BT, ry: toward(BT, NT), expr: 'grin', ...o });
const ningT = (o = {}) => ({ at: NT, ry: toward(NT, [-0.25, 0, -46.25]), expr: 'shock', ...o });
const bon = (t, at, dy) => pop(t, at, 'bimo', { color: '#ffffff', size: 150, dy, dx: 0.0, scale: 0.3, dur: CUE.s16 - at });

// ---- siang: papan "BIMO DILARANG NAIK" di depan beringin ----
const SA = [1.25, 0, -46.55];
const papan2 = { id: 'sign', at: SA, ry: -0.12, post: 1.05, lines: [
  { t: 'BIMO', f: 'bold 76px sans-serif', c: '#b01818' }, { t: 'DILARANG', f: 'bold 66px sans-serif' }, { t: 'NAIK!', f: 'bold 76px sans-serif', c: '#b01818' }] };
const GD = [2.0, 0, -46.95];

export const EP = {
  title: 'Ambil Saja Anak Ini',
  shots: [
    // 1. cold open: dua tangan panjang terangkat dari balik beringin
    cold('s1'),
    { ...cold('ambil1'), cam: free([0.15, 0.75, -46.3], [0.85, 2.0, -49.7], 46, 'push') },
    // 2. papan pantangan di pos ronda
    { at: 's2', loc: 'pos', light: 'dark', cam: { type: 'insert', on: 'board_rule', move: 'push' }, props: [papan], cast: {} },
    // disembunyikan tiga hari di atas beringin: tajuk beringin dari bawah, daun bergerak
    { at: 'tiga', loc: 'beringin', light: 'dark', world: { sway: 1 }, cam: free([0.9, 0.55, -43.2], [-0.1, 3.1, -49], 54, 'push'), cast: {},
      fx: [MIST([0, 0.0, -46.2], { spread: 5, w: 0.6, alpha: 0.8 }), pop('3 HARI', CUE.tiga + 18, [0.45, 1.75, -45.8], { color: '#ffffff', size: 200, scale: 0.34, dur: 60 })] },
    // 3. sore itu, Bimo ngutang gorengan lagi
    { at: 's3', loc: 'warung', light: 'dusk', cam: free([0.05, 1.6, -12.2], [2.0, 1.55, -16.3], 58, 'creep'), props: [GOR], cast: { ningsih: ning(), bimo: bimoW() } },
    { at: 'ngutang', loc: 'warung', light: 'dusk', cam: WSIDE('push', 42), props: [GOR], cast: { ningsih: ning(), bimo: bimoW() },
      fx: [pop('NGUTANG\nLAGI', CUE.ngutang + 8, 'bimo', { color: '#ffffff', size: 170, dy: 0.3, dx: 0.1, scale: 0.2, dur: 30 })] },
    // 4. Bu Ningsih kesal
    { at: 's4', loc: 'warung', light: 'dusk', cam: free([1.55, 1.45, -17.35], [2.6, 1.17, -16.0], 36, 'push'), props: [GOR],
      cast: { ningsih: ning({ L: 'pinggang', R: 'pinggang', look: [0, -0.3] }), bimo: bimoW() } },
    // 5. "Ambil saja anak ini!": lampu warung berkedip
    { at: 's5', loc: 'warung', light: 'dusk', world: { flicker: CUE.s5 + 24 }, cam: WTWO('push'), props: [GOR],
      cast: { ningsih: ning({ expr: 'shock', L: 'pinggang', R: 'reach' }), bimo: bimoW({ expr: 'shock' }) },
      fx: [pop('AMBIL\nSAJA!', CUE.s5 + 4, 'ningsih', { color: '#ff4a3a', size: 200, dy: 0.42, scale: 0.3, dur: 40 })] },
    // 6. azan magrib terdengar: gang senja, kamera diam
    { at: 's6', loc: 'gang', light: 'dusk', cam: free([0.4, 1.5, -2.8], [0, 1.9, -20], 46, 'static'), cast: {} },
    // 7. Bimo hilang: tempat pembeli kosong, gorengan tertinggal
    { at: 's7', loc: 'warung', light: 'dark', world: { warung: 0.6 }, cam: free([0.15, 1.3, -14.3], [1.55, 0.95, -16.0], 44, 'push'), props: [GOR1], cast: {} },
    // 8. malamnya, Bu Ningsih mencarinya (berjalan ke dalam gang, HP sebagai senter)
    { at: 's8', loc: 'gang', light: 'dark', world: { lampOff: 2 }, cam: free([0.5, 1.4, -13.0], [0.0, 1.0, -6.5], 42, 'creep'),
      cast: { ningsih: nt([0.0, 0, -9.4], { enter: { from: [0.15, 0, -5.4], by: 'walk', until: CUE.s9 - 4 } }) } },
    // 9. dari arah beringin terdengar senandung
    { at: 's9', loc: 'gang', light: 'dark', world: { lampOff: 4 }, cam: free([0.55, 1.65, -26.6], [0.0, 1.3, -37], 44, 'creep'),
      cast: { ningsih: nt(GP, { enter: { from: [-0.05, 0, -30.6], by: 'walk', dur: 30 }, headTurn: 0.3 }) },
      fx: [note(CUE.s9 + 12, [0.55, 1.5, -36.5]), note(CUE.s9 + 26, [0.2, 1.75, -35.0], { scale: 0.17 }), note(CUE.s9 + 38, [-0.3, 1.55, -33.8], { scale: 0.15 })] },
    { at: 'senandung', loc: 'gang', light: 'dark', world: { lampOff: 4 }, cam: { type: 'cu', on: 'ningsih', side: 'front', loose: 1.25, move: 'push' },
      cast: { ningsih: nt(GP, { look: [1.6, 0.3] }) },
      fx: [note(CUE.senandung + 4, 'ningsih', { dx: 0.32, dy: 0.18, dz: -0.3, scale: 0.12 }), note(CUE.senandung + 18, 'ningsih', { dx: -0.3, dy: 0.3, dz: -0.3, scale: 0.1 })] },
    // 10. bau kembang menyengat
    { at: 's10', loc: 'gang', light: 'dark', world: { lampOff: 5 }, cam: { type: 'mcu', on: 'ningsih', side: 'right', loose: 1.25, move: 'push' },
      cast: { ningsih: nt(GP, { R: 'hidung', expr: 'shock', look: [-1.2, 0] }) },
      fx: [MIST([-0.2, 0.35, -31.75], { spread: 1.6, w: 0.32, alpha: 0.55 }), MIST([-0.2, 0.3, -30.6], { spread: 2.4, w: 0.5, alpha: 0.7, drift: 0.006 })] },
    // 11. dari balik beringin, dua tangan panjang terangkat
    { at: 's11', loc: 'beringin', light: 'dark', world: { sway: 0.6 }, cam: free([-1.5, 1.7, -41.0], [0.55, 1.55, -49.3], 46, 'creep'),
      cast: { ningsih: nt(NB1, { ry: PI - 0.15, enter: { from: [-1.3, 0, -42.9], by: 'walk', dur: 30 } }),
              gombel: sil(G0, { enter: { from: G_HID, by: 'walk', start: CUE.tangan, dur: 40, face: false } }) },
      fx: [MIST([0.2, 0.0, -46.4], { spread: 5, w: 0.5, alpha: 0.7 })] },
    // 12. napas dingin menyentuh tengkuknya: siluet nenek jangkung tepat di belakang Bu Ningsih
    { at: 's12', loc: 'beringin', light: 'dark', cam: free([0.32, 1.3, -47.4], [-0.08, 1.32, -45.2], 40, 'push'),
      cast: { ningsih: nt(NB2, { expr: 'shock', look: [-1.4, 0] }), gombel: sil(GB, { ry: PI, arms: undefined, shade: '#1c1826' }) },
      fx: [pop('hhh…', CUE.napas + 6, [0.02, 1.22, -45.15], { color: '#dfe6ff', size: 150, scale: 0.2, dur: 40 })] },
    // 13. Bu Ningsih menoleh: senter mati, layar nyaris hitam
    { at: 's13', loc: 'beringin', light: 'dark', lightMod: { hemi: 0.3, sunI: 0.15, vig: 0.7 }, cam: free([-2.5, 1.4, -45.7], [-0.1, 1.38, -45.15], 44, 'push'),
      cast: { ningsih: nt(NB2, { expr: 'shock', torch: { flicker: ['s13'], off: CUE.s13 + 22 }, act: [{ type: 'turn', at: CUE.s13 + 4, to: 0.55 }] }),
              gombel: sil(GB, { ry: PI, arms: undefined, shade: '#1c1826' }) } },
    // 14. TWIST: Mbah Gombel, wajah kesal
    { at: 's14', loc: 'beringin', light: 'night', flash: true, cam: { type: 'medium', on: 'gombel', side: 'front', move: 'creep' },
      cast: { gombel: gom() },
      fx: [pop('😒', CUE.s14 + 10, 'gombel', { size: 420, dy: 0.42, scale: 0.17, dur: 34 })] },
    // Bimo di sampingnya, nyengir
    { at: 'bimo2', loc: 'beringin', light: 'night', cam: { type: 'two', on: ['gombel', 'bimo'], move: 'push' }, cast: { gombel: gom(), bimo: bim() } },
    // 15. "Saya kembalikan."
    { at: 's15', loc: 'beringin', light: 'night', cam: free([0.75, 1.45, -43.3], [-0.25, 1.3, -46.3], 46, 'creep'),
      cast: { gombel: gom({ arms: 'up', expr: 'shock' }), bimo: bim() } },
    // "Baru sejam!"
    { at: 'sejam', loc: 'beringin', light: 'night', cam: { type: 'mcu', on: 'gombel', side: 'front', loose: 1.25, move: 'push' }, inherit: true,
      fx: [pop('SEJAM!', CUE.sejam + 6, 'gombel', { color: '#ffe81a', size: 220, dy: 0.5, scale: 0.26, dur: 30 })] },
    // dia sudah ngutang sama Poci, Kunti, bahkan Ucil
    { at: 'ngutang2', loc: 'beringin', light: 'night', cam: { type: 'medium', on: 'bimo', side: 'front', loose: 1.25, move: 'push' }, inherit: true,
      cast: { bimo: bim({ R: 'kepala' }) },
      fx: [bon('BON: POCI', CUE.poci + 2, 0.78), bon('BON: KUNTI', CUE.kunti + 2, 0.6), bon('BON: UCIL!', CUE.ucil + 4, 0.42)] },
    // 16. sejak itu, di beringin ada papan (siang)
    { at: 's16', loc: 'beringin', light: 'day', cam: free([1.15, 1.45, -41.3], [1.0, 2.0, -48.5], 52, 'push'), props: [papan2],
      cast: { gombel: { at: GD, ry: -0.45, expr: 'flat' } } },
    // Bimo dilarang naik: papan utuh, Mbah Gombel mengangguk tegas
    { at: 'dilarang', loc: 'beringin', light: 'day', cam: free([1.55, 1.3, -43.4], [1.6, 1.2, -46.7], 46, 'push'), props: [papan2],
      cast: { gombel: { at: GD, ry: -0.45, expr: 'flat', act: [{ type: 'lean', at: CUE.dilarang + 12, deg: 12, dur: 10 }] } } },
    // 17. loop: magrib ini, senandung itu terdengar lagi
    cold('s17', { fx: [MIST([0.3, 0.0, -47.6], { spread: 4, w: 0.5, alpha: 0.6 }), note(CUE.lagi - 10, [0.2, 2.2, -48.0], { scale: 0.3, dur: 36 }), note(CUE.lagi + 12, [-0.5, 1.8, -47.5], { scale: 0.26, dur: 30 })] }),
    // 18. di kampungmu, anak nakal ditakut-takuti pakai hantu apa?
    { at: 's18', loc: 'warung', light: 'night', cam: WTWO('creep'), props: [GOR],
      cast: { ningsih: ning({ act: [{ type: 'turn', at: CUE.s18 + 6, to: 'cam' }] }), bimo: bimoW({ ry: E + 0.75, expr: 'shock' }) } },
    // 19. CTA: semua melambai di gang
    { at: 's19', loc: 'gang', light: 'night', cam: free([0.3, 1.45, -4.7], [0.05, 1.1, -10.0], 46, 'static'),
      cast: { bimo: { at: [-0.42, 0, -8.7], ry: 0.1, expr: 'smile', R: 'up', act: [{ type: 'sway', at: 's19', deg: 4, period: 30 }] },
              ningsih: { at: [0.5, 0, -8.85], ry: -0.1, expr: 'smile', R: 'up' },
              gombel: { at: [0.08, 0, -10.0], ry: 0, expr: 'smile', arms: 'up', act: [{ type: 'jump', at: 'besok' }] } } },
  ],
};
