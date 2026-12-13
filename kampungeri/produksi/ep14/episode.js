// Kampung Ngeri ep14 — Jangan Bersiul Malam-Malam (Gendu tukang parkir)
import { CUE } from './cues.js';

const PI = Math.PI;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });
const scr = (c, sx, sy, d, sc = 0.17) => { const F0 = c.look.map((v, i) => v - c.pos[i]), L = Math.hypot(...F0), F = F0.map((v) => v / L);
  let r = [-F[2], 0, F[0]]; const rl = Math.hypot(...r); r = r.map((v) => v / rl); const u = [r[1] * F[2] - r[2] * F[1], r[2] * F[0] - r[0] * F[2], r[0] * F[1] - r[1] * F[0]];
  const t = Math.tan(c.fov * PI / 360), a = sx * t * (1080 / 1920) * d, b = sy * t * d;
  return [0, 1, 2].map((i) => c.pos[i] + F[i] * d + r[i] * a + u[i] * b - (i === 1 ? 1.1 * sc : 0)); };

// gang: Bimo pulang berjalan ke arah +z (ke pos ronda); beringin ada di belakangnya (z sangat negatif), Gendu datang dari sana.
const BS = [0.15, 0, -10.4];               // Bimo berhenti
const B2 = [0.15, 0, -11.3];               // "terus… terus…": mundur pelan seperti mobil parkir
const B3 = [-0.2, 0, -11.75];              // "kiri dikit… stop!"
const GA = [0.3, 0, -13.6];                // Gendu berdiri memberi aba-aba
const bimo = (at, o = {}) => ({ at, ry: 0, expr: 'flat', hold: 'phone', ...o });
const gendu = (at, o = {}) => ({ at, ry: 0, ...o });
const PRIIT = (f, p, sc) => pop('PRIIIT!', f, p, { color: '#ffe81a', size: 260, scale: sc, dur: 20 });

// papan Gendu di sisi kanan lorong
const SIGN_AT = [1.15, 0, -12.5], SIGN_RY = -0.45, SIGN_C = [1.15, 1.2, -12.5];
const papan = { id: 'sign', at: SIGN_AT, ry: SIGN_RY, post: 1.2, lines: [
  { t: 'PARKIR', f: 'bold 64px sans-serif', c: '#1a3a8a' }, { t: 'Rp2.000', f: 'bold 62px sans-serif', c: '#b01818' },
  { t: 'BISA QRIS', f: 'bold 56px sans-serif' }, { t: '- Gendu', f: 'italic 32px sans-serif' }] };

// kamera
const CBER = free([0.45, 1.3, -40.6], [0.7, 1.45, -47.6], 42, 'creep');      // beringin (cold open & loop)
const CDARK = free([0.2, 1.5, -11.2], [0.25, 1.1, -30], 40, 'push');          // menatap ujung gang yang gelap
const C5 = free([0.95, 1.25, -6.4], [0.1, 1.05, -16], 42, 'creep');            // Bimo di depan, Gendu keluar dari gelap di belakangnya
const C7 = free([1.15, 1.5, -7.4], [0.05, 1.05, -12.6], 46, 'static');
const C9 = free([-0.85, 1.75, -9.7], [0.3, 1.45, -13.6], 42, 'push');
const C10 = free([1.25, 1.45, -8.0], [-0.05, 1.05, -13.0], 46, 'creep');
const SN = [Math.sin(SIGN_RY), 0, Math.cos(SIGN_RY)];
const CSIGN = free([SIGN_C[0] + SN[0] * 1.9, 1.45, SIGN_C[2] + SN[2] * 1.9], [SIGN_C[0], 1.12, SIGN_C[2]], 28, 'push');
const C13 = free([0.0, 1.5, -9.0], [0.75, 1.2, -13.0], 48, 'creep');
const C18 = free([0.6, 1.3, -1.6], [0.4, 0.95, -7], 42, 'static');

export const EP = {
  title: 'Jangan Bersiul Malam-Malam',
  shots: [
    // 1. cold open: beringin gelap, Gendu berdiri diam di bawah pohon
    { at: 's1', loc: 'beringin', light: 'dark', cam: CBER, cast: { gendu: gendu('beringin.under') } },
    // 1b. siulanmu bisa dijawab: Gendu lebih dekat
    { at: 'jawab', loc: 'beringin', light: 'dark', cam: { type: 'mcu', on: 'gendu', side: 'front', move: 'push' }, cast: { gendu: gendu('beringin.under') } },
    // 2. malam itu Bimo pulang lewat gang, santai main HP
    { at: 's2', loc: 'gang', light: 'night', cam: free([0.55, 1.35, -5.5], [0.05, 1.0, -13], 40, 'creep'),
      cast: { bimo: bimo(BS, { expr: 'smile', look: [0, -0.5], enter: { from: [0, 0, -15], by: 'walk', dur: 120 } }) } },
    // 2b. ia lupa, lalu bersiul
    { at: 'lupa', loc: 'gang', light: 'night', cam: { type: 'mcu', on: 'bimo', side: 'front', move: 'push' },
      cast: { bimo: bimo(BS, { expr: 'smile', look: [0.3, 0.2] }) },
      fx: [pop('FIUUU~', CUE.siul + 2, 'bimo', { dx: -0.22, dy: 0.1, dz: 0.3, color: '#bfe6ff', size: 240, scale: 0.12, dur: 30 })] },
    // 3. dari arah beringin ada yang membalas: ujung gang yang gelap
    { at: 's3', loc: 'gang', light: 'dark', cam: CDARK, cast: {},
      fx: [PRIIT(CUE.priit1, scr(CDARK, 0.05, 0.15, 2.0, 0.1), 0.1)] },
    // 4. Bimo berhenti, melirik; priiit priiit makin keras
    { at: 's4', loc: 'gang', light: 'night', cam: { type: 'cu', on: 'bimo', side: 'front', move: 'creep' },
      cast: { bimo: bimo(BS, { expr: 'shock', look: [0.7, 0] }) },
      fx: [PRIIT(CUE.priit2, 'bimo', 0.12), PRIIT(CUE.priit3 + 4, 'bimo', 0.15)].map((p, i) => ({ ...p, dx: i ? 0.06 : -0.12, dy: i ? 0.36 : 0.26, dz: 0.3 })) },
    // 4b. makin dekat: kamera rendah, sosok besar berdiri di kegelapan
    { at: 'dekat', loc: 'gang', light: 'dark', cam: free([0.2, 0.5, -15.2], [0.35, 1.3, -21.5], 40, 'push'),
      cast: { gendu: gendu([0.35, 0, -21.5]) } },
    // 5. bayangan besar berbulu keluar dari gelap, di belakang Bimo yang membeku
    { at: 's5', loc: 'gang', light: 'dark', cam: C5,
      cast: { bimo: bimo(BS, { expr: 'shock', look: [0.8, 0] }), gendu: gendu(GA, { enter: { from: [0.35, 0, -21.5], by: 'walk', dur: 84 } }) } },
    // 5b. Gendu.
    { at: 'gendu', loc: 'gang', light: 'night', cam: free([-0.85, 1.4, -9.6], [0.3, 1.3, -13.6], 40, 'push'),
      cast: { bimo: null, gendu: gendu(GA, { ry: 0.25 }) },
      fx: [pop('GENDU', CUE.gendu + 2, 'gendu', { dy: 0.42, color: '#ffb347', size: 280, scale: 0.16, dur: 30 })] },
    // 6. ia mengangkat tangan (memberi aba-aba)
    { at: 's6', loc: 'gang', light: 'night', cam: free([1.0, 1.3, -8.3], [0.25, 1.15, -13.6], 44, 'push'),
      cast: { bimo: bimo(BS, { expr: 'shock', look: [0.8, 0] }), gendu: gendu(GA, { act: [{ type: 'hit', at: [CUE.s6 + 14] }] }) },
      fx: [pop('!', CUE.s6 + 10, 'gendu', { dy: 0.42, color: '#ffffff', size: 360, scale: 0.14, dur: 26 })] },
    // 7. "Terus, Mas. Terus." Bimo mundur pelan seperti mobil diparkir
    { at: 'terus1', loc: 'gang', light: 'night', cam: C7,
      cast: { bimo: bimo(B2, { expr: 'shock', enter: { from: BS, by: 'walk', face: false, start: CUE.terus1, dur: 40 } }),
        gendu: gendu(GA, { act: [{ type: 'hit', at: [CUE.terus1, CUE.terus2] }] }) },
      fx: [pop('TERUS…', CUE.terus1 + 2, 'gendu', { dy: 0.42, color: '#ffe81a', size: 240, scale: 0.3, dur: 20 }),
           pop('TERUS…', CUE.terus2 + 2, 'gendu', { dy: 0.5, dx: 0.15, color: '#ffe81a', size: 240, scale: 0.3, dur: 20 })] },
    // 7b. "Kiri dikit. Yak, stop!"
    { at: 'kiri', loc: 'gang', light: 'night', cam: C7,
      cast: { bimo: bimo(B3, { expr: 'shock', enter: { from: B2, by: 'walk', face: false, start: CUE.kiri, dur: 22 }, act: [{ type: 'jump', at: CUE.stop + 6 }] }),
        gendu: gendu(GA, { act: [{ type: 'hit', at: [CUE.kiri, CUE.stop] }] }) },
      fx: [pop('KIRI\nDIKIT', CUE.kiri + 2, 'gendu', { dy: 0.42, color: '#ffe81a', size: 220, scale: 0.3, dur: 22 }),
           pop('STOP!', CUE.stop + 2, 'gendu', { dy: 0.48, color: '#ff4a3a', size: 300, scale: 0.3, dur: 28 })] },
    // 8. Bimo cuma jalan kaki
    { at: 's8', loc: 'gang', light: 'night', cam: { type: 'mcu', on: 'bimo', side: 'front', move: 'push' },
      cast: { bimo: bimo(B3, { expr: 'flat', look: [0, -0.8], headTilt: 0.12 }) },
      fx: [pop('JALAN\nKAKI?!', CUE.s8 + 14, 'bimo', { dy: 0.3, color: '#ffffff', size: 200, scale: 0.2, dur: 34 })] },
    // 9. Gendu menadahkan tangan: "Parkirnya dua ribu."
    { at: 's9', loc: 'gang', light: 'night', cam: C9,
      cast: { bimo: bimo(B3, { ry: PI }), gendu: gendu(GA, { ry: toward(GA, B3), act: [{ type: 'lean', at: CUE.s9 + 8, deg: 12, dur: 20 }] }) },
      fx: [pop('Rp2.000', CUE.ribu + 2, 'gendu', { dy: 0.42, color: '#7dff8a', size: 260, scale: 0.16, dur: 34 })] },
    // 10. ternyata siulan di kampung ini selalu dijawab tukang parkir
    { at: 's10', loc: 'gang', light: 'night', cam: C10,
      cast: { bimo: bimo(B3, { ry: PI, expr: 'shock' }), gendu: gendu(GA, { ry: toward(GA, B3) }) },
      fx: [pop('PRIIIT\n= PARKIR', CUE.s10 + 40, 'gendu', { dy: 0.45, color: '#ffe81a', size: 170, scale: 0.42, dur: 60 })] },
    // 11. tukang parkir genderuwo
    { at: 's11', loc: 'gang', light: 'night', cam: { type: 'mcu', on: 'gendu', side: 'front', move: 'push' },
      cast: { bimo: bimo(B3, { ry: PI, expr: 'shock' }), gendu: gendu(GA, { ry: toward(GA, B3), act: [{ type: 'jump', at: CUE.s11 + 30 }] }) } },
    // 12. Bimo bilang tidak bawa uang
    { at: 's12', loc: 'gang', light: 'night', cam: { type: 'mcu', on: 'bimo', side: 'right', move: 'push' },
      cast: { bimo: bimo(B3, { ry: PI, expr: 'flat', headTilt: 0.14 }), gendu: gendu(GA, { ry: toward(GA, B3) }) },
      fx: [pop('Rp0', CUE.s12 + 26, 'bimo', { dy: 0.32, color: '#ff8a8a', size: 300, scale: 0.13, dur: 28 })] },
    // 13. Gendu menunjuk papan
    { at: 's13', loc: 'gang', light: 'night', cam: C13, props: [papan],
      cast: { bimo: null, gendu: gendu(GA, { ry: toward(GA, B3), act: [{ type: 'turn', at: CUE.s13 + 4, to: toward(GA, SIGN_AT) }, { type: 'hit', at: [CUE.s13 + 20] }] }) } },
    // 13b. bisa bayar pakai HP: insert papan
    { at: 'bisa', loc: 'gang', light: 'night', cam: CSIGN, props: [papan], cast: {} },
    // 14. sejak itu Bimo tidak pernah bersiul lagi: di pos ronda, bibir dikatup rapat
    { at: 's14', loc: 'pos', light: 'night', cam: { type: 'two', on: ['bimo', 'wiryo'], side: 'front', move: 'creep' },
      cast: { bimo: { at: 'pos.bale1', pose: 'sit', expr: 'flat', hold: 'phone' }, wiryo: { at: 'pos.bale2', pose: 'sit', expr: 'flat', headTurn: 0.6 } },
      fx: [pop('…', CUE.s14 + 30, 'bimo', { dy: 0.3, color: '#ffffff', size: 360, scale: 0.12, dur: 40 })] },
    // 15. tapi tadi malam ada yang bersiul di gang (kembali ke ujung gang yang gelap)
    { at: 's15', loc: 'gang', light: 'dark', cam: CDARK, cast: {},
      fx: [pop('FIUUU~', CUE.siul2, scr(CDARK, -0.3, -0.25, 2.0, 0.1), { color: '#bfe6ff', size: 240, scale: 0.1, dur: 30 })] },
    // 16. Priiit. (loop ke cold open: beringin gelap)
    { at: 'priit4', loc: 'beringin', light: 'dark', cam: CBER, cast: { gendu: gendu('beringin.under') },
      fx: [PRIIT(CUE.priit4 + 2, scr(CBER, 0.0, 0.35, 2.0, 0.13), 0.13)] },
    // 17. kamu bayar dua ribu, atau lari? Gendu menoleh ke kamera, menadahkan tangan
    { at: 's17', loc: 'beringin', light: 'dark', cam: { type: 'mcu', on: 'gendu', side: 'front', move: 'push' },
      cast: { gendu: gendu('beringin.under', { ry: 0.7, act: [{ type: 'turn', at: CUE.s17 + 2, to: 'cam' }, { type: 'lean', at: CUE.atau, deg: 12, dur: 14 }] }) } },
    // 18. CTA: Bimo melambai, Gendu memberi aba-aba "terus" ke kamera
    { at: 's18', loc: 'gang', light: 'night', cam: C18,
      cast: { bimo: { at: [0.05, 0, -4.8], ry: 0.15, expr: 'smile', L: 'up', act: [{ type: 'turn', at: CUE.s18 + 2, to: 'cam' }] },
        gendu: gendu([0.85, 0, -6.4], { ry: -0.1, act: [{ type: 'turn', at: CUE.s18 + 8, to: 'cam' }, { type: 'hit', at: [CUE.s18 + 20, CUE.besok, CUE.besok + 20] }] }) } },
  ],
};
