// Kampung Ngeri ep17 — Koin di Gang Tengah Malam (koin 500 ternyata uang jajan Ucil hasil nyolong seminggu)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });
const wisp = (on) => ({ type: 'steam', on });

const bimo = (at, o = {}) => ({ at, expr: 'flat', ...o });
// Ucil sebelum twist: siluet gelap (shade) dengan sepasang mata menyala (glowEyes) — desain tetap, hanya pencahayaan
const bayang = (at, o = {}) => ({ at, expr: 'flat', shade: true, glowEyes: true, ...o });
const ucil = (at, o = {}) => ({ at, expr: 'flat', ...o });

// gang: koin tergeletak, Ucil menunggu di ujung gelap
const COIN = { id: 'coin', at: [0.05, 0, -16.0] };
const COIN_MID = { id: 'coin', at: [0.05, 0, -9.5] };
const DARK = { lampOff: 4 };
const CGANG = free([0.05, 0.58, -12.4], [0.25, 0.42, -20], 28, 'creep');          // cold open / loop: koin di depan, mata di ujung gang
const CCOIN = free([0.08, 0.36, -14.95], [0.06, 0.22, -17.6], 34, 'push');          // dekat koin, siluet kabur di belakang
const CEYES = free([0.33, 0.74, -16.7], [0.3, 0.62, -20], 34, 'push');             // siluet kecil bermata menyala

// papan pantangan di sisi kanan gang (tiang 1.2 m, posisi papan ep14–ep16)
const SIGN_AT = [1.15, 0, -12.5], SIGN_RY = -0.45, SIGN_C = [1.15, 1.2, -12.5];
const SN = [Math.sin(SIGN_RY), 0, Math.cos(SIGN_RY)];
const papanPantang = { id: 'sign', at: SIGN_AT, ry: SIGN_RY, post: 1.2, lines: [
  { t: 'KOIN DI GANG', f: 'bold 54px sans-serif' }, { t: 'TENGAH MALAM', f: 'bold 54px sans-serif' },
  { t: 'JANGAN DIPUNGUT!', f: 'bold 50px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };
const CSIGN = free([SIGN_C[0] + SN[0] * 1.9, 1.45, SIGN_C[2] + SN[2] * 1.9], [SIGN_C[0], 1.12, SIGN_C[2]], 28, 'push');

// pos ronda (lampu redup)
const DIMPOS = { lampOff: 3, hut: 0.55 };

// Bimo pulang ke arah -z (rumah di z=-25)
const BMID = [0, 0, -9.0], BWALK = [-0.1, 0, -12.6];
const C4 = free([1.15, 1.15, -10.6], [0.0, 0.72, -9.25], 42, 'creep');
const C6 = free([0.55, 1.5, -5.6], [0.0, 0.85, -13], 40, 'creep');

// rumah warga (gelap): Ucil menyusuri dinding teras, Bimo di depan pintu
const RDARK = { lampOff: 6, rumah: 0.15, door: 0 };
const RLIT = { lampOff: 6, rumah: 1.1, door: 0 };
const UW0 = [-3.55, 0.15, -29.0], UW1 = [-3.55, 0.15, -28.2], UW1b = [-3.5, 0.15, -26.9], UW2 = [-3.5, 0.15, -26.25];
const BD = 'rumah.door';                                   // [-3.3, 0.15, -25.0]
const UB = [-2.72, 0.15, -25.05];                          // Ucil tepat di belakang Bimo (sisi halaman)
const UT = [-1.7, 0, -25.6], UTRY = -0.3;                               // twist: Ucil mundur ke halaman (rumah.yard)
const CRUMAH = free([-1.5, 0.95, -26.3], [-3.55, 0.6, -28.5], 44, 'creep');
const CMERAH = free([-1.8, 0.92, -24.45], [-3.5, 0.72, -26.4], 44, 'push');
const CDOOR = free([-1.4, 1.35, -22.7], [-3.2, 0.95, -25.0], 44, 'creep');
const CBCU = free([-2.35, 1.3, -23.9], [-3.3, 1.15, -25.0], 40, 'push');
const CTURN = free([-3.2, 1.25, -23.65], [-3.3, 1.18, -25.0], 40, 'push');
const CHAND = free([-2.2, 0.75, -24.0], [-3.0, 0.62, -25.05], 42, 'push');
const CTWIST = free([-1.0, 1.2, -21.0], [-2.5, 0.8, -25.3], 50, 'creep');
const CUCIL = free([-2.2, 0.9, -24.0], [-1.7, 0.78, -25.6], 40, 'push');

// papan di halaman rumah: hasil nyolong
const BRD_AT = [-1.35, 0, -26.5], BRD_RY = E - 0.25, BRD_C = [-1.35, 1.2, -26.5];
const BN = [Math.sin(BRD_RY), 0, Math.cos(BRD_RY)];
const papanNyolong = { id: 'sign', at: BRD_AT, ry: BRD_RY, post: 1.2, lines: [
  { t: 'HASIL NYOLONG', f: 'bold 52px sans-serif' }, { t: '7 HARI:', f: 'bold 58px sans-serif' },
  { t: 'Rp500', f: 'bold 76px sans-serif', c: '#b01818' }, { t: '- Ucil', f: 'italic 32px sans-serif' }] };
const CBRD = free([BRD_C[0] + BN[0] * 1.9, 1.42, BRD_C[2] + BN[2] * 1.9], [BRD_C[0], 1.12, BRD_C[2]], 30, 'push');

// warung pagi
const C15 = free([-0.6, 1.05, -14.2], [1.45, 0.78, -15.6], 44, 'creep');
const UCIL_W = [1.2, 0, -15.2];

// akhir
const C17 = free([0.4, 1.0, -6.7], [0.4, 0.82, -9.05], 44, 'push');

const coldOpen = (at) => ({ at, loc: 'gang', light: 'dark', cam: CGANG, world: DARK, props: [COIN],
  cast: { ucil: bayang('gang.dark', { ry: 0 }) },
  fx: [pop('✨', at === 's1' ? 6 : CUE.s16 + 6, [0.05, 0.02, -16.0], { size: 220, scale: 0.08, dur: 60 })] });
const coinClose = (at) => ({ at, loc: 'gang', light: 'dark', cam: CCOIN, world: DARK, props: [COIN], cast: { ucil: bayang('gang.dark', { ry: 0 }) },
  fx: [pop('✨', CUE[at] + 3, [0.1, 0.03, -16.0], { size: 220, scale: 0.05, dur: 40 })] });

export const EP = {
  title: 'Koin di Gang Tengah Malam',
  shots: [
    // 1. cold open: gang gelap, koin berkilau di tanah, sepasang mata kecil menyala di ujung gang
    coldOpen('s1'),
    coinClose('jangan'),
    // 2. papan pantangan di pinggir gang
    { at: 's2', loc: 'gang', light: 'dark', cam: CSIGN, props: [papanPantang], cast: {}, world: { lampOff: 3 } },
    { at: 'kosong', loc: 'gang', light: 'dark', cam: CEYES, world: DARK, cast: { ucil: bayang('gang.dark', { ry: 0 }) } },
    // 3. malam itu, Bimo pulang ronda sendirian
    { at: 's3', loc: 'pos', light: 'dark', cam: free([2.8, 1.4, -5.1], [-1.3, 0.8, -4.6], 48, 'creep'), world: DIMPOS,
      cast: { bimo: bimo('pos.front2', { ry: PI - 0.3, exit: { to: [-0.2, 0, -7.6], by: 'walk', start: CUE.pulang + 6, dur: 50 } }) } },
    // 4. Cring. Sekeping lima ratus berkilau di tanah.
    { at: 's4', loc: 'gang', light: 'dark', cam: C4, world: { lampOff: 3 }, props: [COIN_MID],
      cast: { bimo: bimo(BMID, { ry: PI, expr: 'shock', look: [0, -0.7], enter: { from: [0.05, 0, -8.1], by: 'walk', until: 'sekeping' } }) },
      fx: [pop('cring!', CUE.s4 + 2, [0.05, 0.1, -9.5], { color: '#fff3b0', size: 170, scale: 0.12, dur: 24 }),
           pop('✨ 500', CUE.sekeping + 4, [0.05, 0.08, -9.5], { color: '#ffe81a', size: 170, scale: 0.13, dur: 60 })] },
    // 5. Bimo memungutnya (koin di tangan)
    { at: 's5', loc: 'gang', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.35, move: 'push' }, world: { lampOff: 3 },
      cast: { bimo: bimo(BMID, { ry: PI, R: 'coin', look: [-0.4, -0.2] }) } },
    // 6. dari belakang, langkah kecil: Bimo berjalan menjauh, "tap" makin dekat di belakangnya
    { at: 's6', loc: 'gang', light: 'dark', cam: C6, world: { lampOff: 3 },
      cast: { bimo: bimo(BWALK, { ry: PI, enter: { from: BMID, by: 'walk', until: 's7' } }) },
      fx: [pop('tap', 'tap1', [0.3, 0.02, -9.4], { color: '#d8e4ff', size: 200, scale: 0.09, dur: 20 }),
           pop('tap', 'tap2', [0.2, 0.02, -10.6], { color: '#d8e4ff', size: 200, scale: 0.09, dur: 20 }),
           pop('tap', 'tap3', [0.1, 0.02, -11.6], { color: '#d8e4ff', size: 200, scale: 0.09, dur: 20 })] },
    // 7. lampu gang padam satu per satu (dari jauh ke dekat)
    { at: 's7', loc: 'gang', light: 'dark', cam: { type: 'wide', move: 'static' }, world: { lampOff: [3, 6] },
      cast: { bimo: bimo(BWALK, { ry: PI }) } },
    // 8. bayangan kecil berkepala botak menyusuri dinding rumah
    { at: 's8', loc: 'rumah', light: 'dark', cam: CRUMAH, world: RDARK,
      cast: { ucil: bayang(UW1, { ry: 0, enter: { from: UW0, by: 'walk', until: 'makin' } }) } },
    { at: 'makin', loc: 'rumah', light: 'dark', cam: CMERAH, world: RDARK,
      cast: { ucil: bayang(UW2, { ry: 0, enter: { from: UW1b, by: 'walk', dur: 36 } }) } },
    // 9. Bimo berhenti di depan pintu
    { at: 's9', loc: 'rumah', light: 'dark', cam: CDOOR, world: RDARK,
      cast: { bimo: bimo(BD, { ry: Wd, enter: { from: [-2.55, 0.15, -25.0], by: 'walk', until: 'berhenti' } }) } },
    { at: 'berhenti', loc: 'rumah', light: 'dark', cam: CBCU, world: RDARK, cast: { bimo: bimo(BD, { ry: Wd, expr: 'shock' }) } },
    // 10. tangan kecil yang dingin menarik ujung bajunya
    { at: 's10', loc: 'rumah', light: 'dark', cam: CHAND, world: RDARK, props: [{ id: 'dingin', at: [-2.98, 0.42, -25.02] }],
      cast: { bimo: bimo(BD, { ry: Wd, expr: 'shock', act: [{ type: 'tilt', at: CUE.menarik + 4, deg: -4, dur: 16 }] }),
        ucil: bayang(UB, { ry: Wd, R: 'reach', act: [{ type: 'hit', at: ['menarik'] }] }) },
      fx: [wisp('dingin')] },
    // 11. Bimo menoleh
    { at: 's11', loc: 'rumah', light: 'dark', cam: CTURN, world: RDARK,
      cast: { bimo: bimo(BD, { ry: Wd, expr: 'shock', headTurn: 1.0, look: [0.6, -0.6] }), ucil: bayang(UB, { ry: Wd, R: 'reach' }) } },
    // 12. TWIST: lampu teras menyala, tuyul itu menangis
    { at: 's12', loc: 'rumah', light: 'night', flash: true, cam: CTWIST, world: RLIT,
      cast: { bimo: bimo(BD, { ry: toward([-3.3, 0, -25], UT), expr: 'shock', look: [0, -0.6] }), ucil: ucil(UT, { ry: UTRY, expr: 'shock', look: [-0.4, 0.4] }) },
      fx: [pop('😭', CUE.menangis + 2, 'ucil', { size: 260, dx: 0.12, dy: 0.22, scale: 0.1, dur: 40 })] },
    // 12b. "Mas, itu uang jajanku." — CU Ucil menangis
    { at: 'mas', loc: 'rumah', light: 'night', cam: CUCIL, world: RLIT,
      cast: { bimo: bimo(BD, { ry: toward([-3.3, 0, -25], UT), expr: 'flat', look: [0, -0.6] }), ucil: ucil(UT, { ry: UTRY, expr: 'shock', R: 'reach', look: [-0.3, 0.5] }) },
      fx: [pop('💧', CUE.mas + 4, 'ucil', { size: 200, dx: -0.15, dy: -0.02, dz: 0.1, scale: 0.06, dur: 26 }),
           pop('💧', CUE.jajan + 6, 'ucil', { size: 200, dx: 0.15, dy: -0.04, dz: 0.1, scale: 0.06, dur: 26 })] },
    // 13. "Nyolongnya seminggu." — papan di halaman
    { at: 'nyolong', loc: 'rumah', light: 'night', cam: CBRD, world: RLIT, props: [papanNyolong], cast: {} },
    // 14. paginya: warung, dompet kosong
    { at: 's14', loc: 'warung', light: 'day', cam: { type: 'two', on: ['bimo', 'ningsih'], move: 'creep' }, world: { warung: 0.6 },
      cast: { bimo: bimo('warung.buyer', { hold: 'phone', look: [0, -0.5] }), ningsih: { at: 'warung.counter', expr: 'smile' } },
      fx: [pop('DOMPET: Rp0', CUE.s14 + 26, [1.9, 1.6, -16.0], { color: '#ff3b30', size: 150, scale: 0.26, dur: 44 })] },
    // 15. habis buat mentraktir tuyul gorengan
    { at: 's15', loc: 'warung', light: 'day', cam: C15, world: { warung: 0.6 },
      cast: { bimo: bimo('warung.buyer', { ry: -0.5, expr: 'flat', look: [0.5, -0.3] }), ningsih: { at: 'warung.counter', expr: 'smile' },
        ucil: ucil(UCIL_W, { ry: toward(UCIL_W, [-0.6, 0, -14.2]), expr: 'grin', hold: 'gorengan' }) },
      fx: [pop('NYAM!', CUE.gorengan + 4, 'ucil', { color: '#ffe81a', size: 200, dy: 0.28, scale: 0.15, dur: 36 })] },
    // 16. loop: koin jatuh lagi di gang
    coldOpen('s16'),
    coinClose('koin2'),
    // 17. pungut atau pura-pura? Bimo & Ucil menatap kamera
    { at: 's17', loc: 'gang', light: 'night', cam: C17, world: { lampOff: 0 },
      cast: { bimo: bimo([0.15, 0, -9.0], { ry: 0, expr: 'grin', R: 'coin' }), ucil: ucil([0.7, 0, -9.05], { ry: -0.15, expr: 'grin', act: [{ type: 'jump', at: CUE.atau + 4 }] }) } },
    // 18. CTA: pos ronda, Bimo melambai, Ucil tersenyum
    { at: 's18', loc: 'pos', light: 'night', cam: free([2.8, 1.4, -5.1], [-1.3, 0.8, -4.6], 48, 'static'), world: { lampOff: 3 },
      cast: { bimo: bimo('pos.front1', { ry: E, expr: 'smile', R: 'up', act: [{ type: 'turn', at: CUE.s18 + 2, to: 'cam' }] }),
        ucil: ucil('pos.front2', { ry: 1.6, expr: 'smile' }) } },
  ],
};
