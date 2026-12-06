// Pinjaman Laut – Part 1 (59.37 s, 1781 f). World: world_feri.js (LOCKED for part 1-2)
import { build, ch, card, ramp, M, q, lerp, LIGHTS } from './slib.js';
import { hudText, hudCard, logo, rings } from './props_bv.js';
import { mopHand, coffeeHand, jacketHug, mopFloor } from './props_feri.js';
const TOTAL = 1781;
const DY = 4.0, BZ = 3.0;
LIGHTS.feri = { sky: '#7a8ab8', ground: '#1e2638', hemi: 0.9, sun: '#a8b8e8', sunI: 0.5, az: 140, el: 45, fog: '#0e1628', fogNear: 30, fogFar: 230, skyTop: '#02040e', skyHor: '#142040', stars: 1, waterDeep: '#05101e', waterShal: '#163050', glint: '#6a8ab8', sat: 0.95, vig: 0.4, shadowExt: 14 };
LIGHTS.feriW = { ...LIGHTS.feri, hemi: 1.1, sunI: 0.7, shadowExt: 30 };
LIGHTS.lorong = { ...LIGHTS.feri, hemi: 0.8, fogNear: 20, fogFar: 120 };
LIGHTS.past = { ...LIGHTS.feri, sat: 0.35, gain: '#e8e0d0', vig: 0.55 };
const fadil = (f, x, y, z, ps = {}, o = {}) => ch('fadil', f, x, y, z, { expr: 'neutral', ...ps }, { s: 0.75, seed: 2, ...o });
const sinta = (f, x, y, z, ps = {}, o = {}) => ch('sinta', f, x, y, z, { expr: 'worry', ...ps }, { s: 0.7, seed: 7, ...o });
const lukas = (f, x, y, z, ps = {}, o = {}) => ch('lukas', f, x, y, z, { expr: 'frown', ...ps }, { s: 0.72, seed: 13, ...o });
const pen = (n, f, x, y, z, ps = {}, o = {}) => ch(n, f, x, y, z, { expr: 'neutral', sit: true, ...ps }, { s: 0.72, seed: n.length + 20, ...o });
const INV = { alpha: 0.82 };                  // Fadil after the horn: "borrowed"
const SIT = DY - 0.1;                         // card y for a seated adult on the bench (seat top DY+0.49)
const mop = (f) => mopHand(q(((f / 34) % 1), 2));
const shots = [
  // 1 hook: Sinta walks past me, shouting my name toward the sea
  { f0: 0, light: 'feri', dof: { cinf: 3 }, world: () => ({}),
    cam: [{ u: 0, pos: [-6.45, DY + 1.5, -0.6], look: [-6.3, DY + 1.1, 5.0], fov: 40 }, { u: 1, pos: [-6.45, DY + 1.5, -0.2], look: [-6.3, DY + 1.15, 5.0], fov: 38 }],
    actors: (lf, f) => { const t = M.smooth(ramp(lf, 0, 100)); return [fadil(f, -6.7, DY, 4.3, { expr: 'shock', look: [0.6, 0], R: lf > 40 ? 'reach' : 'hang' }, INV),
      sinta(f, lerp(-5.95, -6.2, t), DY, lerp(1.3, 5.75, t), { expr: 'worry', step: t < 1 ? lf / 14 : null, talk: lf > 60, look: [0, -0.2] })]; },
    hud: (lf, f) => [hudText(f, 'DIA TIDAK\nMELIHATKU', 6, 112, 0.7, { size: 120 })] },
  // 2 at the rail: "Fadil! Fadil!"
  { f0: 112, lift: 0.12, light: 'feri', dof: { cinf: 6 }, world: () => ({}),
    cam: [{ u: 0, pos: [-3.9, DY + 1.45, 4.0], look: [-6.2, DY + 1.25, 5.8], fov: 38 }, { u: 1, pos: [-4.1, DY + 1.43, 4.2], look: [-6.2, DY + 1.27, 5.8], fov: 36 }],
    actors: (lf, f) => [sinta(f, -6.2, DY, 5.75, { expr: 'scared', talk: (f > 118 && f < 150) || (f > 160 && f < 178), L: 'reach', look: [-0.6, 0] })],
    hud: (lf, f) => [hudText(f, 'FADIL!', 120, 159, 0.74, { size: 160 }), hudText(f, 'FADIL!', 160, 0, 0.6, { size: 160 })] },
  // 3 I wave right in front of her face; she looks straight through me
  { f0: 196, lift: 0.12, light: 'feri', dof: { cinf: 5 }, world: () => ({}),
    cam: [{ u: 0, pos: [-6.2, DY + 1.95, 9.6], look: [-6.3, DY + 1.15, 5.2], fov: 38 }, { u: 1, pos: [-6.2, DY + 1.93, 9.3], look: [-6.3, DY + 1.17, 5.2], fov: 37 }],
    actors: (lf, f) => [sinta(f, -5.95, DY, 5.75, { expr: 'sad', look: [0, 0] }), fadil(f, -6.65, DY, 4.85, { expr: lf > 60 ? 'sad' : 'worry', R: 'wave', look: [0.7, 0] }, INV)],
    hud: (lf, f) => [hudText(f, 'TEPAT DI\nDEPANNYA', 205, 268, 0.72, { size: 115, col: '#ffffff' }), hudText(f, 'TIDAK\nMELIHATKU', 269, 0, 0.72, { size: 120 })] },
  // 4 wide: the night ferry in the middle of the strait
  { f0: 310, light: 'feriW', dof: { cinf: 0 }, world: () => ({}),
    cam: [{ u: 0, pos: [-42, 15, 34], look: [0, 5, 0], fov: 40 }, { u: 1, pos: [-38, 13, 30], look: [0, 5, 0], fov: 40 }],
    hud: (lf, f) => [hudText(f, 'FERI MALAM', 322, 0, 0.72, { size: 130, col: '#ffffff' })] },
  // 5 flashback: ten minutes earlier on the open deck, coffee in hand
  { f0: 386, light: 'past', flash: true, dof: { cinf: 4 }, world: () => ({}),
    cam: [{ u: 0, pos: [-13.6, DY + 1.5, 2.6], look: [-14.2, DY + 1.3, 5.8], fov: 38 }, { u: 1, pos: [-13.7, DY + 1.48, 2.85], look: [-14.2, DY + 1.3, 5.8], fov: 36 }],
    actors: (lf, f) => [fadil(f, -14.2, DY, 5.6, { expr: 'smile', L: 'hold', propL: coffeeHand, look: [0.3, -0.3] })],
    hud: (lf, f) => [hudText(f, '10 MENIT LALU', 392, 0, 0.72, { size: 120, col: '#ffffff' })] },
  // 6 the horn sounds three times
  { f0: 440, light: 'past', dof: { cinf: 0 }, world: () => ({}),
    cam: [{ u: 0, pos: [-6.0, DY + 6.0, 9.0], look: [7.2, DY + 7.4, 0], fov: 36 }, { u: 1, pos: [-5.0, DY + 6.2, 8.4], look: [7.2, DY + 7.5, 0], fov: 33 }],
    actors: (lf, f) => [0, 1, 2].map((k) => { const t0 = 444 + k * 27; if (f < t0 || f > t0 + 40) return null; const ph = q((f - t0) / 40, 2);
      return card('horn' + ph, (g, dw) => rings(g, dw, ph * 0.5, '#ffffff'), 6.6, DY + 6.4, 0.6, 1.0, { asp: 1, order: 4 }); }),
    hud: (lf, f) => [hudText(f, 'KLAKSON\n3 KALI', 446, 0, 0.72, { size: 125 })] },
  // 7 since then, nobody can see me
  { f0: 522, light: 'feri', dof: { cinf: 4 }, world: () => ({}),
    cam: [{ u: 0, pos: [-11.3, DY + 1.9, 8.8], look: [-10.4, DY + 0.95, 3.2], fov: 46 }, { u: 1, pos: [-11.4, DY + 1.85, 8.5], look: [-10.4, DY + 0.95, 3.2], fov: 45 }],
    actors: (lf, f) => [pen('pen1', f, -12.6, SIT, BZ + 0.05, { look: [0.6, 0.4] }), pen('pen2', f, -11.5, SIT, BZ + 0.05, { look: [-0.5, 0.2], expr: 'sleep' }), pen('pen3', f, -7.9, SIT, BZ + 0.05, { look: [0.4, -0.2] }),
      fadil(f, -9.9, DY, 4.6, { expr: 'scared', look: [-0.5, 0], L: 'shrug', R: 'shrug' }, INV)],
    hud: (lf, f) => [hudText(f, 'TIDAK ADA YANG\nMELIHATKU', 566, 0, 0.72, { size: 110, col: '#ffffff' })] },
  // 8 except an old deckhand mopping the walkway: Pak Lukas
  { f0: 620, light: 'lorong', dof: { cinf: 3 }, world: () => ({}),
    cam: [{ u: 0, pos: [-2.4, DY + 1.55, 5.5], look: [3.5, DY + 1.1, 5.3], fov: 40 }, { u: 1, pos: [-1.8, DY + 1.5, 5.45], look: [3.5, DY + 1.15, 5.3], fov: 38 }],
    actors: (lf, f) => [lukas(f, 3.6, DY, 5.3, { expr: lf > 90 ? 'frown' : 'neutral', look: lf > 90 ? [-0.2, 0] : [0, 0.7], R: 'hang', propR: lf > 90 ? mopHand(0.25) : mop(f) })],
    hud: (lf, f) => [hudText(f, 'PAK LUKAS', 744, 0, 0.72, { size: 130 })] },
  // 9 CU Lukas: "the sea only borrows you until the ship docks"
  { f0: 780, lift: 0.2, light: 'lorong', dof: { cinf: 9 }, world: () => ({}),
    cam: [{ u: 0, pos: [1.55, DY + 1.5, 5.75], look: [3.6, DY + 1.36, 5.25], fov: 36 }, { u: 1, pos: [1.7, DY + 1.5, 5.75], look: [3.6, DY + 1.38, 5.25], fov: 35 }],
    actors: (lf, f) => [lukas(f, 3.6, DY, 5.25, { expr: 'frown', talk: (f > 795 && f < 866) || (f > 917 && f < 949), look: [-0.3, 0], R: 'hang' })],
    hud: (lf, f) => [hudText(f, 'SAMPAI KAPAL\nSANDAR', 800, 905, 0.74, { size: 115, col: '#ffffff' }), hudText(f, 'SATU ATURAN', 918, 0, 0.74, { size: 125 })] },
  // 10 "don't touch the one you love"
  { f0: 960, lift: 0.2, light: 'lorong', dof: { cinf: 9 }, world: () => ({}),
    cam: [{ u: 0, pos: [1.6, DY + 1.45, 6.1], look: [3.55, DY + 1.34, 5.25], fov: 35 }, { u: 1, pos: [1.75, DY + 1.45, 6.05], look: [3.55, DY + 1.36, 5.25], fov: 34 }],
    actors: (lf, f) => [lukas(f, 3.6, DY, 5.25, { expr: 'worry', talk: (f > 969 && f < 1024) || (f > 1041 && f < 1109), look: [-0.4, 0], L: lf > 75 ? 'point' : 'hang', R: 'hang' })],
    hud: (lf, f) => [hudText(f, 'JANGAN\nSENTUH', 970, 1040, 0.74, { size: 135 }), hudText(f, 'AKAN\nMENGGANTIKAN', 1042, 0, 0.74, { size: 110 })] },
  // 11 I step away from Sinta, hands in pockets
  { f0: 1130, light: 'feri', dof: { cinf: 3 }, world: () => ({}),
    cam: [{ u: 0, pos: [-6.2, DY + 1.5, 7.8], look: [-8.4, DY + 1.0, 3.6], fov: 42 }, { u: 1, pos: [-6.4, DY + 1.45, 7.5], look: [-8.4, DY + 1.0, 3.6], fov: 40 }],
    actors: (lf, f) => { const t = M.smooth(ramp(lf, 5, 50)); return [sinta(f, -8.6, SIT, BZ + 0.05, { expr: 'sad', sit: true, L: 'hold', propL: jacketHug, look: [0, 0.3] }),
      fadil(f, lerp(-7.9, -6.9, t), DY, lerp(4.0, 4.6, t), { expr: 'sad', L: 'pocket', R: 'pocket', step: t > 0 && t < 1 ? lf / 12 : null, look: [-0.6, 0.2] }, INV)]; },
    hud: (lf, f) => [hudText(f, 'MENJAUH', 1144, 0, 0.74, { size: 130, col: '#ffffff' })] },
  // 12 she sits on the deck bench, crying, hugging my jacket
  { f0: 1190, lift: 0.16, light: 'feri', dof: { cinf: 7 }, world: () => ({}),
    cam: [{ u: 0, pos: [-8.3, DY + 1.25, 5.3], look: [-8.6, DY + 0.95, 3.0], fov: 38 }, { u: 1, pos: [-8.32, DY + 1.22, 5.05], look: [-8.6, DY + 0.97, 3.0], fov: 36 }],
    actors: (lf, f) => [sinta(f, -8.6, SIT, BZ + 0.05, { expr: 'sad', sit: true, L: 'hold', propL: jacketHug, look: [0, 0.4], headTilt: -4 })],
    hud: (lf, f) => [hudText(f, 'JAKETKU', 1316, 0, 0.74, { size: 125, col: '#ffffff' })] },
  // 13 I sit at the end of the bench; she slides over and leans on my shoulder
  { f0: 1360, light: 'feri', dof: { cinf: 4 }, world: () => ({}),
    cam: [{ u: 0, pos: [-8.2, DY + 1.3, 6.4], look: [-8.2, DY + 0.95, 3.0], fov: 38 }, { u: 1, pos: [-8.2, DY + 1.28, 6.15], look: [-8.2, DY + 0.97, 3.0], fov: 36 }],
    actors: (lf, f) => { const t = M.smooth(ramp(lf, 30, 60)); return [fadil(f, -7.55, SIT - 0.02, BZ + 0.04, { expr: lf > 55 ? 'shock' : 'sad', sit: true, look: [0.5, 0.3] }, INV),
      sinta(f, lerp(-8.6, -8.0, t), SIT, BZ + 0.08, { expr: 'sad', sit: true, L: 'hold', propL: jacketHug, tilt: q(-11 * t, 1), headTilt: q(-10 * t, 0), look: [0, 0.3] })]; },
    hud: (lf, f) => [hudText(f, 'BERSANDAR', 1395, 0, 0.74, { size: 125, col: '#ffffff' })] },
  // 14 CU: her eyes don't see me, but her head doesn't fall
  { f0: 1440, lift: 0.22, light: 'feri', dof: { cinf: 9 }, world: () => ({}),
    cam: [{ u: 0, pos: [-8.0, DY + 1.25, 5.7], look: [-7.95, DY + 1.05, 3.08], fov: 34 }, { u: 1, pos: [-8.0, DY + 1.25, 5.55], look: [-7.95, DY + 1.07, 3.08], fov: 33 }],
    actors: (lf, f) => [fadil(f, -7.55, SIT - 0.02, BZ + 0.04, { expr: 'sad', sit: true, look: [0.6, 0.4] }, INV), sinta(f, -8.0, SIT, BZ + 0.08, { expr: 'sad', sit: true, L: 'hold', propL: jacketHug, tilt: -11, headTilt: -10, look: [-0.3, 0] })],
    hud: (lf, f) => [hudText(f, 'TIDAK\nMELIHATKU', 1446, 1495, 0.76, { size: 115, col: '#ffffff' }), hudText(f, 'TIDAK JATUH', 1498, 0, 0.76, { size: 130 })] },
  // 15 Pak Lukas drops his mop
  { f0: 1555, light: 'lorong', dof: { cinf: 4 }, world: () => ({}),
    cam: [{ u: 0, pos: [-4.0, DY + 1.3, 4.6], look: [-1.0, DY + 0.9, 5.3], fov: 42 }, { u: 1, pos: [-3.8, DY + 1.25, 4.7], look: [-1.0, DY + 0.85, 5.3], fov: 40 }],
    actors: (lf, f) => { const fall = M.easeIn(ramp(lf, 8, 26)); return [lukas(f, -1.0, DY, 5.4, { expr: 'shock', L: 'shock', R: lf < 8 ? 'hang' : 'reach', propR: lf < 8 ? mopHand(0.25) : null, look: [-0.6, 0] }),
      lf >= 8 ? card('mopF', mopFloor, -0.45, DY + 0.06, 5.25, 0.7, { asp: 1, face: [-Math.PI / 2 * fall, 0, 0], ground: DY }) : null]; },
    hud: (lf, f) => [hudText(f, 'PELNYA JATUH', 1568, 0, 0.74, { size: 120, col: '#ffffff' })] },
  // 16 question + end card
  { f0: 1625, lift: 0.18, light: 'feri', dof: { cinf: 6 }, world: () => ({}),
    cam: [{ u: 0, pos: [-7.3, DY + 1.35, 5.6], look: [-7.75, DY + 1.05, 3.0], fov: 38 }, { u: 1, pos: [-7.35, DY + 1.33, 5.3], look: [-7.75, DY + 1.07, 3.0], fov: 36 }],
    actors: (lf, f) => [fadil(f, -7.55, SIT - 0.02, BZ + 0.04, { expr: 'sad', sit: true, look: [0.6, 0.4] }, INV), sinta(f, -8.0, SIT, BZ + 0.08, { expr: 'sad', sit: true, L: 'hold', propL: jacketHug, tilt: -11, headTilt: -10, look: [-0.3, 0] })],
    hud: (lf, f) => [hudText(f, 'MENJAUH ATAU\nBIARKAN?', 1630, 1716, 0.72, { size: 110 }), hudCard(f, 'logo2', (g, dw) => logo(g, dw, 'PART 2 SEGERA'), 1716, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
