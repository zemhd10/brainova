// Kampung Ngeri ep15 — Jangan Bilang Wangi (Kunti jualan parfum melati, Bimo jadi reseller)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });
const scr = (c, sx, sy, d, sc = 0.17) => { const F0 = c.look.map((v, i) => v - c.pos[i]), L = Math.hypot(...F0), F = F0.map((v) => v / L);
  let r = [-F[2], 0, F[0]]; const rl = Math.hypot(...r); r = r.map((v) => v / rl); const u = [r[1] * F[2] - r[2] * F[1], r[2] * F[0] - r[0] * F[2], r[0] * F[1] - r[1] * F[0]];
  const t = Math.tan(c.fov * PI / 360), a = sx * t * (1080 / 1920) * d, b = sy * t * d;
  return [0, 1, 2].map((i) => c.pos[i] + F[i] * d + r[i] * a + u[i] * b - (i === 1 ? 1.1 * sc : 0)); };
// aroma melati: prop tak terlihat (grup kosong) + fx steam = garis wangi putih tipis yang naik pelan
const aroma = (id, at) => ({ id, at });
const wisp = (on) => ({ type: 'steam', on });

// gang: Bimo pulang ke arah +z (ke pos ronda); beringin di belakangnya (z sangat negatif), Kunti datang dari sana.
const BS = [0.15, 0, -10.4];                 // Bimo berhenti
const KB = [0.15, 0, -11.05];                // Kunti tepat di belakang Bimo (menghadap tengkuknya)
const KB2 = [0.3, 0, -10.82];                // makin dekat: rambut menyentuh bahu
const KE = [0.42, 0, -10.66];                // kepala mendekat ke telinga kanan Bimo
const KS = [0.85, 0, -10.25];                // twist: melayang di samping Bimo, menghadap kamera
const bimo = (at, o = {}) => ({ at, ry: 0, expr: 'flat', ...o });
const kunti = (at, o = {}) => ({ at, ry: 0, expr: 'flat', ...o });
const DARK = { lampOff: 4 };

// papan di sisi kanan gang (tiang 1.2 m)
const SIGN_AT = [1.15, 0, -12.5], SIGN_RY = -0.45, SIGN_C = [1.15, 1.2, -12.5];
const papanPantang = { id: 'sign', at: SIGN_AT, ry: SIGN_RY, post: 1.2, lines: [
  { t: 'JANGAN', f: 'bold 64px sans-serif' }, { t: 'BILANG', f: 'bold 64px sans-serif' },
  { t: 'WANGI!', f: 'bold 70px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };
const papanReseller = { id: 'sign', at: SIGN_AT, ry: SIGN_RY, post: 1.2, lines: [
  { t: 'PARFUM MELATI', f: 'bold 50px sans-serif', c: '#7a2a8a' }, { t: 'KUNTI', f: 'bold 66px sans-serif' },
  { t: 'DAFTAR RESELLER', f: 'bold 44px sans-serif' }, { t: '50 RIBU', f: 'bold 64px sans-serif', c: '#b01818' }] };
const SN = [Math.sin(SIGN_RY), 0, Math.cos(SIGN_RY)];
const CSIGN = free([SIGN_C[0] + SN[0] * 1.9, 1.45, SIGN_C[2] + SN[2] * 1.9], [SIGN_C[0], 1.12, SIGN_C[2]], 28, 'push');

// kamera
const CBER = free([0.5, 1.35, -43.2], [0.7, 1.3, -47.6], 42, 'creep');         // beringin (cold open)
const C3 = free([0.55, 1.35, -5.5], [0.05, 1.0, -13], 40, 'creep');               // Bimo pulang
const C4 = free([0.6, 1.3, -7.2], [0.0, 1.12, -14.0], 40, 'push');                // Bimo di depan, ujung gang gelap di belakangnya
const C8 = free([0.55, 1.62, -12.15], [0.12, 1.2, -10.4], 44, 'push');           // dari belakang Kunti: punggung Bimo
const C9 = free([1.35, 1.25, -10.45], [0.2, 1.18, -10.6], 40, 'push');          // dekat: rambut di bahu Bimo
const C11 = free([-0.6, 1.5, -12.3], [0.3, 1.2, -10.5], 40, 'push');          // samping belakang: kepala Kunti ke telinga
const C12 = free([0.5, 1.3, -7.6], [0.5, 1.18, -10.35], 42, 'creep');            // twist
const C13 = free([-0.2, 1.45, -9.4], [0.6, 1.2, -12.4], 44, 'creep');             // Kunti + papan reseller
const C15 = free([-0.3, 1.55, -1.6], [-2.4, 1.25, -4.6], 50, 'creep');         // pos ronda, setoran
const CLOOP = free([0.2, 1.45, -11.2], [0.25, 1.05, -26], 40, 'push');            // ujung gang gelap (loop)
const C19 = free([0.6, 1.3, -1.6], [0.4, 0.95, -7], 42, 'static');

export const EP = {
  title: 'Jangan Bilang Wangi',
  shots: [
    // 1. cold open: beringin gelap, siluet putih di bawah pohon, membelakangi kamera
    { at: 's1', loc: 'beringin', light: 'dark', cam: CBER, cast: { kunti: kunti('beringin.under', { ry: PI }) } },
    // 2. papan pantangan di pinggir gang
    { at: 's2', loc: 'gang', light: 'dark', cam: CSIGN, props: [papanPantang], cast: {}, world: { lampOff: 2 } },
    // 3. malam itu Bimo pulang ronda lewat gang, membawa pemukul
    { at: 's3', loc: 'gang', light: 'dark', cam: C3,
      cast: { bimo: bimo(BS, { hold: 'stick', enter: { from: [0, 0, -15.5], by: 'walk', until: CUE.s4 - 6 } }) } },
    // 4. dari arah beringin ada senandung: Bimo berhenti, melirik ke belakang; ujung gang gelap
    { at: 's4', loc: 'gang', light: 'dark', cam: C4,
      cast: { bimo: bimo(BS, { hold: 'stick', look: [0.7, 0], headTurn: 0.35 }) },
      fx: [pop('♪…', CUE.s4 + 40, scr(C4, 0.15, 0.1, 3.2, 0.12), { color: '#d8e4ff', size: 240, scale: 0.12, dur: 40 }),
           pop('♪', CUE.pelan, scr(C4, -0.25, 0.25, 3.2, 0.09), { color: '#d8e4ff', size: 240, scale: 0.09, dur: 26 })] },
    // 5. lalu baunya datang: Bimo mengendus
    { at: 's5', loc: 'gang', light: 'dark', cam: { type: 'mcu', on: 'bimo', side: 'front', move: 'push' }, props: [aroma('ar1', [-0.25, 0.8, -10.0])],
      cast: { bimo: bimo(BS, { hold: 'stick', look: [0, 0.4], headTilt: -0.1 }) }, fx: [wisp('ar1')] },
    // 5b. melati… makin pekat
    { at: 'melati', loc: 'gang', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.1, move: 'push' }, props: [aroma('ar2', [0.05, 0.78, -10.05])],
      cast: { bimo: bimo(BS, { hold: 'stick', expr: 'shock', look: [0.3, 0.2] }) }, fx: [wisp('ar2')] },
    // 6. lampu gang padam satu per satu
    { at: 's6', loc: 'gang', light: 'dark', cam: { type: 'wide', move: 'static' }, world: { lampOff: [0, 4] },
      cast: { bimo: bimo(BS, { hold: 'stick', expr: 'shock' }) } },
    // 7. udara mendadak dingin: Bimo memeluk badan, menggigil, napas beruap
    { at: 's7', loc: 'gang', light: 'dark', cam: { type: 'mcu', on: 'bimo', side: 'right', move: 'push' }, world: DARK, props: [aroma('uap', [0.5, 0.6, -10.15])],
      cast: { bimo: bimo(BS, { expr: 'shock', L: 'belly', R: 'belly', act: [{ type: 'tilt', at: CUE.s7 + 10, deg: 3, dur: 30 }] }) }, fx: [wisp('uap')] },
    // 8. ada napas di tengkuk Bimo: dari belakang Kunti (rambut, gaun putih), punggung Bimo di depannya
    { at: 's8', loc: 'gang', light: 'dark', cam: C8, world: DARK,
      cast: { bimo: bimo(BS, { expr: 'shock', L: 'belly', R: 'belly' }), kunti: kunti(KB, { enter: { from: [0.3, 0, -14], by: 'float', dur: 34 } }) } },
    // 9. rambut panjang menyentuh bahunya
    { at: 's9', loc: 'gang', light: 'dark', cam: C9, world: DARK,
      cast: { bimo: bimo(BS, { expr: 'shock', L: 'belly', R: 'belly', look: [-0.8, 0], headTurn: -0.25 }), kunti: kunti(KB2, { ry: -0.55 }) } },
    // 10. Bimo berbisik "wangi…"
    { at: 's10', loc: 'gang', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', move: 'push' }, world: DARK,
      cast: { bimo: bimo(BS, { expr: 'shock', L: 'belly', R: 'belly', headTilt: 0.08 }) },
      fx: [pop('wangi…', CUE.wangi1 + 2, 'bimo', { dy: 0.3, color: '#e8f0ff', size: 220, scale: 0.13, dur: 34 })] },
    // 11. sosok putih mendekat ke telinganya
    { at: 's11', loc: 'gang', light: 'dark', cam: C11, world: DARK,
      cast: { bimo: bimo(BS, { expr: 'shock', L: 'belly', R: 'belly' }),
        kunti: kunti(KE, { ry: toward(KE, [0.15, 0, -10.4]), enter: { from: KB2, by: 'float', face: false, dur: 30 }, act: [{ type: 'lean', at: CUE.s11 + 20, deg: 14, dur: 30 }] }) } },
    // 12. TWIST: lampu menyala, Kunti tersenyum lebar menawarkan parfum
    { at: 's12', loc: 'gang', light: 'night', cam: C12, flash: true,
      cast: { bimo: bimo(BS, { expr: 'flat', ry: 0.35, look: [0.6, 0] }), kunti: kunti(KS, { ry: -0.35, expr: 'grin', R: 'reach' }) },
      fx: [pop('✨ RACIKAN\nSENDIRI', CUE.racikan + 2, scr(C12, -0.05, 0.55, 1.6, 0.09), { color: '#ffe81a', size: 150, scale: 0.09, dur: 40 })] },
    // 12b. mau jadi reseller?
    { at: 'reseller', loc: 'gang', light: 'night', cam: { type: 'mcu', on: 'kunti', side: 'front', move: 'push' },
      cast: { bimo: bimo(BS, { expr: 'flat', ry: 0.35, look: [0.6, 0] }), kunti: kunti(KS, { ry: -0.35, expr: 'grin', headTilt: 0.12 }) } },
    // 13. Kunti menunjuk papan reseller
    { at: 's13', loc: 'gang', light: 'night', cam: C13, props: [papanReseller],
      cast: { kunti: kunti([0.3, 0, -11.9], { ry: 0.55, expr: 'grin', R: 'reach', act: [{ type: 'hit', at: [CUE.ribu] }] }) } },
    // 14. sejak itu Bimo tidak bisa lepas: menawarkan parfum ke Bu Ningsih lewat HP
    { at: 's14', loc: 'warung', light: 'dusk', cam: free([-1.45, 1.65, -16.1], [2.6, 1.6, -15.7], 56, 'creep'),
      cast: { bimo: { at: [1.15, 0, -15.4], ry: 2.6, expr: 'smile', hold: 'phone' }, ningsih: { at: 'warung.counter', expr: 'flat', headTilt: -0.12 } } },
    // 15. tiap minggu harus setor: rantang setoran ke Kunti di pos ronda
    { at: 's15', loc: 'pos', light: 'night', cam: { type: 'wide', move: 'creep' },
      cast: { bimo: { at: [-1.5, 0, -4.55], ry: toward([-1.5, 0, -4.55], [-3.25, 0, -4.95]), expr: 'flat', hold: 'rantang' },
        kunti: { at: 'pos.behind', ry: E, expr: 'grin', R: 'reach' }, wiryo: { at: [-2.36, 0.49, -5.55], ry: E, pose: 'sit', expr: 'flat', headTurn: 0.5 } },
      fx: [pop('SETORAN\nMINGGUAN', CUE.setor, scr({ pos: [1.25, 1.48, -4.85], look: [-2.55, 1.1, -5.1], fov: 45 }, 0.15, -0.1, 1.6, 0.09), { color: '#7dff8a', size: 200, scale: 0.09, dur: 28 })] },
    // 16. loop: ujung gang gelap, siluet Bimo berjalan keluar dari kegelapan, wangi mengikutinya
    { at: 's16', loc: 'gang', light: 'dark', cam: CLOOP, world: { lampOff: 3 }, props: [aroma('ar3', [0.75, 0.8, -17.2]), aroma('ar4', [-0.3, 0.85, -18.6])],
      cast: { bimo: bimo([0.25, 0, -14.6], { hold: 'phone', enter: { from: [0.3, 0, -21], by: 'walk', until: CUE.s17 - 4 } }) },
      fx: [wisp('ar3'), wisp('ar4')] },
    // 17. sedang cari downline: Bimo menoleh ke kamera, senyum sales, mengangkat HP
    { at: 's17', loc: 'gang', light: 'dark', cam: { type: 'mcu', on: 'bimo', side: 'front', move: 'push' }, world: { lampOff: 3 },
      cast: { bimo: bimo([0.25, 0, -14.6], { expr: 'grin', hold: 'phone', ry: 0.4, act: [{ type: 'turn', at: CUE.s17, to: 'cam' }] }) } },
    // 18. kamu bilang wangi, atau tahan napas? Bimo dan Kunti berdampingan menatap kamera
    { at: 's18', loc: 'gang', light: 'night', cam: { type: 'two', on: ['bimo', 'kunti'], side: 'front', move: 'push' },
      cast: { bimo: bimo([-0.25, 0, -9.6], { expr: 'grin', hold: 'phone', ry: 0.12 }), kunti: kunti([0.45, 0, -9.75], { expr: 'grin', ry: -0.12 }) },
      fx: [pop('😶', CUE.atau + 10, 'bimo', { dy: 0.36, dx: -0.1, size: 260, scale: 0.12, dur: 30 })] },
    // 19. CTA: wide gang, keduanya melambai
    { at: 's19', loc: 'gang', light: 'night', cam: C19,
      cast: { bimo: { at: [0.05, 0, -4.8], ry: 0.15, expr: 'smile', R: 'up', act: [{ type: 'turn', at: CUE.s19 + 2, to: 'cam' }] },
        kunti: kunti([0.85, 0, -5.6], { ry: -0.1, expr: 'smile', R: 'up', act: [{ type: 'turn', at: CUE.s19 + 6, to: 'cam' }] }) } },
  ],
};
