// Kampung Ngeri ep13 — Pocong Tidak Punya Rem
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });
// titik dunia pada posisi layar (sx, sy dalam -1..1, d = jarak dari kamera) untuk kamera free — pop berjangkar di bawah, dikoreksi 1,1 × scale
const scr = (c, sx, sy, d, sc = 0.17) => { const F0 = c.look.map((v, i) => v - c.pos[i]), L = Math.hypot(...F0), F = F0.map((v) => v / L);
  let r = [-F[2], 0, F[0]]; const rl = Math.hypot(...r); r = r.map((v) => v / rl); const u = [r[1] * F[2] - r[2] * F[1], r[2] * F[0] - r[0] * F[2], r[0] * F[1] - r[1] * F[0]];
  const t = Math.tan(c.fov * PI / 360), a = sx * t * (1080 / 1920) * d, b = sy * t * d;
  return [0, 1, 2].map((i) => c.pos[i] + F[i] * d + r[i] * a + u[i] * b - (i === 1 ? 1.1 * sc : 0)); };

// gang: lorong x di [-1.5, 1.5]; Bimo pulang berjalan ke arah +z (ke pos ronda), Poci melompat dari belakang (z lebih negatif).
const BS = [0.15, 0, -5.0];                 // Bimo berhenti di sini
const PB = [0.15, 0, -5.52];                // Poci menabrak punggung Bimo
const B2 = [0.12, 0, -4.8];                 // malam ini: Bimo di gang lagi
const P2 = [0.3, 0, -6.0];                 // malam ini: Poci berhenti dengan jarak aman
const bimo = (at, o = {}) => ({ at, ry: 0, expr: 'flat', hold: 'phone', ...o });
const poci = (at, o = {}) => ({ at, ry: 0, expr: 'smile', ...o });
const DUK = (f, p, sc) => pop('DUK', f, p, { color: '#ffffff', size: 300, scale: sc, dur: 18 });

// papan aturan Pak Wiryo di tiang pos ronda (objek "board_rule")
const BOARD_AT = [-2.102, 1.55, -3.78];
const papanPos = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'ADA POCONG?', f: 'bold 54px sans-serif' }, { t: 'JANGAN', f: 'bold 56px sans-serif' },
  { t: 'BERHENTI!', f: 'bold 58px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };
// papan baru di gang (ditancapkan di sisi kanan lorong), gaya stiker bak truk
const SIGN_AT = [1.15, 0, -7.6], SIGN_RY = -0.45, SIGN_C = [1.15, 1.2, -7.6];
const papanGang = { id: 'sign', at: SIGN_AT, ry: SIGN_RY, post: 1.2, lines: [
  { t: 'JAGA JARAK', f: 'bold 64px sans-serif', c: '#1a3a8a' }, { t: 'DENGAN', f: 'bold 50px sans-serif' },
  { t: 'POCONG!', f: 'bold 72px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };

// kamera
const C1 = free([0.55, 1.2, -1.4], [0.25, 0.95, -12], 40, 'creep');
const CD1 = free([-0.35, 1.2, -5.8], [0.6, 0.95, -15], 40, 'creep');
const CD2 = free([0.65, 1.2, -2.6], [-0.8, 0.95, -11.8], 38, 'creep');
const C8 = free([1.3, 1.2, -1.8], [0.0, 0.9, -6.6], 44, 'creep');
const CB = free([1.6, 1.2, -4.0], [0.08, 0.95, -5.3], 48, 'static');
const C13 = free([-0.6, 1.45, -2.4], [0.5, 0.9, -9.5], 46, 'static');
const C14 = free([-0.1, 1.3, -3.6], [0.4, 1.05, -7.3], 44, 'creep');
const SN = [Math.sin(SIGN_RY), 0, Math.cos(SIGN_RY)];
const C15 = free([SIGN_C[0] + SN[0] * 2.0, 1.24, SIGN_C[2] + SN[2] * 2.0], SIGN_C, 38, 'push');
const C18 = free([1.1, 1.05, -3.6], [0.35, 0.92, -6.0], 40, 'push');
const C19 = free([0.6, 1.3, -1.6], [0.4, 0.95, -7], 42, 'static');

export const EP = {
  title: 'Pocong Tidak Punya Rem',
  shots: [
    // 1. cold open: gang gelap, Bimo berjalan ke arah kamera, jauh di belakangnya siluet Poci melompat
    { at: 's1', loc: 'gang', light: 'dark', cam: C1,
      cast: { bimo: bimo([0.15, 0, -4.6], { look: [0, -0.5], enter: { from: [0.1, 0, -6.9], by: 'walk', dur: 92 } }),
        poci: poci([0.25, 0, -16.5], { enter: { from: [0.3, 0, -20.5], by: 'hop', hops: 4, dur: 92 } }) } },
    // 1b. jangan pernah berhenti: kamera rendah, Poci berdiri diam di kegelapan
    { at: 'jangan', loc: 'gang', light: 'dark', cam: free([0.45, 0.6, -14.0], [0.25, 0.8, -16.5], 38, 'push'),
      cast: { poci: poci([0.25, 0, -16.5]) } },
    // 2. begitu pesan Pak Wiryo: menunjuk papan aturan di pos ronda
    { at: 's2', loc: 'pos', light: 'night', cam: free([0.9, 1.4, -2.4], [-1.7, 1.15, -3.4], 40, 'creep'),
      props: [papanPos], cast: { wiryo: { at: [-1.35, 0, -3.1], ry: 1.1, expr: 'flat', R: 'reach', act: [{ type: 'hit', at: [CUE.s2 + 8, CUE.s2 + 24] }] } } },
    // 3. malam itu Bimo pulang lewat gang, santai main HP
    { at: 's3', loc: 'gang', light: 'night', cam: free([0.55, 1.35, -5.5], [0.05, 1.0, -13], 40, 'creep'),
      cast: { bimo: bimo([0.1, 0, -10.4], { expr: 'smile', look: [0, -0.5], enter: { from: [0, 0, -15], by: 'walk', dur: 80 } }) } },
    // 4. di belakangnya ada bunyi: CU Bimo, mata melirik ke samping
    { at: 's4', loc: 'gang', light: 'night', cam: { type: 'cu', on: 'bimo', side: 'front', move: 'creep' },
      cast: { bimo: bimo([0.12, 0, -8.0], { look: [0.7, 0] }) } },
    // 4b. Duk. Duk. Duk.: Bimo di depan, Poci melompat di belakang dalam gelap
    { at: CUE.duk1 - 12, loc: 'gang', light: 'dark', cam: CD1,
      cast: { bimo: bimo([0.12, 0, -8.0], { look: [0.8, 0] }),
        poci: poci([0.0, 0, -15.0], { enter: { from: [0.1, 0, -18.2], by: 'hop', hops: 3, start: CUE.duk1 - 22, until: 'duk3' } }) },
      fx: [DUK(CUE.duk1, scr(CD1, -0.55, 0.45, 1.6, 0.12), 0.12), DUK(CUE.duk2, scr(CD1, -0.1, 0.62, 1.6, 0.16), 0.16), DUK(CUE.duk3, scr(CD1, -0.45, 0.25, 1.6, 0.21), 0.21)] },
    // 5. makin lama makin dekat: kamera rendah dari tanah, Poci melompat ke arah kamera
    { at: 's5', loc: 'gang', light: 'dark', cam: free([0.15, 0.35, -9.6], [-0.1, 0.75, -13.0], 42, 'push'),
      cast: { poci: poci([-0.1, 0, -12.9], { enter: { from: [-0.2, 0, -15.6], by: 'hop', hops: 2, dur: 50 } }) } },
    // 6. Bimo ingat pesan itu, terus berjalan, tegang, tidak menoleh
    { at: 's6', loc: 'gang', light: 'night', cam: free([0.75, 1.2, -2.9], [0.1, 1.0, -6.6], 40, 'creep'),
      cast: { bimo: bimo([0.15, 0, -5.6], { expr: 'shock', enter: { from: [0.1, 0, -7.8], by: 'walk', dur: 92 } }) } },
    // 7. HP berdering, Bimo berhenti dan menatap layar
    { at: 's7', loc: 'gang', light: 'night', cam: { type: 'mcu', on: 'bimo', side: 'front', move: 'push' },
      cast: { bimo: bimo(BS, { look: [0, -0.6] }) },
      fx: [pop('KRING!', CUE.dering, 'bimo', { dx: -0.24, dy: 0.02, dz: 0.3, color: '#7fe0ff', size: 260, scale: 0.13, dur: 30 }),
           pop('KRING!', CUE.dering + 14, 'bimo', { dx: 0.2, dy: 0.16, dz: 0.3, color: '#7fe0ff', size: 260, scale: 0.13, dur: 28 })] },
    // 8. Duk. Duk.: Poci melompat dari belakang menuju punggung Bimo
    { at: CUE.henti + 19, loc: 'gang', light: 'dark', cam: C8,
      cast: { bimo: bimo(BS, { look: [0, -0.6] }), poci: poci(PB, { enter: { from: [0.1, 0, -9.4], by: 'hop', hops: 3, start: CUE.henti + 19, until: 'bruk' } }) },
      fx: [DUK(CUE.duk4, scr(C8, 0.4, 0.5, 1.5, 0.13), 0.13), DUK(CUE.duk5, scr(C8, -0.1, 0.62, 1.5, 0.16), 0.16)] },
    // 8b. Bruk!: dari samping, keduanya kaget (tanpa goyang kamera)
    { at: 'bruk', loc: 'gang', light: 'dark', cam: CB,
      cast: { bimo: bimo(BS, { expr: 'shock', act: [{ type: 'jump', at: CUE.bruk }] }), poci: poci(PB, { act: [{ type: 'tilt', at: CUE.bruk, deg: -12, dur: 6 }] }) },
      fx: [pop('BRUK!', CUE.bruk, scr(CB, 0, 0.55, 1.3, 0.13), { color: '#ff4a3a', size: 260, scale: 0.13, dur: 26 })] },
    // 9. Bimo menoleh pelan, wajah pucat
    { at: 's9', loc: 'gang', light: 'dark', cam: free([1.55, 1.2, -3.85], [0.15, 0.93, -5.35], 50, 'creep'),
      cast: { bimo: bimo(BS, { expr: 'shock', act: [{ type: 'turn', at: CUE.s9 + 6, to: 2.1 }] }), poci: poci(PB, { ry: 0.5, act: [{ type: 'tilt', at: CUE.s9, deg: -12, dur: 1 }] }) } },
    // 10. ternyata itu Poci
    { at: 's10', loc: 'gang', light: 'night', cam: { type: 'medium', on: 'poci', move: 'push' },
      cast: { bimo: bimo(BS, { expr: 'shock', ry: 2.1 }), poci: poci(PB, { ry: 1.6 }) },
      fx: [pop('POCI', CUE.poci, 'poci', { dy: 0.3, color: '#ffb347', size: 280, scale: 0.16, dur: 30 })] },
    // 10b. kafannya miring, hidungnya penyok
    { at: 'miring', loc: 'gang', light: 'night', cam: { type: 'mcu', on: 'poci', move: 'push' },
      cast: { bimo: bimo(BS, { expr: 'shock', ry: 2.1 }), poci: poci(PB, { ry: 1.6, act: [{ type: 'tilt', at: CUE.miring + 2, deg: 13, dur: 12 }] }) },
      fx: [pop('PENYOK', CUE.penyok, 'poci', { dy: 0.22, dx: 0.0, color: '#ff8a8a', size: 230, scale: 0.12, dur: 29 })] },
    // 11. "Kok ngerem mendadak, Mas?": dari belakang bahu Bimo
    { at: 's11', loc: 'gang', light: 'night', cam: free([1.35, 1.4, -4.1], [0.35, 0.84, -5.55], 46, 'static'),
      cast: { bimo: bimo(BS, { expr: 'shock', ry: PI }), poci: poci([0.35, 0, -5.55], { ry: -0.2, act: [{ type: 'tilt', at: CUE.s11, deg: 12, dur: 1 }] }) },
      fx: [pop('?!', CUE.keluh, 'poci', { dy: 0.3, dx: 0.18, color: '#ffe81a', size: 360, scale: 0.13, dur: 30 })] },
    // 12. pocong tidak punya rem: Poci melompat kecil di tempat
    { at: 's12', loc: 'gang', light: 'night', cam: { type: 'medium', on: 'poci', side: 'left', move: 'creep' },
      cast: { bimo: null, poci: poci(PB, { ry: 1.0, act: [{ type: 'jump', at: CUE.s12 + 8 }, { type: 'jump', at: CUE.s12 + 26 }] }) },
      fx: [pop('REM:\nTIDAK ADA', CUE.s12 + 18, 'poci', { dy: 0.3, color: '#ff4a3a', size: 140, scale: 0.22, dur: 47 })] },
    // 13. sekali melompat, baru berhenti kalau menabrak: Poci melompat lurus sampai tiang lampu, Bimo memandangi
    { at: 's13', loc: 'gang', light: 'night', cam: C13,
      cast: { bimo: bimo([-0.6, 0, -4.2], { ry: PI }), poci: poci([1.15, 0, -10.72], { enter: { from: PB, by: 'hop', hops: 4, start: CUE.s13 + 4, until: 'nabrak' },
        act: [{ type: 'tilt', at: CUE.nabrak, deg: -10, dur: 5 }] }) },
      fx: [pop('TOK!', CUE.nabrak, [1.0, 1.35, -10.6], { color: '#ffe81a', size: 320, scale: 0.6, dur: 28 })] },
    // 14. besoknya Pak Wiryo memasang papan baru di gang (siang)
    { at: 's14', loc: 'gang', light: 'day', cam: C14, props: [papanGang],
      cast: { wiryo: { at: [0.5, 0, -7.25], ry: -0.25, expr: 'smile', R: 'reach' },
        bimo: { at: [-0.1, 0, -6.9], ry: 0.25, expr: 'smile', hold: 'phone', act: [{ type: 'hit', at: [CUE.papan, CUE.papan + 18, CUE.papan + 36] }] } } },
    // 15. insert papan: JAGA JARAK DENGAN POCONG
    { at: 's15', loc: 'gang', light: 'day', cam: C15, props: [papanGang], cast: {} },
    // 16. malam ini, Bimo pulang lewat gang lagi (komposisi cold open), papan terlihat di latar
    { at: 's16', loc: 'gang', light: 'dark', cam: C1, props: [papanGang],
      cast: { bimo: bimo(B2, { look: [0, -0.5], enter: { from: [0.1, 0, -6.9], by: 'walk', dur: 88 } }) } },
    // 17. di belakangnya ada bunyi. Duk. Duk. Duk.
    { at: 's17', loc: 'gang', light: 'dark', cam: CD2, props: [papanGang],
      cast: { bimo: bimo(B2, { look: [0.8, 0] }),
        poci: poci([0.05, 0, -9.0], { enter: { from: [0.0, 0, -12.6], by: 'hop', hops: 3, start: CUE.duk7 - 23, until: 'duk9' } }) },
      fx: [DUK(CUE.duk7, scr(CD2, 0.45, 0.45, 1.6, 0.12), 0.12), DUK(CUE.duk8, scr(CD2, 0.05, 0.62, 1.6, 0.16), 0.16), DUK(CUE.duk9, scr(CD2, 0.35, 0.25, 1.6, 0.21), 0.21)] },
    // 18. kamu tetap jalan, atau berhenti? Poci berhenti tepat di belakang Bimo, lalu menoleh ke kamera
    { at: 's18', loc: 'gang', light: 'dark', cam: C18, props: [papanGang],
      cast: { bimo: bimo(B2, { expr: 'shock', look: [0.8, 0] }),
        poci: poci(P2, { expr: 'grin', enter: { from: [0.25, 0, -7.6], by: 'hop', hops: 1, start: CUE.s18, dur: 18 }, act: [{ type: 'turn', at: CUE.atau - 6, to: 'cam' }] }) } },
    // 19. CTA: Bimo melambai, Poci berdiri dengan jarak aman, keduanya menoleh ke kamera
    { at: 's19', loc: 'gang', light: 'night', cam: C19, props: [papanGang],
      cast: { bimo: { at: B2, ry: 0.15, expr: 'smile', L: 'up', act: [{ type: 'turn', at: CUE.s19 + 2, to: 'cam' }] },
        poci: poci([0.72, 0, -6.4], { expr: 'grin', ry: 0.1, act: [{ type: 'turn', at: CUE.s19 + 8, to: 'cam' }] }) } },
  ],
};
