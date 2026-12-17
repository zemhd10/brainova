// Kampung Ngeri ep18 — Kerikil di Genteng Tengah Malam (genderuwo salah rumah, mau ngapel ke Bu Ningsih)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const toward = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });

// rumah warga: fasad x=-3.85, pintu z=-25, teras y=0.15, atap teras (genteng) di y≈2.6–2.9
const ROOF = (k = 0) => [-2.3 - 0.1 * k, 2.72 + 0.05 * k, -25.3 + 0.4 * k];       // titik pop "TIK" di genteng
const tik = (at, k = 0, sc = 0.2) => pop('TIK', at, ROOF(k), { color: '#ffffff', size: 220, scale: sc, dur: 16 });

const RDARK = { lampOff: 3, rumah: 0.08, door: 0 };          // gelap: lampu teras & lampu gang dekat rumah padam
const RLIT = { lampOff: 0, rumah: 1.0, door: 0 };            // lampu teras menyala (redup hangat)

const bimo = (at, o = {}) => ({ at, expr: 'flat', ...o });
// Gendu sebelum twist: siluet hitam (shade) — mata merahnya (MeshBasicMaterial) tetap menyala
const bayang = (at, o = {}) => ({ at, shade: true, ...o });
const gendu = (at, o = {}) => ({ at, ...o });

// cold open / loop: kamera rendah dari halaman ke genteng, sosok bermata merah di tepi halaman
const GEYE = [-1.37, 0, -23.96];
const COLD = free([0.9, 0.6, -27.6], [-2.4, 1.75, -24.2], 54, 'creep');
const EYES = free([-0.4, 1.25, -26.5], [-1.37, 1.42, -23.96], 36, 'push');
const coldOpen = (at, k0) => ({ at, loc: 'rumah', light: 'dark', cam: COLD, world: RDARK,
  cast: { gendu: bayang(GEYE, { ry: toward(GEYE, [0.55, 0, -28.4]) }) },
  fx: [tik(k0 + 14, 0, 0.22), tik(k0 + 40, 1, 0.26), tik(k0 + 62, 2, 0.3)] });

// beringin: papan pantangan di depan pohon
const SIGN1_AT = [-0.95, 0, -45.2], SIGN1_RY = 0.25;
const papanPantang = { id: 'sign', at: SIGN1_AT, ry: SIGN1_RY, post: 1.2, lines: [
  { t: 'GENTENG DILEMPARI', f: 'bold 50px sans-serif' }, { t: 'KERIKIL?', f: 'bold 58px sans-serif' },
  { t: 'JANGAN KELUAR!', f: 'bold 56px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };
const signCam = (at, ry, d = 1.9, fov = 28) => { const n = [Math.sin(ry), 0, Math.cos(ry)];
  return free([at[0] + n[0] * d, 1.45, at[2] + n[2] * d], [at[0], 1.12, at[2]], fov, 'push'); };

// halaman rumah: papan "bukan warung"
const SIGN2_AT = [-1.35, 0, -26.5], SIGN2_RY = E - 0.25;
const papanRumah = { id: 'sign', at: SIGN2_AT, ry: SIGN2_RY, post: 1.2, lines: [
  { t: 'RUMAH BIMO', f: 'bold 62px sans-serif' }, { t: 'BUKAN', f: 'bold 58px sans-serif' },
  { t: 'WARUNG!', f: 'bold 72px sans-serif', c: '#b01818' }] };

// beringin: papan les merayu
const SIGN3_AT = [-1.0, 0, -46.4], SIGN3_RY = 0.3;
const papanLes = { id: 'sign', at: SIGN3_AT, ry: SIGN3_RY, post: 1.2, lines: [
  { t: 'CARA NGAPEL:', f: 'bold 58px sans-serif', c: '#1a3a8a' }, { t: '1. JANGAN', f: 'bold 58px sans-serif' },
  { t: 'SALAH RUMAH', f: 'bold 58px sans-serif', c: '#b01818' }] };

// pintu & ambang
const BD = [-3.55, 0.15, -25.0];                  // Bimo di ambang pintu (rumah tanpa interior: latar gelap)
const GD = [-2.1, 0, -25.0];                      // Gendu tepat di depan teras, menghadap pintu
const GY = [-0.35, 0, -23.9];                     // Gendu di halaman (bernapas, siluet)
const breathe = { type: 'rub', at: 0, amp: 0.025, period: 44, tilt: 0 };

export const EP = {
  title: 'Kerikil di Genteng Tengah Malam',
  shots: [
    // 1. cold open: rumah gelap, "TIK" di genteng, sepasang mata merah di tepi halaman
    coldOpen('s1', 0),
    { at: 'jangan', loc: 'rumah', light: 'dark', cam: EYES, world: RDARK, cast: { gendu: bayang(GEYE, { ry: toward(GEYE, [-0.2, 0, -25.6]) }) } },
    // 2. beringin gelap
    { at: 's2', loc: 'beringin', light: 'dark', cam: free([0.35, 1.35, -40.2], [0.1, 2.3, -49], 50, 'push'), props: [papanPantang], cast: {} },
    { at: 'tiap', loc: 'beringin', light: 'dark', cam: { ...signCam([SIGN1_AT[0], 1.2, SIGN1_AT[2]], SIGN1_RY, 1.9, 33), move: 'creep' }, props: [papanPantang], cast: {} },
    // 3. malam itu, Bimo sendirian di teras, main HP
    { at: 's3', loc: 'rumah', light: 'night', world: RLIT, cam: free([-1.0, 1.2, -26.05], [-3.0, 0.92, -27.0], 40, 'creep'),
      cast: { bimo: bimo('rumah.chair', { pose: 'sit', hold: 'phone', look: [0, -0.5] }) } },
    // 4. Tik. — Bimo melirik ke atas
    { at: 'tik1', loc: 'rumah', light: 'night', world: RLIT, cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.3, move: 'push' },
      cast: { bimo: bimo('rumah.chair', { pose: 'sit', hold: 'phone', expr: 'shock', look: [0.2, 0.8] }) },
      fx: [pop('TIK', 'tik1', 'bimo', { color: '#ffffff', size: 220, dx: 0.1, dy: 0.38, scale: 0.12, dur: 18 })] },
    // 5. Tik. Tik. Makin keras. — Bimo berdiri di teras menatap atap
    { at: 'tik2', loc: 'rumah', light: 'night', world: RLIT, cam: free([0.3, 0.95, -26.6], [-2.6, 1.85, -24.0], 52, 'creep'),
      cast: { bimo: bimo([-2.95, 0.15, -24.55], { ry: E + 0.3, expr: 'shock', look: [0, 0.85] }) },
      fx: [tik('tik2', 0, 0.2), tik('tik3', 1, 0.24), pop('TIK!', 'makin', ROOF(2), { color: '#ffe81a', size: 240, scale: 0.32, dur: 22 })] },
    // 6. bau sangit menyusup dari celah pintu
    { at: 's6', loc: 'rumah', light: 'night', world: RLIT, cam: free([-2.1, 0.75, -26.3], [-3.8, 0.45, -25.0], 46, 'push'),
      props: [{ id: 'sangit1', at: [-3.55, -0.1, -25.15] }, { id: 'sangit2', at: [-3.45, -0.12, -24.75] }], cast: {},
      fx: [{ type: 'steam', on: 'sangit1' }, { type: 'steam', on: 'sangit2' }] },
    // 7. lampu teras padam
    { at: 's7', loc: 'rumah', light: 'night', world: RLIT, cam: { type: 'wide', move: 'static' }, cast: {} },
    { at: 'padam', loc: 'rumah', light: 'dark', world: RDARK, cam: { type: 'wide', move: 'static' }, cast: {} },
    // 8. di luar, napas berat: siluet besar di halaman, naik-turun pelan
    { at: 's8', loc: 'rumah', light: 'dark', world: RDARK, cam: free([-3.45, 1.15, -25.3], [-0.35, 1.05, -23.9], 42, 'push'),
      cast: { gendu: bayang(GY, { ry: toward(GY, [-3.45, 0, -25.35]), act: [breathe] }) } },
    // 9. Bimo membuka pintu
    { at: 's9', loc: 'rumah', light: 'dark', world: { ...RDARK, door: [0, 1] }, cam: free([-1.0, 1.4, -25.9], [-3.5, 1.2, -24.95], 42, 'push'),
      cast: { bimo: bimo(BD, { ry: E, expr: 'shock', enter: { from: [-4.4, 0.15, -25.0], by: 'walk', start: CUE.s9 + 20, dur: 22 } }) } },
    // 10. di depannya, sosok hitam besar bermata merah (sudut pandang Bimo)
    { at: 's10', loc: 'rumah', light: 'dark', world: { ...RDARK, door: 1 }, cam: { type: 'pov', from: 'bimo', on: 'gendu', fov: 64, move: 'push' },
      cast: { bimo: bimo(BD, { ry: E, expr: 'shock' }), gendu: bayang(GD, { ry: Wd, scale: 1.12, act: [breathe] }) } },
    // 11. TWIST: lampu teras menyala lagi; Gendu membungkuk, berbisik malu-malu
    { at: 's11', loc: 'rumah', light: 'night', world: { ...RLIT, door: 1 }, cam: free([-2.3, 1.55, -28.3], [-2.8, 1.3, -25.0], 54, 'creep'),
      cast: { bimo: bimo(BD, { ry: E + 0.7, expr: 'flat' }), gendu: gendu(GD, { ry: Wd - 0.9, scale: 1.12, act: [{ type: 'lean', at: CUE.s11 + 18, deg: 16, dur: 30 }] }) },
      fx: [pop('psst…', CUE.bisik + 4, [-2.95, 1.95, -25.3], { color: '#ffffff', size: 220, scale: 0.13, dur: 34 })] },
    // 12. "Mas, rumah Bu Ningsih yang mana?" — dari balik bahu Bimo
    { at: 'mas', loc: 'rumah', light: 'night', world: { ...RLIT, door: 1 }, cam: free([-2.95, 1.7, -27.7], [-2.3, 1.55, -25.0], 42, 'push'),
      cast: { bimo: bimo(BD, { ry: E + 0.7, expr: 'shock' }), gendu: gendu(GD, { ry: Wd - 0.9, scale: 1.12, act: [{ type: 'lean', at: 0, deg: 14, dur: 1 }] }) },
      fx: [pop('💘', CUE.mas + 6, 'gendu', { size: 240, dx: 0.0, dy: 0.5, scale: 0.12, dur: 60 })] },
    // 12b. "Aku mau ngapel."
    { at: 'ngapel', loc: 'rumah', light: 'night', world: { ...RLIT, door: 1 }, cam: free([-2.05, 1.5, -28.3], [-2.9, 1.3, -25.0], 52, 'push'),
      cast: { bimo: bimo(BD, { ry: E + 0.7, expr: 'shock' }), gendu: gendu(GD, { ry: Wd - 0.9, scale: 1.12, act: [{ type: 'lean', at: 0, deg: 14, dur: 1 }, { type: 'hit', at: [CUE.ngapel + 14] }] }) },
      fx: [pop('NGAPEL?', CUE.ngapel + 10, [-3.1, 1.95, -25.3], { color: '#ff8ab0', size: 240, scale: 0.22, dur: 36 })] },
    // 13. ternyata, itu Gendu — tersipu
    { at: 's13', loc: 'rumah', light: 'night', world: { ...RLIT, door: 1 }, cam: free([-2.95, 1.8, -27.2], [-2.2, 1.65, -25.0], 38, 'push'),
      cast: { bimo: bimo(BD, { ry: E + 0.7, expr: 'flat' }), gendu: gendu(GD, { ry: Wd - 0.9, scale: 1.12, headTilt: 0.2 }) },
      fx: [pop('GENDU', CUE.gendu + 2, 'gendu', { color: '#ffb347', size: 280, dx: -0.2, dy: 0.42, dz: -0.3, scale: 0.15, dur: 30 }),
           pop('😳', CUE.s13 + 8, 'gendu', { size: 220, dx: 0.32, dy: 0.18, scale: 0.09, dur: 50 })] },
    // 13b. salah rumah — papan di halaman
    { at: 'salah', loc: 'rumah', light: 'night', world: RLIT, cam: signCam([SIGN2_AT[0], 1.2, SIGN2_AT[2]], SIGN2_RY, 1.9, 30), props: [papanRumah], cast: {} },
    // 14. sejak itu, Bimo pulang subuh tiap malam (gang, menjelang subuh)
    { at: 's14', loc: 'gang', light: 'dusk', world: { lampOff: 0 }, cam: free([0.45, 1.3, -5.4], [-0.1, 1.0, -12.5], 40, 'creep'),
      cast: { bimo: bimo([0.0, 0, -8.6], { expr: 'sleep', headTilt: 0.2, enter: { from: 'gang.far', by: 'walk', start: CUE.s14, dur: 96 } }) },
      fx: [pop('05.00', CUE.s14 + 12, [0.25, 2.0, -10.5], { color: '#ffffff', size: 220, scale: 0.2, dur: 70 }),
           pop('🥱', CUE.s14 + 60, 'bimo', { size: 220, dx: 0.25, dy: 0.25, scale: 0.09, dur: 34 })] },
    // 15. mengajari Gendu merayu, di bawah beringin
    { at: 's15', loc: 'beringin', light: 'night', world: { field: 1 }, cam: free([-0.1, 1.4, -41.2], [-0.2, 1.1, -46.2], 50, 'creep'), props: [papanLes],
      cast: { bimo: bimo([-0.35, 0, -46.0], { ry: -0.6, expr: 'smile', R: 'up' }),
        gendu: gendu([0.55, 0, -46.6], { ry: -0.35, act: [{ type: 'hit', at: [CUE.s15 + 30, CUE.s15 + 70] }] }) },
      fx: [pop('♪', CUE.s15 + 20, 'gendu', { color: '#ffe81a', size: 240, dx: 0.3, dy: 0.35, scale: 0.12, dur: 40 }),
           pop('💘', CUE.s15 + 62, 'gendu', { size: 220, dx: -0.3, dy: 0.4, scale: 0.1, dur: 40 })] },
    // 16. loop: malam ini, genteng sebelah berbunyi lagi
    coldOpen('s16', CUE.s16),
    // 17. kamu keluar, atau pura-pura tidur? — Bimo & Gendu menatap kamera
    { at: 's17', loc: 'rumah', light: 'night', world: { ...RLIT, door: 1 }, cam: free([1.0, 1.5, -25.5], [-3.0, 1.25, -25.5], 50, 'static'),
      cast: { bimo: bimo(BD, { ry: E, expr: 'grin', act: [{ type: 'turn', at: CUE.s17 + 4, to: 'cam' }] }),
        gendu: gendu([-2.95, 0.15, -25.95], { ry: 1.2, act: [{ type: 'turn', at: CUE.s17 + 10, to: 'cam' }] }) } },
    // 18. CTA: pos ronda, Bimo & Gendu melambai
    { at: 's18', loc: 'pos', light: 'night', cam: free([2.9, 1.5, -4.7], [-1.3, 0.9, -4.75], 54, 'static'), world: { lampOff: 3 },
      cast: { bimo: bimo('pos.front1', { ry: E, expr: 'smile', R: 'up', act: [{ type: 'turn', at: CUE.s18 + 2, to: 'cam' }] }),
        gendu: gendu([-1.6, 0, -5.4], { ry: 1.4, act: [{ type: 'hit', at: [CUE.s18 + 20, CUE.s18 + 44] }] }) } },
  ],
};
