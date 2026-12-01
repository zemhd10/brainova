// Kampung Ngeri ep03 — Foto Beringin
import { CUE } from './cues.js';
import { OBJECTS } from './marks.js';

// papan peringatan Pak Wiryo, ditancapkan di lapangan depan beringin (prop episode ini; didaftarkan sebagai objek
// bertulisan agar check.mjs menguji framing-nya)
const SIGN_AT = [-1.75, 0, -44.7], SIGN_H = 1.05;
OBJECTS.papan_beringin = { p: [SIGN_AT[0], SIGN_H, SIGN_AT[2] + 0.02], n: [0, 0, 1], half: [0.31, 0.21], t: 1 };
const papan = { id: 'sign', at: SIGN_AT, ry: 0.0, post: SIGN_H, lines: [
  { t: 'LEWAT JAM 10 MALAM', f: 'bold 44px sans-serif' }, { t: 'DILARANG MEMOTRET', f: 'bold 44px sans-serif' },
  { t: 'BERINGIN', f: 'bold 58px sans-serif' }, { t: 'APALAGI FOTO JELEK!', f: 'bold italic 36px sans-serif', c: '#b01818' }] };
const P = [papan];

const BIMO_AT = [0.05, 0, -44.75], PI = Math.PI;
const bimo = { at: BIMO_AT, ry: PI, expr: 'grin', hold: 'phone' };
const KUNTI_A = [-0.85, 0, -46.85], KUNTI_B = [-0.85, 0, -45.45];
const kuntiA = { at: KUNTI_A, ry: 0.42, expr: 'flat' };
const kuntiB = { at: KUNTI_B, ry: 1.25, expr: 'flat' };
// barisan hantu minta difoto
const LINE = { kunti: [-1.1, 0, -46.9], poci: [-0.4, 0, -46.7], ucil: [0.35, 0, -46.5], gendu: [1.15, 0, -47.2] };
// foto bersama (CTA): Bimo di tengah barisan
const GROUP = { kunti: [-1.05, 0, -46.6], poci: [-0.5, 0, -46.4], bimo: [0.05, 0, -45.9], ucil: [0.55, 0, -46.3], gendu: [1.1, 0, -47.0] };
const toBimo = (p) => Math.atan2(BIMO_AT[0] - p[0], BIMO_AT[2] - p[2]);

export const EP = {
  title: 'Foto Beringin',
  shots: [
    // 1. hook: pohon beringin di ujung gang, papan peringatan di depan, malam gelap
    { at: 's1', loc: 'beringin', light: 'dark', cam: { type: 'free', pos: [-1.35, 1.15, -40.9], look: [-0.85, 2.6, -49], fov: 60, move: 'creep' }, props: P, cast: {} },
    // 2. Pak Wiryo menancapkan papan lalu menunjuknya
    { at: 's2', loc: 'beringin', light: 'night', cam: { type: 'medium', on: 'wiryo', side: 'left', loose: 1.25 }, props: P,
      cast: { wiryo: { at: [-1.2, 0, -44.25], ry: -0.75, expr: 'flat', R: 'reach', act: [{ type: 'hit', at: [CUE.s2 + 6, CUE.s2 + 20] }] } } },
    // 3. Bimo datang, butuh konten
    { at: 's3', loc: 'beringin', cam: { type: 'medium', on: 'bimo', side: 'front', loose: 1.2 }, props: P,
      cast: { bimo: { ...bimo, enter: { from: [0.35, 0, -41.6], by: 'walk', until: CUE.s4 - 4 } } } },
    // 4. berdiri di depan beringin
    { at: 's4', loc: 'beringin', cam: { type: 'full', on: 'bimo', side: 'front', move: 'push' }, props: P, inherit: true, cast: { bimo } },
    // 5. mengangkat HP: dari balik bahu Bimo ke pohon
    { at: 's4b', loc: 'beringin', cam: { type: 'free', pos: [0.6, 1.6, -42.7], look: [-0.15, 2.7, -49], fov: 52, move: 'push' }, props: P, inherit: true },
    // 6. CEKREK! kilat foto
    { at: 's5', loc: 'beringin', cam: { type: 'free', pos: [0.1, 1.1, -45.0], look: [0, 3.3, -49], fov: 64, move: 'static' }, flash: true, props: P, inherit: true,
      fx: [{ type: 'pop', text: 'CEKREK!', at: 's5', near: [0, 1.75, -46.9], size: 200, scale: 0.5, dur: 30 }] },
    // 7. periksa foto: menunduk ke HP
    { at: 's6', loc: 'beringin', cam: { type: 'mcu', on: 'bimo', side: 'front' }, props: P, inherit: true,
      cast: { bimo: { ...bimo, expr: 'flat', look: [0, -0.8], headTilt: 0.1 } },
      fx: [{ type: 'pop', text: 'KOSONG', at: 'kosong', near: 'bimo', size: 170, dy: 0.17, dx: -0.1, scale: 0.2, dur: 40 }] },
    // 8. Bimo lega
    { at: 's6c', loc: 'beringin', cam: { type: 'mcu', on: 'bimo', side: 'right' }, props: P, inherit: true,
      cast: { bimo: { ...bimo, expr: 'smile' } } },
    // 9. angin berhenti: wide, Bimo membeku
    { at: 's7', loc: 'beringin', light: 'dark', cam: { type: 'free', pos: [1.6, 1.4, -41.3], look: [-0.2, 2.8, -48.5], fov: 56, move: 'push' }, props: P, inherit: true,
      cast: { bimo: { ...bimo, expr: 'shock' } } },
    // 10. daun beringin bergoyang sendiri
    { at: 's7b', loc: 'beringin', light: 'night', cam: { type: 'free', pos: [1.4, 0.9, -43.3], look: [-0.1, 4.6, -49], fov: 60, move: 'creep' }, props: P, inherit: true, world: { sway: [0.3, 1] } },
    // 11. dari balik batang muncul kuntilanak
    { at: 's8', loc: 'beringin', light: 'dark', cam: { type: 'pov', from: 'bimo', on: 'kunti', fov: 48 }, props: P, inherit: true, world: { sway: 0.6 },
      cast: { kunti: { ...kuntiA, enter: { from: [-1.3, 0, -49.9], by: 'float', face: false, until: CUE.s8b - 10 } } } },
    // 12. matanya menatap tajam ke HP Bimo
    { at: 's8b', loc: 'beringin', light: 'dark', cam: { type: 'cu', on: 'kunti', side: 'front', move: 'push' }, props: P, inherit: true, world: { sway: 0.3 } },
    // 13. mendekat pelan sekali
    { at: 's9', loc: 'beringin', light: 'dark', cam: { type: 'free', pos: [2.5, 1.35, -45.5], look: [-0.3, 1.05, -44.95], fov: 54, move: 'push' }, props: P, inherit: true,
      cast: { bimo: { ...bimo, expr: 'shock' }, kunti: { ...kuntiB, enter: { from: KUNTI_A, by: 'float', face: false, until: 'bisik' } } } },
    // 14. "Ulang. Aku belum siap." — tersipu
    { at: 's10', loc: 'beringin', light: 'night', cam: { type: 'pov', from: 'bimo', on: 'kunti', fov: 62 }, props: P, inherit: true,
      cast: { kunti: { ...kuntiB, ry: toBimo(KUNTI_B), expr: 'smile', headTilt: 0.28 } } },
    // 15. ternyata itulah alasannya: Kunti berpose anggun, Bimo bengong
    { at: 's11', loc: 'beringin', cam: { type: 'free', pos: [-1.3, 1.5, -41.8], look: [-0.1, 1.25, -46.3], fov: 50 }, props: P,
      cast: { bimo: { ...bimo, expr: 'flat' }, kunti: { at: [-0.45, 0, -46.6], ry: 0.15, expr: 'smile', L: 'up', headTilt: 0.2 } } },
    // 16. insert papan: APALAGI FOTO JELEK!
    { at: 's11b', loc: 'beringin', cam: { type: 'insert', on: 'papan_beringin', move: 'push' }, props: P, inherit: true },
    // 17. hantu-hantu berdatangan, berbaris minta difoto
    { at: 's12', loc: 'beringin', cam: { type: 'free', pos: [-0.6, 2.1, -41.4], look: [0.02, 1.0, -46.9], fov: 50, move: 'static' }, props: P,
      cast: { bimo: { ...bimo, at: [1.05, 0, -44.0], expr: 'flat' },   // Bimo mundur keluar frame (sudut pandangnya)
        kunti: { at: LINE.kunti, ry: toBimo(LINE.kunti), expr: 'smile', L: 'up', headTilt: 0.2 },
        poci: { at: LINE.poci, ry: toBimo(LINE.poci), expr: 'grin', enter: { from: [-1.0, 0, -50.1], by: 'hop', hops: 4, start: CUE.s12 + 6, dur: 40 } },
        ucil: { at: LINE.ucil, ry: toBimo(LINE.ucil), expr: 'grin', enter: { from: [0.9, 0, -50.1], by: 'run', start: CUE.s12 + 22, dur: 36 } },
        gendu: { at: LINE.gendu, ry: toBimo(LINE.gendu), expr: 'smile', enter: { from: [2.4, 0, -50.4], by: 'walk', start: CUE.s12 + 36, dur: 46 } } } },
    // 18. pocong minta dari samping (POV Bimo)
    { at: 's13', loc: 'beringin', cam: { type: 'pov', from: 'bimo', on: 'poci', fov: 60 }, props: P, inherit: true, flash: ['samping'],
      cast: { bimo: { ...bimo, expr: 'flat' }, poci: { at: [-0.7, 0, -46.2], ry: toBimo([-0.7, 0, -46.2]) - 0.9, expr: 'grin', act: [{ type: 'jump', at: CUE.s13 + 2 }] } },
      fx: [{ type: 'pop', text: 'CEKREK!', at: 'samping', near: 'poci', size: 200, dy: 0.12, scale: 0.4, dur: 18 }] },
    // 19. tuyul minta dari bawah, biar kelihatan tinggi
    { at: 's14', loc: 'beringin', cam: { type: 'free', pos: [LINE.ucil[0], 0.32, LINE.ucil[2] + 1.2], look: [LINE.ucil[0], 0.98, LINE.ucil[2]], fov: 58, move: 'push' }, props: P, inherit: true,
      cast: { poci: { at: LINE.poci, ry: toBimo(LINE.poci), expr: 'grin' }, ucil: { at: LINE.ucil, ry: 0, expr: 'grin', arms: 'up' } } },
    // 20. genderuwo malu-malu memeluk rantang
    { at: 's15', loc: 'beringin', cam: { type: 'free', pos: [1.6, 1.4, -44.5], look: [1.3, 1.2, -46.7], fov: 52, move: 'push' }, props: P, inherit: true,
      cast: { ucil: { at: LINE.ucil, ry: toBimo(LINE.ucil), expr: 'grin' }, gendu: { at: [1.2, 0, -46.7], ry: toBimo([1.2, 0, -46.7]), hold: 'rantang' } } },
    // 21. ulang tujuh puluh kali: Bimo terkantuk-kantuk
    { at: 's15b', loc: 'beringin', cam: { type: 'free', pos: [-0.72, 1.22, -45.9], look: [0.05, 1.12, -44.75], fov: 44, move: 'push' }, props: P, inherit: true, flash: ['s15b', CUE.s15b + 16],
      cast: { bimo: { ...bimo, expr: 'sleep', headTilt: 0.2 } },
      fx: [{ type: 'pop', text: '70X', at: CUE.s15b + 6, near: 'bimo', color: '#ff4a3a', size: 300, dy: 0.26, dx: 0.1, scale: 0.16, dur: 50 }] },
    // 22. CTA: semua menoleh ke kamera
    { at: 's16', loc: 'beringin', light: 'night', cam: { type: 'free', pos: [0.05, 1.3, -41.6], look: [0.05, 1.2, -46.4], fov: 60, move: 'static' }, props: P,
      cast: { bimo: { at: GROUP.bimo, ry: PI, expr: 'smile', hold: 'phone', act: [{ type: 'turn', at: 's16', to: 'cam' }] },
        kunti: { at: GROUP.kunti, ry: 0.3, expr: 'smile', L: 'up', act: [{ type: 'turn', at: CUE.s16 + 4, to: 'cam' }] },
        poci: { at: GROUP.poci, ry: 0.1, expr: 'grin', act: [{ type: 'turn', at: CUE.s16 + 2, to: 'cam' }] },
        ucil: { at: GROUP.ucil, ry: -0.1, expr: 'grin', act: [{ type: 'turn', at: CUE.s16 + 6, to: 'cam' }] },
        gendu: { at: GROUP.gendu, ry: -0.3, expr: 'smile', hold: 'rantang', act: [{ type: 'turn', at: CUE.s16 + 8, to: 'cam' }] } },
      world: { flicker: [CUE.s16 + 44] } },
  ],
};
