// Delayed-shadow helpers (series "Bayanganku Telat"). A shadow = the character card drawn black + transparent, laid on a wall or the ground.
import { ch } from './slib.js';
/** wall shadow (plane facing +z, or o.face) */
export function wallShadow(name, f, x, y, z, ps, o = {}) {
  const a = ch(name, f, x, y, z, { ...ps, blink: 0, talk: false, mouth: 0 }, { s: o.s ?? 0.8, seed: o.seed ?? 3, flip: o.flip, tint: '#000000', alpha: o.alpha ?? 0.5, blob: false, shadow: false, fog: o.fog });
  a.face = o.face || [0, 0, 0]; a.y = y; a.order = 1; a.key = 'SH' + a.key; return a;
}
/** ground shadow lying flat (feet at x,z; extends toward dir angle: 0 = away from camera (-z), PI = toward camera (+z)) */
export function groundShadow(name, f, x, y, z, ps, o = {}) {
  const a = ch(name, f, x, y, z, { ...ps, blink: 0, talk: false, mouth: 0 }, { s: o.s ?? 0.8, seed: o.seed ?? 3, flip: o.flip, tint: '#000000', alpha: o.alpha ?? 0.5, blob: false, shadow: false, fog: o.fog });
  a.face = [-Math.PI / 2, 0, o.dir ?? 0]; a.y = y; a.order = 1; a.key = 'SH' + a.key; return a;
}
