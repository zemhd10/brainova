// Kampung Ngeri ep25 — Pak Wiryo Datang Dua Kali (Gendu menyamar jadi Pak Wiryo untuk merekrut Bimo jaga beringin)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });
const MIST = (at, o = {}) => ({ type: 'mist', at, ...o });

// ---- "Pak Wiryo kedua" sebelum twist = model Pak Wiryo jadi siluet gelap (wajah tidak terlihat) ----
const SHADE = '#14121c';
const sil = (at, o = {}) => ({ at, ry: PI, expr: 'flat', shade: SHADE, ...o });
// cold open: siluet berdiri diam di gang gelap, membelakangi kamera, lampu jauh di belakangnya menyala (siluet kontras)
const SP = [0.25, 0, -15.6];
const GD = { lampOff: 2 };
const cold = (at, o = {}) => ({ at, loc: 'gang', light: 'dark', world: GD, cam: free([0.55, 1.3, -9.4], [0.25, 1.05, -15.6], 40, 'creep'),
  cast: { wiryo: sil(SP) }, fx: [MIST([0.25, 0.0, -16.2], { spread: 3, w: 0.5, alpha: 0.5 })], ...o });
const cold2 = (at, o = {}) => ({ ...cold(at), cam: free([0.48, 1.18, -12.4], [0.25, 1.02, -15.6], 38, 'push'), ...o });

// ---- papan pantangan di tiang pos ronda (objek "board_rule") ----
const BOARD_AT = [-2.102, 1.55, -3.78];
const papan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'PAK WIRYO', f: 'bold 54px sans-serif' }, { t: 'DATANG 2X?', f: 'bold 54px sans-serif' },
  { t: 'JANGAN', f: 'bold 62px sans-serif', c: '#b01818' }, { t: 'IKUT!', f: 'bold 62px sans-serif', c: '#b01818' }] };

// ---- pos ronda ----
const bimoSit = (o = {}) => ({ at: 'pos.bale2', pose: 'sit', expr: 'flat', L: 'lap', hold: 'phone', ...o });
const POSW = { type: 'wide', move: 'creep' };

// ---- gang: Bimo berjalan dengan senter HP ----
const bimoWalk = (at, o = {}) => ({ at, ry: PI, expr: 'flat', L: 'phone', torch: true, ...o });

// ---- beringin ----
const BU = [0.7, 0, -47.6];                   // siluet/Gendu di bawah beringin
const BA = [-0.45, 0, -42.6];                 // Bimo berhenti
const RY_BU = toward(BU, BA);                 // menghadap Bimo
const GW = [0.55, 0, -46.3], BW = [-0.45, 0, -45.6];   // setelah twist: Gendu & Bimo berhadapan
const RG = toward(GW, BW) + 0.6, RB = toward(BW, GW) - 0.6;

export const EP = {
  title: 'Pak Wiryo Datang Dua Kali',
  shots: [
    // 1. cold open: siluet Pak Wiryo diam di gang gelap
    cold('s1'),
    cold2('jangan'),
    // 2. papan pantangan
    { at: 's2', loc: 'pos', light: 'dark', cam: { type: 'insert', on: 'board_rule', move: 'push' }, props: [papan], cast: {},
      fx: [pop('TAK PERNAH\nKEMBALI', CUE.tidak1 + 4, BOARD_AT, { color: '#ff4a3a', size: 105, dx: 0.14, dy: -0.48, scale: 0.24, dur: 60 })] },
    // 3. malam itu, jam satu: Pak Wiryo (asli) di depan pos, Bimo di bale
    { at: 's3', loc: 'pos', light: 'night', cam: { type: 'two', on: ['bimo', 'wiryo'], move: 'creep', loose: 1.15 },
      cast: { wiryo: { at: 'pos.front2', expr: 'smile', hold: 'stick_low' }, bimo: bimoSit() },
      fx: [pop('01.00', CUE.jam1 + 2, [-1.9, 2.05, -4.85], { color: '#ffffff', size: 240, scale: 0.36, dur: 34 })] },
    // Pak Wiryo pamit pulang: melambai, lalu berjalan pergi
    { at: 'pamit', loc: 'pos', light: 'night', cam: free([1.2, 1.45, -3.3], [-1.9, 1.25, -5.0], 46, 'creep'),
      cast: { wiryo: { at: [-0.9, 0, -4.3], ry: 1.13, expr: 'smile', hold: 'stick_low', L: 'up', exit: { to: [-0.3, 0, -7.6], by: 'walk', start: CUE.pamit + 30, dur: 30 } },
              bimo: bimoSit({ act: [{ type: 'tilt', at: CUE.pamit + 8, deg: 6, dur: 10 }] }) } },
    // 4. jam dua: Bimo sendirian, menoleh pelan ke arah gang
    { at: 's4', loc: 'pos', light: 'night', cam: { type: 'mcu', on: 'bimo', side: 'left', loose: 1.25, move: 'push' },
      cast: { bimo: bimoSit({ expr: 'shock', headTurn: -0.45, look: [-0.7, 0] }) },
      fx: [pop('02.00', CUE.s4 + 2, 'bimo', { color: '#ffffff', size: 240, dy: 0.36, scale: 0.2, dur: 28 })] },
    // terdengar langkah dari gang: ujung gang pekat
    { at: 'langkah', loc: 'gang', light: 'dark', world: { lampOff: 3 }, cam: free([0.3, 1.5, -6.2], [0.0, 1.15, -30], 42, 'static'), cast: {},
      fx: [MIST([0.0, 0.0, -24], { spread: 3, w: 0.6, alpha: 0.6 })] },
    // 5. Berat.: shot rendah, kaki siluet melangkah mendekat
    { at: 's5', loc: 'gang', light: 'dark', world: { lampOff: 3 }, cam: free([0.42, 0.42, -8.2], [0.1, 0.42, -13.0], 42, 'static'),
      cast: { wiryo: sil([0.1, 0, -11.8], { ry: 0, enter: { from: [0.15, 0, -13.6], by: 'walk', dur: 28 } }) },
      fx: [MIST([0.1, 0.0, -12.6], { spread: 2.5, w: 0.45, alpha: 0.5 })] },
    // 6. Pak Wiryo datang lagi: siluet masuk ke depan pos
    { at: 's6', loc: 'pos', light: 'dark', world: { hut: 0.55 }, cam: free([2.3, 1.5, -1.4], [-1.7, 1.35, -5.9], 50, 'static'),
      cast: { bimo: bimoSit({ headTurn: -0.3, look: [0.3, 0] }), wiryo: sil('pos.front3', { ry: -E, enter: { from: [-0.4, 0, -6.8], by: 'walk', dur: 30 } }) } },
    // Tidak bicara.: dari belakang bahu Bimo, siluet berdiri diam
    { at: 'bicara', loc: 'pos', light: 'dark', world: { hut: 0.55 }, fill: 0.6, cam: free([-2.8, 1.35, -5.75], [-1.25, 1.1, -5.4], 40, 'push'),
      cast: { bimo: bimoSit(), wiryo: sil('pos.front3', { ry: -E }) } },
    // 7. Tangannya melambai: tangan siluet terulur memanggil, lampu pos berkedip
    { at: 's7', loc: 'pos', light: 'dark', world: { hut: 0.55, flicker: [CUE.s7 + 8, CUE.s7 + 20] }, cam: free([-1.4, 1.25, -1.2], [-1.8, 1.08, -5.2], 42, 'push'), props: [papan],
      cast: { bimo: bimoSit(), wiryo: sil('pos.front3', { ry: -E, R: 'reach', act: [{ type: 'tilt', at: CUE.s7 + 10, deg: 4, dur: 16 }] }) } },
    // Ikut.: Bimo menelan ludah
    { at: 'ikut', loc: 'pos', light: 'dark', world: { hut: 0.55, flicker: [CUE.ikut + 4] }, cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.25, move: 'push' },
      cast: { bimo: bimoSit({ expr: 'shock', look: [0.4, 0] }), wiryo: sil('pos.front3', { ry: -E, R: 'reach' }) } },
    // 8. Bimo mengikutinya: berjalan masuk gang dengan senter HP, siluet selalu di depan, di luar jangkauan cahaya
    { at: 's8', loc: 'gang', light: 'dark', world: { lampOff: 3 }, cam: free([0.4, 1.45, -1.6], [0.0, 1.0, -12], 42, 'creep'),
      cast: { bimo: bimoWalk([0.0, 0, -6.4], { enter: { from: [0.1, 0, -3.4], by: 'walk', dur: 53 } }),
              wiryo: sil([-0.2, 0, -13.2], { enter: { from: [-0.1, 0, -10.0], by: 'walk', dur: 53 } }) } },
    // 9. gang makin gelap: lampu padam satu per satu di belakang Bimo
    { at: 's9', loc: 'gang', light: 'dark', world: { lampOff: [3, 6] }, cam: free([-0.3, 1.25, -19.3], [0.05, 1.05, -14.4], 40, 'static'),
      cast: { bimo: bimoWalk([0.05, 0, -15.3], { enter: { from: [0.0, 0, -13.0], by: 'walk', dur: 46 } }) } },
    // bau kemenyan menyengat: Bimo menutup hidung, asap merayap
    { at: 'bau', loc: 'gang', light: 'dark', world: { lampOff: 6 }, cam: { type: 'mcu', on: 'bimo', side: 'front', loose: 1.2, move: 'push' },
      cast: { bimo: bimoWalk([0.05, 0, -15.3], { expr: 'shock', R: 'hidung', look: [0.3, 0] }) },
      fx: [MIST([0.1, 0.25, -16.0], { spread: 1.8, w: 0.4, alpha: 0.6 }), MIST([0.0, 0.2, -16.8], { spread: 2.4, w: 0.5, alpha: 0.55, drift: 0.006 })] },
    // 10. di beringin: siluet berhenti di bawah pohon, Bimo di belakangnya
    { at: 's10', loc: 'beringin', light: 'dark', world: { sway: 0.5 }, cam: free([-0.2, 1.6, -38.4], [0.3, 1.05, -46.5], 46, 'creep'),
      cast: { wiryo: sil(BU, { enter: { from: [0.4, 0, -44.2], by: 'walk', dur: 40 } }), bimo: bimoWalk(BA, { enter: { from: [-0.4, 0, -41.0], by: 'walk', dur: 34 } }) },
      fx: [MIST([0.3, 0.0, -46.4], { spread: 5, w: 0.6, alpha: 0.7 })] },
    // dia berhenti
    { at: 'henti', loc: 'beringin', light: 'dark', world: { sway: 0.5 }, cam: free([-1.2, 1.5, -40.4], [0.7, 1.0, -47.6], 40, 'creep'),
      cast: { wiryo: sil(BU), bimo: bimoWalk(BA) }, fx: [MIST([0.5, 0.0, -47.0], { spread: 3, w: 0.5, alpha: 0.6 })] },
    // 11. bayangannya membesar (dari belakang Bimo, sudut rendah)
    { at: 's11', loc: 'beringin', light: 'dark', world: { sway: 0.8, field: 0.5 }, lightMod: { hemi: 0.6, sunI: 0.3, vig: 0.5 }, cam: free([-0.4, 0.9, -42.9], [0.65, 1.4, -47.6], 38, 'static'),
      cast: { wiryo: sil(BU, { grow: { at: CUE.s11 + 4, to: 1.55, dur: 38 } }) },
      fx: [MIST([0.5, -0.12, -46.6], { spread: 3, w: 0.35, alpha: 0.3 })] },
    // 12. dua mata merah menyala, tinggi di atas kepala Bimo
    { at: 's12', loc: 'beringin', light: 'dark', world: { sway: 0.4, field: 0.3 }, lightMod: { hemi: 0.35, sunI: 0.2, vig: 0.7 }, fill: 0.5, cam: free([0.38, 1.55, -45.0], [0.68, 1.92, -47.3], 34, 'push'),
      cast: { gendu: { at: BU, ry: RY_BU, scale: 1.25, shade: '#0c0a10' } } },
    // 13. TWIST: ternyata, itu Gendu (cahaya kembali, Gendu menunduk malu-malu)
    { at: 's13', loc: 'beringin', light: 'night', flash: true, cam: { type: 'two', on: ['bimo', 'gendu'], move: 'creep' },
      cast: { bimo: { at: BW, ry: RB, expr: 'shock', L: 'phone' }, gendu: { at: GW, ry: RG } } },
    { at: 'gendu', loc: 'beringin', light: 'night', cam: { type: 'medium', on: 'gendu', side: 'front', move: 'push' },
      cast: { gendu: { at: GW, ry: RG, act: [{ type: 'tilt', at: CUE.gendu + 4, deg: 8, dur: 18 }] } },
      fx: [pop('GENDU', CUE.gendu + 6, 'gendu', { color: '#ffb347', size: 260, scale: 0.22, dy: 0.45, dur: 36 })] },
    // 14. "Mas, jaga di sini, ya." Gendu menyodorkan pemukul
    { at: 's14', loc: 'beringin', light: 'night', cam: { type: 'two', on: ['bimo', 'gendu'], move: 'creep', loose: 1.05 },
      props: [{ id: 'stick', at: [GW[0] - 0.42, 0.42, GW[2] + 0.32] }],
      cast: { bimo: { at: BW, ry: RB, expr: 'flat', L: 'phone' }, gendu: { at: GW, ry: RG, act: [{ type: 'lean', at: CUE.s14 + 6, deg: 10, dur: 20 }] } },
      fx: [pop('JAGA DI SINI,\nMAS', CUE.s14 + 12, 'gendu', { color: '#ffffff', size: 140, scale: 0.36, dy: 0.4, dx: -0.1, dur: 44 })] },
    // "Kami takut maling." Bimo melongo
    { at: 'takut', loc: 'beringin', light: 'night', cam: { type: 'mcu', on: 'bimo', side: 'right', loose: 1.25, move: 'push' },
      cast: { bimo: { at: BW, ry: RB, expr: 'flat', L: 'phone', look: [0.3, 0.3] }, gendu: { at: GW, ry: RG } },
      fx: [pop('TAKUT\nMALING', CUE.takut + 10, 'bimo', { color: '#ffe81a', size: 180, scale: 0.18, dy: 0.32, dur: 36 })] },
    // 15. sesajen sering hilang: Poci menatap tanah kosong dengan sedih
    { at: 's15', loc: 'beringin', light: 'night', cam: { type: 'medium', on: 'poci', side: 'front', loose: 0.95, move: 'push' },
      cast: { poci: { at: 'beringin.left', ry: 0.3, expr: 'memelas', look: [0, -0.8], act: [{ type: 'tilt', at: CUE.s15 + 6, deg: 9, dur: 16 }] } },
      fx: [pop('?', CUE.s15 + 14, 'poci', { color: '#ffffff', size: 360, scale: 0.3, dy: 0.34, dx: 0.14, dur: 30 })] },
    // 16. uang curian Ucil, dicuri lagi
    { at: 's16', loc: 'beringin', light: 'night', cam: { type: 'medium', on: 'ucil', side: 'front', loose: 1.05, move: 'push' },
      cast: { ucil: { at: 'beringin.right', ry: -0.3, expr: 'shock', arms: 'front' } },
      fx: [pop('Rp0', CUE.dicuri + 4, [1.25, 1.12, -45.85], { color: '#ff4a3a', size: 280, scale: 0.2, dy: 0, dur: 44 })] },
    // 17. sejak itu, Bimo tidak pernah kembali ke pos: bale kosong
    { at: 's17', loc: 'pos', light: 'night', cam: POSW, cast: {}, props: [{ id: 'stick', at: [-2.3, 0.5, -5.0], ry: 0.4, fall: { at: 0, from: [-2.3, 0.5, -5.0] } }] },
    { at: 'bimo2', loc: 'pos', light: 'night', cam: free([-0.9, 1.25, -5.35], [-2.4, 0.62, -5.0], 42, 'push'), cast: {},
      props: [{ id: 'stick', at: [-2.3, 0.5, -5.0], ry: 0.4, fall: { at: 0, from: [-2.3, 0.5, -5.0] } }] },
    // 18. dia ronda di beringin: Bimo memegang pemukul & HP, Gendu, Poci, Ucil di belakangnya
    { at: 's18', loc: 'beringin', light: 'night', cam: free([0.15, 1.3, -41.2], [0.15, 1.0, -46.4], 50, 'creep'),
      cast: { bimo: { at: [-0.25, 0, -45.6], ry: 0, expr: 'smile', hold: 'stick_low', L: 'phone', torch: true },
              gendu: { at: [1.0, 0, -47.3], ry: -0.15, act: [{ type: 'sway', at: 's18', deg: 3, period: 40 }] },
              poci: { at: [-0.85, 0, -46.6], ry: 0.15, expr: 'grin', act: [{ type: 'jump', at: CUE.s18 + 12 }] },
              ucil: { at: [0.42, 0, -46.3], ry: -0.1, expr: 'grin' } } },
    // 19. loop: malam ini, Pak Wiryo datang lagi
    cold('s19'),
    cold2('datang3'),
    // 20. kamu ikut, atau tetap di pos? Pak Wiryo asli bingung, menoleh ke kamera
    { at: 's20', loc: 'pos', light: 'night', cam: free([-0.3, 1.3, -4.15], [-2.25, 1.28, -3.86], 46, 'push'), props: [papan],
      cast: { wiryo: { at: 'pos.bale1', pose: 'sit', expr: 'flat', R: 'kepala', L: 'lap', act: [{ type: 'turn', at: CUE.s20 + 4, to: 'cam' }] } },
      fx: [pop('?', CUE.atau + 4, 'wiryo', { color: '#ffffff', size: 360, scale: 0.18, dy: 0.3, dx: -0.1, dur: 30 })] },
    // 21. CTA: Bimo melambai, Gendu di sampingnya
    { at: 's21', loc: 'gang', light: 'night', cam: free([0.3, 1.4, -3.9], [0.1, 1.05, -9.9], 48, 'static'),
      cast: { bimo: { at: [-0.4, 0, -8.6], ry: 0.12, expr: 'smile', R: 'up', act: [{ type: 'sway', at: 's21', deg: 4, period: 30 }] },
              gendu: { at: [0.55, 0, -8.9], ry: -0.15, act: [{ type: 'jump', at: 'besok' }] } } },
  ],
};
