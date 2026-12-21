// Kampung Ngeri ep22 — Bisikan dari Balik Beringin (Poci minta digaruk punggungnya)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });

// Pak Wiryo ronda: pemukul di tangan kanan, HP menyala sebagai senter di tangan kiri (opsi torch)
const wir = (at, o = {}) => ({ at, ry: PI, expr: 'flat', hold: 'stick_low', L: 'phone', torch: true, ...o });
// Poci sebelum twist: hanya kain putih yang membelakangi kamera / siluet (wajah tidak terlihat)
const PT = [0.86, 0, -49.45];                                  // di balik batang beringin
const kain = (o = {}) => ({ at: PT, ry: 2.6, act: [{ type: 'sway', at: 0, deg: 7, amp: 0.07, period: 64 }], ...o });
const sil = (at, o = {}) => ({ at, ry: 0, scale: 0.98, shade: '#8b90a8', act: [{ type: 'sway', at: 0, deg: 2.5, period: 70 }], ...o });
const poci = (at, o = {}) => ({ at, expr: 'memelas', ...o });
const bisik = (text, at, p, o = {}) => pop(text, at, p, { color: '#cdd6f0', size: 200, scale: 0.3, dur: 34, ...o });

const COLD = free([-0.45, 1.1, -45.4], [0.62, 1.2, -49.4], 42, 'creep');
const COLD2 = free([-0.35, 1.0, -46.8], [0.7, 0.85, -49.45], 38, 'push');
const cold = (at, o = {}) => ({ at, loc: 'beringin', light: 'dark', cam: COLD, world: { sway: 0.7 }, cast: { poci: kain() }, ...o });
const MIST = (at, o = {}) => ({ type: 'mist', at, ...o });

// papan aturan di tiang depan-kiri pos ronda (objek "board_rule")
const BOARD_AT = [-2.102, 1.55, -3.78];
const papan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'ADA BISIKAN', f: 'bold 58px sans-serif' }, { t: 'DI BERINGIN?', f: 'bold 58px sans-serif' },
  { t: 'JANGAN', f: 'bold 62px sans-serif', c: '#b01818' }, { t: 'DIDEKATI!', f: 'bold 62px sans-serif', c: '#b01818' }] };

const GP = [-0.1, 0, -31.8];                                     // ujung gang: tempat Pak Wiryo berhenti
const WB = [-0.15, 0, -45.8];                                   // Pak Wiryo di depan beringin, menghadap pohon
const PB = [0.32, 0, -45.05];                                   // Poci tepat di belakangnya
// setelah twist: keduanya berhadapan, lalu Pak Wiryo di belakang Poci
const PW = [0.55, 0, -46.0], WW = [-0.45, 0, -46.0];
const RP = toward(PW, WW) + 0.75, RW = toward(WW, PW) - 0.65;
const PG = [0.42, 0, -46.0], WG = [-0.5, 0, -46.0];             // garuk: Poci membelakangi Pak Wiryo (menghadap +x)

export const EP = {
  title: 'Bisikan dari Balik Beringin',
  shots: [
    // 1. cold open: kain putih bergoyang di balik batang beringin
    cold('s1'),
    { ...cold('jangan'), cam: COLD2 },
    // 2. papan pantangan
    { at: 's2', loc: 'pos', light: 'night', cam: { type: 'insert', on: 'board_rule', move: 'push' }, props: [papan], cast: {} },
    // namanya dipanggil setiap malam: beringin dari sudut rendah, daun bergerak sendiri
    { at: 'dipanggil', loc: 'beringin', light: 'dark', world: { sway: 1 }, cam: free([0.9, 0.55, -43.2], [-0.1, 2.9, -49], 54, 'push'), cast: {},
      fx: [MIST([0, 0.0, -46.2], { spread: 5, w: 0.6, alpha: 0.8 })] },
    // 3. Pak Wiryo keliling ronda sendirian
    { at: 's3', loc: 'gang', light: 'night', cam: free([0.6, 1.35, -5.4], [0.0, 1.05, -12.5], 40, 'creep'),
      cast: { wiryo: wir([0.05, 0, -8.4], { ry: 0, enter: { from: [-0.1, 0, -13], by: 'walk', until: CUE.keliling + 30 } }) } },
    { at: 'keliling', loc: 'gang', light: 'night', cam: free([-0.45, 1.5, -4.0], [0.05, 1.0, -10.5], 42, 'creep'), world: { lampOff: 2 },
      cast: { wiryo: wir([0.1, 0, -10.6], { enter: { from: [0.0, 0, -7.6], by: 'walk', until: CUE.s4 } }) } },
    // 4. dari arah lapangan yang gelap terdengar bisikan
    { at: 's4', loc: 'gang', light: 'dark', world: { lampOff: 4 }, cam: free([0.5, 1.5, -27.4], [0.05, 1.25, -36], 44, 'creep'),
      cast: { wiryo: wir(GP, { enter: { from: [-0.05, 0, -30.4], by: 'walk', dur: 66 } }) } },
    { at: CUE.tolong1 - 8, loc: 'gang', light: 'dark', world: { lampOff: 4 }, cam: { type: 'medium', on: 'wiryo', side: 'left', loose: 1.15, move: 'push' },
      cast: { wiryo: wir(GP, { headTurn: 0.25, look: [1.2, 0] }) },
      fx: [bisik('tolong…', CUE.tolong1 + 2, 'wiryo', { dx: 0.0, dy: 0.3, dz: 0.6, scale: 0.26, dur: 44 })] },
    // 5. Pak Wiryo berhenti: CU membeku, mata melirik
    { at: 's5', loc: 'gang', light: 'dark', world: { lampOff: 4 }, cam: { type: 'cu', on: 'wiryo', side: 'front', loose: 1.2, move: 'push' },
      cast: { wiryo: wir(GP, { look: [1.8, 0] }) } },
    // 6. cahaya ponselnya berkedip
    { at: 's6', loc: 'gang', light: 'dark', world: { lampOff: 5 }, lightMod: { hemi: 0.35, sunI: 0.2, vig: 0.55 }, cam: free([0.42, 1.08, -33.25], [-0.06, 0.96, -31.95], 42, 'push'),
      cast: { wiryo: wir(GP, { hold: undefined, R: 'hang', look: [0, -0.8], torch: { flicker: [CUE.s6 + 8, 'kedip', CUE.kedip + 20] } }) } },
    // 7. bau tanah kuburan: kabut merayap
    { at: 's7', loc: 'gang', light: 'dark', world: { lampOff: 5 }, cam: { type: 'mcu', on: 'wiryo', side: 'right', loose: 1.25, move: 'push' },
      cast: { wiryo: wir(GP, { hold: undefined, R: 'hidung', expr: 'shock', look: [-1.2, 0] }) },
      fx: [MIST([-0.2, 0.35, -31.75], { spread: 1.6, w: 0.32, alpha: 0.55 }), MIST([-0.2, 0.3, -30.6], { spread: 2.4, w: 0.5, alpha: 0.7, drift: 0.006 })] },
    // 8. di balik beringin, ada kain putih bergoyang
    { at: 's8', loc: 'beringin', light: 'dark', world: { sway: 0.7 }, cam: free([0.1, 1.55, -40.0], [0.3, 1.3, -48.5], 44, 'creep'),
      cast: { wiryo: wir([-0.1, 0, -43.9], { enter: { from: [-0.08, 0, -43.0], by: 'walk', dur: 34 } }), poci: kain() },
      fx: [MIST([0, 0.0, -45.6], { spread: 5, w: 0.45, alpha: 0.8 })] },
    { at: 'kain', loc: 'beringin', light: 'dark', world: { sway: 0.7 }, cam: free([-0.3, 0.95, -47.1], [0.74, 0.75, -49.45], 38, 'push'), cast: { poci: kain() } },
    // 9. bisikan itu terdengar lagi, tepat di belakangnya
    { at: 's9', loc: 'beringin', light: 'dark', cam: free([-0.75, 1.2, -48.0], [0.02, 0.98, -45.6], 40, 'creep'),
      cast: { wiryo: wir(WB, { look: [0, 0] }), poci: sil([1.75, 0, -42.6]) } },
    { at: 'tepat', loc: 'beringin', light: 'dark', cam: free([-0.55, 1.15, -47.5], [0.04, 0.98, -45.5], 38, 'push'),
      cast: { wiryo: wir(WB, { expr: 'shock', look: [1.7, 0] }), poci: sil(PB) } },
    // 10. "Tolong… lepaskan…"
    { at: 's10', loc: 'beringin', light: 'dark', cam: { type: 'cu', on: 'wiryo', side: 'front', loose: 1.15, move: 'push' },
      cast: { wiryo: wir(WB, { expr: 'shock', hold: undefined, R: 'hang', look: [1.7, 0] }), poci: sil([0.18, 0, -45.1]) },
      fx: [bisik('lepaskan…', CUE.lepas + 2, 'wiryo', { size: 150, dy: 0.24, dz: 0.2, scale: 0.2, dur: 40 })] },
    // 11. Pak Wiryo menoleh
    { at: 's11', loc: 'beringin', light: 'dark', lightMod: { hemi: 0.3, sunI: 0.15, vig: 0.7 }, world: { field: 0.35 }, cam: free([-0.95, 1.2, -46.9], [0.05, 1.0, -45.45], 42, 'push'),
      cast: { wiryo: wir(WB, { expr: 'shock', torch: { flicker: ['s11'], off: CUE.s11 + 20 }, act: [{ type: 'turn', at: CUE.s11 + 4, to: 0.45 }] }), poci: sil(PB) } },
    // 12. TWIST: ternyata, itu Poci
    { at: 's12', loc: 'beringin', light: 'night', flash: true, cam: { type: 'two', on: ['wiryo', 'poci'], move: 'creep' },
      cast: { wiryo: wir(WW, { ry: RW, expr: 'shock' }), poci: poci(PW, { ry: RP }) } },
    { at: 'poci', loc: 'beringin', light: 'night', cam: { type: 'medium', on: 'poci', side: 'front', move: 'push' }, cast: { poci: poci(PW, { ry: RP }) } },
    // wajahnya memelas
    { at: 's13', loc: 'beringin', light: 'night', cam: { type: 'cu', on: 'poci', side: 'front', loose: 1.35, move: 'push' }, inherit: true,
      cast: { wiryo: null, poci: poci(PW, { ry: RP, look: [0, 0.8], act: [{ type: 'tilt', at: CUE.s13, deg: 10, dur: 16 }] }) },
      fx: [pop('🥺', CUE.s13 + 8, 'poci', { size: 420, dy: 0.24, scale: 0.17, dur: 30 })] },
    // 13. "Pak, punggungku gatal. Tanganku terikat."
    { at: 's14', loc: 'beringin', light: 'night', cam: { type: 'two', on: ['wiryo', 'poci'], move: 'creep', loose: 1.05 },
      cast: { wiryo: wir(WW, { ry: RW, expr: 'shock' }), poci: poci(PW, { ry: RP, act: [{ type: 'sway', at: CUE.gatal1 - 6, deg: 9, amp: 0.05, period: 16 }] }) },
      fx: [pop('GATAL!', CUE.gatal1 + 10, 'poci', { size: 220, dy: 0.38, scale: 0.24, dur: 30 })] },
    { at: 'terikat', loc: 'beringin', light: 'night', cam: { type: 'medium', on: 'poci', side: 'right', move: 'push', loose: 1.05 },
      cast: { poci: poci(PW, { ry: RP, look: [0, -0.4], act: [{ type: 'sway', at: 'terikat', deg: 6, amp: 0.03, period: 18 }] }) },
      fx: [pop('TANGAN:\nTERIKAT', CUE.terikat + 6, 'poci', { size: 170, dy: 0.34, scale: 0.26, dur: 40 })] },
    // 14. Pak Wiryo menggaruknya pakai pemukul ronda
    { at: 's15', loc: 'beringin', light: 'night', cam: free([0.3, 1.1, -42.1], [0.0, 0.88, -46.0], 40, 'push'),
      cast: { wiryo: { at: WG, ry: E, expr: 'flat', hold: 'garuk', garuk: { period: 15 } }, poci: poci(PG, { ry: E - 0.45, expr: 'smile' }) },
      fx: [pop('srek\nsrek', CUE.s15 + 14, [0.05, 1.3, -45.8], { color: '#ffffff', size: 190, scale: 0.2, dur: 48 })] },
    // 15. "Kiri dikit. Nah, situ."
    { at: 's16', loc: 'beringin', light: 'night', cam: free([2.5, 1.15, -44.85], [0.25, 0.88, -46.08], 42, 'creep'),
      cast: { wiryo: { at: WG, ry: E, expr: 'flat', hold: 'garuk', garuk: { period: 15 } }, poci: poci(PG, { ry: E - 0.6, expr: 'smile', act: [{ type: 'tilt', at: CUE.s16, deg: -5, dur: 14 }] }) },
      fx: [pop('KIRI DIKIT', CUE.s16 + 3, 'poci', { size: 170, dy: 0.3, scale: 0.2, dur: 22 })] },
    { at: 'nah', loc: 'beringin', light: 'night', cam: free([1.98, 1.02, -45.45], [0.38, 0.92, -46.0], 42, 'creep'),
      cast: { wiryo: { at: WG, ry: E, expr: 'flat', hold: 'garuk', garuk: { period: 12 } }, poci: poci(PG, { ry: E - 0.6, expr: 'sleep', act: [{ type: 'sway', at: 'nah', deg: 4, period: 12 }] }) },
      fx: [pop('NAH!', CUE.nah + 1, 'poci', { size: 300, dy: 0.3, scale: 0.15, dur: 26 })] },
    // 16. Poci lega
    { at: 's17', loc: 'beringin', light: 'night', cam: free([0.25, 1.1, -42.1], [-0.02, 0.9, -46.0], 40, 'static'),
      cast: { wiryo: { at: WG, ry: 0.55, expr: 'smile', hold: 'stick_low', act: [{ type: 'sway', at: 's17', deg: 2, period: 50 }] }, poci: poci(PG, { ry: 0.1, expr: 'grin', act: [{ type: 'jump', at: CUE.s17 + 6 }, { type: 'sway', at: CUE.s17 + 16, deg: 5, amp: 0.02, period: 28 }] }) },
      fx: [pop('😌', CUE.s17 + 5, 'poci', { size: 420, dy: 0.34, scale: 0.22, dur: 30 })] },
    // 17. sejak itu, setiap malam: Pak Wiryo di pos ronda
    { at: 's18', loc: 'pos', light: 'night', cam: { type: 'wide', move: 'push' }, cast: { wiryo: { at: 'pos.bale2', pose: 'sit', expr: 'flat', L: 'lap', R: 'lap', act: [{ type: 'lean', at: CUE.s18 + 8, deg: 9, dur: 34 }, { type: 'sway', at: 's18', deg: 2.5, period: 56 }] } },
      fx: [pop('TIAP MALAM', CUE.s18 + 26, [-1.9, 1.2, -5.05], { color: '#ffffff', size: 150, scale: 0.36, dur: 30 })] },
    // ...dari balik beringin terdengar: Poci mengintip penuh harap
    { at: 'dari2', loc: 'beringin', light: 'night', world: { sway: 0.3 }, cam: free([-0.5, 1.1, -46.4], [0.72, 0.92, -49.4], 40, 'push'),
      cast: { poci: poci([0.86, 0, -49.35], { ry: -0.35, act: [{ type: 'tilt', at: CUE.dari2 + 6, deg: -12, dur: 20 }] }) } },
    // "Pak Wiryooo… gatal lagi…"
    { at: 'pakwir', loc: 'pos', light: 'night', cam: { type: 'mcu', on: 'wiryo', side: 'left', loose: 1.25, move: 'push' },
      cast: { wiryo: { at: 'pos.bale2', pose: 'sit', expr: 'flat', L: 'lap', R: 'lap', look: [0.2, 0.9], act: [{ type: 'lean', at: CUE.gatal2, deg: 10, dur: 40 }, { type: 'sway', at: 'pakwir', deg: 3, period: 54 }] } },
      fx: [pop('Pak Wiryooo…', CUE.pakwir + 2, 'wiryo', { color: '#cdd6f0', size: 130, dy: 0.3, scale: 0.24, dur: 34 }), pop('gatal lagi…', CUE.gatal2 + 2, 'wiryo', { color: '#cdd6f0', size: 150, dy: 0.3, scale: 0.24, dur: 40 })] },
    // 18. loop: malam ini, bisikan itu datang lagi
    cold('s19', { fx: [bisik('tolong…', CUE.lagi, [-0.35, 1.9, -47.4], { scale: 0.4, dur: 40 })] }),
    // 19. kamu dekati, atau pura-pura tidak dengar?
    { at: 's20', loc: 'beringin', light: 'night', cam: free([-0.35, 1.35, -40.9], [0.25, 1.15, -48], 42, 'push'),
      cast: { wiryo: wir([-0.45, 0, -43.7], { torch: false, hold: 'stick', act: [{ type: 'turn', at: CUE.s20 + 8, to: 'cam' }] }), poci: poci([0.95, 0, -48.6], { ry: -0.2, expr: 'smile', act: [{ type: 'sway', at: 'atau', deg: 7, period: 30 }] }) } },
    // 20. CTA: pos ronda, Pak Wiryo melambai, Poci bergoyang senang
    { at: 's21', loc: 'pos', light: 'night', cam: free([2.9, 1.5, -4.7], [-1.3, 0.9, -4.75], 54, 'static'),
      cast: { wiryo: { at: [-1.2, 0, -4.35], ry: E, expr: 'smile', R: 'up' }, poci: poci([-1.2, 0, -5.25], { ry: E, expr: 'grin', act: [{ type: 'sway', at: 's21', deg: 6, amp: 0.03, period: 30 }, { type: 'jump', at: 'besok' }] }) } },
  ],
};
