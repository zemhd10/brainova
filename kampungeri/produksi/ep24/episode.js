// Kampung Ngeri ep24 — Jangan Potong Kuku Malam-Malam (Jeje minta dipotongkan kukunya)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });
const MIST = (at, o = {}) => ({ type: 'mist', at, ...o });
const KUKU = (at, p, o = {}) => ({ type: 'kuku', at, p, ...o });
const tik = (at, p, o = {}) => pop('tik', at, p, { color: '#ffffff', size: 230, scale: 0.08, dur: 16, ...o });
const tikJ = (at, o = {}) => pop('tik…', at, 'jeje', { color: '#c8d0ec', size: 220, scale: 0.09, dy: 0.22, dur: 22, ...o });

// ---- gang: Jeje sebelum twist = siluet gelap bermata merah ----
const sil = (at, o = {}) => ({ at, ry: 0, expr: 'flat', shade: '#14121c', redEyes: true, ...o });
const GDARK = { lampOff: 5 };
const cold = (at, o = {}) => ({ at, loc: 'gang', light: 'dark', world: GDARK, cam: free([0.45, 0.52, -16.9], [0.22, 0.42, -20.5], 40, 'creep'),
  cast: { jeje: sil([0.2, 0, -19.0], { enter: { from: [0.2, 0, -22.0], by: 'walk', dur: 104 } }) },
  fx: [MIST([0.2, 0.0, -19.5], { spread: 3, w: 0.5, alpha: 0.5 })], ...o });

// ---- papan pantangan di tiang pos ronda (objek "board_rule") ----
const BOARD_AT = [-2.102, 1.55, -3.78];
const papan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'MALAM HARI', f: 'bold 50px sans-serif' }, { t: 'DILARANG', f: 'bold 50px sans-serif' },
  { t: 'POTONG', f: 'bold 58px sans-serif', c: '#b01818' }, { t: 'KUKU!', f: 'bold 58px sans-serif', c: '#b01818' }] };

// ---- rumah: fasad x=-3.85, pintu z=-25, teras y=0.15, kursi (-3.05, 0.6, -27) ----
const CHAIR = 'rumah.chair';
const JS = [-2.62, 0.15, -26.4];             // Jeje di samping kaki kursi Bimo
const JW = 2.6;                              // badan 3/4 ke halaman, mata melirik ke Bimo
const LAP = [-2.82, 0.84, -27.0];            // pangkuan Bimo (tempat bunyi "tik")
const ON = { rumah: 1, lampOff: 0 }, OFF = { rumah: 0.03, lampOff: 6 };   // lampu teras + lampu jalan depan rumah
const bimoSit = (o = {}) => ({ at: CHAIR, pose: 'sit', expr: 'flat', arms: 'lap', headUp: -0.32, look: [0, -0.5], ...o });
const jeje = (at, o = {}) => ({ at, ry: JW, expr: 'flat', ...o });

const CWIDE = free([0.6, 1.4, -26.2], [-2.9, 0.95, -26.5], 48, 'creep');
const CMED = free([-1.0, 1.2, -26.05], [-3.0, 0.92, -27.0], 40, 'creep');
const CFRONT = free([-1.98, 1.3, -27.05], [-3.05, 1.18, -27.0], 42, 'push');
const CSIDE = free([-1.75, 1.15, -26.55], [-2.95, 1.0, -27.0], 38, 'static');
const CDOOR = free([1.2, 1.35, -29.0], [-3.4, 1.0, -25.9], 44, 'creep');
const CLOW = free([-0.5, 0.5, -26.0], [-2.8, 0.5, -26.5], 40, 'creep');
const CFLOOR = free([-2.5, 0.38, -24.75], [-2.62, 0.36, -26.4], 42, 'creep');
const CTWO = free([-0.3, 1.0, -26.5], [-2.75, 0.85, -26.6], 48, 'creep');

// ---- warung & CTA ----
const WTWO = free([0.0, 1.25, -19.3], [1.5, 0.85, -16.0], 44, 'creep');

export const EP = {
  title: 'Jangan Potong Kuku Malam-Malam',
  shots: [
    // 1. cold open: sepasang mata merah kecil setinggi lutut mendekat pelan dari gelap gang
    cold('s1'),
    // 2. papan pantangan di pos ronda
    { at: 's2', loc: 'pos', light: 'dark', cam: { type: 'insert', on: 'board_rule', move: 'push' }, props: [papan], cast: {},
      fx: [pop('SELAMANYA', CUE.selamanya + 4, BOARD_AT, { color: '#ff4a3a', size: 115, dx: 0.14, dy: -0.5, scale: 0.22, dur: 44 })] },
    // 3. malam itu, Bimo duduk di teras memotong kuku (menunduk, tangan di pangkuan)
    { at: 's3', loc: 'rumah', light: 'night', world: ON, cam: CWIDE, cast: { bimo: bimoSit() } },
    { at: 'duduk', loc: 'rumah', light: 'night', world: ON, cam: CMED, cast: { bimo: bimoSit() } },
    // 4. Tik. Tik. Tik.
    { at: CUE.tik1 - 10, loc: 'rumah', light: 'night', world: ON, cam: CSIDE,
      cast: { bimo: bimoSit({ act: [{ type: 'hit', at: ['tik1', 'tik2', 'tik3'] }] }) },
      fx: [tik(CUE.tik1, LAP, { dx: 0.05 }), tik(CUE.tik2, LAP, { dx: 0.12, dy: 0.06 }), tik(CUE.tik3, LAP, { dx: 0.19, dy: 0.12 })] },
    // 5. dari ujung gang, terdengar balasan: Bimo mengangkat kepala, menoleh ke arah gang
    { at: 's5', loc: 'rumah', light: 'night', world: ON, cam: CFRONT, cast: { bimo: bimoSit({ expr: 'shock', headUp: 0, headTurn: 0.55, look: [0.6, 0] }) } },
    { at: 'balas', loc: 'gang', light: 'dark', world: GDARK, cam: free([0.3, 1.5, -26.0], [0.0, 1.15, -40], 42, 'static'), cast: {} },
    // 6. Tik… tik… tik… makin dekat: shot rendah sejajar jalan, siluet kecil bermata merah
    { at: CUE.tik4 - 8, loc: 'gang', light: 'dark', world: GDARK, cam: free([0.55, 0.34, -27.6], [0.1, 0.3, -33], 40, 'creep'),
      cast: { jeje: sil([0.1, 0, -32.3], { enter: { from: [0.1, 0, -35.6], by: 'walk', dur: 100 } }) },
      fx: [tikJ(CUE.tik4), tikJ(CUE.tik5, { dx: 0.1 }), tikJ(CUE.tik6, { dx: -0.1 }), MIST([0.1, 0.0, -33.5], { spread: 3, w: 0.5, alpha: 0.45 })] },
    { at: 'dekat', loc: 'gang', light: 'dark', world: GDARK, cam: free([0.3, 0.32, -29.4], [0.1, 0.34, -31.6], 38, 'push'),
      cast: { jeje: sil([0.1, 0, -31.2], { enter: { from: [0.1, 0, -32.3], by: 'walk', dur: 28 } }) } },
    // 7. lampu teras padam
    { at: 's7', loc: 'rumah', light: 'night', world: ON, cam: free([0.6, 1.35, -26.4], [-2.9, 1.0, -26.6], 46, 'static'), cast: { bimo: bimoSit({ headUp: 0, headTurn: 0.4 }) } },
    { at: 'padam', loc: 'rumah', light: 'dark', world: { rumah: [0.25, 0.03], lampOff: 6 }, fill: 0.6, lightMod: { hemi: 0.45, sunI: 0.25, vig: 0.55 }, cam: free([0.6, 1.35, -26.4], [-2.9, 1.0, -26.6], 46, 'static'), inherit: true },
    // 8. bau kemenyan menyengat: Bimo menutup hidung, asap tipis merayap di lantai teras
    { at: 's8', loc: 'rumah', light: 'dark', world: OFF, fill: 0.8, cam: CFRONT, cast: { bimo: bimoSit({ expr: 'shock', R: 'hidung', headUp: 0, look: [0.3, 0] }) },
      fx: [MIST([-2.7, 0.2, -26.7], { spread: 1.4, w: 0.35, alpha: 0.6 }), MIST([-2.4, 0.18, -27.3], { spread: 1.8, w: 0.45, alpha: 0.5, drift: 0.006 })] },
    // 9. di belakangnya, pintu rumah berderit, terbuka sendiri
    { at: 's9', loc: 'rumah', light: 'dark', world: { ...OFF, door: [0, 1] }, fill: 0.6, cam: CDOOR, cast: { bimo: bimoSit({ headUp: -0.15 }) },
      fx: [MIST([-2.8, 0.2, -26.3], { spread: 2.5, w: 0.45, alpha: 0.45 })] },
    // 10. sesuatu berdiri tepat di samping kakinya: siluet kecil, shot rendah setinggi lantai teras
    { at: 's10', loc: 'rumah', light: 'dark', world: { ...OFF, door: 1 }, fill: 0.5, cam: CLOW,
      cast: { bimo: bimoSit(), jeje: jeje(JS, { shade: '#14121c' }) }, fx: [MIST([-2.5, 0.18, -26.3], { spread: 2, w: 0.4, alpha: 0.4 })] },
    // 11. Kecil. Matanya merah.
    { at: 's11', loc: 'rumah', light: 'dark', world: { ...OFF, door: 1 }, fill: 0.5, cam: free([-0.85, 0.7, -25.95], [-2.62, 0.5, -26.4], 38, 'push'),
      cast: { bimo: bimoSit(), jeje: jeje(JS, { shade: '#14121c', expr: 'sleep' }) } },
    { at: 'merah', loc: 'rumah', light: 'dark', world: { ...OFF, door: 1 }, fill: 0.5, cam: free([-2.0, 0.77, -26.98], [-2.62, 0.74, -26.4], 34, 'push'),
      cast: { bimo: bimoSit(), jeje: jeje(JS, { shade: '#14121c', redEyes: true, look: [0.5, 0.45] }) } },
    // 12. kukunya panjang, melengkung, menyeret di lantai (pop grafis)
    { at: 's12', loc: 'rumah', light: 'dark', world: { ...OFF, door: 1 }, fill: 0.5, cam: CFLOOR,
      cast: { bimo: bimoSit(), jeje: jeje(JS, { ry: toward(JS, [-2.5, 0, -24.75]), shade: '#14121c', redEyes: true }) },
      fx: [KUKU(CUE.s12 + 6, [-2.4, 0.06, -26.2], { w: 0.14, grow: 50, n: 3, dir: 1 })] },
    // 13. Bimo menunduk: layar makin gelap
    { at: 's13', loc: 'rumah', light: 'dark', world: { ...OFF, door: 1 }, lightMod: { hemi: 0.35, sunI: 0.2, vig: 0.7 }, fill: 0.35, cam: free([-1.98, 1.05, -27.05], [-3.05, 1.12, -27.0], 42, 'push'),
      cast: { bimo: bimoSit({ expr: 'shock', headUp: -0.45, look: [0.4, -0.6] }), jeje: jeje(JS, { shade: '#14121c', redEyes: true }) } },
    // 14. TWIST: lampu teras menyala lagi — Jeje, nyengir sopan
    { at: 's14', loc: 'rumah', light: 'night', world: { ...ON, door: 1 }, flash: true, cam: free([-1.25, 0.9, -26.1], [-2.62, 0.75, -26.4], 40, 'push'),
      cast: { bimo: bimoSit({ expr: 'shock', look: [0.4, -0.5] }), jeje: jeje(JS, { ry: 1.35, expr: 'grin', headTilt: -0.1 }) },
      fx: [pop('JEJE', CUE.s14 + 4, 'jeje', { color: '#ffb347', size: 260, scale: 0.13, dy: 0.28, dur: 40 })] },
    // 15. "Mas, sekalian, ya."
    { at: 's15', loc: 'rumah', light: 'night', world: { ...ON, door: 1 }, cam: CTWO,
      cast: { bimo: bimoSit({ expr: 'flat', headUp: -0.2, look: [0.3, -0.4] }), jeje: jeje(JS, { expr: 'smile', look: [0.5, 0.45], headTilt: 0.12 }) },
      fx: [pop('SEKALIAN,\nMAS', CUE.s15 + 14, 'jeje', { color: '#ffffff', size: 170, scale: 0.17, dy: 0.32, dur: 40 })] },
    // "Tiga ratus tahun belum dipotong."
    { at: 'tiga', loc: 'rumah', light: 'night', world: { ...ON, door: 1 }, cam: free([-1.85, 0.86, -25.75], [-2.8, 0.88, -26.6], 44, 'push'),
      cast: { bimo: bimoSit({ expr: 'flat', headUp: -0.2, look: [0.3, -0.4] }), jeje: jeje(JS, { ry: 0.85, expr: 'smile', headTilt: 0.2 }) },
      fx: [pop('300\nTAHUN', CUE.tiga + 6, 'jeje', { color: '#ffe81a', size: 200, scale: 0.15, dy: 0.3, dur: 56 })] },
    // 16. sampai subuh, Bimo memotong dua puluh kuku jenglot
    { at: 's16', loc: 'rumah', light: 'night', world: { ...ON, door: 0 }, cam: free([0.1, 1.25, -25.9], [-2.9, 0.8, -26.6], 44, 'creep'),
      cast: { bimo: bimoSit({ expr: 'sleep', headUp: -0.4 }), jeje: jeje(JS, { ry: 1.2, expr: 'grin' }) },
      fx: [pop('KUKU 1/20', CUE.s16 + 4, [-2.9, 1.55, -26.6], { color: '#ffffff', size: 150, scale: 0.3, dur: 30 })] },
    { at: 'bimo20', loc: 'rumah', light: 'dusk', world: { rumah: 0.6, door: 0 }, cam: free([-0.4, 1.15, -26.2], [-2.9, 0.85, -26.6], 48, 'creep'),
      cast: { bimo: bimoSit({ expr: 'sleep', headUp: -0.4, act: [{ type: 'hit', at: [CUE.bimo20 + 6, CUE.bimo20 + 16, CUE.bimo20 + 26, CUE.bimo20 + 36] }] }), jeje: jeje(JS, { ry: 1.2, expr: 'grin' }) },
      fx: [pop('KUKU 7/20', CUE.bimo20 + 2, [-2.9, 1.5, -26.75], { color: '#ffffff', size: 145, scale: 0.27, dur: 16 }),
           pop('KUKU 13/20', CUE.bimo20 + 18, [-2.9, 1.5, -26.75], { color: '#ffffff', size: 145, scale: 0.27, dur: 16 }),
           pop('KUKU 19/20', CUE.bimo20 + 34, [-2.9, 1.5, -26.75], { color: '#ffffff', size: 145, scale: 0.27, dur: 14 })] },
    { at: CUE.bimo20 + 50, loc: 'rumah', light: 'day', world: { rumah: 0, door: 0 }, cam: free([0.1, 1.25, -25.9], [-2.9, 0.8, -26.6], 44, 'static'),
      cast: { bimo: bimoSit({ expr: 'sleep', headUp: -0.45 }), jeje: jeje(JS, { ry: 1.2, expr: 'grin' }) },
      fx: [pop('20/20!', CUE.bimo20 + 52, [-2.9, 1.5, -26.6], { color: '#ffe81a', size: 210, scale: 0.32, dur: 30 }), { type: 'zzz', on: 'bimo' }] },
    // 17. besok malamnya, kuku itu sudah panjang lagi
    { at: 's17', loc: 'rumah', light: 'night', world: ON, cam: free([0.0, 1.0, -25.1], [-3.0, 0.75, -24.6], 46, 'creep'),
      cast: { jeje: { at: [-2.75, 0.15, -24.35], ry: E, expr: 'smile' }, bimo: { at: 'rumah.door', ry: E, expr: 'shock' } },
      fx: [KUKU(CUE.panjang - 4, [-2.5, 0.13, -23.95], { w: 0.18, grow: 30, n: 3, dir: -1 }),
           pop('PANJANG\nLAGI', CUE.panjang + 4, 'bimo', { color: '#ffe81a', size: 190, scale: 0.16, dy: 0.38, dur: 30 })] },
    // 18. loop: malam ini, dari ujung gang, terdengar lagi
    cold('s18'),
    { ...cold('lagi'), cam: free([0.36, 0.45, -17.7], [0.2, 0.44, -19.8], 36, 'push'),
      cast: { jeje: sil([0.2, 0, -18.95], { enter: { from: [0.2, 0, -19.6], by: 'walk', dur: 120 } }) },
      fx: [tikJ(CUE.tik7), tikJ(CUE.tik8, { dx: 0.08 }), tikJ(CUE.tik9, { dx: -0.08 }), MIST([0.2, 0.0, -19.2], { spread: 2.5, w: 0.45, alpha: 0.5 })] },
    // 19. di kampungmu, potong kuku malam-malam juga dilarang?
    { at: 's19', loc: 'warung', light: 'night', cam: { type: 'two', on: ['ningsih', 'bimo'], move: 'creep' },
      cast: { ningsih: { at: 'warung.counter', expr: 'flat', act: [{ type: 'turn', at: CUE.s19 + 6, to: 'cam' }] },
              bimo: { at: 'warung.buyer', ry: E + 0.55, expr: 'shock', headTurn: 0.6, look: [0.6, 0] } } },
    // 20. CTA: Bimo melambai, Jeje nyengir di sampingnya
    { at: 's20', loc: 'gang', light: 'night', cam: free([0.3, 1.3, -4.9], [0.05, 0.95, -10.0], 46, 'static'),
      cast: { bimo: { at: [-0.35, 0, -8.6], ry: 0.1, expr: 'smile', R: 'up', act: [{ type: 'sway', at: 's20', deg: 4, period: 30 }] },
              jeje: { at: [0.38, 0, -8.1], ry: -0.1, expr: 'grin', act: [{ type: 'jump', at: 'besok' }] } } },
  ],
};
