// Kampung Ngeri ep11 — Babi Hitam Menggesek Dinding (debut Pepet sebagai hantu utama)
import { CUE } from './cues.js';

const PI = Math.PI, E = PI / 2;
const pop = (text, at, near, o = {}) => ({ type: 'pop', text, at, near, size: 300, dy: 0, scale: 0.17, dur: 22, ...o });

// rumah: fasad x=-3.85, pintu z=-25 (daun membuka ke +x di sisi z=-24.55, jadi semua adegan Bimo–Pepet ada di sisi z<-25),
// teras y=0.15 sampai x=-2.35, kursi teras di z=-27, jendela di z=-26.9.
// Rumah tidak punya interior: "Bimo di dalam rumah" = Bimo di ambang pintu yang terbuka, kamera rapat sehingga latarnya gelap (seperti ep10).
const PW = [-3.5, 0.15, -26.45];         // Pepet di teras, sisi badan menempel dinding, menghadap +z (ke pintu)
const PN = [-3.4, 0.15, -26.02];         // Pepet maju mendekat ke Bimo (moncong ke HP)
const BD = [-3.55, 0.15, -25.0];         // Bimo di ambang pintu (dalam rumah), menghadap keluar
const BO = [-3.25, 0.15, -25.15];        // Bimo melangkah keluar pintu, menghadap Pepet
const BRY = -2.9;                         // arah hadap Bimo ke Pepet
const GW = [-1.33, 0, -12.0];            // gang: Pepet menggesek dinding rumah sebelah (menghadap +z)
const rub = (at, period = 33, o = {}) => ({ type: 'rub', at, period, amp: 0.07, tilt: 0.06, ...o });
const pepet = (at, o = {}) => ({ at, ry: 0, expr: 'flat', ...o });
const bimo = (at, o = {}) => ({ at, ry: E, expr: 'flat', L: 'hang', R: 'hang', ...o });
const phone = { hold: 'phone', R: undefined };
const sret = (at, near, o = {}) => pop('SRET', at, near, { color: '#ffffff', size: 230, scale: 0.2, dur: 20, ...o });
const DIM = (c, ks) => ks.map((k) => c + k);   // frame-frame lampu berkedip
const free = (pos, look, fov = 40, move = 'push') => ({ type: 'free', pos, look, fov, move });
const SIDE2 = (move) => free([-0.75, 1.05, -25.6], [-3.35, 0.9, -25.62], 50, move);   // dua tokoh dari halaman (profil)

// papan aturan Pak Wiryo di tiang depan-kiri pos ronda (objek "board_rule")
const BOARD_AT = [-2.102, 1.55, -3.78];
const papan = { id: 'sign', at: BOARD_AT, ry: E, lines: [
  { t: 'TENGAH MALAM', f: 'bold 46px sans-serif' }, { t: 'BABI HITAM', f: 'bold 50px sans-serif' }, { t: 'GESEK DINDING?', f: 'bold 46px sans-serif' },
  { t: 'UANG HILANG!', f: 'bold 50px sans-serif', c: '#b01818' }, { t: '- Pak Wiryo', f: 'italic 32px sans-serif' }] };
const DARK = { rumah: 0.3 };

export const EP = {
  title: 'Babi Hitam Menggesek Dinding',
  shots: [
    // 1. cold open: rumah gelap, babi hitam bermata merah menggesekkan badan ke dinding teras
    { at: 's1', loc: 'rumah', light: 'dark', world: DARK, cam: free([-1.4, 0.95, -24.75], [-3.45, 0.58, -26.1], 42, 'creep'),
      cast: { pepet: pepet(PW, { redEyes: true, act: [rub(0, 30)] }) } },
    // 1b. besok uangmu hilang: dekat ke mata merah
    { at: 'besok', loc: 'rumah', light: 'dark', world: DARK, cam: free([-2.35, 0.86, -25.0], [-3.5, 0.68, -25.98], 40), inherit: true },
    // 2. kata orang kampung: Pak Wiryo menunjuk papan aturan
    { at: 's2', loc: 'pos', light: 'night', cam: free([0.9, 1.4, -2.4], [-1.7, 1.15, -3.4], 40, 'creep'),
      props: [papan], cast: { wiryo: { at: [-1.35, 0, -3.1], ry: 1.1, expr: 'flat', R: 'up' } } },
    // 3. malam itu, lampu rumah Bimo berkedip-kedip (rumah dari halaman)
    { at: 's3', loc: 'rumah', light: 'night', world: { flicker: DIM(CUE.s3, [16, 26, 34, 52, 58, 70]) }, cam: { type: 'wide', move: 'creep' }, cast: {} },
    // 4. token hampir habis: Bimo di dalam rumah menatap HP, lampu masih berkedip
    { at: 's4', loc: 'rumah', light: 'dark', world: { door: 1, flicker: DIM(CUE.s4, [10, 22, 44]) }, cam: free([-2.15, 1.14, -25.12], [-3.55, 1.1, -25.0], 40),
      cast: { bimo: bimo(BD, { ...phone, look: [0, -0.5] }) },
      fx: [CUE.s4 + 6, CUE.s4 + 27, CUE.s4 + 46].map((f) => pop('TOKEN: 1 kWh', f, 'bimo', { color: '#ff3b30', size: 125, dx: 0.45, dy: -0.4, dz: -0.05, scale: 0.12, dur: 15 })) },
    // 5a. Sret. — gesekan di dinding luar (dekat, rendah)
    { at: 'sret1', loc: 'rumah', light: 'dark', world: DARK, cam: free([-2.15, 0.62, -25.45], [-3.5, 0.55, -26.3], 50, 'static'),
      cast: { pepet: pepet(PW, { redEyes: true, act: [rub(CUE.sret1 - 8)] }) }, fx: [sret(CUE.sret1, [-3.0, 0.5, -26.0])] },
    // 5b. Sret. — Bimo menoleh ke arah dinding, kaget
    { at: 'sret2', loc: 'rumah', light: 'dark', world: { door: 1 }, cam: free([-1.95, 1.25, -25.25], [-3.55, 1.25, -25.0], 40),
      cast: { bimo: bimo(BD, { expr: 'shock', headTurn: 0.45, look: [0.6, 0.1] }) }, fx: [sret(CUE.sret2, [-3.1, 1.36, -25.13])] },
    // 5c. Sret. — dari atas teras, badan hitam bergerak
    { at: 'sret3', loc: 'rumah', light: 'dark', world: DARK, cam: free([-2.0, 1.6, -24.9], [-3.5, 0.6, -26.3], 42, 'creep'),
      cast: { pepet: pepet(PW, { redEyes: true, act: [rub(CUE.sret1 - 8)] }) }, fx: [sret(CUE.sret3, [-3.2, 0.9, -26.0])] },
    // 6. Bimo membuka pintu (pintu terbuka dulu, lalu Bimo melangkah keluar)
    { at: 's6', loc: 'rumah', light: 'dark', world: { door: [0, 1], ...DARK }, cam: free([-1.0, 1.4, -25.9], [-3.5, 1.2, -24.95], 42, 'static'), cast: {} },
    { at: CUE.s6 + 24, loc: 'rumah', light: 'dark', world: { door: 1, ...DARK }, cam: free([-1.0, 1.4, -25.9], [-3.5, 1.2, -24.95], 42, 'static'),
      cast: { bimo: bimo(BO, { enter: { from: [-4.4, 0.15, -25.0], by: 'walk', dur: 24 } }) } },
    // 7. seekor babi hitam: dari balik bahu Bimo
    { at: 's7', loc: 'rumah', light: 'dark', world: { door: 1, ...DARK }, cam: free([-2.55, 1.42, -24.65], [-3.45, 0.82, -26.09], 40),
      cast: { bimo: bimo(BO, { ry: BRY, expr: 'shock' }), pepet: pepet(PW, { redEyes: true, act: [rub(CUE.s7 - 4)] }) } },
    // 7b. bermata merah: dekat ke wajah Pepet
    { at: 'merah', loc: 'rumah', light: 'dark', world: { door: 1, ...DARK }, cam: free([-2.4, 0.88, -25.1], [-3.5, 0.7, -25.98], 40), inherit: true },
    // 7c. sedang menggesekkan badannya ke dinding: keduanya dari halaman, Bimo kaku
    { at: CUE.merah + 35, loc: 'rumah', light: 'dark', world: { door: 1, ...DARK }, cam: SIDE2('creep'), inherit: true },
    // 8. ternyata itu Pepet: berhenti menggesek, menyeringai ke Bimo
    { at: 's8', loc: 'rumah', light: 'night', world: { door: 1 }, cam: free([-2.65, 0.95, -24.95], [-3.4, 0.85, -25.9], 44),
      cast: { bimo: bimo(BO, { ry: BRY, expr: 'shock' }), pepet: pepet(PW, { expr: 'grin', look: [0, 0.4] }) },
      fx: [pop('PEPET', CUE.pepet + 2, [-3.3, 1.04, -25.82], { color: '#ff8ab0', size: 240, scale: 0.15, dur: 22 })] },
    // 8b. babi ngepet paling sok licik sekampung
    { at: 'licik', loc: 'rumah', light: 'night', world: { door: 1 }, cam: free([-2.3, 0.84, -25.25], [-3.5, 0.7, -26.0], 40),
      cast: { bimo: bimo(BO, { ry: BRY, expr: 'shock' }), pepet: pepet(PW, { expr: 'grin', headTilt: 0.2, look: [0.3, 0.3] }) } },
    // 9. Bimo tidak punya uang tunai: senyum polos sambil memegang HP
    { at: 's9', loc: 'rumah', light: 'night', world: { door: 1 }, cam: free([-2.4, 1.2, -26.5], [-3.25, 1.12, -25.15], 40),
      cast: { bimo: bimo(BO, { ry: BRY, expr: 'smile', ...phone, headTilt: 0.15 }), pepet: pepet(PW, { expr: 'grin' }) },
      fx: [pop('Rp0 TUNAI', CUE.tunai, [-3.0, 1.31, -25.37], { color: '#ff3b30', size: 160, scale: 0.12, dur: 26 })] },
    // 9b. semuanya di HP: dari balik kepala Pepet (sudut rendah)
    { at: 'hp', loc: 'rumah', light: 'night', world: { door: 1 }, cam: free([-2.95, 0.95, -26.75], [-3.25, 1.2, -25.15], 42), inherit: true },
    // 10. Pepet menyeringai, mendekat
    { at: 's10', loc: 'rumah', light: 'night', world: { door: 1 }, cam: free([-1.3, 1.0, -25.9], [-3.35, 0.9, -25.5], 48, 'creep'),
      cast: { bimo: bimo(BO, { ry: BRY, expr: 'smile', ...phone, look: [0, -0.4] }),
              pepet: pepet(PN, { expr: 'grin', enter: { from: PW, by: 'walk', until: 'endus' } }) } },
    // 10b. mengendus layar HP
    { at: 'endus', loc: 'rumah', light: 'night', world: { door: 1 }, cam: free([-2.0, 1.05, -25.6], [-3.3, 1.0, -25.45], 50),
      cast: { bimo: bimo(BO, { ry: BRY, expr: 'smile', ...phone, look: [0, -0.4] }),
              pepet: pepet(PN, { expr: 'grin', look: [0, 0.5], act: [{ type: 'lean', at: CUE.endus + 4, deg: -18, dur: 16 }] }) },
      fx: [pop('SNIF SNIF', CUE.endus + 10, [-3.1, 0.98, -25.55], { color: '#ffffff', size: 160, scale: 0.15, dur: 30 })] },
    // 10c. moncongnya tidak sengaja menekan tombol: TAP!
    { at: 'tekan', loc: 'rumah', light: 'night', world: { door: 1 }, cam: free([-2.0, 0.78, -26.4], [-3.3, 1.0, -25.4], 52),
      cast: { bimo: bimo(BO, { ry: BRY, expr: 'smile', ...phone, look: [0, -0.4] }),
              pepet: pepet(PN, { expr: 'grin', look: [0, 0.5], act: [{ type: 'lean', at: CUE.tekan - 10, deg: -18, dur: 4 }, { type: 'hit', at: [CUE.tombol] }] }) },
      fx: [pop('TAP!', CUE.tombol + 1, [-3.15, 1.05, -25.45], { color: '#ffe81a', size: 260, scale: 0.2, dur: 16 })] },
    // 11. Beli token listrik. — pesan di layar, Pepet kaget
    { at: 's11', loc: 'rumah', light: 'night', world: { door: 1 }, cam: free([-2.25, 0.98, -25.2], [-3.4, 0.86, -25.5], 44),
      cast: { bimo: bimo(BO, { ry: BRY, expr: 'shock', ...phone, look: [0, -0.4] }),
              pepet: pepet(PN, { expr: 'shock', look: [0, 0.5], act: [{ type: 'lean', at: CUE.s11 - 30, deg: -18, dur: 4 }] }) },
      fx: [pop('BELI TOKEN\nLISTRIK', CUE.s11 + 2, [-3.25, 1.0, -25.45], { color: '#5cff7a', size: 140, scale: 0.11, dur: 32 })] },
    // 12. saldo Bimo langsung habis
    { at: 's12', loc: 'rumah', light: 'night', world: { door: 1 }, cam: free([-2.35, 1.3, -26.3], [-3.25, 1.22, -25.15], 40),
      cast: { bimo: bimo(BO, { ry: BRY, expr: 'shock', ...phone }), pepet: pepet(PN, { expr: 'shock' }) },
      fx: [pop('SALDO: Rp0', CUE.s12 + 14, [-2.95, 1.37, -25.45], { color: '#ff3b30', size: 150, scale: 0.12, dur: 40 })] },
    // 13. uangnya memang hilang: saling pandang, datar
    { at: 's13', loc: 'rumah', light: 'night', world: { door: 1 }, cam: SIDE2('static'),
      cast: { bimo: bimo(BO, { ry: BRY, expr: 'flat', ...phone, look: [0, -0.4] }), pepet: pepet(PN, { expr: 'flat', look: [0, 0.5] }) } },
    // 14. tapi lampunya menyala terang sebulan penuh: Pepet lemas pergi
    { at: 's14', loc: 'rumah', light: 'night', world: { door: 1, rumah: [1, 2.6] }, cam: free([1.3, 1.5, -25.6], [-3.2, 1.2, -25.6], 50, 'creep'),
      cast: { bimo: bimo(BO, { ry: 1.2, expr: 'grin', ...phone }),
              pepet: pepet(PN, { ry: 2.2, expr: 'flat', exit: { to: [0.2, 0, -28.6], by: 'walk', start: CUE.terang - 6, dur: 48 } }) },
      fx: [pop('TOKEN: 100 kWh', CUE.terang, [-3.0, 1.12, -25.4], { color: '#5cff7a', size: 110, scale: 0.8, dur: 40 })] },
    // 15. malam ini, dinding rumah sebelah mulai digesek (gang gelap)
    { at: 's15', loc: 'gang', light: 'dark', cam: free([0.5, 0.95, -10.7], [-1.33, 0.52, -11.75], 42, 'creep'),
      cast: { pepet: pepet(GW, { redEyes: true, act: [rub(CUE.digesek - 8)] }) },
      fx: [sret(CUE.digesek, [-0.95, 0.83, -11.5]), sret(CUE.digesek + 33, [-0.95, 0.98, -11.3])] },
    // 16. uangmu disimpan di mana? Pepet menoleh ke kamera, menyeringai
    { at: 's16', loc: 'gang', light: 'dark', cam: free([-0.45, 0.85, -10.6], [-1.33, 0.68, -11.64], 40),
      cast: { pepet: pepet(GW, { redEyes: true, expr: 'grin', look: [0, 0.2], act: [{ type: 'turn', at: CUE.s16 + 8, to: 'cam' }] }) } },
    // 17. CTA: rumah terang, Bimo melambai, Pepet menoleh ke kamera
    { at: 's17', loc: 'rumah', light: 'night', world: { door: 1, rumah: 2.6 }, cam: { type: 'wide', move: 'static' },
      cast: { bimo: bimo('rumah.door', { expr: 'smile', R: 'up', act: [{ type: 'turn', at: CUE.s17 + 2, to: 'cam' }] }),
              pepet: pepet([-2.8, 0.15, -25.85], { expr: 'flat', act: [{ type: 'turn', at: CUE.s17 + 8, to: 'cam' }] }) } },
  ],
};
