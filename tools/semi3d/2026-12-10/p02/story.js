// Jangan Matikan Komputer Anda – Part 2 tamat (57.74 s, 1732 f). World: world_kantor.js (LOCKED, same as part 1)
import { build, ch, card, ramp, M, q, LIGHTS } from './slib.js';
import { hudText, hudCard, logo } from './props_bv.js';
import { screenCard, chatPhone, laptopNotif, wrist, twoButtons, plugHand } from './props_kompu.js';
import { CAST } from './chars.js';
const TOTAL = 1732;
LIGHTS.kantor = { sky: '#5a78c8', ground: '#1a1c2a', hemi: 0.7, sun: '#8aa4ff', sunI: 0.3, az: 120, el: 60, fog: '#0c1224', fogNear: 22, fogFar: 110, skyTop: '#03050d', skyHor: '#141c3a', stars: 0.6, sat: 1.02, vig: 0.36 };
LIGHTS.kantorT = { ...LIGHTS.kantor, hemi: 0.55, sat: 0.94, vig: 0.46, gain: '#dfe6ff' };
LIGHTS.koridor = { ...LIGHTS.kantor, sky: '#8a9ac8', hemi: 0.8, fogNear: 14, fogFar: 60 };
LIGHTS.kantorLit = { ...LIGHTS.kantor, sky: '#f2f4ff', ground: '#6a6a78', hemi: 1.25, sunI: 0.4, fogNear: 30, fogFar: 140, sat: 1.04, vig: 0.26 };
LIGHTS.lobi = { sky: '#fff2dc', ground: '#8a7a68', hemi: 1.25, sun: '#fff0d0', sunI: 0.45, az: 60, el: 60, fog: '#e8e0d0', fogNear: 25, fogFar: 80, skyTop: '#05060c', skyHor: '#141826', stars: 0.5, sat: 1.02, vig: 0.28 };
LIGHTS.lobiT = { ...LIGHTS.lobi, hemi: 1.0, sat: 0.9, vig: 0.45, gain: '#e8ecff' };
LIGHTS.kos = { sky: '#ffe2c0', ground: '#7a5a48', hemi: 1.05, sun: '#ffd8a8', sunI: 0.4, az: 40, el: 60, fog: '#3a2a28', fogNear: 15, fogFar: 40, skyTop: '#0a0a18', skyHor: '#2a2438', sat: 1.0, vig: 0.4, gain: '#ffe8d0' };
const NB = { ...CAST.gendis, bag: null };
const gendis = (f, x, y, z, ps = {}, o = {}) => { const c = ch('gendis', f, x, y, z, { expr: 'worry', ...ps }, { s: 0.74, seed: 4, ...o, spec: o.nobag ? NB : undefined }); if (o.nobag) c.key += 'nb'; return c; };
const harun = (f, ps = {}, o = {}) => ch('harun', f, -60, 0, -1.65, { expr: 'neutral', ...ps }, { s: 0.78, seed: 9, ...o });
const talk = (f, spans) => spans.some(([a, b]) => f > a && f < b);
const stepPh = (f, f0, speed = 1.6, stride = 0.8) => q(((Math.max(0, f - f0) / 30) * speed / (2 * stride)) % 1, 2);
// monitors: dialog 97 -> 98, click at 775, white flash 776-781, then paused at 99
const pctAt = (f) => (f < 380 ? 97 : f < 795 ? 98 : 99);
const scrAt = (f, o = {}) => (f < 776 ? { mode: 'user', pct: pctAt(f), snooze: 0.3, ...o } : f < 782 ? { mode: 'white' } : { mode: 'paused', pct: 99 });
const SN = 0.3; // grey button visibility (barely visible)
const W0 = (f) => ({ zone: 'office', scr: scrAt(f), neon: f > 862 ? 1 : 0, corrNeon: f > 895 ? 1 : 0.6, lamp: 1, stair: f < 897 ? 1 : 1 - M.smooth(ramp(f, 900, 926)), liftBtn: f < 897 ? 1 : 0, exitGlow: f < 160 ? 1 - M.smooth(ramp(f, 150, 172)) * 0.9 : 0.1, exitDoor: M.smooth(ramp(f, 168, 200)) });
const bigScr = (f, lf, t0, o = {}, s0 = 1.08, grow = 0.0006) => hudCard(f, 'scr' + JSON.stringify(scrAt(f, o)), screenCard(scrAt(f, o)), t0, 0, 0, 0.16, s0 + lf * grow, 1, { noPop: true });
const shots = [
  // 1 hook: dialog at 97%
  { f0: 0, light: 'kantorT', dof: { cinf: 12 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.0, 1.5, 2.6], look: [-0.6, 1.0, -1.6], fov: 40 }, { u: 1, pos: [2.9, 1.5, 2.4], look: [-0.6, 1.0, -1.6], fov: 39 }],
    hud: (lf, f) => [bigScr(f, lf, 0), hudText(f, '97%', 2, 45, 0.78, { size: 200, col: '#ff5a4a' })] },
  // 2 running to the last door
  { f0: 45, light: 'koridor', dof: { cinf: 0 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [4.0, 1.6, 15.2], look: [4.0, 1.5, 25], fov: 40 }, { u: 1, pos: [4.0, 1.6, 17.0], look: [4.0, 1.5, 25], fov: 40 }],
    actors: (lf, f) => [gendis(f, 3.7, 0, 18.4 + 4.6 * ramp(f, 45, 150), { back: true, step: stepPh(f, 45, 2.4, 1.0), L: 'run', R: 'run' }, { nobag: true })],
    hud: (lf, f) => [hudText(f, 'IKUT\nTERPASANG', 104, 150, 0.76, { size: 110, col: '#ffe81a' })] },
  // 3 the last door turns into wall, right in front of her nose
  { f0: 150, lift: 0.1, light: 'koridor', dof: { cinf: 6 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.0, 1.45, 21.2], look: [4.2, 1.15, 24.6], fov: 46 }, { u: 1, pos: [3.05, 1.43, 21.45], look: [4.2, 1.15, 24.6], fov: 45 }],
    actors: (lf, f) => [gendis(f, 4.6, 0, 23.95, { expr: f < 195 ? 'worry' : 'shock', look: [0.6, 0], R: f < 200 ? 'reach' : 'shock', L: f < 200 ? 'hang' : 'shock' }, { nobag: true })] },
  // 4 kneeling under the desk with the plug
  { f0: 250, lift: 0.12, light: 'kantorT', dof: { cinf: 8 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.5, 0.95, 1.7], look: [2.1, 0.55, -0.35], fov: 40 }, { u: 1, pos: [3.4, 0.92, 1.55], look: [2.1, 0.55, -0.35], fov: 39 }],
    actors: (lf, f) => [gendis(f, 2.35, -0.3, -0.05, { expr: f < 300 ? 'worry' : 'scared', sit: true, look: [-0.5, 0.5], R: 'hold', propR: plugHand, sweat: f > 320 }, { nobag: true })],
    hud: (lf, f) => [hudText(f, 'CABUT\nKABEL?', 262, 320, 0.78, { size: 110 }), hudText(f, 'IKUT PADAM', 326, 370, 0.8, { size: 120, col: '#ff5a4a' })] },
  // 5 98% on every monitor
  { f0: 370, light: 'kantor', dof: { cinf: 0 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.4, 2.6, 4.5], look: [-1.2, 0.8, -2.6], fov: 50 }, { u: 1, pos: [3.1, 2.5, 4.2], look: [-1.2, 0.8, -2.6], fov: 49 }],
    hud: (lf, f) => [hudText(f, '98%', 378, 425, 0.74, { size: 210, col: '#ff5a4a' })] },
  // 6 flashback: her own laptop, "Nanti", again and again
  { f0: 425, flash: true, lift: 0.2, light: 'kos', dof: { cinf: 6 }, world: (lf, f) => ({ ...W0(f), zone: 'kos' }),
    cam: [{ u: 0, pos: [60.9, 1.15, 1.2], look: [60, 0.55, -0.6], fov: 42 }, { u: 1, pos: [60.8, 1.12, 1.0], look: [60, 0.55, -0.6], fov: 41 }],
    actors: (lf, f) => [gendis(f, 60.1, -0.32, -0.25, { expr: 'smile', sit: true, look: [-0.2, 0.6], R: 'reach' }, { nobag: true })],
    hud: (lf, f) => { const pr = (f > 478 && f < 485) || (f > 497 && f < 504) || (f > 512 && f < 519) ? 1 : 0;
      return [hudCard(f, 'lap' + pr, (g, dw) => laptopNotif(g, dw, 1, pr), 462, 0, 0, -0.14, 0.58, 1.2), hudText(f, 'NANTI', 480, 520, 0.86, { size: 120, col: '#ffffff' })]; } },
  // 7 back to the nearest monitor
  { f0: 520, flash: true, light: 'kantor', dof: { cinf: 0 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [1.3, 1.8, 4.6], look: [4.3, 1.0, 3.6], fov: 46 }, { u: 1, pos: [1.5, 1.75, 4.5], look: [4.3, 1.0, 2.9], fov: 45 }],
    actors: (lf, f) => [gendis(f, 4.0 + 0.2 * ramp(f, 524, 572), 0, 4.6 - 1.75 * ramp(f, 524, 572), { back: true, step: f < 572 ? stepPh(f, 524) : null }, { nobag: true })] },
  // 8 under the big blue button: a tiny grey one
  { f0: 580, light: 'kantorT', dof: { cinf: 12 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.0, 1.5, 2.6], look: [-0.6, 1.0, -1.6], fov: 40 }, { u: 1, pos: [2.95, 1.5, 2.5], look: [-0.6, 1.0, -1.6], fov: 39 }],
    hud: (lf, f) => [bigScr(f, lf, 580, { snooze: q(SN + 0.35 * ramp(f, 650, 680), 2), hl: q(M.smooth(ramp(f, 650, 680)), 2) })] },
  // 9 "Ingatkan saya nanti." cursor moves onto it
  { f0: 700, light: 'kantorT', dof: { cinf: 12 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [2.95, 1.5, 2.5], look: [-0.6, 1.0, -1.6], fov: 39 }, { u: 1, pos: [2.9, 1.5, 2.4], look: [-0.6, 1.0, -1.6], fov: 38 }],
    hud: (lf, f) => { const t = M.smooth(ramp(f, 704, 740)); const cur = [q(0.82 - 0.26 * t, 3), q(0.98 - 0.29 * t, 3)];
      return [bigScr(f, lf, 700, { snooze: 0.65, hl: 1, cur }, 1.12, 0.0012), hudText(f, 'INGATKAN\nNANTI', 712, 765, 0.8, { size: 110, col: '#ffe81a' })]; } },
  // 10 "Klik." every screen blinks once
  { f0: 765, light: 'kantorT', dof: { cinf: 12 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [2.9, 1.5, 2.4], look: [-0.6, 1.0, -1.6], fov: 38 }, { u: 1, pos: [2.88, 1.5, 2.36], look: [-0.6, 1.0, -1.6], fov: 37.5 }],
    hud: (lf, f) => [bigScr(f, lf, 765, { snooze: 0.65, hl: 1, cur: [0.56, 0.69], press: f >= 774 && f < 779 ? 1 : 0 }, 1.2, 0), hudText(f, 'KLIK', 775, 800, 0.8, { size: 170, col: '#ffffff' })] },
  // 11 the number stops at 99, the lights come on
  { f0: 800, light: 'kantor', lightMod: (lf) => { const t = M.smooth(ramp(lf, 60, 80)); return { hemi: 0.7 + 0.55 * t, vig: 0.36 - 0.1 * t, fogNear: 22 + 8 * t }; }, dof: { cinf: 0 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.4, 2.6, 4.5], look: [-1.2, 0.8, -2.6], fov: 50 }, { u: 1, pos: [3.0, 2.45, 4.1], look: [-1.2, 0.8, -2.6], fov: 48 }],
    hud: (lf, f) => [hudText(f, '99%', 815, 860, 0.74, { size: 210, col: '#7cff9a' })] },
  // 12 the emergency stairs are back
  { f0: 893, light: 'kantorLit', dof: { cinf: 3 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [4.9, 1.6, 12.8], look: [2.8, 1.2, 9.0], fov: 44 }, { u: 1, pos: [4.85, 1.58, 12.4], look: [2.8, 1.18, 9.0], fov: 43 }],
    actors: (lf, f) => [gendis(f, 4.39, 0, 11.25, { expr: f > 915 ? 'smile' : 'shock', look: [-0.6, 0] }, { nobag: true })] },
  // 13 lobby: Pak Harun stares at her for a long time
  { f0: 935, flash: true, light: 'lobi', dof: { cinf: 0 }, world: (lf, f) => ({ ...W0(f), zone: 'lobby', lobbyLit: 1 }),
    cam: [{ u: 0, pos: [-58.9, 1.7, 3.8], look: [-59.4, 1.15, -0.5], fov: 48 }, { u: 1, pos: [-58.95, 1.66, 3.5], look: [-59.4, 1.15, -0.5], fov: 47 }],
    actors: (lf, f) => [harun(f, { expr: 'neutral', look: [0.4, 0.1] }), gendis(f, -58.8, 0, 0.6, { expr: 'worry', look: [-0.5, -0.1], sweat: true, L: 'hold', R: 'hang' })] },
  // 14 Harun CU: "Mbak pilih nanti, ya?"
  { f0: 1025, lift: 0.18, light: 'lobi', dof: { cinf: 10 }, world: (lf, f) => ({ ...W0(f), zone: 'lobby', lobbyLit: 1 }),
    cam: [{ u: 0, pos: [-59.3, 1.6, 0.4], look: [-60, 1.5, -1.65], fov: 32 }, { u: 1, pos: [-59.32, 1.6, 0.25], look: [-60, 1.5, -1.65], fov: 31 }],
    actors: (lf, f) => [harun(f, { expr: 'neutral', look: [0.5, 0], talk: talk(f, [[1037, 1066]]) })] },
  // 15 Gendis CU: "Iya, Pak."
  { f0: 1080, lift: 0.18, light: 'lobi', dof: { cinf: 10 }, world: (lf, f) => ({ ...W0(f), zone: 'lobby', lobbyLit: 1 }),
    cam: [{ u: 0, pos: [-59.6, 1.5, 2.2], look: [-58.8, 1.35, 0.55], fov: 32 }, { u: 1, pos: [-59.58, 1.5, 2.05], look: [-58.8, 1.36, 0.55], fov: 31 }],
    actors: (lf, f) => [gendis(f, -58.8, 0, 0.55, { expr: 'worry', look: [-0.5, 0], talk: talk(f, [[1094, 1106]]), headTilt: f > 1100 && f < 1115 ? 6 : 0 })] },
  // 16 Harun: "Saya juga. Tiga tahun lalu."
  { f0: 1120, lift: 0.18, light: 'lobi', dof: { cinf: 10 }, lightMod: () => ({ vig: 0.4 }), world: (lf, f) => ({ ...W0(f), zone: 'lobby', lobbyLit: 1 }),
    cam: [{ u: 0, pos: [-59.35, 1.6, 0.25], look: [-60, 1.5, -1.65], fov: 31 }, { u: 1, pos: [-59.4, 1.6, 0.1], look: [-60, 1.5, -1.65], fov: 30 }],
    actors: (lf, f) => [harun(f, { expr: 'smile', look: [0.5, 0], talk: talk(f, [[1131, 1151], [1169, 1191]]) })],
    hud: (lf, f) => [hudText(f, '3 TAHUN\nLALU', 1169, 1210, 0.78, { size: 115, col: '#ffffff' })] },
  // 17 he rolls up his sleeve
  { f0: 1210, lift: 0.08, light: 'lobi', dof: { cinf: 6 }, world: (lf, f) => ({ ...W0(f), zone: 'lobby', lobbyLit: 1 }),
    cam: [{ u: 0, pos: [-59.55, 1.75, -0.15], look: [-60, 1.18, -1.65], fov: 40 }, { u: 1, pos: [-59.58, 1.74, -0.25], look: [-60, 1.18, -1.65], fov: 39 }],
    actors: (lf, f) => [harun(f, { expr: 'neutral', look: [0.3, 0.6], L: f < 1235 ? 'hang' : 'hold', R: f < 1235 ? 'hang' : 'cross' })] },
  // 18 on his wrist: small blinking writing
  { f0: 1265, light: 'lobiT', dof: { cinf: 12 }, world: (lf, f) => ({ ...W0(f), zone: 'lobby', lobbyLit: 1 }),
    cam: [{ u: 0, pos: [-59.4, 1.3, 0.2], look: [-60, 1.2, -1.65], fov: 34 }, { u: 1, pos: [-59.45, 1.3, 0.1], look: [-60, 1.2, -1.65], fov: 33 }],
    actors: (lf, f) => [harun(f, { expr: 'neutral', look: [0.3, 0.6], L: 'hold', R: 'cross' })],
    hud: (lf, f) => { const k = q(0.5 + 0.5 * Math.cos((f - 1300) * 0.13), 2); return [hudCard(f, 'wr' + k, (g, dw) => wrist(g, dw, k), 1272, 0, 0, 0.15, 1.0 + lf * 0.0008, 1.12)]; } },
  // 19 "Memperbarui, sembilan puluh sembilan persen."
  { f0: 1365, light: 'lobiT', dof: { cinf: 14 }, world: (lf, f) => ({ ...W0(f), zone: 'lobby', lobbyLit: 1 }),
    cam: [{ u: 0, pos: [-59.45, 1.3, 0.1], look: [-60, 1.2, -1.65], fov: 33 }, { u: 1, pos: [-59.5, 1.3, 0.0], look: [-60, 1.2, -1.65], fov: 32 }],
    hud: (lf, f) => { const k = q(0.5 + 0.5 * Math.cos((f - 1300) * 0.13), 2); return [hudCard(f, 'wr' + k, (g, dw) => wrist(g, dw, k), 1365, 0, 0, 0.1, 1.08 + lf * 0.0008, 1.12, { noPop: true }), hudText(f, '99%', 1411, 1465, 0.78, { size: 200, col: '#4aa8ff' })]; } },
  // 20 Gendis looks at her own wrist (only a faint blue light)
  { f0: 1465, lift: 0.3, light: 'lobiT', dof: { cinf: 10 }, world: (lf, f) => ({ ...W0(f), zone: 'lobby', lobbyLit: 1 }),
    cam: [{ u: 0, pos: [-59.55, 1.5, 2.15], look: [-58.8, 1.3, 0.55], fov: 33 }, { u: 1, pos: [-59.5, 1.48, 1.95], look: [-58.8, 1.3, 0.55], fov: 32 }],
    actors: (lf, f) => [gendis(f, -58.8, 0, 0.55, { expr: f < 1505 ? 'worry' : 'scared', look: [0, 0.9], R: 'hold', L: 'hang', headTilt: 6 })],
    hud: (lf, f) => { const k = q(0.5 + 0.5 * Math.cos((f - 1500) * 0.13), 2); return [hudCard(f, 'wg' + k, (g, dw) => wrist(g, dw, k, true), 1505, 0, 0.16, -0.27, 0.34, 1.12)]; } },
  // 21 question: install now or remind later?
  { f0: 1550, light: 'kantorLit', dof: { cinf: 10 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.4, 2.4, 4.4], look: [-1.2, 0.8, -2.6], fov: 50 }, { u: 1, pos: [3.2, 2.3, 4.2], look: [-1.2, 0.8, -2.6], fov: 49 }],
    hud: (lf, f) => [hudCard(f, 'two', twoButtons, 1556, 0, 0, 0.3, 0.95, 1)] },
  // 22 end card
  { f0: 1650, light: 'kantorLit', dof: { cinf: 0 }, world: (lf, f) => W0(f),
    cam: [{ u: 0, pos: [3.2, 2.3, 4.2], look: [-1.2, 0.8, -2.6], fov: 49 }, { u: 1, pos: [2.9, 2.2, 3.9], look: [-1.2, 0.8, -2.6], fov: 48 }],
    hud: (lf, f) => [hudCard(f, 'logoT', (g, dw) => logo(g, dw, 'TAMAT'), 1652, 0, 0, 0.55, 0.62, 1.6)] },
];
shots.forEach((s) => { if (s.hud) s._hud = s.hud; });
const S = build(TOTAL, shots);
const find = (f) => { let r = shots[0]; for (const s of shots) if (f >= s.f0) r = s; return r; };
export const hudAt = (f) => { const s = find(f); return s._hud ? s._hud(f - s.f0, f) : []; };
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
