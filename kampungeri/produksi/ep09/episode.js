// Kampung Ngeri ep09 — Jangan Tatap Bola Api (debut Banas sebagai hantu utama)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0.32, scale: 0.17, dur: 22, ...o });

// listrik padam: semua lampu gang, lampu pos, warung, dan rumah mati
const BO = { lampOff: 6, hut: 0, warung: 0, rumah: 0 };
// papan aturan Pak Wiryo di tiang depan-kiri pos ronda (objek "board_rule")
const BOARD_AT = [-2.102, 1.55, -3.78];
const papan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'BOLA API LEWAT?', f: 'bold 54px sans-serif' }, { t: 'JANGAN', f: 'bold 64px sans-serif', c: '#b01818' },
  { t: 'DITATAP!', f: 'bold 64px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 36px sans-serif' }] };

// gang: Bimo berjalan pulang ke arah -z, berhenti di BIMO; Banas datang dari ujung gang
const BIMO = [0.2, 0, -4.8];
const B_FAR = [0.1, 0.6, -13.0], B_MID = [0.15, 0.45, -8.6], B_NEAR = [0.2, 0.1, -6.0];
const bimo = (o = {}) => ({ at: BIMO, ry: PI, expr: 'flat', ...o });
const banas = (at, o = {}) => ({ at, ry: 0, expr: 'flat', ...o });
// cold open / loop: Banas kecil di ujung gang gelap
const OPEN_CAM = { type: 'free', pos: [0.4, 1.3, -12.2], look: [0.3, 0.95, -20], fov: 40, move: 'creep' };
const B_OPEN = [0.3, 0.5, -20];
// warung
const W_BANAS = [1.25, 0.25, -15.3];

export const EP = {
  title: 'Jangan Tatap Bola Api',
  shots: [
    // 1. cold open: gang gelap, satu-satunya cahaya adalah bola api kecil di ujung gang
    { at: 's1', loc: 'gang', light: 'dark', world: BO, cam: OPEN_CAM,
      cast: { banas: banas(B_OPEN, { scale: 0.7, glow: [2.2, 4.5] }) } },
    // 2. pesan Pak Wiryo: menunjuk papan aturan di pos ronda
    { at: 's2', loc: 'pos', light: 'night', cam: { type: 'free', pos: [0.9, 1.4, -2.4], look: [-1.7, 1.15, -3.4], fov: 40, move: 'creep' },
      props: [papan], cast: { wiryo: { at: [-1.35, 0, -3.1], ry: 1.1, expr: 'flat', R: 'up' } } },
    // 3. listrik kampung padam: lampu gang mati satu per satu
    { at: 's3', loc: 'gang', light: 'night', cam: { type: 'wide', move: 'static' }, world: { lampOff: [0, 6], hut: [1, 0], warung: [1, 0], rumah: [1, 0] }, cast: {} },
    // 4. Bimo pulang ronda sendirian, cuma diterangi HP
    { at: 's4', loc: 'gang', light: 'dark', world: BO, cam: { type: 'free', pos: [1.1, 1.3, -7.6], look: [0.2, 1.0, -3.9], fov: 40, move: 'creep' },
      cast: { bimo: bimo({ hold: 'phone', enter: { from: [0.2, 0, -1.2], by: 'walk', until: CUE.s5 - 6 } }) } },
    // 5. di ujung gang muncul cahaya oranye (dari balik bahu Bimo)
    { at: 's5', loc: 'gang', light: 'dark', world: BO, cam: { type: 'free', pos: [0.42, 1.45, -3.0], look: [0.0, 1.0, -13], fov: 36, move: 'creep' },
      cast: { bimo: bimo({ hold: 'phone' }), banas: banas(B_FAR, { scale: 0.7, glow: [2.4, 5], enter: { from: [0.1, 0.75, -18], by: 'float', start: CUE.s5 + 15, until: CUE.bola } }) } },
    // 6. melayang pelan ke arahnya
    { at: 's6', loc: 'gang', light: 'dark', world: BO, cam: { type: 'medium', on: 'banas', side: 'right', loose: 1.3, move: 'static' }, inherit: true,
      cast: { banas: banas(B_MID, { scale: 0.7, glow: [2.4, 5], enter: { from: B_FAR, by: 'float', until: CUE.s7 - 4 } }) } },
    // 7. Bimo lupa pesan itu, menurunkan HP dan menatap
    { at: 's7', loc: 'gang', light: 'dark', world: BO, cam: { type: 'cu', on: 'bimo', side: 'front', move: 'push' }, inherit: true,
      cast: { bimo: bimo({ L: 'hang', R: 'hang' }), banas: banas(B_MID, { scale: 0.7, glow: [2.4, 5] }) } },
    // 8. apinya membesar
    { at: 's8', loc: 'gang', light: 'dark', world: BO, cam: { type: 'medium', on: 'banas', side: 'right', loose: 1.4, move: 'static' }, inherit: true,
      cast: { banas: banas(B_MID, { scale: 0.7, glow: [2.4, 5], grow: { at: CUE.s8 + 14, to: 1.0, dur: 26 } }) } },
    // 9. Bimo terus menatap, kaku
    { at: 's8b', loc: 'gang', light: 'dark', world: BO, cam: { type: 'mcu', on: 'bimo', side: 'left', move: 'push' }, inherit: true,
      cast: { bimo: bimo({ expr: 'shock', L: 'hang', R: 'hang' }), banas: banas(B_MID, { scale: 1.0, glow: [2.4, 5] }) } },
    // 10. makin besar, makin panas, makin dekat
    { at: 's9', loc: 'gang', light: 'dark', world: BO, cam: { type: 'free', pos: [1.3, 1.35, -2.6], look: [0.2, 1.0, -6.0], fov: 44, move: 'push' }, inherit: true,
      cast: { banas: banas(B_NEAR, { scale: 1.0, glow: [2.4, 5], enter: { from: B_MID, by: 'float', until: CUE.dekat + 12 }, grow: { at: CUE.panas, to: 1.4, dur: 30 } }) },
      fx: [pop('PANAS!', CUE.panas + 2, 'bimo', { color: '#ff7a1e', size: 200, dy: 0.42, dx: 0.6, scale: 0.3, dur: 26 })] },
    // 11. bola api berhenti di depan wajahnya
    { at: 's10', loc: 'gang', light: 'dark', world: BO, cam: { type: 'free', pos: [0.95, 1.45, -3.0], look: [0.15, 1.15, -6.0], fov: 44, move: 'push' }, inherit: true,
      cast: { banas: banas(B_NEAR, { scale: 1.4, glow: [2.4, 5] }) } },
    // 12. lalu berbisik: wajah Bimo diterangi cahaya oranye
    { at: 'bisik', loc: 'gang', light: 'dark', world: BO, cam: { type: 'free', pos: [-0.75, 1.22, -6.0], look: [0.15, 1.12, -4.85], fov: 42, move: 'push' }, inherit: true },
    // 13. "Jangan dilihatin terus. Aku malu."
    { at: 's11', loc: 'gang', light: 'dark', world: BO, cam: { type: 'free', pos: [-1.1, 1.4, -3.75], look: [0.2, 1.3, -6.0], fov: 42, move: 'push' }, inherit: true,
      cast: { banas: banas(B_NEAR, { scale: 1.4, expr: 'smile', headTilt: 0.2, look: [0.6, -0.1], glow: [2.4, 5], grow: { at: CUE.malu, to: 1.6, dur: 14 } }) },
      fx: [pop('MALU', CUE.malu + 4, 'banas', { color: '#ff8ab0', size: 200, dy: 0.62, scale: 0.26, dur: 26 })] },
    // 14. ternyata itu Banas
    { at: 's12', loc: 'gang', light: 'dark', world: BO, cam: { type: 'free', pos: [1.5, 1.35, -2.7], look: [0.2, 1.15, -5.5], fov: 44, move: 'creep' }, inherit: true,
      cast: { bimo: bimo({ expr: 'shock', L: 'hang', R: 'hang' }), banas: banas(B_NEAR, { scale: 1.6, expr: 'smile', headTilt: 0.2, glow: [2.4, 5] }) },
      fx: [pop('BANAS', CUE.banas + 4, 'banas', { color: '#ffe81a', size: 200, dy: 0.72, scale: 0.34, dur: 40 })] },
    // 15. banaspati paling pemalu sekampung
    { at: 'pemalu', loc: 'gang', light: 'dark', world: BO, cam: { type: 'free', pos: [1.25, 1.4, -3.0], look: [0.2, 1.35, -6.0], fov: 46, move: 'push' }, inherit: true },
    // 16. makin ditatap... Bimo sengaja menatap sambil menyipit
    { at: 's13', loc: 'gang', light: 'dark', world: BO, cam: { type: 'free', pos: [1.25, 1.25, -6.2], look: [0.2, 1.15, -4.8], fov: 40, move: 'push' }, inherit: true,
      cast: { bimo: bimo({ expr: 'grin', L: 'hang', R: 'hang' }) } },
    // 17. ...makin besar apinya
    { at: 'besar2', loc: 'gang', light: 'dark', world: BO, cam: { type: 'free', pos: [-1.2, 1.5, -2.6], look: [0.2, 1.35, -6.0], fov: 48, move: 'creep' }, inherit: true,
      cast: { banas: banas(B_NEAR, { scale: 1.6, expr: 'smile', headTilt: 0.2, glow: [2.4, 5], grow: { at: CUE.besar2 + 4, to: 1.9, dur: 20 } }) } },
    // 18. tiap listrik padam, warga menatapnya ramai-ramai di pos ronda
    { at: 's14', loc: 'pos', light: 'dark', world: BO, cam: { type: 'wide', move: 'push' },
      cast: { banas: { at: [-3.25, 0.15, -4.95], ry: E, expr: 'smile', headTilt: 0.15, scale: 1.8, glow: [4, 8] },
              wiryo: { at: 'pos.front1', expr: 'grin' }, bimo: { at: 'pos.front2', expr: 'grin' }, poci: { at: 'pos.front3', expr: 'grin' } } },
    // 19. gang jadi terang benderang
    { at: 's15', loc: 'gang', light: 'night', world: BO, cam: { type: 'wide', move: 'creep' },
      cast: { banas: banas([0, 0.3, -9.5], { scale: 2.2, expr: 'smile', headTilt: 0.15, glow: [10, 16] }) } },
    // 20. gorengan Bu Ningsih matang sendiri
    { at: 's16', loc: 'warung', light: 'dark', world: BO, cam: { type: 'free', pos: [0.4, 2.5, -13.4], look: [2.1, 0.8, -16.0], fov: 46, move: 'push' },
      props: [{ id: 'gorengan', at: [2.12, 0.87, -16.25] }],
      cast: { ningsih: { at: 'warung.counter', expr: 'grin' }, banas: { at: W_BANAS, ry: 1.0, expr: 'smile', scale: 1.1, glow: [4, 7] } },
      fx: [{ type: 'steam', on: 'gorengan' }] },
    // 21. loop ke cold open: kamu tega menatapnya...
    { at: 's17', loc: 'gang', light: 'dark', world: BO, cam: OPEN_CAM,
      cast: { banas: banas(B_OPEN, { scale: 0.7, glow: [2.2, 4.5] }) } },
    // 22. ...atau pura-pura tidak lihat? Banas melirik kamera, tersipu
    { at: 'atau', loc: 'gang', light: 'dark', world: BO, cam: { type: 'mcu', on: 'banas', side: 'front', loose: 1.1, move: 'push' },
      cast: { banas: banas(B_OPEN, { scale: 0.7, expr: 'smile', headTilt: 0.2, look: [0.4, 0], glow: [2.2, 4.5] }) } },
    // 23. CTA: Bimo, Pak Wiryo, dan Banas menoleh ke kamera; api Banas berkobar
    { at: 's18', loc: 'gang', light: 'dark', world: BO, cam: { type: 'free', pos: [0.35, 1.45, -1.4], look: [0.05, 1.05, -6.6], fov: 50, move: 'static' },
      cast: { bimo: { at: [0.65, 0, -5.3], ry: PI, expr: 'smile', act: [{ type: 'turn', at: CUE.s18 + 4, to: 'cam' }] },
              wiryo: { at: [-0.6, 0, -5.7], ry: PI, expr: 'smile', act: [{ type: 'turn', at: CUE.s18 + 9, to: 'cam' }] },
              banas: banas([0.05, 0.25, -8.4], { scale: 1.2, expr: 'smile', headTilt: 0.2, glow: [4, 8], grow: { at: CUE.besok, to: 1.6, dur: 16 } }) } },
  ],
};
