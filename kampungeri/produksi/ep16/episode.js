// Kampung Ngeri ep16 — Jangan Bilang Pengin Kaya (Pepet menawari Bimo ngepet; sepuluh tahun ngepet, masih ngontrak)
import { CUE } from './cues.js';
import { LIGHTS } from './slib.js';

const PI = Math.PI, E = PI / 2, Wd = -PI / 2;
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });
const wisp = (on) => ({ type: 'steam', on });

// subuh: cahaya pagi buta kebiruan
LIGHTS.kgDawn = { ...LIGHTS.kgNight, sky: '#b8c4ec', ground: '#6a5a50', hemi: 1.55, sun: '#dfe6ff', sunI: 0.95, az: 80, el: 10, fog: '#7084b4',
  fogNear: 20, fogFar: 110, skyTop: '#2c3c80', skyHor: '#e4b8b0', stars: 0, sat: 1.05, vig: 0.24, gain: '#f2f4ff' };

const bimo = (at, o = {}) => ({ at, expr: 'flat', ...o });
const sitB = (o = {}) => bimo('pos.bale2', { pose: 'sit', ...o });
const pepet = (at, o = {}) => ({ at, ry: E, expr: 'flat', ...o });
const rub = (at, period = 33, o = {}) => ({ type: 'rub', at, period, amp: 0.07, tilt: 0.06, ...o });

// lampu: gang ujung gelap (3 lampu jauh padam), lampu pos redup sampai padam
const DIMPOS = { lampOff: 3, hut: 0.55 };
const OFFPOS = { lampOff: 5, hut: 0.03 };

// papan pantangan di pinggir gang (posisi papan ep14/ep15)
const SIGN_AT = [1.15, 0, -12.5], SIGN_RY = -0.45, SIGN_C = [1.15, 1.2, -12.5];
const SN = [Math.sin(SIGN_RY), 0, Math.cos(SIGN_RY)];
const papanPantang = { id: 'sign', at: SIGN_AT, ry: SIGN_RY, post: 1.2, lines: [
  { t: 'LEWAT TENGAH MALAM', f: 'bold 44px sans-serif' }, { t: 'JANGAN BILANG', f: 'bold 56px sans-serif' },
  { t: 'PENGIN KAYA!', f: 'bold 62px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };
const CSIGN = free([SIGN_C[0] + SN[0] * 1.9, 1.45, SIGN_C[2] + SN[2] * 1.9], [SIGN_C[0], 1.12, SIGN_C[2]], 28, 'push');

// papan aturan di tiang depan-kiri pos ronda (objek board_rule)
const BOARD_AT = [-2.102, 1.55, -3.78];
const papanKontrak = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'NGEPET', f: 'bold 54px sans-serif' }, { t: '10 TAHUN', f: 'bold 58px sans-serif', c: '#b01818' },
  { t: 'MASIH', f: 'bold 50px sans-serif' }, { t: 'NGONTRAK', f: 'bold 54px sans-serif' }] };

// rumah warga: Pepet menyusuri dinding teras (sisi z<-25, seperti ep11)
const PW = [-3.5, 0.15, -26.45];
// pos ronda: Pepet di bale tepat di belakang Bimo (napas di tengkuk)
const PB = [-3.12, 0.49, -5.32];
// twist: Pepet berdiri di depan pos, menyamping, menghadap Bimo
const PF = [-1.6, 0, -6.0], PFRY = 0.4, BRY = 2.0;

// kamera
const CGANG = free([0.0, 0.9, -13.4], [0.3, 0.45, -20], 26, 'creep');                 // ujung gang gelap (cold open / loop)
const CGANG6 = free([0.3, 1.45, -6.0], [0.2, 1.0, -22], 40, 'push');                    // gang kosong ke arah gelap
const CNECK = free([-0.95, 1.15, -4.9], [-2.6, 1.02, -5.12], 40, 'push');                // dari belakang-samping: tengkuk Bimo
const CSIDE = free([-2.7, 1.35, -2.9], [-2.75, 0.95, -5.0], 40, 'creep');             // profil Bimo + Pepet di belakangnya
const CRUMAH = free([-1.2, 1.0, -24.6], [-3.45, 0.58, -26.6], 48, 'creep');
const CTWO = (move) => free([2.4, 0.85, -5.4], [-1.9, 0.68, -5.4], 48, move);
const CMERAH = free([-2.4, 0.88, -25.1], [-3.5, 0.7, -25.98], 40, 'push');

export const EP = {
  title: 'Jangan Bilang Pengin Kaya',
  shots: [
    // 1. cold open: ujung gang gelap, siluet panjang menyamping, dua titik mata menyala
    { at: 's1', loc: 'gang', light: 'dark', cam: CGANG, world: { lampOff: 6 }, cast: { pepet: pepet('gang.dark', { ry: E - 0.5, redEyes: true }) } },
    // 2. papan pantangan di pinggir gang
    { at: 's2', loc: 'gang', light: 'dark', cam: CSIGN, props: [papanPantang], cast: {}, world: { lampOff: 3 } },
    // 3. malam itu Bimo ronda sendirian (lampu pos redup)
    { at: 's3', loc: 'pos', light: 'dark', cam: { type: 'wide', move: 'creep' }, world: DIMPOS, cast: { bimo: sitB() } },
    // 4. menatap HP, uangnya habis lagi
    { at: 's4', loc: 'pos', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.2, move: 'push' }, world: DIMPOS,
      cast: { bimo: sitB({ hold: 'phone', look: [0, -0.5] }) },
      fx: [pop('Rp0', CUE.habis + 2, 'bimo', { color: '#ff3b30', size: 220, dx: 0.1, dy: -0.3, dz: -0.18, scale: 0.12, dur: 40 })] },
    // 5. lalu dia berbisik "pengin kaya…" (lampu pos berkedip sekali)
    { at: 's5', loc: 'pos', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'right', loose: 1.05, move: 'push' }, world: { ...DIMPOS, flicker: CUE.pengin + 26 },
      cast: { bimo: sitB({ look: [0, -0.3], headTilt: 0.1 }) },
      fx: [pop('pengin kaya…', CUE.pengin + 2, 'bimo', { color: '#d8e4ff', size: 150, dy: 0.3, scale: 0.1, dur: 36 })] },
    // 6. dari ujung gang, terdengar dengusan: gang kosong ke arah gelap
    { at: 's6', loc: 'gang', light: 'dark', cam: CGANG6, world: { lampOff: 5 }, cast: {},
      fx: [pop('~ ~ ~', CUE.dengus + 2, [0.25, 0.9, -15], { color: '#c8d0ff', size: 220, scale: 0.16, dur: 28 })] },
    // 6b. Berat. Basah. — Bimo menoleh ke arah gang
    { at: 'berat', loc: 'pos', light: 'dark', cam: { type: 'mcu', on: 'bimo', side: 'front', move: 'push' }, world: DIMPOS,
      cast: { bimo: sitB({ expr: 'shock', headTurn: 0.5, look: [0.7, 0] }) } },
    // 7. gesekan di dinding rumah warga: badan hitam menyusuri dinding teras dalam gelap
    { at: 's7', loc: 'rumah', light: 'dark', world: { rumah: 0.2, door: [0, 0.06] }, cam: CRUMAH,
      cast: { pepet: pepet(PW, { ry: 0, redEyes: true, enter: { from: [-3.5, 0.15, -27.7], by: 'walk', until: CUE.makin - 6 } }) } },
    // 7b. makin dekat: mata merah, badan menggesek dinding
    { at: 'makin', loc: 'rumah', light: 'dark', world: { rumah: 0.2, door: 0.06 }, cam: CMERAH,
      cast: { pepet: pepet(PW, { ry: 0, redEyes: true, act: [rub(CUE.makin - 4, 24)] }) } },
    // 8. lampu pos ronda padam
    { at: 's8', loc: 'pos', light: 'dark', cam: { type: 'wide', move: 'static' }, world: { ...DIMPOS, flicker: [CUE.s8 + 14, CUE.s8 + 26] },
      cast: { bimo: sitB({ expr: 'shock', look: [0.4, 0.3] }) } },
    { at: 'padam', loc: 'pos', light: 'dark', cam: { type: 'medium', on: 'bimo', side: 'left', move: 'creep' }, world: OFFPOS, inherit: true },
    // 9. bau lumpur memenuhi udara
    { at: 's9', loc: 'pos', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.2, move: 'push' }, world: OFFPOS, props: [{ id: 'bau', at: [-2.0, 0.42, -4.72] }],
      cast: { bimo: sitB({ expr: 'shock', look: [0.3, 0.3], headTilt: -0.08 }) }, fx: [wisp('bau')] },
    // 10. napas panas di tengkuk: Pepet di bale, tepat di belakang Bimo
    { at: 's10', loc: 'pos', light: 'dark', cam: CSIDE, world: OFFPOS, props: [{ id: 'napas', at: [-2.72, 0.62, -5.3] }],
      cast: { bimo: sitB({ expr: 'shock' }), pepet: pepet(PB, { redEyes: true }) }, fx: [wisp('napas')] },
    // 11. "Mau kaya?" — tengkuk Bimo dari dekat, Bimo membeku
    { at: 's11', loc: 'pos', light: 'dark', cam: CNECK, world: OFFPOS,
      cast: { bimo: sitB({ expr: 'shock' }), pepet: pepet(PB, { redEyes: true }) } },
    // 12. Bimo menoleh
    { at: 's12', loc: 'pos', light: 'dark', cam: { type: 'cu', on: 'bimo', side: 'front', loose: 1.2, move: 'push' }, world: OFFPOS,
      cast: { bimo: sitB({ expr: 'shock', headTurn: -0.6, look: [-0.8, 0] }) } },
    // 13. TWIST: lampu menyala, Pepet tersenyum lebar di depan pos
    { at: 's13', loc: 'pos', light: 'night', flash: true, cam: CTWO('creep'), world: { lampOff: 3 },
      cast: { bimo: sitB({ ry: BRY }), pepet: pepet(PF, { ry: PFRY, expr: 'grin' }) } },
    // 13b. "Ikut aku ngepet."
    { at: 'ikut', loc: 'pos', light: 'night', cam: { type: 'mcu', on: 'pepet', side: 'right', move: 'push' }, world: { lampOff: 3 }, inherit: true,
      cast: { pepet: pepet(PF, { ry: PFRY, expr: 'grin', headTilt: 0.12 }) } },
    // 14. "Sudah sepuluh tahun," — Pepet tersenyum sayu, Bimo melongo
    { at: 's14', loc: 'pos', light: 'night', cam: CTWO('push'), world: { lampOff: 3 },
      cast: { bimo: sitB({ ry: BRY }), pepet: pepet(PF, { ry: PFRY, expr: 'smile', headTilt: -0.1 }) } },
    // 14b. "rumahku masih ngontrak." — insert papan di tiang pos
    { at: 'ngontrak', loc: 'pos', light: 'night', cam: { type: 'insert', on: 'board_rule', move: 'push' }, world: { lampOff: 3 }, props: [papanKontrak], inherit: true,
      fx: [pop('💸', CUE.ngontrak + 8, [-1.98, 1.86, -4.02], { size: 260, scale: 0.14, dur: 40 })] },
    // 15. besok paginya: Bimo keluar rumah, cepat, rapi (subuh)
    { at: 's15', loc: 'rumah', light: 'kgDawn', world: { door: 1, rumah: 0.6 }, cam: { type: 'wide', move: 'creep' },
      cast: { bimo: bimo('rumah.yard', { ry: E, expr: 'smile', enter: { from: [-3.4, 0.15, -25.0], by: 'walk', dur: 40 } }) } },
    // 16. subuh-subuh berangkat kerja: lewat depan warung, Bu Ningsih & Pak Wiryo melongo
    { at: 's16', loc: 'warung', light: 'kgDawn', world: { warung: 0.7 }, cam: free([-1.45, 1.2, -15.6], [2.4, 1.05, -15.65], 44, 'creep'),
      cast: { bimo: bimo([0.9, 0, -17.0], { ry: PI, expr: 'smile', enter: { from: [0.9, 0, -14.5], by: 'walk', until: CUE.s17 - 2 } }),
        ningsih: { at: 'warung.counter', expr: 'shock' }, wiryo: { at: [1.6, 0, -15.3], ry: -1.9, expr: 'shock', act: [{ type: 'turn', at: CUE.kerja - 10, to: -2.6 }] } },
      fx: [pop('BERANGKAT\nKERJA?!', CUE.kerja + 6, 'ningsih', { color: '#ffe81a', size: 170, dy: 0.4, dz: 0.45, scale: 0.3, dur: 40 })] },
    // 17. loop: ujung gang gelap lagi, mata menyala
    { at: 's17', loc: 'gang', light: 'dark', cam: CGANG, world: { lampOff: 6 }, cast: { pepet: pepet('gang.dark', { ry: E - 0.5, redEyes: true }) } },
    // 18. ngepet atau kerja? Bimo dan Pepet di depan pos menatap kamera
    { at: 's18', loc: 'pos', light: 'night', cam: free([1.45, 1.45, -5.65], [-1.25, 0.52, -4.35], 48, 'push'), world: { lampOff: 3 },
      cast: { bimo: bimo('pos.front1', { ry: 1.93, expr: 'grin', act: [{ type: 'tilt', at: CUE.s18 + 30, deg: 6, dur: 40 }] }), pepet: pepet('pos.front2', { ry: 2.24, expr: 'grin', act: [{ type: 'jump', at: CUE.atau + 4 }, { type: 'jump', at: CUE.atau + 20 }] }) } },
    // 19. CTA: wide pos ronda, Bimo melambai, Pepet tersenyum
    { at: 's19', loc: 'pos', light: 'night', cam: free([2.8, 1.4, -5.1], [-1.3, 0.8, -4.6], 48, 'static'), world: { lampOff: 3 },
      cast: { bimo: bimo('pos.front1', { ry: E, expr: 'smile', R: 'up', act: [{ type: 'turn', at: CUE.s19 + 2, to: 'cam' }] }),
        pepet: pepet('pos.front2', { ry: 1.6, expr: 'smile' }) } },
  ],
};
