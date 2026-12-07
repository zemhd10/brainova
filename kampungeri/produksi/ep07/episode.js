// Kampung Ngeri ep07 — Tawa Pelan di Belakangmu (Kunti numpang wifi warung)
import { CUE } from './cues.js';
import { OBJECTS } from './marks.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0.32, scale: 0.17, dur: 22, ...o });

// papan pantangan di tiang depan-kiri pos ronda (objek bertulisan "board_rule" di marks.js)
const BOARD_AT = [-2.102, 1.55, -3.78];
const papanAturan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'DENGAR TAWA', f: 'bold 56px sans-serif' }, { t: 'PELAN?', f: 'bold 56px sans-serif' },
  { t: 'JANGAN MENOLEH!', f: 'bold 50px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };

// papan wifi di samping meja warung (menghadap jalan, -x)
// (di dinding samping dalam warung, menghadap -z)
const SIGN_W = [3.1, 1.85, -14.47];
OBJECTS.papan_wifi = { p: SIGN_W, n: [0, 0, -1], half: [0.31, 0.21], t: 1 };
const papanWifi = { id: 'sign', at: SIGN_W, ry: PI, lines: [
  { t: 'WIFI:', f: 'bold 50px sans-serif' }, { t: 'WARUNGNINGSIH', f: 'bold 50px sans-serif', c: '#1a4a8a' },
  { t: 'PASS:', f: 'bold 44px sans-serif' }, { t: 'GORENGAN123', f: 'bold 54px sans-serif', c: '#b01818' }] };
const W = [papanWifi];

// warung: Bimo di depan meja, Bu Ningsih di balik meja, Kunti di bangku samping warung
const BIMO_AT = [1.0, 0, -16.8];
const BIMO_OUT = -0.671;                                   // sudah berbalik mau pulang (bangku tepat di belakangnya)
const BIMO_BACK = toward(BIMO_AT, [2.35, 0, -18.5]);      // menoleh ke bangku
const bimo = (o = {}) => ({ at: BIMO_AT, ry: BIMO_OUT, expr: 'shock', hold: 'gorengan', ...o });
const ningsih = (o = {}) => ({ at: 'warung.counter', expr: 'flat', ...o });
const kuntiB = (o = {}) => ({ at: 'warung.bench1', pose: 'sit', expr: 'grin', hold: 'phone', ...o });

// gang gelap (pembuka & penutup loop)
const GANG_CAM = { type: 'free', pos: [0.0, 1.45, -12.5], look: [0.4, 1.2, -20], fov: 40, move: 'push' };

export const EP = {
  title: 'Tawa Pelan di Belakangmu',
  shots: [
    // 1. hook: gang gelap, siluet putih melayang melintas lalu hilang di balik tembok warung
    { at: 's1', loc: 'gang', light: 'dark', cam: GANG_CAM,
      cast: { kunti: { at: [2.9, 0, -19.4], expr: 'flat', enter: { from: [-0.9, 0, -20.0], by: 'float', start: 0, until: 170 } } } },
    // 2. insert papan pantangan
    { at: 'jangan1', loc: 'pos', light: 'night', cam: { type: 'insert', on: 'board_rule', move: 'push' }, props: [papanAturan], cast: {} },
    // 3. malam itu: warung Bu Ningsih, Bimo membeli
    { at: 's3', loc: 'warung', light: 'night', cam: { type: 'free', pos: [-1.3, 1.7, -13.4], look: [2.1, 1.35, -17.1], fov: 54, move: 'push' }, props: W,
      cast: { bimo: { at: BIMO_AT, ry: E, expr: 'smile', arms: 'front', enter: { from: [-0.2, 0, -15.2], by: 'walk', start: CUE.s3, until: CUE.terima - 8 } }, ningsih: ningsih({ expr: 'smile', arms: 'front' }) } },
    // 4. menerima bungkus gorengan lalu berbalik mau pulang
    { at: 'terima', loc: 'warung', light: 'night', cam: { type: 'two', on: ['bimo', 'ningsih'], move: 'push' }, props: W,
      cast: { bimo: { at: BIMO_AT, ry: E, expr: 'grin', hold: 'gorengan' }, ningsih: ningsih({ expr: 'smile', R: 'reach', L: 'front' }) } },
    // 5. lalu terdengar tawa: CU Bimo membeku, mata melirik, lampu warung berkedip
    { at: 's4', loc: 'warung', light: 'night', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.15, move: 'push' }, props: W,
      cast: { bimo: bimo({ look: [0.55, 0] }), ningsih: ningsih({ hold: 'book', look: [0, -0.5] }) },
      world: { flicker: ['hihi1'] },
      fx: [pop('hihihi…', CUE.hihi1 + 2, 'bimo', { color: '#e8f0ff', size: 150, dx: 0.0, dz: -0.35, dy: 0.12, scale: 0.16, dur: 30 })] },
    // 6. dari depan: Bimo kaku, bangku gelap kabur di belakangnya
    { at: 's5', loc: 'warung', light: 'dark', cam: { type: 'free', pos: [-0.43, 1.3, -15.0], look: [1.05, 0.95, -16.9], fov: 40, move: 'push' }, dof: { cinf: 8 }, props: W,
      cast: { bimo: bimo(), ningsih: ningsih({ hold: 'book', look: [0, -0.5] }) } },
    // 7. tawanya makin dekat
    { at: 's6', loc: 'warung', light: 'dark', cam: { type: 'mcu', on: 'bimo', side: 'front', move: 'push' }, props: W, inherit: true,
      fx: [pop('HIHIHI…', CUE.hihi2 + 2, 'bimo', { color: '#e8f0ff', size: 170, dx: 0.1, dz: -0.3, dy: 0.2, scale: 0.2, dur: 30 })] },
    // 8. keringat dingin menetes
    { at: 'keringat', loc: 'warung', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 0.95, move: 'push' }, props: W, inherit: true,
      cast: { bimo: bimo({ act: [{ type: 'tilt', at: CUE.keringat + 10, deg: 3, dur: 40 }] }) },
      fx: [pop('💧', CUE.keringat + 6, 'bimo', { size: 260, dx: -0.13, dz: 0.1, dy: 0.12, scale: 0.08, dur: 40 }),
           pop('💧', CUE.keringat + 30, 'bimo', { size: 260, dx: 0.14, dz: 0.08, dy: 0.05, scale: 0.07, dur: 36 })] },
    // 9. akhirnya Bimo menoleh juga (kamera di samping, Bimo berputar pelan)
    { at: 's7', loc: 'warung', light: 'dark', cam: { type: 'free', pos: [1.7, 1.38, -17.68], look: [0.9, 0.98, -16.66], fov: 56, move: 'push' }, props: W,
      cast: { bimo: bimo({ act: [{ type: 'tilt', at: CUE.s7, deg: 4, dur: 34 }, { type: 'turn', at: 'noleh', to: BIMO_BACK }] }) } },
    // 10. reveal: sudut pandang Bimo — Kunti duduk di bangku menatap HP
    { at: 's8', loc: 'warung', light: 'night', cam: { type: 'pov', from: 'bimo', on: 'kunti', fov: 40, move: 'push' }, props: W,
      cast: { bimo: bimo({ ry: BIMO_BACK }), ningsih: ningsih({ hold: 'book', look: [0, -0.5] }), kunti: kuntiB({ look: [0, -0.5] }) } },
    // 11. Kunti duduk menatap HP
    { at: 'kunti', loc: 'warung', light: 'night', cam: { type: 'medium', on: 'kunti', side: 'front', loose: 0.75, move: 'creep' }, props: W, inherit: true },
    // 12. cekikikan
    { at: 'cekikik', loc: 'warung', light: 'night', cam: { type: 'cu', on: 'kunti', side: 'front', loose: 1.2, move: 'push' }, props: W, inherit: true,
      cast: { kunti: kuntiB({ look: [0, -0.4], headTilt: 0.15 }) },
      fx: [pop('hihihi', CUE.cekikik + 4, 'kunti', { color: '#e8f0ff', size: 150, dx: 0, dz: 0.25, dy: 0.3, scale: 0.15, dur: 34 })] },
    // 13. menonton video kucing
    { at: 'kucing', loc: 'warung', light: 'night', cam: { type: 'medium', on: 'kunti', side: 'right', loose: 0.9, move: 'push' }, props: W, inherit: true,
      fx: [pop('🐱', CUE.kucing + 2, 'kunti', { size: 300, dx: -0.25, dz: 0.4, dy: 0.05, scale: 0.26, dur: 38 }),
           pop('😹', CUE.kucing + 14, 'kunti', { size: 300, dx: -0.25, dz: -0.35, dy: 0.25, scale: 0.2, dur: 26 })] },
    // 14. ternyata: papan wifi warung
    { at: 's9', loc: 'warung', light: 'night', cam: { type: 'insert', on: 'papan_wifi', move: 'push' }, props: W, inherit: true },
    // 15. Kunti mengacungkan tangan ke Bimo
    { at: 'wifi1', loc: 'warung', light: 'night', cam: { type: 'medium', on: 'kunti', side: 'front', loose: 0.75, move: 'creep' }, props: W, inherit: true,
      cast: { kunti: kuntiB({ L: 'up', headTilt: 0.2 }) },
      fx: [pop('👍', CUE.wifi1 + 4, 'kunti', { size: 300, dx: -0.1, dz: 0.3, dy: 0.12, scale: 0.22, dur: 30 })] },
    // 16. tawanya pelan: Bimo melongo
    { at: 's10', loc: 'warung', light: 'night', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.2, move: 'push' }, props: W, inherit: true,
      cast: { bimo: bimo({ ry: BIMO_BACK }) } },
    // 16b. sungkan: Kunti menunduk sopan
    { at: 'sungkan', loc: 'warung', light: 'night', cam: { type: 'medium', on: 'kunti', side: 'front', loose: 0.75, move: 'creep' }, props: W, inherit: true,
      cast: { kunti: kuntiB({ expr: 'flat', look: [0.3, -0.3], act: [{ type: 'lean', at: CUE.sungkan + 6, deg: 16, dur: 18 }] }) },
      fx: [pop('😅', CUE.sungkan + 10, 'kunti', { size: 300, dx: -0.1, dz: 0.25, dy: 0.2, scale: 0.22, dur: 34 })] },
    // 17. Bu Ningsih geleng kepala, menyerahkan kembalian
    { at: 's11', loc: 'warung', light: 'night', cam: { type: 'free', pos: [0.4, 1.6, -16.0], look: [2.6, 1.2, -16.0], fov: 36, move: 'push' }, props: W, inherit: true,
      cast: { ningsih: ningsih({ R: 'reach', L: 'front', headTilt: -0.12, act: [{ type: 'tilt', at: CUE.geleng, deg: -4, dur: 20 }] }) },
      fx: [pop('ck ck ck…', CUE.geleng + 4, 'ningsih', { color: '#ffffff', size: 150, dx: -0.3, dz: 0.0, dy: 0.17, scale: 0.26, dur: 36 })] },
    // 18. tawa jauh: Kunti pindah ke teras rumah Pak Wiryo, pintu terbuka
    { at: 's12', loc: 'rumah', light: 'night', cam: { type: 'free', pos: [0.3, 1.35, -23.6], look: [-2.8, 1.0, -26.0], fov: 46, move: 'creep' }, world: { door: [0, 1] },
      cast: { kunti: { at: 'rumah.chair', pose: 'sit', expr: 'grin', hold: 'phone', look: [0.2, -0.4] }, wiryo: { at: [-2.9, 0.15, -25.4], ry: 2.3, expr: 'flat', arms: 'hang' } },
      fx: [pop('HIHIHI!!', CUE.jauh + 2, 'kunti', { color: '#e8f0ff', size: 160, dx: 0.2, dz: 0.7, dy: 0.5, scale: 0.4, dur: 40 })] },
    // 19. Pak Wiryo kesal
    { at: 'wiryo', loc: 'rumah', light: 'night', cam: { type: 'mcu', on: 'wiryo', side: 'right', move: 'creep' }, world: { door: 1 }, inherit: true,
      fx: [pop('💢', CUE.wiryo + 4, 'wiryo', { size: 300, dx: 0.1, dz: 0.2, dy: 0.24, scale: 0.18, dur: 30 })] },
    // 20. wifinya lebih kencang
    { at: 's13', loc: 'rumah', light: 'night', cam: { type: 'cu', on: 'kunti', side: 'front', loose: 1.2, move: 'push' }, world: { door: 1 }, inherit: true,
      fx: [pop('📶', CUE.s13 + 2, 'kunti', { size: 300, dx: 0.05, dz: 0.22, dy: 0.28, scale: 0.18, dur: 34 }),
           pop('✓', CUE.s13 + 12, 'kunti', { color: '#3ee05a', size: 380, dx: 0.05, dz: -0.2, dy: 0.3, scale: 0.18, dur: 24 })] },
    // 21. loop: gang gelap, siluet yang sama, wajah diterangi HP
    { at: 's14', loc: 'gang', light: 'dark', cam: { ...GANG_CAM, look: [0.35, 1.2, -20], fov: 34, move: 'push' },
      cast: { kunti: { at: 'gang.dark', ry: 0, expr: 'grin', hold: 'phone', look: [0, -0.4] } } },
    // 22. cek dulu, wifinya sudah dikunci belum?
    { at: 'cek', loc: 'gang', light: 'dark', cam: { type: 'medium', on: 'kunti', side: 'front', move: 'push' }, inherit: true,
      fx: [pop('🔒?', CUE.kunci + 2, 'kunti', { size: 260, dx: 0, dz: 0.2, dy: 0.38, scale: 0.26, dur: 40 })] },
    // 23. Bimo di gang memeluk gorengan, menatap kamera
    { at: 's15', loc: 'gang', light: 'night', cam: { type: 'mcu', on: 'bimo', side: 'front', loose: 1.2, move: 'push' },
      cast: { bimo: { at: 'gang.mid', ry: 0, expr: 'shock', hold: 'gorengan' } },
      fx: [pop('?', CUE.lari + 2, 'bimo', { color: '#ffe81a', size: 420, dx: 0.2, dz: 0, dy: 0.3, scale: 0.2, dur: 26 })] },
    // 24. CTA: warung malam, Kunti melambai dengan HP, Bimo dan Bu Ningsih menoleh ke kamera
    { at: 's16', loc: 'warung', light: 'night', cam: { type: 'free', pos: [-0.2, 1.2, -21.6], look: [2.1, 0.85, -17.4], fov: 54, move: 'static' }, props: W,
      cast: { kunti: kuntiB({ L: 'up', act: [{ type: 'turn', at: CUE.s16 + 4, to: 'cam' }] }),
        bimo: { at: [1.75, 0, -18.1], ry: toward([1.75, 0, -18.1], [2.35, 0, -18.5]), expr: 'smile', hold: 'gorengan', act: [{ type: 'turn', at: CUE.s16 + 8, to: 'cam' }] },
        ningsih: { at: [1.1, 0, -17.4], ry: toward([1.1, 0, -17.4], [2.35, 0, -18.5]), expr: 'smile', arms: 'front', act: [{ type: 'turn', at: CUE.s16 + 12, to: 'cam' }] } } },
  ],
};
