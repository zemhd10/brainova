// Satu Kota Joget Berminggu-minggu dan Tidak Bisa Berhenti? (50.67 s, 1520 f). Brainova × Arka. World: world_kota1518.js (kota abad ke-16 + markas).
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { arka, POSE, torchHand, notebookOpen, notebookHand, pencilHand } from './arka.js';
import { TOWN, DANCERS, dancePose, feet, scroll, euroMap, dayCycle, counter, payCard, evidence, choices, drumHand, stickHand, fluteHand, hammerHand, plankHand, coinHand, scrollHand, crowdCard } from './props_menari.js';
import { KT, BARRELS } from './world.js';
const TOTAL = 1520;
LIGHTS.markas = { sky: '#ffe8c8', ground: '#5a4a3a', hemi: 1.15, sun: '#ffe2b0', sunI: 0.5, az: 40, el: 65, fog: '#1c2640', fogNear: 18, fogFar: 60, skyTop: '#0c1430', skyHor: '#1c2640', sat: 1.08, vig: 0.3 };
LIGHTS.markasT = { ...LIGHTS.markas, hemi: 0.95, vig: 0.42 };
LIGHTS.kota = { sky: '#fff4dc', ground: '#8a7a68', hemi: 1.2, sun: '#fff0d0', sunI: 1.6, az: 50, el: 48, fog: '#d8e4ec', fogNear: 40, fogFar: 170, skyTop: '#5f9ad8', skyHor: '#d8ecf8', sat: 1.08, vig: 0.22, shadowExt: 14 };
LIGHTS.kotaSore = { sky: '#ffd9b0', ground: '#6a5048', hemi: 1.0, sun: '#ffb067', sunI: 1.4, az: 210, el: 22, fog: '#e8a87a', fogNear: 40, fogFar: 160, skyTop: '#5a6aa8', skyHor: '#ffb67a', sat: 0.98, vig: 0.38, gain: '#eee0d4', shadowExt: 14 };
const er = (f, a, b) => q(M.smooth(ramp(f, a, b)), 2);
const X = KT[0];
const KW = (o = {}) => ({ zone: 'kota', stage: 0, ...o });
const MKW = { zone: 'markas' };
const ark = (f, ps, x, z, o = {}) => arka(f, X + x, z, ps, o);
const arkM = (f, ps, o = {}) => arka(f, o.x ?? 0, o.z ?? -0.6, ps, o);
const tw = (name, f, x, z, ps, o = {}) => ch(name, f, X + x, o.y || 0, z, ps, { spec: TOWN[name], s: 0.72, seed: o.seed ?? name.length, ...o });
const dn = (name, f, x, z, seed, energy = 1, o = {}) => tw(name, f, x, z, dancePose(f, seed, energy), { seed, ...o });
const D = (f, key, fn, t0, o = {}) => hudCard(f, key, fn, t0, o.t1 || 0, o.x || 0, o.y ?? 0.22, o.s || 1.0, o.asp || 1.0, { noPop: o.noPop });
// crowd slots in the street (x, z, name, seed); first n are shown
const SLOTS = [[0.0, 0.4, 'troffea', 1], [-1.0, -0.6, 'warga1', 2], [1.1, -0.9, 'warga2', 3], [-0.4, -1.9, 'warga3', 4], [0.7, -2.6, 'warga4', 5], [-1.5, -2.9, 'warga5', 6],
  [1.6, -3.6, 'warga6', 7], [-0.6, -4.2, 'warga2', 8], [0.4, -5.0, 'warga1', 9], [-1.7, -5.4, 'warga4', 10], [1.5, -5.9, 'warga3', 11], [-0.2, -6.6, 'warga6', 12], [1.0, -7.3, 'warga5', 13], [-1.2, -7.6, 'warga2', 14]];
const crowd = (f, n, energy = 1, skip = []) => SLOTS.slice(0, n).filter((_, i) => !skip.includes(i)).map(([x, z, nm, sd]) => dn(nm, f, x, z, sd, energy));
const stomp = (f) => q(((f / 22) % 1), 2);
const feetC = (f, x, z, s = 0.55) => card('ft' + stomp(f), feet(stomp(f)), X + x, 0, z, s, { asp: 1 });
const shots = [
  // 1 hook (frame 0): low street shot, stomping old shoes in front, Arka shocked behind
  { f0: 0, light: 'kota', dof: { cinf: 3, focus: 1.3 }, world: () => KW(),
    cam: [{ u: 0, pos: [X + 0.12, 0.28, 2.35], look: [X + 0.05, 0.62, -3], fov: 50 }, { u: 1, pos: [X + 0.1, 0.28, 2.15], look: [X + 0.05, 0.62, -3], fov: 49 }],
    actors: (lf, f) => [feetC(f, 0.24, 0.8), ark(f, { ...POSE.kaget, look: [0.2, 0.5] }, -0.55, -2.6)],
    hud: (lf, f) => [hudText(f, 'JOGET...', -9, 150, 0.86, { size: 120, col: '#ffffff' }), hudText(f, 'TIDAK BISA BERHENTI', 50, 150, 0.72, { size: 90, col: '#ffe81a' })] },
  // 2 "Aku kira ini cuma dongeng. Ternyata tercatat di sejarah." markas: Arka opens the old record with his torch
  { f0: 150, flash: true, light: 'markasT', dof: { cinf: 8 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.3, 1.38, 1.6], look: [0, 1.25, -0.6], fov: 44 }, { u: 1, pos: [0.25, 1.38, 1.35], look: [0, 1.25, -0.6], fov: 43 }],
    actors: (lf, f) => [arkM(f, { ...POSE.penasaran, L: 'hold', propL: scrollHand, R: 'point', propR: torchHand(-0.3, er(f, 160, 170)) })],
    hud: (lf, f) => [D(f, 'sc' + er(f, 198, 222), scroll(er(f, 198, 222)), 196, { y: 0.48, s: 0.78 }), hudText(f, 'KASUS: KOTA YANG MENARI', 154, 246, 0.9, { size: 76, col: '#ffe81a' })] },
  // 3a "Juli tahun 1518," map with pin
  { f0: 246, light: 'markasT', dof: { cinf: 14 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.6, 1.45, 2.4], look: [0.6, 1.55, -2.4], fov: 46 }, { u: 1, pos: [0.6, 1.45, 2.1], look: [0.6, 1.55, -2.4], fov: 45 }],
    actors: (lf, f) => [arkM(f, POSE.mencatat, { x: -0.55, z: -0.3 })],
    hud: (lf, f) => [D(f, 'em' + er(f, 300, 330), euroMap(er(f, 300, 330)), 248, { y: 0.3, s: 0.95 }), hudText(f, 'JULI 1518', 252, 336, 0.9, { size: 110, col: '#ffe81a' })] },
  // 3b "kota Strasbourg di Eropa." establishing crane down the street to the church
  { f0: 336, flash: true, light: 'kota', dof: { cinf: 0 }, world: () => KW(),
    cam: [{ u: 0, pos: [X + 0.6, 6.5, 9], look: [X, 4.5, -30], fov: 50 }, { u: 1, pos: [X + 0.4, 3.2, 6.5], look: [X, 3.2, -30], fov: 50 }],
    actors: (lf, f) => [tw('warga1', f, -2.6, 1.0, { expr: 'neutral', L: 'hang', R: 'hip' }), tw('warga2', f, 2.7, -2.0, { expr: 'smile', L: 'hold', R: 'hang' })],
    hud: (lf, f) => [hudText(f, 'STRASBOURG', 341, 392, 0.86, { size: 110, col: '#ffffff' })] },
  // 4 "Seorang perempuan bernama Frau Troffea tiba-tiba menari sendirian di jalan. Dia terus menari selama berhari-hari."
  { f0: 392, light: 'kota', dof: { cinf: 4 }, world: () => KW(),
    cam: [{ u: 0, pos: [X + 0.7, 1.35, 5.4], look: [X, 1.0, -0.5], fov: 44 }, { u: 1, pos: [X + 0.5, 1.3, 4.6], look: [X, 1.0, -0.5], fov: 44 }],
    actors: (lf, f) => [dn('troffea', f, 0, 0.3, 1),
      tw('warga1', f, -2.75, -1.5, { expr: 'shock', L: 'hang', R: 'chin', look: [0.6, 0.1] }), tw('warga4', f, 2.75, -2.4, { expr: 'worry', L: 'mouth', R: 'hang', look: [-0.6, 0.1] }),
      tw('warga3', f, -2.8, -4.2, { expr: 'skeptic', L: 'hip', R: 'hang', look: [0.6, 0] })],
    hud: (lf, f) => { const day = f < 522 ? 1 : Math.min(6, 1 + Math.floor((f - 522) / 12)); const ph = f < 522 ? 0.25 : q(((f - 522) / 12) % 1, 2);
      return [hudText(f, 'FRAU TROFFEA', 400, 522, 0.88, { size: 100, col: '#ffe81a' }), f >= 522 ? D(f, 'dc' + ph + '_' + day, dayCycle(ph, day), 522, { y: 0.5, s: 0.6 }) : null]; } },
  // 5 "Dalam seminggu, lebih dari tiga puluh orang ikut menari. Sebulan kemudian, jumlahnya sekitar empat ratus."
  { f0: 590, flash: true, light: 'kota', dof: { cinf: 3 }, world: () => KW(),
    cam: [{ u: 0, pos: [X + 0.5, 2.0, 7.2], look: [X, 1.0, -3], fov: 46 }, { u: 1, pos: [X + 0.4, 2.6, 8.2], look: [X, 1.0, -4], fov: 48 }],
    actors: (lf, f) => { const n = f < 622 ? 2 : f < 700 ? 2 + Math.min(8, Math.floor((f - 622) / 7)) : Math.min(14, 10 + Math.floor((f - 700) / 10));
      return [...crowd(f, n), f >= 730 ? card('cr' + Math.floor((f / 15) % 4), crowdCard(Math.floor((f / 15) % 4)), X, 0, -11, 1.6, { asp: 2.4 }) : null,
        ark(f, POSE.mencatat, 0.75, 4.4)]; },
    hud: (lf, f) => { const n = f < 622 ? '1' : f < 683 ? String(Math.min(30, 1 + Math.floor((f - 622) / 2))) : f < 730 ? '30+' : f < 760 ? String(30 + Math.floor((f - 730) * 12)) : '±400';
      return [D(f, 'cn' + n, counter(n), 596, { y: 0.55, s: 0.5, noPop: f > 606 }), hudText(f, f < 730 ? 'DALAM SEMINGGU' : 'SEBULAN KEMUDIAN', 596, 797, 0.9, { size: 80, col: '#ffffff' })]; } },
  // 6a "Yang bikin aku melongo, solusi pejabat kotanya." Arka shocked, the official with the ruff collar
  { f0: 797, flash: true, light: 'kota', dof: { cinf: 6 }, world: () => KW(),
    cam: [{ u: 0, pos: [X + 0.9, 1.4, 3.9], look: [X + 0.4, 1.15, 0.2], fov: 44 }, { u: 1, pos: [X + 0.8, 1.4, 3.5], look: [X + 0.4, 1.15, 0.2], fov: 43 }],
    actors: (lf, f) => [ark(f, f < 812 ? { ...POSE.penasaran, L: 'hold', propL: notebookOpen } : { ...POSE.kaget, R: 'point', propR: null, look: [-0.5, 0] }, 0.95, 0.6),
      f >= 838 ? tw('pejabat', f, -0.35, -0.6, { expr: 'smile', L: 'hip', R: 'up', look: [0.3, 0] }, { seed: 3 }) : null],
    hud: (lf, f) => [hudText(f, 'YANG BIKIN MELONGO...', 800, 884, 0.88, { size: 80, col: '#ffffff' }), hudText(f, 'SOLUSI PEJABAT', 840, 884, 0.76, { size: 90, col: '#ffe81a' })] },
  // 6b "Mereka malah membangun panggung dan membayar pemain musik, supaya penyakitnya keluar lewat tarian."
  { f0: 884, light: 'kota', dof: { cinf: 0 }, world: (lf, f) => KW({ stage: q(er(f, 890, 945), 2) }),
    cam: [{ u: 0, pos: [X + 0.9, 2.0, -5.2], look: [X, 1.2, -12.5], fov: 48 }, { u: 1, pos: [X + 0.6, 1.9, -6.2], look: [X, 1.25, -12.5], fov: 48 }],
    actors: (lf, f) => { const built = f >= 948; const hm = Math.floor(f / 18) % 2;
      return [!built ? tw('tukang', f, -0.7, -10.9, { expr: 'determined', L: 'hold', R: hm ? 'up' : 'hold', propR: hammerHand, look: [0.4, 0.4] }, { seed: 2 }) : null,
        !built ? tw('warga5', f, 0.9, -10.8, { expr: 'neutral', L: 'hold', R: 'hold', propR: plankHand }, { seed: 5 }) : null,
        built ? tw('pemusik1', f, -0.8, -12.6, { expr: 'smile', L: 'hold', propL: drumHand, R: hm ? 'up' : 'hold', propR: stickHand, step: q((f / 36) % 1, 1) }, { y: 0.77, seed: 3 }) : null,
        built ? tw('pemusik2', f, 0.8, -12.6, { expr: 'smile', L: 'shrug', R: 'mouth', propR: fluteHand, tilt: q(Math.sin(f / 36 * 6.28) * 5, 0) }, { y: 0.77, seed: 4 }) : null,
        f >= 920 ? tw('pejabat', f, 1.35, -10.4, { expr: 'grin', L: 'hip', R: 'reach', propR: coinHand, look: [-0.4, 0] }, { seed: 3 }) : null,
        ...(f >= 968 ? [[-1.2, -9.0, 'warga2', 3], [0.6, -8.6, 'warga3', 4], [-0.2, -10.2, 'troffea', 1], [1.0, -10.4, 'warga6', 7]].map(([x, z, nm, sd]) => dn(nm, f, x, z, sd)) : [])]; },
    hud: (lf, f) => [hudText(f, 'BANGUN PANGGUNG', 890, 927, 0.88, { size: 90, col: '#ffffff' }), hudText(f, '+ BAYAR PEMUSIK', 927, 968, 0.88, { size: 90, col: '#ffe81a' }),
      hudText(f, 'SOLUSINYA: PANGGUNG + MUSIK?!', 968, 1040, 0.88, { size: 68, col: '#ffe81a' }), hudText(f, 'BIAR "PENYAKITNYA" KELUAR', 975, 1040, 0.76, { size: 62, col: '#ffffff' })] },
  // 7 "Hasilnya, makin parah. Menurut beberapa catatan, ada yang sampai meninggal karena kelelahan." dusk, packed street, exhausted dancers sit on barrels
  { f0: 1040, flash: true, light: 'kotaSore', dof: { cinf: 2 }, world: () => KW({ stage: 1, kl: 1.2 }),
    cam: [{ u: 0, pos: [X - 0.1, 1.8, 7.0], look: [X - 1.5, 0.95, -2.5], fov: 48 }, { u: 1, pos: [X - 0.2, 1.7, 6.3], look: [X - 1.5, 0.95, -2.5], fov: 47 }],
    actors: (lf, f) => [...crowd(f, 14, f < 1100 ? 1 : 0.4, [1, 4]),
      tw('warga4', f, BARRELS[2][0], BARRELS[2][1] + 0.05, { sit: true, expr: 'sad', L: 'hang', R: 'head', headTilt: 8 }, { y: 0.12, seed: 9 }),
      card('cr' + Math.floor((f / 20) % 4) + 't', crowdCard(Math.floor((f / 20) % 4), true), X, 0, -11, 1.6, { asp: 2.4 })],
    hud: (lf, f) => [hudText(f, 'HASILNYA...', 1045, 1069, 0.88, { size: 110, col: '#ffffff' }), hudText(f, 'MAKIN PARAH', 1069, 1196, 0.88, { size: 120, col: '#ff7a6a' }),
      hudText(f, 'MENURUT BEBERAPA CATATAN...', 1110, 1196, 0.76, { size: 64, col: '#ffffff' })] },
  // 8 "Penyebabnya masih diperdebatkan. Dugaan terkuat, stres massal setelah kelaparan dan wabah penyakit." markas evidence board
  { f0: 1196, flash: true, light: 'markas', dof: { cinf: 10 }, world: () => MKW,
    cam: [{ u: 0, pos: [0.55, 1.45, 2.5], look: [0.35, 1.45, -0.6], fov: 46 }, { u: 1, pos: [0.45, 1.42, 2.15], look: [0.35, 1.45, -0.6], fov: 45 }],
    actors: (lf, f) => [arkM(f, f < 1270 ? { expr: 'skeptic', L: 'hip', R: 'chin' } : POSE.menjelaskan, { x: -0.35, z: -0.4 })],
    hud: (lf, f) => { const k = q(f < 1210 ? 0.17 : f < 1290 ? 0.17 + 0.5 * ramp(f, 1270, 1290) : 0.67 + 0.33 * ramp(f, 1300, 1345), 2);
      return [D(f, 'ev' + k, evidence(k), 1198, { y: 0.4, s: 0.82 }), hudText(f, 'MASIH DIPERDEBATKAN', 1204, 1270, 0.9, { size: 76, col: '#ffffff' }), hudText(f, 'DUGAAN: STRES MASSAL', 1270, 1380, 0.9, { size: 80, col: '#ffe81a' })]; } },
  // 9 "Kalau satu kota tiba-tiba joget tanpa henti, kamu ikut atau kabur? Tulis komentarmu." loop back to the stomping shoes
  { f0: 1380, flash: true, light: 'kota', dof: { cinf: 3, focus: 1.3 }, world: () => KW(),
    cam: [{ u: 0, pos: [X + 0.1, 0.28, 2.15], look: [X + 0.05, 0.62, -3], fov: 49 }, { u: 1, pos: [X + 0.12, 0.28, 2.35], look: [X + 0.05, 0.62, -3], fov: 50 }],
    actors: (lf, f) => [feetC(f, 0.24, 0.8), ark(f, f < 1456 ? { expr: 'grin', L: 'hip', R: 'point', look: [0.2, 0.3] } : { expr: 'curious', L: 'shrug', R: 'shrug', look: [0, -0.1] }, -0.55, -2.6)],
    hud: (lf, f) => [hudText(f, 'SATU KOTA JOGET...', 1390, 1456, 0.88, { size: 90, col: '#ffffff' }), f < 1494 ? D(f, 'ch' + er(f, 1456, 1476), choices(er(f, 1456, 1476)), 1456, { y: 0.42, s: 0.75, asp: 1.3, noPop: true }) : D(f, 'logo', (g, dw) => logo(g, dw), 1494, { y: 0.5, s: 0.55, asp: 1.3 }),
      hudText(f, 'IKUT ATAU KABUR?', 1456, 1494, 0.88, { size: 100, col: '#ffe81a' }), hudText(f, 'FOLLOW BRAINOVA', 1494, 0, 0.88, { size: 100, col: '#ffe81a' })] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
