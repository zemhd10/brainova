// Panggilan Jam Empat S2 – Part 2 (72.47 s, 2174 f). World: world_aula.js (LOCKED, same design as part 1)
import { build, ch, card, ramp, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { hudText, hudCard, rings, logo } from './props_bv.js';
import { playlist, clock, waveEdit, countdown, stamp, nameTag } from './props_aula.js';
const TOTAL = 2174;
LIGHTS.aulaGladi = { sky: '#fff4e6', ground: '#8a7060', hemi: 1.25, sun: '#ffd8a8', sunI: 0.55, az: 200, el: 30, fog: '#d8cfe0', fogNear: 30, fogFar: 90, skyTop: '#7a8ad8', skyHor: '#ffc8a0', sat: 1.06, vig: 0.24 };
LIGHTS.aulaSore = { sky: '#c8b8ff', ground: '#3a2f4a', hemi: 0.95, sun: '#ff9a6a', sunI: 0.45, az: 200, el: 20, fog: '#3a3050', fogNear: 20, fogFar: 70, skyTop: '#3a3a8a', skyHor: '#d890b8', sat: 1.0, vig: 0.36, gain: '#ece6ff' };
LIGHTS.aulaCold = { ...LIGHTS.aulaSore, hemi: 0.75, sat: 0.85, gain: '#d8e0ff', vig: 0.46 };
LIGHTS.aulaNight = { ...LIGHTS.aulaSore, hemi: 0.55, sunI: 0.1, sat: 0.8, gain: '#c8d4ff', vig: 0.5 };
LIGHTS.aulaFlash = { ...LIGHTS.aulaGladi, sat: 0.7, gain: '#ffe8c8', vig: 0.4 };
const GX = 0.0, GZ = 4.75, TX = 1.6, TY = 0.9, TZ = -7.45;
const G = (f, ps = {}, o = {}) => ch('galih', f, GX, 0, GZ, ps, o);
const HORN = [6.05, 4.1, -1.5];
const ringCard = (f, f0, a = 1) => card('rg' + q(((f - f0) / 30) % 1, 2), (g, dw) => rings(g, dw, ((f - f0) / 30) % 1, '#bcd0ff'), HORN[0] - 0.15, HORN[1] - 0.62, HORN[2], 0.55, { asp: 1, alpha: a, fog: false });
const hornCam = [{ u: 0, pos: [3.3, 2.9, 1.9], look: [6.2, 3.85, -1.5], fov: 36 }, { u: 1, pos: [3.7, 3.1, 1.4], look: [6.2, 3.9, -1.5], fov: 34 }];
const hornCam2 = [{ u: 0, pos: [3.9, 3.3, 1.0], look: [6.2, 3.95, -1.5], fov: 34 }, { u: 1, pos: [4.2, 3.4, 0.6], look: [6.2, 3.95, -1.5], fov: 32 }];
const lapCam = [{ u: 0, pos: [0.78, 1.32, 4.75], look: [0.6, 0.97, 3.88], fov: 40 }, { u: 1, pos: [0.74, 1.28, 4.55], look: [0.6, 0.97, 3.88], fov: 38 }];
const galCU = [{ u: 0, pos: [0.25, 1.62, 3.2], look: [0.02, 1.55, 4.75], fov: 38 }, { u: 1, pos: [0.2, 1.6, 3.6], look: [0.02, 1.55, 4.75], fov: 35 }];
const REEL_DOWN = [2.75, 1.0, -7.1, Math.PI / 2, -3.0], REEL_UP = [2.15, 1.1, -7.2, 0, 0];
const reelBack = (f) => { const k = M.smooth(ramp(f, 1520, 1575)); return REEL_DOWN.map((v, i) => lerp(v, REEL_UP[i], k)); };
const PL = ['01 IZIN CEK MIK', '02 TEGAR – HADIR', '03 SALSA – HADIR', '04 BIMO – HADIR', '05 RANI – HADIR', '06 GALIH – HADIR'];
const pl = (f, key, o, t0, t1, y = 0.32, s = 0.95) => hudCard(f, key, (g, dw) => playlist(g, dw, o), t0, t1, 0, y, s, 0.9);
const wv = (f, key, o, t0, t1) => hudCard(f, key, (g, dw) => waveEdit(g, dw, o), t0, t1, 0, 0.36, 0.9, 1.2);
const lampDip = (f, a) => 1 - 0.85 * (f < a ? 0 : f < a + 8 ? M.smooth((f - a) / 8) : f < a + 18 ? 1 - M.smooth((f - a - 8) / 10) : 0);
const GW = [['IZIN', 0.12], ['CEK MIK', 0.32], ['GALIH', 0.55], ['HADIR', 0.84]];
const base = { hall: 0.3, laptop: 1, spk: 1, cables: 0, reel: REEL_DOWN };
const shots = [
  // 1 recap hook: after 16.00 the school speaker plays "hadir"
  { f0: 0, light: 'aulaCold', dof: { cinf: 8 }, world: () => base, cam: hornCam,
    actors: (lf, f) => [ringCard(f, 0)],
    hud: (lf, f) => [hudCard(f, 'clk', (g, dw) => clock(g, dw, '16.07'), 0, 119, 0, 0.62, 0.42, 1.5, { noPop: true }), hudText(f, '"HADIR."', 42, 119, 0.22, { size: 170, col: '#ff5a5a' })] },
  // 2 Tegar is already gone
  { f0: 119, light: 'aulaCold', dof: { cinf: 8 }, world: () => base,
    cam: [{ u: 0, pos: [2.9, 1.6, -4.4], look: [2.3, 1.15, -7.2], fov: 42 }, { u: 1, pos: [3.0, 1.6, -4.1], look: [2.4, 1.12, -7.2], fov: 42 }],
    actors: () => [], hud: (lf, f) => [hudText(f, 'TEGAR HILANG', 122, 171, 0.7, { size: 140, col: '#ff5a5a' })] },
  // 3 next file: Galih
  { f0: 171, light: 'aulaCold', dof: { cinf: 12 }, world: () => base, cam: lapCam, actors: () => [],
    hud: (lf, f) => [pl(f, 'n1', { items: PL.slice(3, 6), cur: 2, curCol: '#c0303a', prog: 0.92, title: 'BERIKUTNYA:' }, 171, 239, 0.32, 0.85)] },
  // 4 the delete button cannot be clicked
  { f0: 239, lift: 0.22, light: 'aulaCold', dof: { cinf: 11 }, world: () => base, cam: galCU,
    actors: (lf, f) => [G(f, { expr: 'scared', L: 'reach', R: 'reach', look: [0, 0.8], sweat: true }, { tint: '#e6ecff' })],
    hud: (lf, f) => [pl(f, 'd1', { items: PL.slice(5, 6), cur: 0, curCol: '#c0303a', prog: 0.95, title: 'GALIH – HADIR', del: 'off' }, 241, 293, 0.45, 0.85)] },
  // 5 three... two
  { f0: 293, light: 'aulaCold', dof: { cinf: 8 }, world: () => base, cam: hornCam2,
    actors: (lf, f) => [ringCard(f, 293)],
    hud: (lf, f) => [f < 319 ? hudCard(f, 'c3' + q(ramp(f, 293, 319), 2), (g, dw) => countdown(g, dw, 3, ramp(f, 293, 319)), 293, 319, 0, 0.42, 0.75, 1, { noPop: true })
      : hudCard(f, 'c2' + q(ramp(f, 319, 355), 2), (g, dw) => countdown(g, dw, 2, ramp(f, 319, 355)), 319, 355, 0, 0.42, 0.75, 1, { noPop: true })] },
  // 6 Galih remembers his habit: the word "izin" is in his recording
  { f0: 355, lift: 0.22, light: 'aulaCold', dof: { cinf: 11 }, world: () => base, cam: galCU,
    actors: (lf, f) => [G(f, { expr: f < 400 ? 'scared' : 'determined', L: 'chin', R: 'hold', look: [0.5, -0.3] }, { tint: '#e6ecff' })],
    hud: (lf, f) => [hudText(f, 'KEBIASAANNYA...', 360, 403, 0.66, { size: 125, col: '#ffffff' }), wv(f, 'w1', { label: 'GALIH.wav', words: GW.map(([t, u]) => [t, u, t === 'IZIN' ? '#5aff9a' : '#ffffff']) }, 403, 477)] },
  // 7 cut fast: drop "hadir", keep one word
  { f0: 477, light: 'aulaCold', dof: { cinf: 12 }, world: () => base, cam: lapCam, actors: () => [],
    hud: (lf, f) => { const st = f < 501 ? 0 : f < 544 ? 1 : 2;
      return [wv(f, 'w2' + st, { label: 'GALIH.wav', sel: st === 0 ? [0.74, 0.96] : st === 1 ? [0.22, 0.96] : null, cut: st === 1, keep: st === 2 ? [0.04, 0.2] : null,
        words: st === 2 ? [['IZIN', 0.12, '#5aff9a']] : st === 1 ? [['IZIN', 0.12, '#5aff9a']] : GW.map(([t, u]) => [t, u, t === 'HADIR' ? '#ff5a5a' : '#ffffff']) }, 477, 601),
        hudText(f, 'POTONG!', 480, 544, 0.85, { size: 140 }), hudText(f, 'SISA 1 KATA', 546, 601, 0.85, { size: 130, col: '#5aff9a' })]; } },
  // 8 the speaker hisses: "Galih. Kelas sepuluh. Izin."
  { f0: 601, light: 'aulaCold', dof: { cinf: 8 }, world: () => base, cam: hornCam,
    actors: (lf, f) => [ringCard(f, 601)],
    hud: (lf, f) => [hudText(f, '"GALIH."', 642, 664, 0.66, { size: 150, col: '#cfe0ff' }), hudText(f, '"GALIH.\nKELAS SEPULUH."', 664, 697, 0.62, { size: 130, col: '#cfe0ff' }), hudText(f, '"IZIN."', 697, 720, 0.66, { size: 170, col: '#5aff9a' })] },
  // 9 the lights blink; a polite woman's voice answers
  { f0: 720, light: 'aulaCold', dof: { cinf: 2 }, lightMod: (lf) => ({ hemi: 0.75 * lampDip(lf + 720, 724) + 0.05 }),
    world: (lf, f) => ({ ...base, lamp: lampDip(f, 724) }),
    cam: [{ u: 0, pos: [-2.4, 3.3, 10.2], look: [0.3, 1.1, -3.0], fov: 46 }, { u: 1, pos: [-2.1, 3.1, 9.4], look: [0.3, 1.1, -3.0], fov: 45 }],
    actors: (lf, f) => [G(f, { expr: 'scared', L: 'shock', R: 'shock', look: [0.8, -0.6] })],
    hud: (lf, f) => [hudText(f, 'SUARA PEREMPUAN...', 772, 838, 0.7, { size: 120, col: '#cfe0ff' })] },
  // 10 "Izin... dicatat."
  { f0: 838, light: 'aulaCold', dof: { cinf: 8 }, world: () => base, cam: hornCam2,
    actors: (lf, f) => [ringCard(f, 838)],
    hud: (lf, f) => [hudText(f, '"IZIN..."', 838, 870, 0.7, { size: 150, col: '#cfe0ff' }), hudCard(f, 'st1', (g, dw) => stamp(g, dw, 'DICATAT', '#3fcf6a'), 870, 896, 0, 0.55, 0.6, 1.5)] },
  // 11 Galih is still here
  { f0: 896, lift: 0.22, light: 'aulaCold', dof: { cinf: 11 }, world: () => base, cam: galCU,
    actors: (lf, f) => [G(f, { expr: 'worry', L: 'belly', R: 'hang', look: [0, 0.3] })],
    hud: (lf, f) => [hudText(f, 'MASIH DI SINI', 898, 932, 0.68, { size: 140, col: '#5aff9a' })] },
  // 12 Kak Nadia whispers
  { f0: 932, light: 'aulaCold', dof: { cinf: 8 }, world: () => base,
    cam: [{ u: 0, pos: [-0.25, 1.55, 2.5], look: [-0.4, 1.35, 4.85], fov: 42 }, { u: 1, pos: [-0.3, 1.55, 2.85], look: [-0.4, 1.38, 4.85], fov: 40 }],
    actors: (lf, f) => [G(f, { expr: 'worry', look: [-0.8, 0] }), ch('nadia', f, -0.8, 0, 5.0, { expr: 'worry', talk: f > 974 && f < 1075, L: 'chin', look: [0.8, 0] })],
    hud: (lf, f) => [hudText(f, 'BUKAN SUARA RARA...', 976, 1030, 0.68, { size: 115, col: '#ffffff' }), hudText(f, 'TEGAR BISA BALIK?', 1030, 1099, 0.68, { size: 125 })] },
  // 13 Tegar's recording has no "izin"
  { f0: 1099, light: 'aulaCold', dof: { cinf: 12 }, world: () => base, cam: lapCam, actors: () => [],
    hud: (lf, f) => [wv(f, 'w3', { label: 'TEGAR.wav', words: [['TEGAR', 0.15], ['KELAS 11', 0.45], ['HADIR', 0.8, '#ff5a5a']] }, 1099, 1167), hudCard(f, 'st2', (g, dw) => stamp(g, dw, 'TANPA IZIN', '#e0362f'), 1120, 1167, 0, 0.78, 0.45, 1.5)] },
  // 14 Galih plays every gladi file
  { f0: 1167, light: 'aulaCold', dof: { cinf: 12 }, world: () => base, cam: lapCam, actors: () => [],
    hud: (lf, f) => { const c = Math.min(5, Math.floor((f - 1167) / 9)); return [pl(f, 'all' + c, { items: PL, cur: c, prog: q(((f - 1167) % 9) / 9, 1), title: '▶ SEMUA FILE GLADI' }, 1167, 1219, 0.3, 1.0)]; } },
  // 15 flashback: in the background of a recording, Tegar shouts "Kak, izin ke toilet!"
  { f0: 1219, light: 'aulaFlash', dof: { cinf: 4 }, world: () => ({ laptop: 1, reel: REEL_UP, cables: 1 }),
    cam: [{ u: 0, pos: [1.0, 2.0, -1.0], look: [1.3, 1.6, -7.4], fov: 40 }, { u: 1, pos: [1.1, 1.95, -2.2], look: [1.3, 1.6, -7.4], fov: 38 }],
    actors: (lf, f) => [ch('tegar', f, TX, TY, TZ, { expr: f < 1276 ? 'grin' : 'talk', talk: f >= 1278 && f < 1310, L: 'wave', R: 'hang' })],
    hud: (lf, f) => [hudText(f, 'REKAMAN GLADI', 1222, 1276, 0.75, { size: 120, col: '#ffffff' }), hudText(f, '"KAK, IZIN\nKE TOILET!"', 1278, 1327, 0.62, { size: 140, col: '#5aff9a' })] },
  // 16 cut. join. "Tegar. Izin."
  { f0: 1327, light: 'aulaCold', dof: { cinf: 12 }, world: () => base, cam: lapCam, actors: () => [],
    hud: (lf, f) => { const st = f < 1345 ? 0 : 1;
      return [wv(f, 't' + st, { label: 'TEGAR – IZIN.wav', keep: st ? [0.04, 0.55] : null, sel: st ? null : [0.3, 0.96], words: st ? [['TEGAR', 0.15, '#5aff9a'], ['IZIN', 0.42, '#5aff9a']] : [['TEGAR', 0.15], ['HADIR', 0.6, '#ff5a5a']] }, 1327, 1376),
        hudText(f, st ? 'SAMBUNG!' : 'POTONG!', 1327, 1376, 0.85, { size: 140 }), hudText(f, '"TEGAR. IZIN."', 1376, 1431, 0.66, { size: 150, col: '#5aff9a' })]; } },
  // 17 the speaker is silent for a long time... "Dicatat."
  { f0: 1431, light: 'aulaCold', dof: { cinf: 8 }, world: (lf, f) => ({ ...base, spk: f >= 1468 ? 1 : 0 }), cam: hornCam,
    actors: (lf, f) => [f >= 1468 ? ringCard(f, 1468, q(ramp(f, 1468, 1478), 2)) : null],
    hud: (lf, f) => [hudText(f, '...', 1434, 1468, 0.66, { size: 170, col: '#ffffff' }), hudCard(f, 'st3', (g, dw) => stamp(g, dw, 'DICATAT', '#3fcf6a'), 1471, 1513, 0, 0.55, 0.6, 1.5)] },
  // 18 on stage the cable reel moves; Tegar stands there, confused
  { f0: 1513, light: 'aulaCold', dof: { cinf: 6 }, world: (lf, f) => ({ ...base, reel: reelBack(f) }),
    cam: [{ u: 0, pos: [2.2, 1.7, -3.6], look: [2.1, 1.35, -7.3], fov: 42 }, { u: 1, pos: [1.9, 1.8, -3.0], look: [1.8, 1.45, -7.4], fov: 40 }],
    actors: (lf, f) => [f >= 1578 ? ch('tegar', f, TX, TY, TZ, { expr: f < 1615 ? 'shock' : 'skeptic', L: 'shrug', R: 'shrug', look: [0.5, 0] }, { alpha: q(ramp(f, 1578, 1600), 2) }) : null],
    hud: (lf, f) => [hudText(f, 'TEGAR KEMBALI', 1600, 1658, 0.72, { size: 135, col: '#5aff9a' })] },
  // 19 that night Galih deletes every recording
  { f0: 1658, light: 'aulaNight', dof: { cinf: 12 }, world: () => ({ ...base, hall: 0.15, spk: 0, reel: REEL_UP, scr: 'blank' }), cam: lapCam, actors: () => [],
    hud: (lf, f) => { const n = Math.max(0, 6 - Math.floor((f - 1662) / 10)); return [pl(f, 'del' + n, { items: PL.slice(0, n), cur: -1, title: 'MENGHAPUS...', prog: q(1 - n / 6, 2) }, 1660, 1739, 0.3, 1.0), hudText(f, 'SEMUA DIHAPUS', 1700, 1739, 0.78, { size: 125, col: '#ffffff' })]; } },
  // 20 next morning: one new file. 16.07. "Nadia, hadir."
  { f0: 1739, light: 'aulaGladi', dof: { cinf: 12 }, world: () => ({ laptop: 1, hall: 1, spk: 0, reel: REEL_UP, cables: 1, scr: 'blank' }), cam: lapCam, actors: () => [],
    hud: (lf, f) => [hudText(f, 'PAGINYA...', 1742, 1800, 0.84, { size: 125, col: '#ffffff' }), pl(f, 'nd', { items: ['16.07  NADIA – HADIR'], cur: 0, curCol: '#c0303a', title: 'FILE BARU', prog: 0 }, 1760, 1946, 0.15, 0.85),
      hudCard(f, 'clk3', (g, dw) => clock(g, dw, '16.07'), 1818, 1868, 0, 0.66, 0.4, 1.5), hudText(f, '"NADIA,\nHADIR."', 1888, 1946, 0.66, { size: 140, col: '#ff5a5a' })] },
  // 21 question + Brainova
  { f0: 1946, light: 'aulaSore', dof: { cinf: 0 }, world: () => ({ ...base, spk: 1, reel: REEL_UP }),
    cam: [{ u: 0, pos: [1.6, 4.6, 8.4], look: [-0.8, 0.8, 4.6], fov: 46 }, { u: 1, pos: [1.4, 5.0, 8.9], look: [-0.9, 0.8, 4.8], fov: 48 }],
    actors: (lf, f) => [G(f, { expr: 'worry', look: [-0.6, 0.4] }), ch('nadia', f, -0.8, 0, 5.0, { expr: 'scared', look: [0.6, 0.4] })],
    hud: (lf, f) => [hudText(f, '"HADIR"\nATAU "IZIN"?', 1950, 2099, 0.58, { size: 150 }), hudCard(f, 'logoF', (g, dw) => logo(g, dw, 'FOLLOW!'), 2099, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
