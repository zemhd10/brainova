// Kampung Ngeri ep19 — Jangan Tanya Kenapa Dia Menangis (Kunti cuma ingin curhat dua ratus tahun)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });
const hiks = (at, p, sc = 0.3) => pop('hiks…', at, p, { color: '#d8e4ff', size: 240, scale: sc, dur: 34 });
const daun = (at, p) => pop('🍂', at, p, { size: 220, scale: 0.16, dur: 40 });

// beringin: batang di (0, -49); pagar bambu z=-40.5; Bimo menghadap pohon (ry PI)
const KSIL = [0.75, 0.55, -47.7];                  // siluet Kunti di bawah dahan, membelakangi kamera
const KDAHAN = [0.65, 1.25, -47.3];                // Kunti di dahan (dilihat dari bawah)
const KLOW = [0.55, 0.85, -46.9];                  // Kunti turun mendekat
const KTW = [0.55, 0.3, -46.85];                   // twist: melayang rendah, menghadap Bimo
const BF = [0, 0, -45.8];                          // Bimo di beringin.front
const BA = [0.15, 0, -42.3];
const B16 = [0.8, 0, -46.9], K16 = [-0.2, 0.3, -47.55], W16 = [1.65, 0, -48.0];   // subuh: Kunti kiri, Bimo tengah, Wiryo kanan belakang                       // Bimo di dekat approach
const kunti = (at, o = {}) => ({ at, ry: PI, expr: 'flat', ...o });
const bimo = (at, o = {}) => ({ at, ry: PI, expr: 'flat', ...o });

// papan pantangan di depan pohon
const SIGN_AT = [-0.95, 0, -45.2], SIGN_RY = 0.25;
const papan = { id: 'sign', at: SIGN_AT, ry: SIGN_RY, post: 1.2, lines: [
  { t: 'ADA YANG', f: 'bold 58px sans-serif' }, { t: 'MENANGIS?', f: 'bold 62px sans-serif' },
  { t: 'JANGAN DITANYA!', f: 'bold 52px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };
const signCam = (at, ry, d = 1.9, fov = 28) => { const n = [Math.sin(ry), 0, Math.cos(ry)];
  return free([at[0] + n[0] * d, 1.45, at[2] + n[2] * d], [at[0], 1.12, at[2]], fov, 'push'); };

const COLD = free([0.25, 1.05, -42.2], [0.6, 2.0, -48.2], 50, 'creep');
const COLD2 = free([0.45, 1.55, -45.2], [0.75, 1.55, -47.7], 40, 'push');
const coldOpen = (at, t0) => ({ at, loc: 'beringin', light: 'dark', cam: COLD, world: { sway: 0.6 },
  cast: { kunti: kunti(KSIL) }, fx: [hiks(t0 + 20, [1.1, 2.2, -47.0], 0.55), hiks(t0 + 62, [0.2, 1.85, -46.8], 0.45)] });

export const EP = {
  title: 'Jangan Tanya Kenapa Dia Menangis',
  shots: [
    // 1. cold open: beringin gelap, sosok putih berambut panjang membelakangi kamera, isak tangis
    coldOpen('s1', 0),
    { at: 'jangan', loc: 'beringin', light: 'dark', cam: COLD2, world: { sway: 0.6 }, cast: { kunti: kunti(KSIL) } },
    // 2. menjelang subuh: papan pantangan di bawah beringin
    { at: 's2', loc: 'beringin', light: 'dusk', cam: { ...signCam([SIGN_AT[0], 1.2, SIGN_AT[2]], SIGN_RY, 1.9, 33), move: 'creep' }, props: [papan], cast: {} },
    { at: 'subuh1', loc: 'beringin', light: 'dusk', cam: free([0.35, 1.35, -40.2], [0.1, 2.3, -49], 50, 'push'), props: [papan], cast: {}, world: { sway: 0.3 } },
    // 3. kamera turun ke akar beringin yang kosong, daun berguguran
    { at: 's3', loc: 'beringin', light: 'dark', cam: free([2.1, 1.35, -44.3], [0.9, 0.35, -47.4], 50, 'crane'), cast: {}, world: { sway: 0.5 },
      fx: [daun(CUE.s3 + 4, [1.5, 1.3, -46.2]), daun(CUE.s3 + 22, [0.95, 1.0, -46.7]), daun(CUE.hilang + 4, [1.75, 0.75, -46.5])] },
    // 4. malam itu, Bimo pulang ronda lewat gang ke arah lapangan, membawa pemukul, menguap
    { at: 's4', loc: 'gang', light: 'night', cam: free([0.45, 1.3, -35.5], [0.0, 1.05, -27.5], 42, 'creep'),
      cast: { bimo: bimo([0.05, 0, -31.0], { hold: 'stick', enter: { from: [0.1, 0, -24.5], by: 'walk', until: CUE.s5 - 4 } }) },
      fx: [pop('🥱', CUE.lapangan, 'bimo', { size: 220, dx: 0.3, dy: 0.3, scale: 0.16, dur: 30 })] },
    // 5. dari beringin, terdengar tangisan: Bimo berhenti, pohon jauh di depannya
    { at: 's5', loc: 'beringin', light: 'dark', cam: free([-0.75, 1.5, -38.7], [0.25, 1.5, -47], 46, 'creep'), world: { sway: 0.6 },
      cast: { bimo: bimo(BA, { hold: 'stick', ry: PI + 0.25, headTurn: -0.3 }) },
      fx: [hiks(CUE.tangisan + 6, [0.9, 2.3, -47.6], 0.9), hiks(CUE.jauh + 2, [0.3, 2.0, -47.8], 0.6)] },
    // 6. kata orang, tangis yang terdengar jauh, artinya dekat — CU Bimo menelan ludah
    { at: 's6', loc: 'beringin', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.25, move: 'push' }, world: { sway: 0.6 },
      cast: { bimo: bimo(BA, { hold: 'stick', expr: 'shock', look: [0, 0.2] }) } },
    // 7. angin berhenti: wide, daun mendadak diam
    { at: 's7', loc: 'beringin', light: 'dark', cam: free([0.3, 1.5, -39.4], [0, 2.6, -49], 52, 'static'), world: { sway: 0 },
      cast: { bimo: bimo(BF, { hold: 'stick', enter: { from: BA, by: 'walk', dur: 40 } }) } },
    // 8. sehelai rambut panjang turun dari atas, menyentuh pundak Bimo — sosok di belakang-atasnya membelakangi kamera (wajah tak terlihat)
    { at: 's8', loc: 'beringin', light: 'dark', cam: free([1.05, 1.15, -47.0], [0.15, 1.45, -45.6], 52, 'push'), world: { sway: 0 },
      cast: { bimo: bimo(BF, { hold: 'stick', expr: 'shock', look: [0.3, 0] }),
        kunti: kunti([0.22, 0.45, -45.3], { ry: 0.25, enter: { from: [0.22, 1.5, -45.3], by: 'float', face: false, dur: 45 } }) } },
    // 9. Bimo lupa: "Kenapa menangis?" — CU, mata melirik ke atas
    { at: 's9', loc: 'beringin', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.2, move: 'push' },
      cast: { bimo: bimo(BF, { hold: 'stick', expr: 'shock', look: [0, 0.8] }) },
      fx: [pop('?', CUE.kenapa + 6, 'bimo', { color: '#ffffff', size: 260, dx: 0.22, dy: 0.32, scale: 0.12, dur: 26 })] },
    // 10. tangisnya berhenti: sudut pandang Bimo menengadah ke sosok di dahan (wajah tertutup rambut)
    { at: 's10', loc: 'beringin', light: 'dark', cam: { type: 'pov', from: 'bimo', on: 'kunti', fov: 56, move: 'push' },
      cast: { bimo: bimo(BF, { hold: 'stick', expr: 'shock' }), kunti: kunti(KDAHAN) } },
    // lalu, bisikan: sosok turun mendekat
    { at: 'bisik', loc: 'beringin', light: 'dark', cam: { type: 'pov', from: 'bimo', on: 'kunti', fov: 50, move: 'push' },
      cast: { bimo: bimo(BF, { hold: 'stick', expr: 'shock' }), kunti: kunti(KLOW, { enter: { from: KDAHAN, by: 'float', face: false, dur: 30 } }) },
      fx: [pop('psst…', CUE.bisik + 12, [0.25, 2.55, -46.6], { color: '#d8e4ff', size: 220, scale: 0.2, dur: 30 })] },
    // 11. TWIST: "Akhirnya, ada yang nanya." — wajah Kunti terlihat, mata berkaca-kaca, tersenyum lega
    { at: 's11', loc: 'beringin', light: 'night', flash: true, cam: { type: 'mcu', on: 'kunti', side: 'front', loose: 1.15, move: 'push' }, world: { field: 1 },
      cast: { bimo: bimo(BF, { hold: 'stick', expr: 'shock' }), kunti: kunti(KTW, { ry: toward(KTW, BF), expr: 'smile', headTilt: 0.25 }) },
      fx: [pop('🥲', CUE.nanya, 'kunti', { size: 220, dx: 0.22, dy: 0.26, scale: 0.13, dur: 34 })] },
    // 12. ternyata, itu Kunti — Bimo melongo
    { at: 's12', loc: 'beringin', light: 'night', world: { field: 1 }, cam: { type: 'two', on: ['bimo', 'kunti'], move: 'creep' },
      cast: { bimo: bimo(BF, { hold: 'stick', ry: toward(BF, KTW), expr: 'flat' }), kunti: kunti(KTW, { ry: toward(KTW, BF), expr: 'grin', R: 'front' }) },
      fx: [pop('KUNTI', CUE.kunti + 2, 'kunti', { color: '#d8c8ff', size: 280, dy: 0.42, scale: 0.15, dur: 30 })] },
    // dua ratus tahun tidak ada yang mau dengar curhatnya
    { at: 'dua', loc: 'beringin', light: 'night', world: { field: 1 }, cam: { type: 'mcu', on: 'kunti', side: 'front', loose: 1.3, move: 'push' },
      cast: { bimo: bimo(BF, { hold: 'stick', ry: toward(BF, KTW), expr: 'flat' }), kunti: kunti(KTW, { ry: toward(KTW, BF) + 0.35, expr: 'grin', R: 'front', headTilt: -0.15 }) },
      fx: [pop('200\nTAHUN', CUE.dua + 4, 'kunti', { color: '#ffe81a', size: 200, dx: -0.2, dy: 0.4, scale: 0.13, dur: 40 }),
           pop('😭', CUE.curhat + 6, 'kunti', { size: 240, dx: 0.24, dy: 0.2, scale: 0.13, dur: 44 })] },
    // 13. malam itu dia cerita dari awal — Kunti dramatis, Bimo mengangguk
    { at: 's13', loc: 'beringin', light: 'night', world: { field: 1 }, cam: free([3.9, 1.55, -44.3], [0.4, 1.35, -46.45], 50, 'creep'),
      cast: { bimo: bimo(BF, { hold: 'stick', ry: toward(BF, KTW), expr: 'flat', act: [{ type: 'hit', at: [CUE.s13 + 12, CUE.s13 + 30, CUE.awal + 6, CUE.awal + 22] }] }),
        kunti: kunti(KTW, { ry: 0.35, expr: 'grin', L: 'up', act: [{ type: 'hit', at: [CUE.s13 + 20, CUE.awal + 12] }] }) },
      fx: [pop('BAB 1', CUE.s13 + 8, 'kunti', { color: '#ffffff', size: 200, dx: 0.1, dy: 0.5, scale: 0.22, dur: CUE.awal - CUE.s13 - 4 }),
           pop('BAB 47', CUE.awal + 4, 'kunti', { color: '#ffe81a', size: 200, dx: 0.1, dy: 0.5, scale: 0.26, dur: 30 })] },
    // 14. subuh: Pak Wiryo datang, menemukan Bimo di bawah beringin (membelakangi kamera)
    { at: 's14', loc: 'beringin', light: 'dusk', cam: free([0.35, 1.45, -40.6], [0.3, 1.5, -48], 46, 'push'), world: { sway: 0.2 },
      cast: { bimo: bimo([0.75, 0, -47.3], { ry: PI - 0.2, headTilt: 0.15 }),
        wiryo: { at: [-0.35, 0, -45.2], ry: toward([-0.35, 0, -45.2], [0.75, 0, -47.3]), expr: 'shock', enter: { from: [-0.4, 0, -41.6], by: 'walk', dur: 45 } } } },
    // 15. Bimo berbalik: mata bengkak, ikut menangis; Kunti tersenyum puas di belakang
    { at: 's15', loc: 'beringin', light: 'dusk', cam: free([0.95, 1.55, -44.9], [1.05, 1.5, -47.6], 46, 'push'),
      cast: { bimo: bimo([0.75, 0, -47.3], { ry: 0.15, expr: 'sleep', headTilt: 0.18 }),
        kunti: kunti([1.45, 0.3, -48.1], { ry: -0.2, expr: 'smile', headTilt: -0.15 }) },
      fx: [pop('😭', CUE.nangis + 2, 'bimo', { size: 240, dx: -0.3, dy: 0.25, scale: 0.12, dur: 26 })] },
    // 16. suaranya habis, semalaman menjawab "Sabar, Kak." — Bimo menepuk udara, Wiryo menggeleng
    { at: 's16', loc: 'beringin', light: 'dusk', cam: free([0.7, 1.55, -42.5], [0.7, 1.3, -47.2], 50, 'creep'),
      cast: { bimo: bimo(B16, { ry: toward(B16, K16), expr: 'flat', R: 'front', act: [{ type: 'hit', at: [CUE.sabar, CUE.sabar + 8, CUE.sabar + 16] }] }),
        kunti: kunti(K16, { ry: toward(K16, B16) + 0.4, expr: 'grin' }),
        wiryo: { at: W16, ry: toward(W16, [0.4, 0, -43.4]) - 0.5, expr: 'flat', headTurn: 0.35 } },
      fx: [pop('SABAR,\nKAK', CUE.sabar + 2, [0.5, 2.1, -46.6], { color: '#ffffff', size: 180, scale: 0.2, dur: 50 }),
           pop('SABAR,\nKAK', CUE.sabar + 10, [1.0, 2.45, -46.9], { color: '#ffe81a', size: 180, scale: 0.2, dur: 42 }),
           pop('SABAR,\nKAK', CUE.sabar + 18, [0.3, 2.8, -46.8], { color: '#ffffff', size: 180, scale: 0.2, dur: 34 })] },
    // 17. loop: malam ini, beringin menangis lagi
    coldOpen('s17', CUE.s17),
    // 18. kamu bertanya, atau pura-pura tidak dengar? — Bimo menutup telinga, Kunti melambai penuh harap
    { at: 's18', loc: 'beringin', light: 'night', world: { field: 1 }, cam: free([0.4, 1.45, -42.0], [0.3, 1.25, -46.6], 50, 'push'),
      cast: { bimo: bimo([-0.35, 0, -45.6], { ry: 0.3, expr: 'shock', L: 'belly', R: 'belly' }),
        kunti: kunti([0.85, 0.3, -46.9], { ry: -0.15, expr: 'smile', R: 'up', act: [{ type: 'turn', at: CUE.s18 + 2, to: 'cam' }] }) },
      fx: [pop('🙈', CUE.atau + 4, 'bimo', { size: 220, dx: -0.3, dy: 0.35, scale: 0.18, dur: 30 })] },
    // 19. CTA: pos ronda, Bimo & Kunti melambai
    { at: 's19', loc: 'pos', light: 'night', cam: free([2.9, 1.5, -4.7], [-1.3, 0.9, -4.75], 54, 'static'), world: { lampOff: 3 },
      cast: { bimo: { at: 'pos.front1', ry: E, expr: 'smile', R: 'up', act: [{ type: 'turn', at: CUE.s19 + 2, to: 'cam' }] },
        kunti: { at: 'pos.behind', ry: E, expr: 'smile', R: 'up' } } },
  ],
};
