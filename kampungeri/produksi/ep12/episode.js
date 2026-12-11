// Kampung Ngeri ep12 — Jenglot di Teras (debut Jeje sebagai hantu utama)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });
// titik dunia pada posisi layar (sx, sy dalam -1..1, d = jarak dari kamera) untuk kamera free — pop berjangkar di bawah, jadi dikoreksi 1,1 × scale
const scr = (c, sx, sy, d, sc = 0.17) => { const F0 = c.look.map((v, i) => v - c.pos[i]), L = Math.hypot(...F0), F = F0.map((v) => v / L);
  let r = [-F[2], 0, F[0]]; const rl = Math.hypot(...r); r = r.map((v) => v / rl); const u = [r[1] * F[2] - r[2] * F[1], r[2] * F[0] - r[0] * F[2], r[0] * F[1] - r[1] * F[0]];
  const t = Math.tan(c.fov * PI / 360), a = sx * t * (1080 / 1920) * d, b = sy * t * d;
  return [0, 1, 2].map((i) => c.pos[i] + F[i] * d + r[i] * a + u[i] * b - (i === 1 ? 1.1 * sc : 0)); };

// rumah: fasad x=-3.85, pintu z=-25, teras y=0.15 sampai x=-2.35, kursi teras (-3.05, 0.6, -27), tiang teras z=-28.6 / -21.4,
// pot tanaman di (-2.7, -23.8) dan (-2.7, -28.2).
const CHAIR = 'rumah.chair';
const J0 = [-2.75, 0.15, -25.6];            // cold open: Jeje berdiri di teras (antara pintu dan kursi)
const JS = [-2.62, 0.15, -26.4];            // Jeje di samping kursi Bimo
const JR = toward(JS, [-3.05, 0, -27.0]);   // arah hadap Jeje ke Bimo
const JW = 2.6;                             // Jeje menatap Bimo dari samping (badan 3/4 ke halaman, mata melirik ke Bimo)
const YARD = [-1.4, 0, -26.1];              // halaman: tempat Jeje menyergap nyamuk
const JN = [-3.15, 0.15, -24.45];           // "rumah sebelah": sisi teras seberang pintu, di depan pot
const DARK = { rumah: 0.3 };
const jeje = (at, o = {}) => ({ at, ry: E, expr: 'flat', ...o });
const bimoSit = (o = {}) => ({ at: CHAIR, pose: 'sit', expr: 'sleep', arms: 'lap', ...o });
const ngi = (at, p, o = {}) => pop('NGIIING', at, p, { color: '#ffffff', size: 150, scale: 0.12, dur: 18, ...o });

// kamera
const C4 = free([-1.6, 1.25, -24.72], [-3.3, 1.15, -25.0], 42, 'creep');
const C9 = free([-1.98, 1.3, -27.05], [-3.05, 1.22, -27.0], 42, 'push');
const C10 = free([-1.25, 0.9, -26.1], [-2.62, 0.75, -26.4], 40, 'push');
const C11 = free([-1.85, 0.86, -25.75], [-2.8, 0.88, -26.6], 44, 'push');
const C13 = free([0.6, 1.3, -26.3], [-2.3, 0.6, -26.45], 50, 'creep');
const C14 = free([-0.6, 0.62, -26.0], [-1.4, 0.58, -26.1], 40, 'push');
const C15 = free([-1.25, 1.0, -25.75], [-2.85, 0.88, -26.65], 44, 'creep');
const C16 = free([-0.6, 1.2, -25.6], [-3.1, 0.9, -25.95], 46, 'creep');
const CT = free([-2.3, 0.36, -25.6], [-1.2, 0.33, -25.6], 42, 'static');

// papan aturan Pak Wiryo di tiang depan-kiri pos ronda (objek "board_rule")
const BOARD_AT = [-2.102, 1.55, -3.78];
const papan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'ADA JENGLOT?', f: 'bold 52px sans-serif' }, { t: 'JANGAN TIDUR', f: 'bold 50px sans-serif' },
  { t: 'DI LUAR!', f: 'bold 54px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };

export const EP = {
  title: 'Jenglot di Teras',
  shots: [
    // 1. cold open: rumah gelap, jenglot berdiri diam di teras, mata merah menyala; kamera rendah setinggi Jeje
    { at: 's1', loc: 'rumah', light: 'dark', world: DARK, cam: free([-1.2, 0.74, -25.15], [-2.75, 0.64, -25.6], 40, 'creep'),
      cast: { jeje: jeje(J0, { redEyes: true }) } },
    // 1b. jangan tidur di luar: lebih dekat
    { at: 'jangan', loc: 'rumah', light: 'dark', world: DARK, cam: free([-1.75, 0.74, -25.35], [-2.75, 0.68, -25.6], 38), inherit: true },
    // 2. mencari darah orang yang tidur: CU Jeje menyeringai
    { at: 's2', loc: 'rumah', light: 'dark', world: DARK, cam: free([-2.0, 0.76, -25.42], [-2.75, 0.72, -25.6], 36),
      cast: { jeje: jeje(J0, { redEyes: true, expr: 'grin' }) } },
    // 3. kata orang kampung: Pak Wiryo menunjuk papan aturan
    { at: 's3', loc: 'pos', light: 'night', cam: free([0.9, 1.4, -2.4], [-1.7, 1.15, -3.4], 40, 'creep'),
      props: [papan], cast: { wiryo: { at: [-1.35, 0, -3.1], ry: 1.1, expr: 'flat', R: 'up' } } },
    // 4. gerah, nyamuknya banyak: Bimo di depan pintu mengipas dengan buku
    { at: 's4', loc: 'rumah', light: 'night', cam: C4,
      cast: { bimo: { at: 'rumah.door', expr: 'flat', hold: 'book', headTilt: 0.12, act: [{ type: 'hit', at: [CUE.s4 + 8, CUE.s4 + 22, CUE.s4 + 36, CUE.s4 + 50] }] } },
      fx: [ngi(CUE.s4 + 6, scr(C4, 0.45, 0.55, 1.4, 0.12)), ngi(CUE.nyamuk, scr(C4, -0.3, 0.3, 1.05, 0.1), { scale: 0.1 }), ngi(CUE.nyamuk + 14, scr(C4, 0.4, -0.15, 1.3, 0.12))] },
    // 5. tetap tidur di kursi teras
    { at: 's5', loc: 'rumah', light: 'night', cam: free([-1.0, 1.2, -26.05], [-3.0, 0.92, -27.0], 40, 'creep'),
      cast: { bimo: bimoSit() }, fx: [{ type: 'zzz', on: 'bimo' }] },
    // 6. tengah malam, langkah kecil mendekat: Jeje berjalan dari halaman, siluet + mata merah
    { at: 's6', loc: 'rumah', light: 'dark', world: DARK, cam: free([-2.25, 0.5, -26.35], [-0.9, 0.48, -24.95], 44, 'creep'),
      cast: { jeje: jeje([-0.95, 0, -25.0], { ry: -2.3, redEyes: true, enter: { from: [-0.2, 0, -24.25], by: 'walk', dur: 80 } }) } },
    // 7. Tik. Tik. Tik. — kaki kecil melangkah ke arah kamera (kamera rendah di tepi teras, diam)
    { at: CUE.tik1 - 14, loc: 'rumah', light: 'dark', world: DARK, cam: CT,
      cast: { jeje: jeje([-0.95, 0, -25.6], { ry: -E, redEyes: true, enter: { from: [-0.1, 0, -25.62], by: 'walk', dur: 96 } }) },
      fx: [[CUE.tik1, -0.5, -0.1], [CUE.tik2, 0.5, -0.3], [CUE.tik3, -0.5, -0.5]].map(([f, x, y]) => pop('TIK', f, scr(CT, x, y, 0.8, 0.09), { color: '#ffffff', size: 230, scale: 0.09, dur: 16 })) },
    // 8. boneka kecil bertaring: Jeje di samping kursi, 3/4 depan, melirik ke Bimo
    { at: 's8', loc: 'rumah', light: 'dark', world: DARK, cam: free([-1.98, 0.8, -26.97], [-2.62, 0.72, -26.4], 40, 'push'),
      cast: { bimo: bimoSit(), jeje: jeje(JS, { ry: JW, redEyes: true, look: [0.5, 0.45] }) } },
    // 8b. bermata merah: lebih dekat ke mata
    { at: 'merah', loc: 'rumah', light: 'dark', world: DARK, cam: free([-2.0, 0.77, -26.98], [-2.62, 0.74, -26.4], 34, 'push'), inherit: true },
    // 8c. berdiri di samping kursinya: dua tokoh dari halaman
    { at: 'samping', loc: 'rumah', light: 'dark', world: DARK, cam: free([-0.3, 1.0, -26.5], [-2.75, 0.85, -26.55], 44, 'creep'), inherit: true },
    // 9. Bimo terbangun, kaku
    { at: 's9', loc: 'rumah', light: 'dark', world: DARK, cam: C9,
      cast: { bimo: bimoSit({ expr: 'shock', look: [0.4, -0.5] }), jeje: jeje(JS, { ry: JW, redEyes: true, look: [0.5, 0.45] }) },
      fx: [pop('!', CUE.kaku, scr(C9, 0.55, 0.55, 0.8, 0.1), { color: '#ffe81a', size: 420, scale: 0.1, dur: 20 })] },
    // 10. ternyata itu Jeje: membusungkan dada, menyeringai bangga
    { at: 's10', loc: 'rumah', light: 'night', cam: C10,
      cast: { bimo: bimoSit({ expr: 'shock', look: [0.4, -0.5] }), jeje: jeje(JS, { ry: 1.35, expr: 'grin', headTilt: -0.1, act: [{ type: 'lean', at: CUE.jeje, deg: -10, dur: 14 }] }) },
      fx: [pop('JEJE', CUE.jeje + 4, scr(C10, 0, 0.62, 1.3, 0.15), { color: '#ffb347', size: 260, scale: 0.15, dur: 28 }),
           pop('PUSAKA\nSAKTI', CUE.sakti, scr(C10, 0, 0.6, 1.3, 0.17), { color: '#ffe81a', size: 170, scale: 0.17, dur: 50 })] },
    // 11. "Musuhku ribuan," bisiknya: CU Jeje sok seram ke kamera, Bimo di latar menelan ludah
    { at: 's11', loc: 'rumah', light: 'dark', world: DARK, cam: C11,
      cast: { bimo: bimoSit({ expr: 'shock', look: [0.5, -0.4] }), jeje: jeje(JS, { ry: 0.85, expr: 'grin', headTilt: 0.28 }) },
      fx: [pop('MUSUHKU\nRIBUAN...', CUE.s11 + 6, scr(C11, 0.1, 0.6, 1.0, 0.13), { color: '#ff5a4a', size: 140, scale: 0.13, dur: 40 })] },
    // 12. tapi tidak melirik leher Bimo: dari atas bahu Bimo, Jeje menoleh menjauh ke halaman
    { at: 's12', loc: 'rumah', light: 'night', cam: free([-2.35, 1.95, -27.75], [-2.52, 0.85, -26.48], 44, 'creep'),
      cast: { bimo: bimoSit({ expr: 'shock', look: [0.3, -0.6], headTilt: 0.15 }), jeje: jeje(JS, { ry: JR, expr: 'flat', look: [0, 0.4],
        act: [{ type: 'turn', at: CUE.leher - 6, to: 1.4 }] }) } },
    // 13. berlari ke arah bunyi nging
    { at: 's13', loc: 'rumah', light: 'night', cam: C13,
      cast: { bimo: bimoSit({ expr: 'shock', look: [0.6, -0.3] }), jeje: jeje(YARD, { ry: E, expr: 'grin', enter: { from: JS, by: 'run', start: CUE.s13 + 14, dur: 34 } }) },
      fx: [ngi(CUE.s13 + 2, scr(C13, 0.3, 0.2, 2.2, 0.16), { size: 170, scale: 0.16, dur: 34 }), ngi(CUE.nging, scr(C13, 0.15, 0.15, 2.4, 0.16), { size: 170, scale: 0.16, dur: 32 })] },
    // 14. Slurp.
    { at: 's14', loc: 'rumah', light: 'night', cam: C14,
      cast: { jeje: jeje(YARD, { ry: E, expr: 'grin' }) },
      fx: [pop('SLURP!', CUE.s14 + 2, scr(C14, 0, 0.5, 0.5, 0.06), { color: '#ff3b5a', size: 260, scale: 0.06, dur: 34 })] },
    // 15. darah nyamuk: Bimo melongo, Jeje kembali di samping kursi, kenyang
    { at: 's15', loc: 'rumah', light: 'night', cam: C15,
      cast: { bimo: bimoSit({ expr: 'shock', look: [0.3, -0.5] }), jeje: jeje(JS, { ry: 1.0, expr: 'grin' }) },
      fx: [pop('MUSUH:\nNYAMUK x1000', CUE.nyamuk2, scr(C15, -0.3, 0.62, 1.4, 0.16), { color: '#5cff7a', size: 120, scale: 0.16, dur: 45 })] },
    // 16. paginya tanpa satu bentol: Bimo meregangkan badan, Jeje tidur berdiri di samping pintu
    { at: 's16', loc: 'rumah', light: 'day', cam: C16,
      cast: { bimo: { at: [-2.95, 0.15, -26.1], ry: 1.35, expr: 'smile', arms: 'up' }, jeje: jeje([-3.45, 0.15, -25.55], { ry: 1.2, expr: 'sleep' }) },
      fx: [{ type: 'zzz', on: 'jeje' }, pop('BENTOL: 0', CUE.bentol, scr(C16, 0, 0.62, 2.0, 0.15), { color: '#ffe81a', size: 170, scale: 0.15, dur: 40 })] },
    // 17. malam ini, teras rumah sebelah: Jeje berdiri diam, mata merah (sudut lain)
    { at: 's17', loc: 'rumah', light: 'dark', world: DARK, cam: free([-1.4, 0.76, -25.2], [-3.15, 0.64, -24.45], 40, 'creep'),
      cast: { jeje: jeje(JN, { ry: 1.98, redEyes: true }) } },
    // 18. jenglot atau obat nyamuk? CU Jeje menoleh ke kamera, menyeringai
    { at: 's18', loc: 'rumah', light: 'dark', world: DARK, cam: free([-2.35, 0.78, -24.85], [-3.15, 0.73, -24.45], 38, 'push'),
      cast: { jeje: jeje(JN, { ry: 1.45, expr: 'grin', redEyes: true, act: [{ type: 'turn', at: CUE.s18 + 6, to: 'cam' }] }) } },
    // 19. CTA: Bimo melambai dari kursi, Jeje menoleh ke kamera
    { at: 's19', loc: 'rumah', light: 'night', cam: free([0.1, 1.25, -25.9], [-2.9, 0.8, -26.6], 44, 'static'),
      cast: { bimo: bimoSit({ expr: 'smile', R: 'up', arms: undefined, L: 'lap' }), jeje: jeje(JS, { ry: JR, expr: 'grin', act: [{ type: 'turn', at: CUE.s19 + 6, to: 'cam' }] }) } },
  ],
};
