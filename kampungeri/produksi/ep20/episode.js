// Kampung Ngeri ep20 — Jangan Mendongak Kalau Dipanggil dari Atas (Yaya lupa menaruh badannya)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });

// gang: Bimo ronda dari ujung dekat ke tengah, menghadap -z (ry PI). Lampu gang 6 buah (lampOff 6 = semua padam).
const BM = [0, 0, -9];                                  // Bimo di gang.mid
const bimo = (at, o = {}) => ({ at, ry: PI, expr: 'flat', hold: 'stick', ...o });
// Yaya sebelum twist: siluet gelap + cahaya merah (opsi per shot redGlow, desain bawaan tetap hijau pucat)
const yayaR = (at, o = {}) => ({ at, ry: 0, expr: 'flat', shade: true, redGlow: true, glow: [3.2, 5], ...o });
const yaya = (at, o = {}) => ({ at, ry: 0, expr: 'smile', glow: [2.4, 4], ...o });
const DARK = { lampOff: 6 };

// cold open: kamera rendah di gang menatap ke atas genteng, cahaya merah melayang di atas atap kiri
const YROOF = [-1.0, 1.8, -14.5];
const COLD = free([0.35, 0.75, -6.4], [-0.8, 2.9, -14.5], 46, 'creep');
const COLD2 = free([0.15, 1.05, -9.6], [-0.95, 3.05, -14.5], 32, 'push');
const bimooo = (at, p, o = {}) => pop('Bimooo…', at, p, { color: '#ffc4c4', size: 200, scale: 0.42, dur: 30, ...o });
const coldOpen = (at, t0) => ({ at, loc: 'gang', light: 'dark', cam: COLD, world: DARK, cast: { yaya: yayaR(YROOF) } });

// papan aturan Pak Wiryo di tiang depan-kiri pos ronda (objek "board_rule")
const BOARD_AT = [-2.102, 1.55, -3.78];
const papan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'DIPANGGIL', f: 'bold 54px sans-serif' }, { t: 'DARI ATAS?', f: 'bold 54px sans-serif' },
  { t: 'JANGAN', f: 'bold 54px sans-serif', c: '#b01818' }, { t: 'MENDONGAK!', f: 'bold 54px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };

// twist: kepala Yaya melayang tepat di depan-atas Bimo, menghadap Bimo (+z)
const YT = [0, 0.55, -9.5];

// pos ronda subuh
const WIR = [-1.2, 0, -4.7], B16 = [-0.95, 0, -5.4];

export const EP = {
  title: 'Jangan Mendongak Kalau Dipanggil dari Atas',
  shots: [
    // 1. cold open: gang gelap, cahaya merah samar di atas genteng
    coldOpen('s1', 0),
    { at: 'jangan', loc: 'gang', light: 'dark', cam: COLD2, world: DARK, cast: { yaya: yayaR(YROOF) } },
    // 2. papan pantangan di pos ronda
    { at: 's2', loc: 'pos', light: 'night', cam: { type: 'insert', on: 'board_rule', move: 'push' }, props: [papan], cast: {} },
    // 3. malam itu Bimo ronda sendirian, membawa pemukul (berjalan ke arah kamera)
    { at: 's3', loc: 'gang', light: 'night', cam: free([0.55, 1.35, -14.5], [0.0, 1.1, -6.5], 40, 'creep'),
      cast: { bimo: bimo(BM, { enter: { from: [0.2, 0, -3.2], by: 'walk', until: CUE.s4 - 4 } }) } },
    // 4. dari atas, suara perempuan: Bimo berhenti, mata melirik ke atas, kepala tetap lurus
    { at: 's4', loc: 'gang', light: 'night', cam: { type: 'medium', on: 'bimo', side: 'front', move: 'push' },
      cast: { bimo: bimo(BM, { expr: 'shock', look: [0, 0.85] }) },
      fx: [bimooo(CUE.bimooo - 16, [0.25, 2.25, -9.5], { dur: 26, scale: 0.3 })] },
    // 5. lampu gang padam satu per satu
    { at: 's5', loc: 'gang', light: 'dark', cam: free([0.45, 1.5, -15.5], [0.0, 1.4, -6.0], 46, 'static'), world: { lampOff: [0, 6] },
      cast: { bimo: bimo(BM, { expr: 'shock', look: [0, 0.85] }) } },
    // 6. dari belakang bahu Bimo: cahaya merah melayang di atas genteng, mendekat pelan
    { at: 's6', loc: 'gang', light: 'dark', world: DARK, cam: free([0.55, 1.85, -6.6], [-0.3, 1.95, -14.0], 46, 'creep'),
      cast: { bimo: bimo(BM, { expr: 'shock' }), yaya: yayaR([-0.4, 1.4, -14.0], { enter: { from: [-0.9, 1.9, -19.0], by: 'float', face: false, until: CUE.s7 } }) } },
    // 7. bau anyir: CU Bimo, wajah disinari merah dari atas
    { at: 's7', loc: 'gang', light: 'dark', world: DARK, cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.25, move: 'push' },
      cast: { bimo: bimo(BM, { expr: 'shock', hold: undefined, look: [0, 0.6] }), yaya: yayaR([0.25, 1.75, -10.6]) } },
    // 8. lalu... sudut rendah dari samping, sosok bercahaya merah turun di atas Bimo
    { at: 's8', loc: 'gang', light: 'dark', world: DARK, cam: free([0.9, 0.8, -7.2], [0.05, 2.05, -9.9], 56, 'creep'),
      cast: { bimo: bimo(BM, { expr: 'shock' }), yaya: yayaR([0.05, 1.5, -10.0], { enter: { from: [0.1, 2.4, -11.5], by: 'float', face: false, until: CUE.sesuatu } }) } },
    // sesuatu yang dingin menetes ke pundaknya — CU pundak dari samping
    { at: 'sesuatu', loc: 'gang', light: 'dark', world: DARK, cam: free([0.95, 1.05, -9.55], [0.05, 0.98, -9.0], 46, 'push'),
      cast: { bimo: bimo(BM, { expr: 'shock' }), yaya: yayaR([0.05, 1.3, -10.0]) },
      fx: [pop('tes.', CUE.tetes + 4, [0.32, 0.8, -9.05], { color: '#cfe8ff', size: 200, scale: 0.15, dur: 40 })] },
    // 9. bisikan tepat di atas kepalanya — sudut rendah, siluet merah tepat di atas Bimo
    { at: 's9', loc: 'gang', light: 'dark', world: DARK, cam: free([0.75, 0.6, -7.5], [-0.05, 1.95, -9.15], 52, 'push'),
      cast: { bimo: bimo(BM, { expr: 'shock' }), yaya: yayaR([0.0, 0.85, -9.05]) } },
    // 10. "Mas, tolong..." — CU Bimo gemetar
    { at: 's10', loc: 'gang', light: 'dark', world: DARK, cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.15, move: 'push' },
      cast: { bimo: bimo(BM, { expr: 'shock', look: [0, 0.9] }), yaya: yayaR([0.0, 1.05, -8.55]) },
      fx: [pop('Mas,\ntolong…', CUE.s10 + 2, [0.0, 2.05, -9.35], { color: '#ffc4c4', size: 190, scale: 0.22, dur: 34 })] },
    // 11. Bimo mendongak — sudut pandang Bimo menengadah, cahaya merah memenuhi frame
    { at: 's11', loc: 'gang', light: 'dark', world: DARK, cam: { type: 'pov', from: 'bimo', on: 'yaya', fov: 62, move: 'push' },
      cast: { bimo: bimo(BM, { expr: 'shock' }), yaya: yayaR([0.0, 0.85, -9.05], { ry: PI }) } },
    // 12. TWIST: ternyata itu Yaya — kepala saja, tersenyum ramah, cahayanya sendiri menerangi gang
    { at: 's12', loc: 'gang', light: 'night', flash: true, world: DARK, cam: free([0.3, 1.5, -7.3], [0.0, 1.8, -9.5], 40, 'push'),
      cast: { bimo: bimo(BM, { expr: 'shock', headUp: 0.45 }), yaya: yaya(YT, { headTilt: 0.2 }) } },
    // kepalanya saja — dari samping: ekor cahaya, tanpa badan
    { at: 'kepala', loc: 'gang', light: 'night', world: DARK, cam: free([-1.3, 1.3, -8.6], [0.0, 1.4, -9.45], 60, 'creep'),
      cast: { bimo: bimo(BM, { expr: 'flat', headUp: 0.45 }), yaya: yaya(YT, { headTilt: 0.2 }) },
      fx: [pop('KEPALA\nSAJA', CUE.kepala + 4, [0.05, 0.85, -9.65], { color: '#ffe81a', size: 200, scale: 0.24, dur: 32 })] },
    // 13. "Mas, lihat badanku? Lupa naruh." — two shot
    { at: 's13', loc: 'gang', light: 'night', world: DARK, cam: { type: 'two', on: ['bimo', 'yaya'], move: 'creep' },
      cast: { bimo: bimo(BM, { expr: 'flat', headUp: 0.45 }), yaya: yaya(YT, { expr: 'grin', headTilt: -0.2 }) },
      fx: [pop('BADAN:\n???', CUE.badanku + 2, [0.3, 2.05, -9.5], { color: '#ffe81a', size: 200, scale: 0.22, dur: 36 }),
           pop('🤔', CUE.lupa + 2, [-0.4, 2.15, -9.5], { size: 220, scale: 0.16, dur: 30 })] },
    // 14. montase sampai subuh: Bimo mendongak mengikuti Yaya (warung, rumah, beringin)
    { at: 's14', loc: 'warung', light: 'night', cam: free([-1.0, 1.25, -11.8], [0.3, 1.65, -17.0], 46, 'creep'),
      cast: { bimo: bimo([0.15, 0, -16.6], { hold: undefined, headUp: 0.55, enter: { from: [0.1, 0, -15.0], by: 'walk', dur: 36 } }),
        yaya: yaya([0.3, 0.95, -18.0], { ry: PI, enter: { from: [0.2, 0.95, -15.8], by: 'float', face: false, dur: 36 } }) },
      fx: [pop('01.00', CUE.s14 + 4, [-0.4, 2.6, -15.8], { color: '#ffffff', size: 220, scale: 0.32, dur: 32 })] },
    { at: 'm2', loc: 'rumah', light: 'night', cam: free([1.4, 1.4, -20.5], [-1.1, 1.6, -25.4], 46, 'creep'),
      cast: { bimo: { at: [-0.9, 0, -25.6], ry: PI, expr: 'flat', headUp: 0.55, enter: { from: [-0.9, 0, -23.6], by: 'walk', dur: 38 } },
        yaya: yaya([-1.0, 1.0, -26.6], { ry: 0, enter: { from: [-1.0, 1.0, -24.6], by: 'float', face: false, dur: 38 } }) },
      fx: [pop('03.00', CUE.m2 + 4, [-0.4, 2.7, -25.2], { color: '#ffffff', size: 220, scale: 0.32, dur: 32 })] },
    { at: 'm3', loc: 'beringin', light: 'dusk', cam: { type: 'wide', move: 'creep' },
      cast: { bimo: { at: [0.1, 0, -44.6], ry: PI, expr: 'sleep', headUp: 0.55, enter: { from: [0.1, 0, -42.0], by: 'walk', dur: 34 } },
        yaya: yaya([0.3, 1.35, -45.8], { ry: PI, enter: { from: [0.3, 1.35, -43.2], by: 'float', face: false, dur: 34 } }) },
      fx: [pop('04.30', CUE.m3 + 4, [-0.6, 2.9, -44.6], { color: '#ffe81a', size: 220, scale: 0.45, dur: 30 })] },
    // 15. pos ronda subuh: dari belakang Pak Wiryo yang memarahi "Bimo" di bale; Yaya melayang masuk lega
    { at: 's15', loc: 'pos', light: 'dusk', cam: free([0.6, 1.15, -5.15], [-2.4, 0.85, -5.15], 40, 'push'),
      cast: { wiryo: { at: [-1.3, 0, -5.15], ry: Wd, expr: 'shock', R: 'up' },
        yaya: yaya('pos.behind', { ry: E, at: [-3.2, 0.25, -5.6], enter: { from: [-3.2, 1.6, -7.8], by: 'float', face: false, dur: 40 } }) },
      fx: [pop('BANGUN!', CUE.dimarahi + 2, [-1.6, 2.2, -4.7], { color: '#ffffff', size: 220, scale: 0.26, dur: 30 })] },
    // 16. dikira Bimo tidur saat ronda: Pak Wiryo menoleh, Bimo asli datang menunjuk ke atas tanpa bisa menunduk
    { at: 's16', loc: 'pos', light: 'dusk', cam: free([2.9, 1.5, -4.7], [-1.3, 0.9, -4.75], 54, 'static'),
      cast: { wiryo: { at: WIR, ry: toward(WIR, B16), expr: 'shock' },
        bimo: { at: B16, ry: toward(B16, WIR), expr: 'flat', headUp: 0.55, R: 'up', enter: { from: [0.3, 0, -5.9], by: 'walk', dur: 30 } } },
      fx: [pop('?!', CUE.tidur + 2, 'wiryo', { color: '#ffe81a', size: 240, dz: 0.45, dy: 0.15, scale: 0.3, dur: 30 })] },
    // 17. leher Bimo kaku sampai sekarang
    { at: 's17', loc: 'pos', light: 'dusk', cam: free([-2.35, 1.3, -4.85], [-0.95, 1.1, -5.4], 44, 'push'),
      cast: { bimo: { at: B16, ry: -0.9, expr: 'flat', headUp: 0.55 } },
      fx: [pop('KREK', CUE.kaku2 + 2, 'bimo', { color: '#ffffff', size: 220, dz: -0.22, dy: 0.26, scale: 0.15, dur: 26 })] },
    // 18. loop: malam ini ada yang memanggil lagi dari atas
    { ...coldOpen('s18', CUE.s18), fx: [bimooo(CUE.lagi - 6, [-0.6, 2.4, -12.5], { scale: 0.45, dur: 40 })] },
    // 19. kamu mendongak, atau lari pulang? — Bimo lari, Yaya menoleh ke kamera penuh harap
    { at: 's19', loc: 'gang', light: 'night', cam: { type: 'wide', move: 'static' },
      cast: { bimo: bimo([0.45, 0, -10.0], { hold: undefined, expr: 'shock', exit: { to: [0.3, 0, -30], by: 'run', start: CUE.s19 + 6, dur: 60 } }),
        yaya: yaya([-0.45, 0.35, -8.3], { ry: PI, act: [{ type: 'turn', at: CUE.s19 + 10, to: 'cam' }] }) } },
    // 20. CTA: pos ronda, Bimo (kepala masih sedikit menengadah) & Yaya melambai
    { at: 's20', loc: 'pos', light: 'night', cam: free([2.9, 1.5, -4.7], [-1.3, 0.9, -4.75], 54, 'static'), world: { lampOff: 3 },
      cast: { bimo: { at: 'pos.front1', ry: E, expr: 'smile', R: 'up', headUp: 0.2, act: [{ type: 'turn', at: CUE.s20 + 2, to: 'cam' }] },
        yaya: yaya('pos.behind', { ry: E, at: [-3.25, 0.2, -4.95] }) } },
  ],
};
