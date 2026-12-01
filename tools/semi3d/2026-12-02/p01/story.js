// Panggilan Jam Empat S2 – Part 1 (62.71 s, 1881 f). World: world_aula.js (LOCKED for part 1-2)
import { build, ch, card, ramp, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { hudText, hudCard, rings, logo } from './props_bv.js';
import { playlist, clock, waveEdit, countdown, micHand, cableHand, nameTag } from './props_aula.js';
const TOTAL = 1881;
LIGHTS.aulaGladi = { sky: '#fff4e6', ground: '#8a7060', hemi: 1.25, sun: '#ffd8a8', sunI: 0.55, az: 200, el: 30, fog: '#d8cfe0', fogNear: 30, fogFar: 90, skyTop: '#7a8ad8', skyHor: '#ffc8a0', sat: 1.06, vig: 0.24 };
LIGHTS.aulaSore = { sky: '#c8b8ff', ground: '#3a2f4a', hemi: 0.95, sun: '#ff9a6a', sunI: 0.45, az: 200, el: 20, fog: '#3a3050', fogNear: 20, fogFar: 70, skyTop: '#3a3a8a', skyHor: '#d890b8', sat: 1.0, vig: 0.36, gain: '#ece6ff' };
LIGHTS.aulaCold = { ...LIGHTS.aulaSore, hemi: 0.75, sat: 0.85, gain: '#d8e0ff', vig: 0.46 };
const GX = 0.0, GZ = 4.75, TX = 1.6, TY = 0.9, TZ = -7.45;
const G = (f, ps = {}, o = {}) => ch('galih', f, GX, 0, GZ, ps, o);
const T = (f, ps = {}, o = {}) => ch('tegar', f, TX, TY, TZ, ps, o);
const HORN = [6.05, 4.1, -1.5];
const ringCard = (f, f0, a = 1) => card('rg' + q(((f - f0) / 30) % 1, 2), (g, dw) => rings(g, dw, ((f - f0) / 30) % 1, '#bcd0ff'), HORN[0] - 0.15, HORN[1] - 0.62, HORN[2], 0.55, { asp: 1, alpha: a, fog: false });
const ITEMS = ['01 IZIN CEK MIK', '02 TEGAR – HADIR', '03 SALSA – HADIR', '04 BIMO – HADIR', '05 RANI – HADIR', '06 GALIH – HADIR'];
const pl = (f, key, o, t0, t1, y = 0.3, s = 1.0) => hudCard(f, key, (g, dw) => playlist(g, dw, o), t0, t1, 0, y, s, 0.9, { noPop: false });
const lampDip = (f) => 1 - 0.85 * (f < 1094 ? 0 : f < 1102 ? M.smooth((f - 1094) / 8) : f < 1112 ? 1 - M.smooth((f - 1102) / 10) : 0);
const reelFall = (f) => { // held at chest -> falls to the stage floor -> rolls
  const x0 = TX + 0.55, z0 = TZ + 0.25; if (f < 1146) return [x0, 1.1, z0, 0, 0];
  const r = M.easeOut(ramp(f, 1146, 1190)), k = M.easeIn(ramp(f, 1180, 1200));
  return [x0 + 0.6 * r, lerp(1.1, 1.0, k), z0 + 0.1 * r, k * Math.PI / 2, -r * 3.0];
};
const shots = [
  // 1 hook: school horn speaker at 16.07, sound rings, "jangan jawab"
  { f0: 0, light: 'aulaSore', dof: { cinf: 8 }, world: () => ({ spk: 1, hall: 0.35, laptop: 1 }),
    cam: [{ u: 0, pos: [3.3, 2.9, 1.9], look: [6.2, 3.85, -1.5], fov: 36 }, { u: 1, pos: [3.7, 3.1, 1.4], look: [6.2, 3.9, -1.5], fov: 34 }],
    actors: (lf, f) => [ringCard(f, 0)],
    hud: (lf, f) => [hudCard(f, 'clk', (g, dw) => clock(g, dw, '16.07'), 0, 112, 0, 0.62, 0.42, 1.5, { noPop: true }), hudText(f, 'JANGAN JAWAB\nSPEAKER!', 31, 112, 0.2, { size: 150 }),
      hudCard(f, 'wv1', (g, dw) => waveEdit(g, dw, { label: 'SUARAMU.wav' }), 139, 223, 0, 0.32, 0.8, 1.2), hudText(f, 'SUARAMU', 160, 223, 0.78, { size: 150, col: '#ff6a6a' })] },
  // 2 Galih at the mixer desk (gladi, earlier that day)
  { f0: 223, light: 'aulaGladi', dof: { cinf: 9 }, world: () => ({ laptop: 1, spk: 0 }),
    cam: [{ u: 0, pos: [0.55, 1.5, 2.35], look: [0.05, 1.3, 4.75], fov: 40 }, { u: 1, pos: [0.45, 1.5, 2.75], look: [0.05, 1.3, 4.75], fov: 39 }],
    actors: (lf, f) => [G(f, { expr: 'grin', L: 'hip', R: 'thumb' })],
    hud: (lf, f) => [hudCard(f, 'nt', (g, dw) => nameTag(g, dw, 'GALIH', 'KELAS 10 · SOUND'), 228, 315, 0, 0.62, 0.62, 1.4)] },
  // 3 gladi resik: Tegar at the stage mic, Galih records everyone
  { f0: 315, light: 'aulaGladi', dof: { cinf: 4 }, world: () => ({ laptop: 1 }),
    cam: [{ u: 0, pos: [0.4, 2.1, 1.6], look: [-0.3, 1.6, -7.3], fov: 40 }, { u: 1, pos: [0.2, 2.0, -0.4], look: [-0.4, 1.7, -7.3], fov: 38 }],
    actors: (lf, f) => [ch('tegar', f, -0.25, TY, -7.55, { expr: 'smile', talk: (f > 450 && f < 498), R: 'chin' })],
    hud: (lf, f) => { const n = f < 445 ? 1 : f < 470 ? 2 : f < 487 ? 3 : 4;
      return [hudText(f, '● REC', 318, 415, 0.72, { size: 120, col: '#ff4a4a' }),
        f >= 415 ? pl(f, 'pl' + n, { items: ITEMS.slice(1, 1 + n), cur: n - 1, title: '● REC  GLADI', prog: 0 }, 415, 523, 0.36, 0.95) : null]; } },
  // 4 Galih opens every recording with his habit: "Izin cek mik."
  { f0: 523, lift: 0.22, light: 'aulaGladi', dof: { cinf: 11 }, world: () => ({ laptop: 1 }),
    cam: [{ u: 0, pos: [0.35, 1.6, 2.6], look: [0.02, 1.45, 4.75], fov: 42 }, { u: 1, pos: [0.3, 1.6, 2.95], look: [0.02, 1.45, 4.75], fov: 40 }],
    actors: (lf, f) => [G(f, { expr: f < 600 ? 'smile' : 'grin', L: 'chin', propL: micHand, talk: f >= 612 && f < 640 })],
    hud: (lf, f) => [hudText(f, '"IZIN CEK MIK."', 612, 665, 0.66, { size: 140 })] },
  // 5 16.07: the hall is empty
  { f0: 665, light: 'aulaSore', dof: { cinf: 2 }, world: () => ({ hall: 0.35, laptop: 0.6 }),
    cam: [{ u: 0, pos: [-2.4, 3.3, 10.2], look: [0.3, 1.1, -3.0], fov: 46 }, { u: 1, pos: [-2.1, 3.1, 9.4], look: [0.3, 1.1, -3.0], fov: 45 }],
    actors: (lf, f) => [G(f, { expr: 'neutral', L: 'hold', R: 'hold', look: [0.4, 0.3] })],
    hud: (lf, f) => [hudCard(f, 'clk2', (g, dw) => clock(g, dw, '16.07'), 668, 753, 0, 0.6, 0.42, 1.5)] },
  // 6 the laptop starts the playlist by itself
  { f0: 753, light: 'aulaSore', dof: { cinf: 12 }, world: () => ({ hall: 0.35, laptop: 1 }),
    cam: [{ u: 0, pos: [0.78, 1.32, 4.75], look: [0.6, 0.97, 3.88], fov: 40 }, { u: 1, pos: [0.74, 1.28, 4.55], look: [0.6, 0.97, 3.88], fov: 38 }],
    actors: () => [],
    hud: (lf, f) => [pl(f, 'pp' + q(ramp(f, 760, 835), 2), { items: ITEMS, cur: 1, prog: q(ramp(f, 760, 900) * 0.6, 2), title: '▶ PLAYLIST GLADI' }, 760, 835, 0.3, 1.0), hudText(f, 'JALAN SENDIRI', 775, 835, 0.86, { size: 130 })] },
  // 7 not the stage speakers... the school speaker
  { f0: 835, light: 'aulaSore', dof: { cinf: 3 }, world: (lf, f) => ({ hall: 0.35, laptop: 1, spk: f >= 872 ? 1 : 0, stageOn: 0 }),
    cam: [{ u: 0, pos: [1.6, 1.9, 0.6], look: [4.2, 1.6, -6.6], fov: 40 }, { u: 0.4, pos: [1.7, 1.95, 0.6], look: [4.4, 1.8, -6.0], fov: 40 }, { u: 0.75, pos: [3.5, 3.0, 1.6], look: [6.2, 3.85, -1.5], fov: 36 }, { u: 1, pos: [3.6, 3.05, 1.45], look: [6.2, 3.87, -1.5], fov: 35 }],
    actors: (lf, f) => [f >= 872 ? ringCard(f, 872, q(ramp(f, 872, 885), 2)) : null],
    hud: (lf, f) => [hudText(f, 'BUKAN INI', 838, 872, 0.72, { size: 130, col: '#ffffff' }), hudText(f, 'SPEAKER SEKOLAH', 878, 922, 0.72, { size: 125 })] },
  // 8 the speaker calls Tegar
  { f0: 922, light: 'aulaCold', dof: { cinf: 9 }, world: () => ({ hall: 0.3, laptop: 1, spk: 1 }),
    cam: [{ u: 0, pos: [3.9, 3.3, 1.0], look: [6.2, 3.95, -1.5], fov: 34 }, { u: 1, pos: [4.2, 3.4, 0.6], look: [6.2, 3.95, -1.5], fov: 32 }],
    actors: (lf, f) => [ringCard(f, 922)],
    hud: (lf, f) => [hudText(f, '"TEGAR."', 922, 947, 0.66, { size: 150, col: '#cfe0ff' }), hudText(f, '"TEGAR.\nKELAS SEBELAS."', 947, 979, 0.62, { size: 135, col: '#cfe0ff' }),
      hudText(f, '"HADIR."', 979, 1017, 0.66, { size: 170, col: '#ff5a5a' })] },
  // 9 Tegar winding cable on the stage; the lights blink once; he is gone
  { f0: 1017, light: 'aulaCold', dof: { cinf: 6 }, lightMod: (lf) => ({ hemi: 0.75 * lampDip(lf + 1017) + 0.05 }),
    world: (lf, f) => ({ hall: 0.3, laptop: 1, spk: 1, lamp: lampDip(f), reel: reelFall(f) }),
    cam: [{ u: 0, pos: [1.6, 1.9, -2.9], look: [1.75, 1.5, -7.4], fov: 40 }, { u: 1, pos: [1.65, 1.85, -3.4], look: [1.75, 1.5, -7.4], fov: 38 }],
    actors: (lf, f) => [f < 1103 ? T(f, { expr: f < 1075 ? 'neutral' : 'worry', L: 'hold', R: 'hold', look: f < 1075 ? [0, 0.6] : [0.8, -0.4] }) : null] },
  // 10 the cable reel falls; the stage is empty
  { f0: 1146, light: 'aulaCold', dof: { cinf: 8 }, world: (lf, f) => ({ hall: 0.3, laptop: 1, spk: 1, reel: reelFall(f) }),
    cam: [{ u: 0, pos: [2.9, 1.6, -4.4], look: [2.3, 1.15, -7.2], fov: 42 }, { u: 1, pos: [3.0, 1.6, -4.1], look: [2.4, 1.12, -7.2], fov: 42 }],
    actors: () => [],
    hud: (lf, f) => [hudText(f, 'TEGAR HILANG', 1197, 1240, 0.7, { size: 140, col: '#ff5a5a' })] },
  // 11a Kak Nadia runs into the hall
  { f0: 1240, light: 'aulaCold', dof: { cinf: 3 }, world: () => ({ hall: 0.3, laptop: 1, spk: 1, reel: reelFall(1300) }),
    cam: [{ u: 0, pos: [-1.6, 1.55, 5.2], look: [-4.2, 1.2, 10.2], fov: 44 }, { u: 1, pos: [-1.2, 1.5, 4.6], look: [-2.8, 1.25, 8.0], fov: 42 }],
    actors: (lf, f) => { const k = M.smooth(ramp(f, 1242, 1318)), run = f < 1318; return [ch('nadia', f, lerp(-4.5, -2.7, k), 0, lerp(10.7, 7.8, k), { expr: 'shock', step: run ? (f - 1242) / 9 : null, L: run ? 'run' : 'shock', R: run ? 'run' : 'shock' })]; },
    hud: (lf, f) => [hudCard(f, 'ntn', (g, dw) => nameTag(g, dw, 'KAK NADIA', 'KELAS 12', '#6b4fa8'), 1244, 1326, 0, 0.62, 0.62, 1.4)] },
  // 11b "Matikan! Tahun lalu temanku hilang gara-gara speaker itu!"
  { f0: 1326, lift: 0.22, light: 'aulaCold', dof: { cinf: 10 }, world: () => ({ hall: 0.3, laptop: 1, spk: 1 }),
    cam: [{ u: 0, pos: [-2.3, 1.62, 6.3], look: [-2.7, 1.55, 7.8], fov: 38 }, { u: 1, pos: [-2.35, 1.6, 6.55], look: [-2.7, 1.55, 7.8], fov: 36 }],
    actors: (lf, f) => [ch('nadia', f, -2.7, 0, 7.8, { expr: f < 1352 ? 'shock' : 'worry', talk: (f >= 1326 && f < 1342) || (f >= 1353 && f < 1405), L: f < 1352 ? 'point' : 'shock', R: 'hang' })],
    hud: (lf, f) => [hudText(f, '"MATIKAN!"', 1326, 1352, 0.66, { size: 170, col: '#ff5a5a' }), hudText(f, '"TAHUN LALU,\nTEMANKU HILANG!"', 1356, 1428, 0.64, { size: 125 })] },
  // 12 Galih pulls every cable... the playlist keeps playing
  { f0: 1428, light: 'aulaCold', dof: { cinf: 9 }, world: (lf, f) => ({ hall: 0.3, laptop: 1, spk: 1, cables: f < 1446 ? 1 : 0 }),
    cam: [{ u: 0, pos: [-0.35, 1.45, 2.85], look: [-0.15, 1.0, 4.4], fov: 40 }, { u: 1, pos: [-0.3, 1.45, 3.1], look: [-0.15, 1.02, 4.4], fov: 38 }],
    actors: (lf, f) => [G(f, { expr: 'scared', L: f < 1446 ? 'reach' : 'shock', R: f < 1446 ? 'reach' : 'shock', look: [0, 0.8] })],
    hud: (lf, f) => [hudText(f, 'KABEL DICABUT', 1432, 1476, 0.72, { size: 130, col: '#ffffff' }),
      pl(f, 'pq' + q(ramp(f, 1476, 1524), 2), { items: ITEMS.slice(2, 6), cur: 1, prog: q(0.6 + ramp(f, 1476, 1524) * 0.3, 2), title: '▶ MASIH JALAN' }, 1476, 1524, 0.32, 0.9)] },
  // 13 next file: "Galih, hadir."
  { f0: 1524, lift: 0.22, light: 'aulaCold', dof: { cinf: 11 }, world: () => ({ hall: 0.3, laptop: 1, spk: 1, cables: 0 }),
    cam: [{ u: 0, pos: [0.25, 1.62, 3.2], look: [0.02, 1.55, 4.75], fov: 38 }, { u: 1, pos: [0.2, 1.6, 3.6], look: [0.02, 1.55, 4.75], fov: 35 }],
    actors: (lf, f) => [G(f, { expr: f < 1600 ? 'scared' : 'shock', L: 'shock', R: 'shock', sweat: true }, { tint: '#e6ecff' })],
    hud: (lf, f) => [pl(f, 'pg', { items: ITEMS.slice(3, 6), cur: 2, curCol: '#c0303a', prog: 0.95, title: 'BERIKUTNYA:' }, 1526, 1600, 0.4, 0.75),
      hudText(f, '"GALIH...\nHADIR."', 1603, 1645, 0.62, { size: 150, col: '#ff5a5a' })] },
  // 14 three seconds left
  { f0: 1645, light: 'aulaCold', dof: { cinf: 8 }, world: () => ({ hall: 0.3, laptop: 1, spk: 1, cables: 0 }),
    cam: [{ u: 0, pos: [3.7, 3.1, 1.4], look: [6.2, 3.85, -1.5], fov: 34 }, { u: 1, pos: [4.1, 3.3, 0.8], look: [6.2, 3.9, -1.5], fov: 32 }],
    actors: (lf, f) => [ringCard(f, 1645)],
    hud: (lf, f) => [hudCard(f, 'cd' + q(ramp(f, 1648, 1688), 2), (g, dw) => countdown(g, dw, 3, ramp(f, 1648, 1688)), 1648, 1688, 0, 0.42, 0.75, 1), hudText(f, 'TIGA DETIK', 1650, 1688, 0.88, { size: 120 })] },
  // 15 question + Brainova
  { f0: 1688, light: 'aulaCold', dof: { cinf: 0 }, world: () => ({ hall: 0.3, laptop: 1, spk: 1, cables: 0 }),
    cam: [{ u: 0, pos: [1.6, 4.6, 8.4], look: [-0.8, 0.8, 4.6], fov: 46 }, { u: 1, pos: [1.4, 5.0, 8.9], look: [-0.9, 0.8, 4.8], fov: 48 }],
    actors: (lf, f) => [G(f, { expr: 'scared', L: 'shock', R: 'shock', look: [-0.8, 0.4] }, { tint: '#e6ecff' })],
    hud: (lf, f) => [hudText(f, 'HAPUS FILE\nATAU LARI?', 1700, 1816, 0.58, { size: 150 }), hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1816, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
