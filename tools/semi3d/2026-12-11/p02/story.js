// Driver Menuju Lokasi Anda – Part 2 tamat (62.07 s, 1862 f). World: world_apartemen.js (LOCKED, same design as part 1)
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { bubble } from './props2d.js';
import { phoneCard, twoChoices, poster, helmetFloor, phoneHandK } from './props_ojol.js';
import { DZ, LB, ST, stairPos } from './world.js';
const TOTAL = 1862;
LIGHTS.kamar = { sky: '#5a70b0', ground: '#14161e', hemi: 0.6, sun: '#7a90d0', sunI: 0.15, az: 250, el: 40, fog: '#0a0e18', fogNear: 12, fogFar: 60, skyTop: '#03050d', skyHor: '#121a30', stars: 0.6, sat: 1.0, vig: 0.42 };
LIGHTS.kamarT = { ...LIGHTS.kamar, hemi: 0.45, vig: 0.55, sat: 0.92, gain: '#e4f0ea' };
LIGHTS.luar = { sky: '#6a80c0', ground: '#1a1c28', hemi: 0.8, sun: '#8aa0e0', sunI: 0.3, az: 200, el: 35, fog: '#101828', fogNear: 30, fogFar: 160, skyTop: '#03050d', skyHor: '#1c2848', stars: 0.8, sat: 1.04, vig: 0.36 };
LIGHTS.tangga = { sky: '#d8f0e0', ground: '#4a5048', hemi: 0.75, sun: '#e8fff0', sunI: 0.2, az: 60, el: 70, fog: '#141a16', fogNear: 8, fogFar: 30, skyTop: '#0a0c0a', skyHor: '#141a16', sat: 0.95, vig: 0.45 };
LIGHTS.lobi = { sky: '#e8f0ff', ground: '#5a5e64', hemi: 0.85, sun: '#e8f0ff', sunI: 0.3, az: 60, el: 60, fog: '#141820', fogNear: 18, fogFar: 60, skyTop: '#05060c', skyHor: '#141826', sat: 0.88, vig: 0.42, gain: '#eef4ff' };
const TK = '#bcd2c8', TL = '#e2e8ec';
const kir = (f, x, y, z, ps = {}, o = {}) => ch('kirana', f, x, y, z, { expr: 'scared', ...ps }, { s: 0.72, seed: 5, tint: TK, ...o });
const sitBed = (f, ps = {}) => kir(f, -0.85, 0.05, 1.2, { sit: true, R: 'phone', propR: phoneHandK, ...ps });
const R0 = (o = {}) => ({ zone: 'room', phone: 1, phonePos: [-0.6, 1.0, 1.4], gap: 1, chain: 1, lock: 1, feet: 1, ...o });
const PH = (f, S, t0, o = {}) => hudCard(f, 'ph' + JSON.stringify(S), phoneCard(S), t0, o.t1 || 0, o.x || 0, o.y ?? 0.16, o.s || 1.3, 0.62, { noPop: o.noPop });
const BED = [{ u: 0, pos: [1.2, 1.25, 2.0], look: [-0.9, 0.95, 1.2], fov: 42 }, { u: 1, pos: [1.1, 1.25, 1.95], look: [-0.9, 0.95, 1.2], fov: 41 }];
const MSGS = [{ t: 'Mbak, saya sudah dekat.' }, { t: 'Itu bukan saya.', red: true }];
const typed = (f) => 'Bapak di mana?'.slice(0, Math.max(0, Math.min(14, Math.floor((f - 322) / 2.4))));
const escK = (f) => (f < 760 ? 0 : f < 821 ? 0.3 * M.smooth(ramp(f, 760, 821)) : f < 852 ? 0.3 + 0.3 * M.smooth(ramp(f, 821, 852)) : 0.6 + 0.4 * M.smooth(ramp(f, 852, 885)));
const LBx = (x, y, z) => [LB[0] + x, LB[1] + y, LB[2] + z];
const S0 = (x, y, z) => [ST[0] + x, y, z];
const stairCam = (t, dy = 2.0) => { const p = stairPos(t); return { pos: [ST[0] + 1.75, p[1] + dy, 1.35], look: [p[0], p[1] + 0.7, p[2]] }; };
const sCam = (t) => { const y = 9 - 3 * t; return { pos: [ST[0] + 1.85, y + 2.6, 1.45], look: [ST[0] - 0.2, y - 0.3, 0], fov: 60 }; };
const DPH = (f) => PH(f, { mode: 'track', dist: f < 1107 ? '100 m' : f < 1142 ? '50 m' : '0 m', p: f < 1107 ? 0.8 : f < 1142 ? 0.9 : 1 }, 1069, { noPop: true, x: -0.3, y: 0.6, s: 0.72 });
const shots = [
  // 1 hook: the knocked door + phone still at 400 m
  { f0: 0, light: 'kamarT', dof: { cinf: 5 }, world: (lf, f) => R0({ phone: 0 }),
    cam: [{ u: 0, pos: [0.3, 0.9, 0.2], look: [2.5, 0.55, DZ], fov: 46 }, { u: 1, pos: [0.55, 0.88, 0.35], look: [2.5, 0.5, DZ], fov: 44 }],
    hud: (lf, f) => [PH(f, { mode: 'track', dist: '400 m', p: 0.26 }, 0, { noPop: true, y: 0.5, s: 0.92 })] },
  // 2 "Tapi seseorang sudah mengetuk pintu Kirana."
  { f0: 109, light: 'kamar', dof: { cinf: 8 }, world: (lf, f) => R0(), cam: BED,
    actors: (lf, f) => [sitBed(f, { look: [0.9, 0] })],
    hud: (lf, f) => [hudText(f, 'TOK  TOK', 114, 183, 0.72, { size: 130, col: '#ffffff' })] },
  // 3 voice behind the door: "Mbak, saya drivernya." Ramah. Terlalu ramah.
  { f0: 183, light: 'kamarT', dof: { cinf: 6 }, lightMod: () => ({ vig: 0.55 }), world: (lf, f) => R0({ phone: 0 }),
    cam: [{ u: 0, pos: [0.6, 1.35, 0.6], look: [2.5, 1.15, DZ], fov: 42 }, { u: 1, pos: [0.9, 1.33, 0.75], look: [2.5, 1.12, DZ], fov: 40 }],
    hud: (lf, f) => [hudCard(f, 'bub1', (g, dw) => bubble(g, dw, 'Mbak, saya drivernya.', { size: 96, tail: 60 }), 185, 0, 0, 0.42, 1.0, 1.0),
      hudText(f, 'RAMAH', 239, 262, 0.8, { size: 120, col: '#7cff9a', y: 0 }), hudText(f, 'TERLALU RAMAH', 264, 315, 0.82, { size: 105, col: '#ff5a4a' })] },
  // 4 she types: Bapak di mana?
  { f0: 315, light: 'kamarT', dof: { cinf: 12 }, world: (lf, f) => R0(), cam: BED,
    actors: (lf, f) => [sitBed(f, { look: [0.3, 0.5] })],
    hud: (lf, f) => [PH(f, { mode: 'chat', dist: '400 m', msgs: [...MSGS, ...(f >= 364 ? [{ t: 'Bapak di mana?', me: true }] : [])], typing: f < 364 ? typed(f) + (f % 20 < 10 ? '|' : ' ') : '' }, 315, { noPop: true })] },
  // 5 "Ketukan berhenti." door bottom, feet still there
  { f0: 394, light: 'kamarT', dof: { cinf: 6 }, lightMod: () => ({ vig: 0.6 }), world: (lf, f) => R0({ phone: 0 }),
    cam: [{ u: 0, pos: [0.5, 0.4, DZ - 0.35], look: [2.5, 0.25, DZ], fov: 44 }, { u: 1, pos: [0.7, 0.38, DZ - 0.3], look: [2.5, 0.25, DZ], fov: 42 }],
    hud: (lf, f) => [hudText(f, 'BERHENTI', 398, 433, 0.66, { size: 130, col: '#ffffff' })] },
  // 6 the voice reads her chat: slow push to the door past Kirana
  { f0: 433, light: 'kamarT', dof: { cinf: 4 }, lightMod: () => ({ vig: 0.55 }), world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [-2.25, 1.85, 1.8], look: [2.5, 0.6, 0.9], fov: 46 }, { u: 1, pos: [-2.0, 1.75, 1.6], look: [2.5, 0.75, 1.05], fov: 36 }],
    actors: (lf, f) => [sitBed(f, { back: true })],
    hud: (lf, f) => [hudCard(f, 'bub2', (g, dw) => bubble(g, dw, 'Bapak...', { size: 110, tail: 60 }), 516, 542, 0.1, 0.45, 0.8, 1.0), hudCard(f, 'bub3', (g, dw) => bubble(g, dw, 'Bapak... di mana?', { size: 100, tail: 60, fg: '#c0281e' }), 542, 0, 0.05, 0.45, 1.0, 1.0)] },
  // 7 "Dia bisa membaca chat mereka."
  { f0: 581, light: 'kamar', dof: { cinf: 10 }, world: (lf, f) => R0(),
    cam: [{ u: 0, pos: [0.9, 1.0, 1.95], look: [-0.85, 1.05, 1.2], fov: 40 }, { u: 1, pos: [0.8, 1.0, 1.9], look: [-0.85, 1.05, 1.2], fov: 38 }],
    actors: (lf, f) => [sitBed(f, { expr: 'shock', look: [0.3, 0.6], sweat: true })],
    hud: (lf, f) => [hudText(f, 'DIA BISA\nBACA CHAT', 585, 641, 0.7, { size: 110, col: '#ff5a4a' })] },
  // 8 "Driver diam." chat with no reply
  { f0: 641, light: 'kamarT', dof: { cinf: 12 }, world: (lf, f) => R0(), cam: BED,
    actors: (lf, f) => [sitBed(f, { look: [0.3, 0.5] })],
    hud: (lf, f) => [PH(f, { mode: 'chat', dist: '400 m', msgs: [...MSGS, { t: 'Bapak di mana?', me: true }] }, 641, { noPop: true }), hudText(f, 'DIAM', 645, 681, 0.84, { size: 140, col: '#ffffff' })] },
  // 9-10 the motor dot draws a line on the floor plan
  { f0: 681, light: 'kamarT', dof: { cinf: 12 }, world: (lf, f) => R0(), cam: BED,
    actors: (lf, f) => [sitBed(f, { look: [0.3, 0.5] })],
    hud: (lf, f) => [PH(f, f < 712 ? { mode: 'track', dist: '400 m', p: q(0.26 + 0.02 * Math.sin((f - 681) * 0.2), 3) } : { mode: 'escape', dist: '400 m', k: q(escK(f), 3) }, 681, { noPop: true, y: 0.2 + 0.1 * M.smooth(ramp(f, 712, 740)), s: 1.3 + 0.3 * M.smooth(ramp(f, 712, 740)) }),
      hudText(f, 'BERGERAK ANEH', 690, 748, 0.86, { size: 95, col: '#ffe81a' }), hudText(f, 'UNIT 1708', 790, 821, 0.86, { size: 105, col: '#ffffff' }), hudText(f, 'BALKON', 823, 852, 0.86, { size: 110, col: '#7cff9a' }),
      hudText(f, 'TANGGA DARURAT', 854, 902, 0.86, { size: 95, col: '#ff8a5a' })] },
  // 11 "Itu jalan keluar." toward the balcony glass door
  { f0: 902, light: 'kamar', dof: { cinf: 4 }, world: (lf, f) => R0({ phonePos: [-0.3, 1.0, -1.2] }),
    cam: [{ u: 0, pos: [0.6, 1.5, 1.6], look: [-0.6, 1.0, -3.0], fov: 46 }, { u: 1, pos: [0.5, 1.45, 1.3], look: [-0.6, 1.0, -3.0], fov: 43 }],
    actors: (lf, f) => [kir(f, -0.3, 0, -1.2, { back: true })],
    hud: (lf, f) => [hudText(f, 'JALAN KELUAR', 906, 952, 0.7, { size: 110, col: '#7cff9a' })] },
  // 12 climbs to the neighbour balcony
  { f0: 952, light: 'luar', dof: { cinf: 0 }, world: (lf, f) => R0({ zone: 'balcony', phone: 0 }),
    cam: [{ u: 0, pos: [-6.6, 1.55, -2.9], look: [-2.2, 0.7, -3.4], fov: 48 }, { u: 1, pos: [-6.4, 1.5, -2.95], look: [-3.0, 0.7, -3.4], fov: 46 }],
    actors: (lf, f) => { const t = M.smooth(ramp(f, 954, 1000)); const x = -1.5 - 2.3 * t, y = 0.42 * Math.sin(Math.PI * Math.min(1, t * 1.15));
      return [kir(f, x, y, -3.45, { L: 'reach', R: t < 0.8 ? 'up' : 'reach', look: [-0.6, 0] }, { tint: '#c8d4e8' })]; },
    hud: (lf, f) => [hudText(f, 'BALKON SEBELAH', 956, 1003, 0.72, { size: 95, col: '#ffffff' })] },
  // 13 runs down the emergency stairs (floor 17): camera at the mid landing looking up the flight
  { f0: 1003, light: 'tangga', dof: { cinf: 0 }, world: (lf, f) => ({ zone: 'stairs', floorTop: 17 }),
    cam: [{ u: 0, pos: S0(-1.9, 9 + 1.0, -1.45), look: S0(0.8, 9 + 0.5, -0.75), fov: 56 }, { u: 1, pos: S0(-1.9, 9 + 0.6, -1.45), look: S0(-0.4, 9 - 0.6, -0.75), fov: 56 }],
    actors: (lf, f) => { const t = 0.48 * ramp(f, 1003, 1069), p = stairPos(t); return [kir(f, p[0], p[1], p[2], { L: 'run', R: 'run', step: ((f - 1003) / 9) % 1, look: [0, 0.3] }, { tint: '#d8e8dc' })]; },
    hud: (lf, f) => [hudText(f, '17 LANTAI', 1008, 1069, 0.72, { size: 120, col: '#ffffff' })] },
  // 14 100 m, 50 m, 0 m (lower floors): flight A then flight B
  { f0: 1069, light: 'tangga', dof: { cinf: 0 }, world: (lf, f) => ({ zone: 'stairs', floorTop: 5 }),
    cam: [{ u: 0, pos: S0(-1.9, 6 + 1.0, -1.45), look: S0(0.8, 6 + 0.5, -0.75), fov: 56 }, { u: 1, pos: S0(-1.9, 6 + 0.6, -1.45), look: S0(-0.4, 6 - 0.6, -0.75), fov: 56 }],
    actors: (lf, f) => { const t = 1.0 + 0.48 * ramp(f, 1069, 1125), p = stairPos(t); return [kir(f, p[0], p[1], p[2], { L: 'run', R: 'run', step: ((f - 1069) / 9) % 1, look: [0, 0.3], sweat: true }, { tint: '#d8e8dc' })]; },
    hud: (lf, f) => [DPH(f)] },
  { f0: 1125, light: 'tangga', dof: { cinf: 0 }, world: (lf, f) => ({ zone: 'stairs', floorTop: 5 }),
    cam: [{ u: 0, pos: S0(1.9, 5.5, 1.45), look: S0(-0.8, 5.0, 0.75), fov: 56 }, { u: 1, pos: S0(1.9, 5.1, 1.45), look: S0(0.4, 3.9, 0.75), fov: 56 }],
    actors: (lf, f) => { const t = 1.52 + 0.46 * ramp(f, 1125, 1178), p = stairPos(t); return [kir(f, p[0], p[1], p[2], { L: 'run', R: 'run', step: ((f - 1125) / 9) % 1, look: [0, 0.3], sweat: true }, { tint: '#d8e8dc' })]; },
    hud: (lf, f) => [DPH(f)] },
  // 15 "Driver telah tiba."
  { f0: 1180, light: 'tangga', dof: { cinf: 12 }, world: (lf, f) => ({ zone: 'stairs', floorTop: 2 }),
    cam: [{ u: 0, ...stairCam(1.95, 1.6), fov: 46 }, { u: 1, ...stairCam(1.98, 1.5), fov: 44 }],
    actors: (lf, f) => { const p = stairPos(2.0); return [kir(f, p[0] - 0.2, p[1], p[2] + 0.2, { R: 'phone', propR: phoneHandK, L: 'hang', look: [0.3, 0.6], sweat: true }, { tint: '#d8e8dc' })]; },
    hud: (lf, f) => [PH(f, { mode: 'arrived', dist: '0 m', p: 1 }, 1182, { y: 0.2, s: 1.3 })] },
  // 16 "Lobi kosong."
  { f0: 1246, light: 'lobi', dof: { cinf: 0 }, world: (lf, f) => ({ zone: 'lobby' }),
    cam: [{ u: 0, pos: LBx(3.4, 2.4, 4.6), look: LBx(-2.6, 0.8, -1.0), fov: 52 }, { u: 1, pos: LBx(3.1, 2.3, 4.3), look: LBx(-2.6, 0.8, -1.0), fov: 50 }],
    actors: (lf, f) => { const t = M.smooth(ramp(f, 1248, 1283)); return [kir(f, LB[0] - 6.3 + 3.0 * t, 0, -1.3 + 0.8 * t, { L: 'run', R: 'run', step: ((f - 1246) / 10) % 1 }, { tint: TL })]; },
    hud: (lf, f) => [hudText(f, 'LOBI KOSONG', 1250, 1283, 0.72, { size: 110, col: '#ffffff' })] },
  // 17 green helmet on the floor
  { f0: 1283, light: 'lobi', dof: { cinf: 8 }, world: (lf, f) => ({ zone: 'lobby' }),
    cam: [{ u: 0, pos: LBx(2.1, 0.85, 2.6), look: LBx(0.4, 0.2, 0.6), fov: 40 }, { u: 1, pos: LBx(1.9, 0.8, 2.35), look: LBx(0.4, 0.2, 0.6), fov: 36 }],
    actors: (lf, f) => [kir(f, LB[0] - 1.2, 0, -0.9, { expr: 'shock', look: [0.4, 0.6] }, { tint: TL })],
    hud: (lf, f) => [hudText(f, 'HELM HIJAU', 1290, 1346, 0.72, { size: 115, col: '#7cff9a' })] },
  // 18-19 rating screen: photo appears
  { f0: 1346, light: 'lobi', dof: { cinf: 12 }, world: (lf, f) => ({ zone: 'lobby' }),
    cam: [{ u: 0, pos: LBx(0.2, 1.3, 1.6), look: LBx(-1.0, 1.05, -0.5), fov: 40 }, { u: 1, pos: LBx(0.1, 1.3, 1.5), look: LBx(-1.0, 1.05, -0.5), fov: 39 }],
    actors: (lf, f) => [kir(f, LB[0] - 1.0, 0, -0.5, { R: 'phone', propR: phoneHandK, look: [0.3, 0.6] }, { tint: TL })],
    hud: (lf, f) => [PH(f, { mode: 'rating', face: q(M.smooth(ramp(f, 1418, 1445)), 2), stars: 0 }, 1348, { y: 0.16, s: 1.35 }), hudText(f, 'FOTONYA\nMUNCUL', 1420, 1463, 0.84, { size: 95, col: '#ffffff' })] },
  // 20 the same face on the poster on the lobby wall
  { f0: 1463, light: 'lobi', dof: { cinf: 5 }, world: (lf, f) => ({ zone: 'lobby' }),
    cam: [{ u: 0, pos: LBx(-0.9, 1.55, 1.2), look: LBx(2.5, 1.45, -3.9), fov: 42 }, { u: 1, pos: LBx(-0.3, 1.55, 0.2), look: LBx(2.6, 1.55, -3.9), fov: 36 }],
    actors: (lf, f) => [kir(f, LB[0] + 1.1, 0, -1.9, { back: true }, { tint: TL })],
    hud: (lf, f) => [hudText(f, 'WAJAH YANG SAMA', 1470, 1550, 0.75, { size: 95, col: '#ffe81a' })] },
  // 21 DICARI poster close-up
  { f0: 1550, light: 'lobi', dof: { cinf: 10 }, world: (lf, f) => ({ zone: 'lobby' }),
    cam: [{ u: 0, pos: LBx(0.0, 1.5, 1.0), look: LBx(-2.6, 1.2, -4.0), fov: 42 }, { u: 1, pos: LBx(-0.1, 1.5, 0.8), look: LBx(-2.6, 1.2, -4.0), fov: 40 }],
    hud: (lf, f) => [hudCard(f, 'poster', (g, dw) => poster(g, dw), 1552, 0, 0, 0.18, 1.25, 1.0), hudText(f, 'SETAHUN LALU', 1628, 1708, 0.84, { size: 110, col: '#ff5a4a' })] },
  // 22 bintang lima atau hapus aplikasi?
  { f0: 1708, light: 'lobi', dof: { cinf: 8 }, world: (lf, f) => ({ zone: 'lobby' }),
    cam: [{ u: 0, pos: LBx(0.9, 1.25, 1.6), look: LBx(-0.4, 1.0, -0.5), fov: 42 }, { u: 1, pos: LBx(0.8, 1.25, 1.5), look: LBx(-0.4, 1.0, -0.5), fov: 41 }],
    actors: (lf, f) => [kir(f, LB[0] - 0.4, 0, -0.5, { R: 'phone', propR: phoneHandK, L: 'cross', look: [0.4, 0.4], sweat: true }, { tint: TL })],
    hud: (lf, f) => [hudCard(f, 'ch2b', (g, dw) => twoChoices(g, dw, 'BINTANG LIMA', 'HAPUS APLIKASI', '#d9a62a', '#c0281e'), 1710, 1793, 0, 0.4, 0.62, 1.0)] },
  // 23 end: logo over the empty lobby + helmet
  { f0: 1793, light: 'lobi', dof: { cinf: 0 }, world: (lf, f) => ({ zone: 'lobby' }),
    cam: [{ u: 0, pos: LBx(3.4, 2.4, 4.6), look: LBx(0.0, 0.6, -0.5), fov: 50 }, { u: 1, pos: LBx(3.1, 2.3, 4.3), look: LBx(0.0, 0.6, -0.5), fov: 48 }],
    hud: (lf, f) => [hudCard(f, 'logoT', (g, dw) => logo(g, dw, 'TAMAT'), 1796, 0, 0, 0.5, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
