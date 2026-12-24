// Story helpers: declarative shot table -> shotAt/camAt/dofAt/lightFor/worldAt/actorsAt.
import { camFromKeys, idle, blinkAt, q, M, clamp, lerp } from './motion.js';
import { drawChar, CAST } from './chars.js';
export { M, clamp, lerp, q };

export const LIGHTS = {
  night:   { sky: '#7f8cc8', ground: '#2e2846', hemi: 1.1, sun: '#a9b8ff', sunI: 0.7, az: 120, el: 55, fog: '#1b2244', fogNear: 18, fogFar: 95, skyTop: '#070b22', skyHor: '#2a3463', stars: 1, sat: 1.06, vig: 0.32 },
  corridor:{ sky: '#fff7ea', ground: '#9c8f80', hemi: 1.35, sun: '#ffffff', sunI: 0.35, az: 60, el: 70, fog: '#d8d0c2', fogNear: 25, fogFar: 80, skyTop: '#101528', skyHor: '#1c2240', sat: 1.04, vig: 0.26 },
  corrDark:{ sky: '#5a6ab0', ground: '#1c1c2c', hemi: 0.62, sun: '#6070b0', sunI: 0.2, az: 60, el: 70, fog: '#0a0c18', fogNear: 6, fogFar: 30, skyTop: '#05060c', skyHor: '#0a0c18', sat: 0.9, vig: 0.5 },
  room:    { sky: '#fff1dc', ground: '#a08a70', hemi: 1.3, sun: '#ffe9c8', sunI: 0.35, az: 40, el: 70, fog: '#e8dcc8', fogNear: 25, fogFar: 80, skyTop: '#101528', skyHor: '#1c2240', sat: 1.05, vig: 0.26 },
  tense:   { sky: '#6d78b8', ground: '#22203a', hemi: 0.75, sun: '#8fa0ff', sunI: 0.45, az: 120, el: 55, fog: '#121735', fogNear: 10, fogFar: 70, skyTop: '#04061a', skyHor: '#1a2048', stars: 1, sat: 0.95, vig: 0.45, gain: '#e6e8ff' },
  seaDay:  { sky: '#cfe8ff', ground: '#6a8aa0', hemi: 1.15, sun: '#fff4dc', sunI: 1.9, az: 50, el: 42, fog: '#bcd8ec', fogNear: 60, fogFar: 520, skyTop: '#4d8fd6', skyHor: '#cfe6f6', sat: 1.08, vig: 0.2, waterDeep: '#1f5f86', waterShal: '#4f9cc0', glint: '#e8f6ff', shadowExt: 26 },
  seaGray: { sky: '#c4ccd8', ground: '#5a6470', hemi: 1.1, sun: '#e8ecf2', sunI: 1.0, az: 70, el: 50, fog: '#a8b2c0', fogNear: 30, fogFar: 300, skyTop: '#7a8698', skyHor: '#b8c0cc', sat: 0.92, vig: 0.28, waterDeep: '#2a4a5e', waterShal: '#4d7086', glint: '#d0dae4', shadowExt: 26 },
  seaGold: { sky: '#ffd9a8', ground: '#6a5048', hemi: 1.0, sun: '#ffb867', sunI: 1.8, az: 200, el: 14, fog: '#e8a87a', fogNear: 50, fogFar: 420, skyTop: '#5a6aa8', skyHor: '#ffb67a', sat: 1.12, vig: 0.3, waterDeep: '#2a4a6e', waterShal: '#c07a5a', glint: '#ffe0a8', shadowExt: 26 },
  cabin:   { sky: '#ffe2b4', ground: '#6a4a32', hemi: 1.1, sun: '#ffd7a0', sunI: 0.9, az: 40, el: 60, fog: '#5a4030', fogNear: 20, fogFar: 60, skyTop: '#3a2a20', skyHor: '#5a4030', sat: 1.04, vig: 0.34 },
  lake:    { sky: '#ffe7c8', ground: '#c08a6a', hemi: 1.2, sun: '#fff0d0', sunI: 1.9, az: 60, el: 48, fog: '#f2d6b8', fogNear: 60, fogFar: 480, skyTop: '#5f9ad8', skyHor: '#f6dcc0', sat: 1.1, vig: 0.22, waterDeep: '#b0405a', waterShal: '#e07a6a', glint: '#ffe6d0', shadowExt: 22 },
  lakeDusk:{ sky: '#ffc9a0', ground: '#7a4a4a', hemi: 1.0, sun: '#ff9a5a', sunI: 1.6, az: 210, el: 12, fog: '#e89a7a', fogNear: 50, fogFar: 420, skyTop: '#4a4a90', skyHor: '#ffa070', sat: 1.12, vig: 0.3, waterDeep: '#8a3050', waterShal: '#e08060', glint: '#ffd0a0', shadowExt: 22 },
  studio:  { sky: '#ffffff', ground: '#c8c0b8', hemi: 1.45, sun: '#ffffff', sunI: 0.8, az: 40, el: 60, fog: '#e8e0d4', fogNear: 30, fogFar: 120, skyTop: '#e9dcc8', skyHor: '#f4ece0', sat: 1.05, vig: 0.2 },
};

/** Build a story from shots: [{f0, light, cam:[{u|f,pos,look,fov,roll,ease,path}], dof:{focus?,cinf}, kicks:[{f,a}], flash, actors(lf,f,len)->[], world(lf,f)->{}}] */
export function build(total, shots, extra = {}) {
  shots.sort((a, b) => a.f0 - b.f0);
  shots.forEach((s, i) => { s.f1 = i + 1 < shots.length ? shots[i + 1].f0 : total; s.len = s.f1 - s.f0; s.i = i;
    s.keys = s.cam.map((k) => ({ ...k, f: k.f !== undefined ? k.f : Math.round((k.u ?? 0) * s.len) })); });
  const find = (f) => { for (let i = shots.length - 1; i >= 0; i--) if (f >= shots[i].f0) return shots[i]; return shots[0]; };
  const shotAt = (f) => { const s = find(f); return { s, light: s.light }; };
  const camAt = (f) => { const s = find(f), lf = f - s.f0;
    const c = camFromKeys(s.keys, lf, { creep: s.creep ?? 0.0012, kicks: s.kicks || [] });
    if (s.lift) { c.look = [c.look[0], c.look[1] - s.lift, c.look[2]]; c.pos = [c.pos[0], c.pos[1] - s.lift * 0.4, c.pos[2]]; } // raise faces above the caption band
    c.flash = s.flash && lf < 7 ? (1 - lf / 7) * 0.9 : 0;
    if (s.fadeOut && f > s.f1 - s.fadeOut) c.fade = clamp((f - (s.f1 - s.fadeOut)) / s.fadeOut);
    if (s.fadeIn && lf < s.fadeIn) c.fade = 1 - lf / s.fadeIn;
    if (s.shadowAt) c.shadowAt = s.shadowAt;
    return c; };
  const dofAt = (f) => { const s = find(f); if (!s.dof) return { focus: 5, cinf: 0 };
    const c = camAt(f); const d = s.dof.focus ?? Math.hypot(c.pos[0] - c.look[0], c.pos[1] - c.look[1], c.pos[2] - c.look[2]); return { focus: d, cinf: s.dof.cinf }; };
  const lightFor = (S, f) => { const base = LIGHTS[S.light] || LIGHTS.night; const s = S.s; return s.lightMod ? { ...base, ...s.lightMod(f - s.f0) } : base; };
  const worldAt = (f) => { const s = find(f); return { ...(extra.world ? extra.world(f) : {}), ...(s.world ? s.world(f - s.f0, f) : {}) }; };
  const actorsAt = (f) => { const s = find(f); return s.actors ? s.actors(f - s.f0, f, s.len).filter(Boolean) : []; };
  return { TOTAL: total, shotAt, camAt, dofAt, lightFor, worldAt, actorsAt };
}

/** Character card. ps: {expr, L, R, look, step, talk, phone, headTilt, tilt, sweat, mouth}. o: {s, seed, flip, tint, alpha, blob} */
export function ch(name, f, x, y, z, ps = {}, o = {}) {
  const seed = o.seed ?? name.length; const id = idle(f, seed);
  const P = { expr: 'neutral', ...ps };
  if (P.blink === undefined) P.blink = blinkAt(f, seed);
  P.headTilt = q((ps.headTilt || 0) + id.headTilt * 1.5, 0); P.tilt = q((ps.tilt || 0) + id.tilt * 0.6, 0);
  if (P.talk) { P.mouth = q(Math.max(0, 0.45 + 0.55 * Math.sin(f * 0.95 + seed) * Math.sin(f * 0.37)), 1); }
  if (P.step !== undefined && P.step !== null) P.step = q(P.step, 2);
  const bobY = (ps.step == null ? id.bob : 0);
  const key = name + '|' + JSON.stringify([P.expr, P.L, P.R, P.look, P.blink, P.headTilt, P.tilt, P.mouth, P.step, P.phone, P.sweat, P.phoneGlow, P.propL ? P.propL.name : 0, P.propR ? P.propR.name : 0, P.sit, P.back, P.tuft, P.mask]);
  const sp = o.spec || CAST[name];
  return { key, draw: (g) => drawChar(g, sp, P), x, y: y + bobY * (o.s || 0.75) * 2.25, z, s: o.s || 0.75, flip: o.flip, tint: o.tint, alpha: o.alpha, blobOn: o.blob !== false, ground: y, shadow: o.shadow, fog: o.fog };
}
/** Generic prop card. */
export function card(key, draw, x, y, z, s = 1, o = {}) { return { key, draw, x, y, z, s, asp: o.asp || 0.6, face: o.face, yaw: o.yaw, roll: o.roll, tint: o.tint, alpha: o.alpha, blobOn: !!o.blob, ground: o.ground ?? y, shadow: o.shadow ?? false, order: o.order, fog: o.fog, flip: o.flip, blobW: o.blobW }; }
export const sec = (t) => Math.round(t * 30);
export const ramp = (f, a, b) => clamp((f - a) / Math.max(1, b - a));
