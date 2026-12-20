// Kampung Ngeri ep21 — Jangan Bilang Dingin di Pos Ronda (Banas jadi penghangat, Bimo gosong)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });

// pos ronda: Bimo duduk sendirian di bale2 menghadap +x
const DW = { hut: 0.22 };   // pos gelap: lampu pos redup supaya cahaya merah menonjol
const DM = { hemi: 0.38, sunI: 0.18, gain: '#aea6c8', vig: 0.55 };   // gelapkan pos (lightMod)
const bimo = (o = {}) => ({ at: 'pos.bale2', pose: 'sit', expr: 'flat', L: 'lap', R: 'lap', ...o });
// Banas sebelum twist: gumpalan cahaya merah tanpa wajah (redGlow) tepat di belakang bale
const BB = [-3.2, 0.2, -4.72];
const ember = (at, o = {}) => ({ at, ry: E, expr: 'flat', redGlow: true, scale: 0.85, glow: [2.6, 4.5], ...o });
const banas = (at, o = {}) => ({ at, ry: E, expr: 'smile', ...o });
// setelah twist: Banas melayang di depan-kanan Bimo, saling berhadapan
const BN = [-1.72, 0.42, -4.4], BSEAT = [-2.36, 0.49, -5.0];
const RY_B = toward(BSEAT, BN), RY_N = toward(BN, BSEAT);
const bimoT = (o = {}) => bimo({ ry: RY_B, ...o });
// Bimo menoleh ke belakang (badan menyamping ke +z, kepala berpaling ke belakang)
const LOOKBACK = { ry: 0.05, headTurn: -0.75 };

// cold open / loop: pos gelap & kosong, cahaya merah berpendar di belakang bale
const COLD = free([0.3, 1.0, -5.7], [-2.9, 0.8, -4.85], 42, 'creep');
const COLD2 = free([-0.75, 1.05, -4.25], [-3.1, 0.85, -4.8], 40, 'push');
const tes = (at, p, o = {}) => pop('tes…', at, p, { color: '#cfe8ff', size: 200, scale: 0.16, dur: 26, ...o });

// papan aturan Pak Wiryo di tiang depan-kiri pos ronda (objek "board_rule")
const BOARD_AT = [-2.102, 1.55, -3.78];
const papan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'TENGAH MALAM', f: 'bold 54px sans-serif' }, { t: 'DILARANG', f: 'bold 54px sans-serif' },
  { t: 'BILANG', f: 'bold 60px sans-serif', c: '#b01818' }, { t: 'DINGIN!', f: 'bold 60px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };

const TAN = '#8a5434', TAN2 = '#c48c64';   // kulit gosong (pagi) & masih sedikit gosong (malam berikutnya)
const CTA = free([2.9, 1.5, -4.7], [-1.3, 0.9, -4.75], 54, 'static');

export const EP = {
  title: 'Jangan Bilang Dingin di Pos Ronda',
  shots: [
    // 1. cold open: pos ronda gelap, kosong; cahaya merah samar di belakang bale
    { at: 's1', loc: 'pos', light: 'dark', world: DW, lightMod: DM, cam: COLD, cast: { banas: ember(BB, { scale: 0.7, glow: [2.0, 4] }) } },
    { at: 'jangan', loc: 'pos', light: 'dark', world: DW, lightMod: DM, cam: COLD2, cast: { banas: ember(BB, { scale: 0.7, glow: [2.2, 4] }) } },
    // 2. papan pantangan
    { at: 's2', loc: 'pos', light: 'night', cam: { type: 'insert', on: 'board_rule', move: 'push' }, props: [papan], cast: {} },
    // ditemukan gosong: sudut rendah ke celah bale, bara merah berdenyut
    { at: 'gosong1', loc: 'pos', light: 'dark', world: DW, lightMod: DM, cam: free([-1.45, 0.78, -5.9], [-3.15, 0.75, -4.75], 44, 'push'),
      cast: { banas: ember(BB, { scale: 0.8, glow: [2.6, 4.5] }) } },
    // 3. malam itu, hujan baru reda: Bimo duduk sendirian di bale
    { at: 's3', loc: 'pos', light: 'night', cam: { type: 'wide', move: 'creep' }, cast: { bimo: bimo() },
      fx: [tes(CUE.s3 + 30, [-1.7, 1.45, -4.65]), tes(CUE.s3 + 70, [-1.7, 1.45, -5.35])] },
    { at: 's3b', loc: 'pos', light: 'night', cam: { type: 'medium', on: 'bimo', side: 'left', move: 'push' }, cast: { bimo: bimo() } },
    // 4. ia menggigil: memeluk badan sendiri
    { at: 's4', loc: 'pos', light: 'night', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.2, move: 'push' },
      cast: { bimo: bimo({ expr: 'shock', L: 'front', R: 'front', act: [{ type: 'tilt', at: CUE.s4 + 4, deg: -4, dur: 20 }] }) } },
    // ...lalu berbisik "Dingin…"
    { at: 'dingin2', loc: 'pos', light: 'night', cam: { type: 'mcu', on: 'bimo', side: 'right', move: 'push' },
      cast: { bimo: bimo({ expr: 'shock', L: 'front', R: 'front' }) },
      fx: [pop('Dingin…', CUE.dingin2 + 2, 'bimo', { color: '#cfe8ff', size: 200, dy: 0.3, scale: 0.24, dur: 40 })] },
    // 5. dari ujung gang terdengar api berderak: kerlip merah jauh di ujung gang
    { at: 's5', loc: 'gang', light: 'dark', world: { lampOff: 6 }, cam: free([0.35, 1.35, -3.0], [0.25, 0.95, -20], 40, 'creep'),
      cast: { banas: ember([0.3, 0.45, -18], { scale: 0.75, glow: [3.0, 6] }) },
      fx: [pop('kretek…', CUE.api + 2, [0.25, 1.55, -12], { color: '#ff8a4a', size: 200, scale: 0.55, dur: 34 })] },
    // 6. udara mendadak hangat: Bimo berhenti menggigil, melirik curiga
    { at: 's6', loc: 'pos', light: 'night', world: { hut: 0.6 }, cam: { type: 'cu', on: 'bimo', side: 'front', move: 'push' },
      cast: { bimo: bimo({ look: [0.55, 0] }), banas: ember(BB, { scale: 0.7, glow: [1.4, 3.5] }) } },
    // 7. bau sangit merayap
    { at: 's7', loc: 'pos', light: 'dark', world: DW, lightMod: DM, cam: { type: 'medium', on: 'bimo', side: 'left', move: 'push' },
      cast: { bimo: bimo({ expr: 'shock', look: [-0.4, 0.1] }), banas: ember(BB, { scale: 0.75, glow: [2.0, 4] }) } },
    // 8. bayangan Bimo memanjang: shot samping, cahaya merah dari belakang bale
    { at: 's8', loc: 'pos', light: 'dark', world: DW, lightMod: DM, cam: free([-0.98, 1.3, -6.16], [-2.7, 1.0, -4.9], 40, 'creep'),
      cast: { bimo: bimo({ expr: 'flat' }), banas: ember(BB, { scale: 0.85, glow: [3.0, 5] }) } },
    // 9. ada cahaya merah, tepat di belakangnya
    { at: 's9', loc: 'pos', light: 'dark', world: DW, lightMod: DM, cam: free([-0.45, 1.2, -4.95], [-2.6, 1.1, -4.9], 40, 'push'),
      cast: { bimo: bimo({ expr: 'flat' }), banas: ember(BB, { glow: [3.4, 5] }) } },
    { at: 'tepat', loc: 'pos', light: 'dark', world: DW, lightMod: DM, cam: free([-1.15, 1.2, -4.95], [-2.7, 1.12, -4.88], 40, 'push'),
      cast: { bimo: bimo({ expr: 'flat' }), banas: ember(BB, { glow: [4.2, 5], grow: { at: CUE.tepat + 10, to: 1.0, dur: 30 } }) } },
    // 10. makin dekat, makin panas: wajah Bimo, cahaya merah memenuhi tepi frame
    { at: 's10', loc: 'pos', light: 'dark', world: DW, lightMod: DM, cam: { type: 'cu', on: 'bimo', side: 'front', loose: 0.9, move: 'push' },
      cast: { bimo: bimo({ expr: 'shock' }), banas: ember([-3.0, 0.25, -4.75], { scale: 1.0, glow: [5, 5.5] }) },
      fx: [pop('PANAS…', CUE.panas + 2, 'bimo', { color: '#ff7a3a', size: 200, dy: 0.3, dz: 0.2, scale: 0.2, dur: 26 })] },
    // 11. Bimo menoleh pelan ke belakang
    { at: 's11', loc: 'pos', light: 'dark', world: DW, lightMod: DM, cam: free([-0.28, 1.2, -3.8], [-2.65, 1.05, -4.85], 40, 'push'),
      cast: { bimo: bimo({ expr: 'shock', act: [{ type: 'turn', at: CUE.s11 + 4, to: 0.3 }] }), banas: ember([-3.0, 0.25, -4.72], { scale: 1.1, glow: [6, 6] }) } },
    // 12. TWIST: ternyata itu Banas — kecil seperti lilin, malu-malu
    { at: 's12', loc: 'pos', light: 'night', flash: true, cam: free([-1.0, 1.3, -4.05], [-3.0, 1.0, -4.72], 40, 'creep'),
      cast: { bimo: bimo({ expr: 'shock', ...LOOKBACK }), banas: banas([-3.0, 0.25, -4.72], { scale: 0.7, headTilt: 0.2, glow: [2.4, 4.5] }) } },
    { at: 'banas', loc: 'pos', light: 'night', cam: free([-1.85, 1.05, -4.25], [-3.0, 0.78, -4.72], 40, 'push') },
    // 13. "Mas kedinginan? Aku hangatkan, ya." — Banas melayang ke depan Bimo
    { at: 's13', loc: 'pos', light: 'night', cam: { type: 'two', on: ['bimo', 'banas'], move: 'creep' },
      cast: { bimo: bimoT({ expr: 'shock' }), banas: banas(BN, { ry: RY_N, scale: 0.7, headTilt: 0.2, glow: [2.4, 4.5], enter: { from: [-2.95, 0.9, -4.6], by: 'float', face: false, dur: 34 } }) } },
    { at: 'aku', loc: 'pos', light: 'night', cam: free([-1.72, 0.9, -6.2], [-1.75, 0.92, -4.4], 46, 'static'),
      cast: { bimo: bimoT({ expr: 'flat' }), banas: banas(BN, { ry: RY_N, scale: 0.7, headTilt: -0.15, glow: [2.6, 4.5] }) },
      fx: [pop('HANGAT~', CUE.aku + 10, [-1.6, 1.0, -5.2], { color: '#ffb43a', size: 150, scale: 0.17, dur: 40 })] },
    // 14. "Wah, hangat. Makasih." — Bimo menghangatkan tangan seperti di api unggun
    { at: 's14', loc: 'pos', light: 'night', cam: free([-0.4, 1.25, -5.3], [-2.3, 1.05, -4.95], 40, 'push'),
      cast: { bimo: bimoT({ expr: 'smile', L: 'reach', R: 'reach' }), banas: banas(BN, { ry: RY_N, scale: 0.7, headTilt: 0.2, glow: [2.8, 4.5] }) },
      fx: [pop('Makasih~', CUE.makasih + 2, 'bimo', { color: '#ffffff', size: 200, dy: 0.2, scale: 0.2, dur: 30 })] },
    // 15. Banas tersipu, apinya membesar
    { at: 's15', loc: 'pos', light: 'night', cam: { type: 'cu', on: 'banas', side: 'left', loose: 1.4, move: 'pull' },
      cast: { bimo: bimoT({ expr: 'smile', L: 'reach', R: 'reach' }), banas: banas(BN, { ry: RY_N, expr: 'grin', scale: 0.7, headTilt: 0.25, glow: [2.8, 4.5], grow: { at: CUE.besar1 + 2, to: 0.95, dur: 18 } }) },
      fx: [pop('MALU!', CUE.s15 + 14, 'banas', { color: '#ff8ab0', size: 200, dy: 0.4, scale: 0.22, dur: 28 })] },
    // 16. Bimo memuji lagi, apinya makin besar
    { at: 's16', loc: 'pos', light: 'night', cam: free([-2.91, 1.3, -6.5], [-2.1, 1.1, -4.75], 40, 'pull'),
      cast: { bimo: bimoT({ expr: 'grin', L: 'lap', R: 'up' }), banas: banas(BN, { ry: RY_N, expr: 'grin', scale: 0.95, headTilt: 0.25, glow: [3.6, 6], grow: { at: CUE.besar2 + 2, to: 1.3, dur: 22 } }) },
      fx: [pop('MANTAP!', CUE.s16 + 6, [-2.5, 1.3, -5.5], { color: '#ffe81a', size: 170, scale: 0.15, dur: 26 }),
           pop('MALU BANGET!', CUE.besar2 + 8, [-2.45, 1.12, -5.7], { color: '#ff8ab0', size: 110, scale: 0.17, dur: 34 })] },
    // 17. sampai subuh: api Banas besar menerangi pos, langit makin terang
    { at: 's17', loc: 'pos', light: 'dusk', cam: { type: 'wide', move: 'pull' },
      cast: { bimo: bimo({ expr: 'grin', L: 'reach', R: 'reach' }), banas: banas([-3.1, 0.2, -4.3], { expr: 'grin', scale: 1.4, headTilt: 0.25, glow: [5, 8] }) },
      fx: [pop('01.00', CUE.s17 + 2, [-2.0, 1.55, -5.35], { color: '#ffffff', size: 220, scale: 0.32, dur: 14 }),
           pop('03.00', CUE.s17 + 16, [-2.0, 1.55, -5.35], { color: '#ffffff', size: 220, scale: 0.32, dur: 14 }),
           pop('05.00', CUE.s17 + 30, [-2.0, 1.55, -5.35], { color: '#ffe81a', size: 220, scale: 0.32, dur: 16 })] },
    // 18. paginya Bimo memang gosong; Pak Wiryo melongo
    { at: 's18', loc: 'pos', light: 'day', cam: { type: 'two', on: ['bimo', 'wiryo'], move: 'creep' },
      cast: { bimo: { at: 'pos.front2', ry: E - 0.25, expr: 'smile', tan: TAN }, wiryo: { at: 'pos.front3', ry: E + 0.6, expr: 'shock' } },
      fx: [pop('💨', CUE.s18 + 6, 'bimo', { size: 200, dy: 0.26, scale: 0.17, dur: 40 }),
           pop('GOSONG', CUE.gosong2 + 8, [-0.9, 0.45, -4.6], { color: '#ffb43a', size: 200, scale: 0.24, dur: 30 })] },
    // kayak habis liburan ke pantai
    { at: 'pantai', loc: 'pos', light: 'day', cam: { type: 'mcu', on: 'bimo', side: 'front', move: 'push' },
      cast: { bimo: { at: 'pos.front2', ry: E - 0.25, expr: 'grin', tan: TAN, R: 'up' }, wiryo: { at: 'pos.front3', ry: E + 0.6, expr: 'shock' } },
      fx: [pop('🏖️', CUE.pantai + 8, 'bimo', { size: 220, dy: -0.4, dz: 0.3, scale: 0.2, dur: 40 })] },
    // 19. loop: malam ini, hujan lagi — cahaya merah di belakang bale
    { at: 's19', loc: 'pos', light: 'dark', world: DW, lightMod: DM, cam: COLD, cast: { banas: ember(BB, { scale: 0.7, glow: [2.2, 4] }) },
      fx: [tes(CUE.s19 + 14, [-1.4, 1.05, -5.0]), tes(CUE.s19 + 40, [-1.2, 1.05, -5.45])] },
    // 20. kamu bilang dingin, atau diam saja? — Bimo menahan mulut, Banas menatap kamera penuh harap
    { at: 's20', loc: 'pos', light: 'night', cam: { type: 'wide', move: 'push' },
      cast: { bimo: bimo({ expr: 'flat', tan: TAN2, L: 'front', R: 'front' }), banas: banas([-3.1, 0.25, -4.4], { scale: 0.75, headTilt: 0.2, glow: [2.6, 4.5] }) } },
    // 21. CTA: Bimo melambai, Banas tersenyum malu-malu ke kamera
    { at: 's21', loc: 'pos', light: 'night', cam: CTA,
      cast: { bimo: { at: 'pos.front1', ry: E, expr: 'smile', tan: TAN2, R: 'up' }, banas: banas([-3.1, 0.25, -4.75], { scale: 0.8, headTilt: 0.2, glow: [2.8, 4.5], grow: { at: CUE.besok, to: 1.0, dur: 16 } }) } },
  ],
};
