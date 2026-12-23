// Kampungeri director: turns an episode description (episode.js) into shots, cameras, actors, props and fx.
// Cameras are computed from the cast's real head positions, so close-ups stay framed; every camera candidate is
// tested against the map's solids/walls and line of sight (marks.js) before it is used.
import { build, card, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { bigText } from './props2d.js';
import { makeCast, SPEC } from './cast.js';
import { makeHantu } from './cast_hantu.js';
import { makeProps } from './props_clay.js';
import { MARKS, OBJECTS, WIDES, SOLIDS, inWall } from './marks.js';

const PI = Math.PI;
LIGHTS.kgNight = { sky: '#9aa6d8', ground: '#5a4030', hemi: 1.25, sun: '#c8d4ff', sunI: 0.8, az: 120, el: 55, fog: '#1b2244', fogNear: 18, fogFar: 95, skyTop: '#070b22', skyHor: '#2a3463', stars: 1, sat: 1.15, vig: 0.3, gain: '#fff4e8' };
LIGHTS.kgDark = { ...LIGHTS.kgNight, hemi: 0.6, sunI: 0.35, vig: 0.42, gain: '#e8eaff' };
LIGHTS.kgDusk = { ...LIGHTS.kgNight, sky: '#e8a8c8', hemi: 1.45, sun: '#ffb68a', sunI: 1.1, az: 250, el: 12, fog: '#5a4a7a', skyTop: '#2a2a6a', skyHor: '#e88a6a', stars: 0, gain: '#fff0e0' };
LIGHTS.kgDay = { ...LIGHTS.kgNight, sky: '#cfe6ff', ground: '#8a7050', hemi: 1.7, sun: '#fff4dc', sunI: 1.6, az: 140, el: 50, fog: '#bcd8f0', fogNear: 30, fogFar: 140, skyTop: '#5aa0e8', skyHor: '#cfe6ff', stars: 0, vig: 0.18, gain: '#ffffff' };
const LIGHT = { night: 'kgNight', dark: 'kgDark', dusk: 'kgDusk', day: 'kgDay' };

// ---------- cast metrics (head centre above the group origin) ----------
const PEOPLE = ['wiryo', 'ningsih', 'bimo', 'kunti', 'ucil'];
// hantu tambahan (cast_hantu.js): skala bawaan, hanya pose berdiri/melayang
export const HANTU = { gombel: 1.12, banas: 1, pepet: 1, yaya: 1, jeje: 1 };
export function headOf(name, a) {
  const sit = a.pose === 'sit';
  if (name === 'poci') { const s = a.scale ?? (sit ? 0.62 : 0.78); return { y: 1.07 * s, r: 0.27 * s / 0.78 * 0.78 }; }
  if (name === 'gendu') { const s = a.scale ?? 1; return { y: 1.45 * s, r: 0.36 * s }; }
  if (name === 'kunti') return { y: sit ? 0.74 : 1.40, r: 0.22 };
  if (name === 'ucil') return { y: sit ? 0.49 : 0.80, r: 0.18 };
  if (name in HANTU) { const s = a.scale ?? HANTU[name];
    if (name === 'gombel') return { y: 1.35 * s, r: 0.26 * s, fwd: 0.25 * s };
    if (name === 'banas') return { y: 0.76 * s, r: 0.32 * s };
    if (name === 'pepet') return { y: 0.56 * s, r: 0.24 * s, fwd: 0.36 * s };
    if (name === 'yaya') return { y: 1.33 * s, r: 0.22 * s };
    if (name === 'jeje') return { y: 0.56 * s, r: 0.17 * s }; }
  return { y: sit ? 0.68 : 1.13, r: 0.2 };
}
const fdir = (ry) => [Math.sin(ry), Math.cos(ry)];

// ---------- geometry checks ----------
const inBox = (p, b, m = 0) => p[0] > b[0] - m && p[0] < b[1] + m && p[1] > b[2] - m && p[1] < b[3] + m && p[2] > b[4] - m && p[2] < b[5] + m;
export function camBlocked(c) { return c[1] < 0.25 || c[1] > 6 || inWall(c[0], c[2]) || SOLIDS.some((b) => inBox(c, b, 0.12)); }
export function sightBlocked(a, b, others = []) {   // segment a->b against solids and other actors (cylinders)
  const n = Math.max(24, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 0.035));
  for (let i = 1; i < n; i++) { const t = i / n, p = [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
    if (t < 0.93 && (SOLIDS.some((s) => inBox(p, s, 0.02)) || inWall(p[0], p[2]))) return true;
    if (t < 0.85 && others.some((o) => Math.hypot(p[0] - o.p[0], p[2] - o.p[2]) < o.r + 0.3)) return true; }
  return false;
}

const ASP = 1080 / 1920;
export function project(c, p) {   // -> [x, y, depth] with x,y in -1..1 when on screen, null when behind the camera
  const f = c.look.map((v, i) => v - c.pos[i]), L = Math.hypot(...f), F = f.map((v) => v / L);
  let r = [-F[2], 0, F[0]]; const rl = Math.hypot(...r) || 1; r = r.map((v) => v / rl);
  const u = [r[1] * F[2] - r[2] * F[1], r[2] * F[0] - r[0] * F[2], r[0] * F[1] - r[1] * F[0]];
  const d = p.map((v, i) => v - c.pos[i]), z = d[0] * F[0] + d[1] * F[1] + d[2] * F[2]; if (z < 0.05) return null;
  const t = Math.tan((c.fov ?? 40) * PI / 360); return [(d[0] * r[0] + d[1] * r[1] + d[2] * r[2]) / z / (t * ASP), (d[0] * u[0] + d[1] * u[1] + d[2] * u[2]) / z / t, z];
}
export function signCut(c) {
  for (const [name, o] of Object.entries(OBJECTS)) { if (!o.t) continue; const side = [o.n[2], 0, -o.n[0]];
    const pr = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => project(c, [o.p[0] + side[0] * o.half[0] * a, o.p[1] + o.half[1] * b, o.p[2] + side[2] * o.half[0] * a]));
    if (pr.some((x) => !x) || pr[0][2] > 14) continue; const ins = pr.map(([x, y]) => Math.abs(x) <= 1 && Math.abs(y) <= 1);
    if (ins.some(Boolean) && !ins.every(Boolean)) return name; }
  return null;
}
export function makeDirector(EP, CUE, TOTAL) {
  const at = (v) => (typeof v === 'number' ? v : (CUE[v] ?? (() => { throw new Error('unknown cue ' + v); })()));
  const SH = EP.shots.map((s, i) => ({ ...s, i, f0: at(s.at) })).sort((a, b) => a.f0 - b.f0);
  SH.forEach((s, i) => { s.f1 = i + 1 < SH.length ? SH[i + 1].f0 : TOTAL; });
  // cast inheritance: a shot without "cast" (or with inherit:true) continues the previous shot's cast
  SH.forEach((s, i) => { const prev = i ? SH[i - 1].castFull : {}; s.castFull = !s.cast ? { ...prev } : s.inherit ? { ...prev, ...s.cast } : { ...s.cast };
    for (const k of Object.keys(s.castFull)) if (s.castFull[k] === null) delete s.castFull[k]; });

  // ---------- actor state at frame f ----------
  let turning = false;   // turn-to-camera while the camera itself is being framed from the cast: ignore the turn
  const pos3 = (m) => (Array.isArray(m) ? m : MARKS[m].p);
  const ryOf = (m, d) => (Array.isArray(m) ? d ?? 0 : MARKS[m].ry);
  function actorAt(name, a, s, f) {
    let p = pos3(a.at).slice(), ry = a.ry ?? ryOf(a.at), y0 = 0, sq = 1, tilt = 0, lean = 0;
    const move = (spec, inv) => { const f0 = at(spec.start ?? s.f0), f1 = spec.until !== undefined ? at(spec.until) : f0 + (spec.dur ?? 45);
      let t = clamp((f - f0) / Math.max(1, f1 - f0)); if (inv) t = 1 - t;
      const A = pos3(spec.from ?? spec.to), B = p.slice(), by = spec.by || 'walk';
      const u = by === 'hop' ? (Math.floor(t * (spec.hops || 5)) + M.smooth((t * (spec.hops || 5)) % 1)) / (spec.hops || 5) : M.smooth(t);
      const P2 = [lerp(A[0], B[0], u), lerp(A[1], B[1], u), lerp(A[2], B[2], u)];
      if (t > 0 && t < 1) { const dx = B[0] - A[0], dz = B[2] - A[2]; if (Math.hypot(dx, dz) > 0.2 && spec.face !== false) ry = Math.atan2(inv ? -dx : dx, inv ? -dz : dz);   // face:false keeps the actor's ry (e.g. floating towards someone)
        if (by === 'hop') { const k = (t * (spec.hops || 5)) % 1; y0 = 0.32 * Math.sin(PI * k); sq = k < 0.12 || k > 0.88 ? 0.9 : 1.06; }
        if (by === 'walk') { y0 = 0.025 * Math.abs(Math.sin(f * 0.45)); tilt = 0.05 * Math.sin(f * 0.225); }
        if (by === 'run') { y0 = 0.05 * Math.abs(Math.sin(f * 0.7)); lean = 0.12; } }
      return P2; };
    if (a.enter && f < at(a.enter.until ?? (at(a.enter.start ?? s.f0) + (a.enter.dur ?? 45)))) p = move(a.enter, false);
    if (a.exit && f >= at(a.exit.start ?? s.f1 - (a.exit.dur ?? 45))) { const sp = { ...a.exit, from: a.exit.to }; p = move(sp, true); }
    if (name === 'kunti') y0 += 0.04 * Math.sin(f * 0.12) + (a.pose === 'sit' ? 0 : 0.0);
    if (name === 'banas' || name === 'yaya') y0 += 0.035 * Math.sin(f * 0.1 + (name === 'yaya' ? 1.7 : 0));   // melayang pelan
    for (const act of a.act || []) {
      if (act.type === 'turn' && f >= at(act.at)) { const k = M.smooth(clamp((f - at(act.at)) / 20));
        let tr = act.to === 'cam' ? null : typeof act.to === 'number' ? act.to : null;
        if (act.to === 'cam') { if (turning) continue; turning = true; let c; try { c = camOf(s, at(act.at) + 20); } finally { turning = false; } tr = Math.atan2(c.pos[0] - p[0], c.pos[2] - p[2]); }
        else if (typeof act.to === 'string') { const t2 = pos3(act.to); tr = Math.atan2(t2[0] - p[0], t2[2] - p[2]); }
        let d = tr - ry; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; ry += d * k; }
      if (act.type === 'hit') for (const h of act.at) { const fh = at(h); if (f >= fh - 4 && f < fh + 6) lean = Math.max(lean, 0.12 * Math.sin(clamp((f - fh + 4) / 10) * PI)); }
      if (act.type === 'tilt' && f >= at(act.at)) tilt = (act.deg || 12) * PI / 180 * M.smooth(clamp((f - at(act.at)) / (act.dur || 30)));
      if (act.type === 'jump' && f >= at(act.at) && f < at(act.at) + 14) y0 += 0.18 * Math.sin((f - at(act.at)) / 14 * PI);
      if (act.type === 'lean' && f >= at(act.at)) lean = Math.max(lean, (act.deg || 20) * PI / 180 * M.smooth(clamp((f - at(act.at)) / (act.dur || 24))));   // sustained forward bow
      // rub: { at, until, amp, period, tilt } — maju-mundur pelan di sepanjang arah hadap (mis. Pepet menggesekkan badan ke dinding);
      // puncak gerak maju jatuh di at + period/4. tilt (rad) memiringkan badan ke samping (ke arah dinding), tanda ikut tilt.
      if (act.type === 'rub' && f >= at(act.at) && f < (act.until !== undefined ? at(act.until) : s.f1)) {
        const ph = 2 * PI * (f - at(act.at)) / (act.period || 30), d = (act.amp ?? 0.08) * Math.sin(ph), [fx2, fz2] = fdir(ry);
        p[0] += fx2 * d; p[2] += fz2 * d; tilt += (act.tilt ?? 0.05) * (0.6 + 0.4 * Math.cos(ph)); y0 += 0.012 * Math.abs(Math.sin(ph)); }
    }
      // sway: { at, until, deg, amp, period } — bergoyang kiri-kanan di tempat (kain Poci, badan menggeliat gatal), sejak ep22
    for (const act of a.act || []) if (act.type === 'sway' && f >= at(act.at) && f < (act.until !== undefined ? at(act.until) : s.f1)) {
      const g0 = f - at(act.at), ph = 2 * PI * g0 / (act.period || 40), k = M.smooth(clamp(g0 / 12)) * Math.sin(ph); tilt += (act.deg ?? 5) * PI / 180 * k;
      const [sx, sz] = fdir(ry + PI / 2); p[0] -= sx * (act.amp ?? 0) * k; p[2] -= sz * (act.amp ?? 0) * k; }
    // grow: { at, to, dur } — skala tokoh berubah halus di tengah shot (mis. api Banas membesar); to = skala akhir
    let gk = 1; if (a.grow) { const base = a.scale ?? HANTU[name] ?? (name === 'poci' ? 0.78 : 1), g0 = at(a.grow.at ?? s.f0);
      gk = lerp(1, a.grow.to / base, M.smooth(clamp((f - g0) / (a.grow.dur ?? 20)))); }
    const H = headOf(name, gk !== 1 ? { ...a, scale: (a.scale ?? HANTU[name] ?? (name === 'poci' ? 0.78 : 1)) * gk } : a), fw = H.fwd || 0, [hx, hz] = fdir(ry);
    return { name, p: [p[0], p[1] + y0, p[2]], ry, sq, tilt, lean, gk, head: [p[0] + hx * fw, p[1] + y0 + H.y, p[2] + hz * fw], r: H.r, a };
  }
  const castAt = (s, f) => Object.entries(s.castFull).map(([n, a]) => actorAt(n, a, s, f));

  // ---------- cameras ----------
  const HALF = { cu: 0.3, mcu: 0.48, medium: 0.8, full: 1.15 };
  function frameOn(target, type, fov, side, others, loose = 1) {
    const tn = Math.tan(fov * PI / 360) * 0.5625, big = target.r / 0.2;
    const d0 = (HALF[type] || 0.5) * Math.max(1, big * 0.8) * loose / tn, base = target.ry, s0 = side === 'left' ? -1 : side === 'front' ? 0 : 1;
    const angs = s0 === 0 ? [0, 0.3, -0.3, 0.6, -0.6] : [0.35 * s0, 0.15 * s0, 0, -0.35 * s0, 0.7 * s0, -0.7 * s0, 1.0 * s0];
    const yoff = type === 'cu' ? 0.02 : type === 'mcu' ? 0.0 : -0.1;
    for (const k of [1, 0.85, 0.7, 0.55]) for (const da of angs) {
      const [dx, dz] = fdir(base + da), d = d0 * k; const pos = [target.head[0] + dx * d, target.head[1] + 0.03, target.head[2] + dz * d];
      if (camBlocked(pos) || sightBlocked(pos, target.head, others)) continue;
      return { pos, look: [target.head[0], target.head[1] + yoff, target.head[2]], fov };
    }
    const [dx, dz] = fdir(base); return { pos: [target.head[0] + dx * d0 * 0.5, target.head[1], target.head[2] + dz * d0 * 0.5], look: target.head, fov, bad: true };
  }
  function frameTwo(A, B, fov, others, loose = 1) {
    const mid = [(A.head[0] + B.head[0]) / 2, (A.head[1] + B.head[1]) / 2, (A.head[2] + B.head[2]) / 2];
    const ab = [B.head[0] - A.head[0], B.head[2] - A.head[2]], L = Math.hypot(...ab) || 1; let n = [-ab[1] / L, ab[0] / L];
    const fa = fdir(A.ry), fb = fdir(B.ry); if (n[0] * (fa[0] + fb[0]) + n[1] * (fa[1] + fb[1]) < 0) n = [-n[0], -n[1]];
    const tn = Math.tan(fov * PI / 360) * 0.5625;
    for (const sg of [1, -1]) for (const da of [0.75, -0.75, 0.55, -0.55, 0.95, -0.95, 0.3, -0.3, 0]) for (const k of [1, 0.85]) {
      const c = Math.cos(da), sn = Math.sin(da), m = [sg * (n[0] * c - n[1] * sn), sg * (n[0] * sn + n[1] * c)];
      const right = [-m[1], m[0]], spread = Math.abs(ab[0] * right[0] + ab[1] * right[1]);
      const d = ((spread + 0.75 + Math.max(A.r, B.r)) / 2) * loose / tn * k; if (d < 1.1) continue;
      const pos = [mid[0] + m[0] * d, mid[1] + 0.1, mid[2] + m[1] * d];
      if (camBlocked(pos) || sightBlocked(pos, A.head, others) || sightBlocked(pos, B.head, others)) continue;
      return { pos, look: [mid[0], mid[1] - 0.08, mid[2]], fov };
    }
    const d0 = ((L + 0.8) / 2) / tn; return { pos: [mid[0] + n[0] * d0, mid[1], mid[2] + n[1] * d0], look: mid, fov, bad: true };
  }
  function camSpec(s, f) {
    const c = s.cam || { type: 'wide' }, type = c.type || 'wide', cast = castAt(s, f), by = Object.fromEntries(cast.map((a) => [a.name, a]));
    const others = (ex) => cast.filter((a) => !ex.includes(a.name)).map((a) => ({ p: a.p, r: Math.max(0.2, a.r * 1.1), top: a.head[1] + a.r }));
    const fov = c.fov ?? (type === 'cu' ? 38 : type === 'wide' || type === 'est' ? undefined : 40);
    if (type === 'wide' || type === 'est') { const w = WIDES[c.preset || s.loc]; if (!w) throw new Error('no wide preset for ' + (c.preset || s.loc)); return { ...w }; }
    if (type === 'free') return { pos: c.pos, look: c.look, fov: c.fov ?? 40 };
    if (type === 'insert') { const o = OBJECTS[c.on]; if (!o) throw new Error('unknown object ' + c.on);
      const tn = Math.tan((c.fov ?? 38) * PI / 360), d = Math.max(o.half[0] / (tn * 0.5625), o.half[1] / tn) * (c.loose ?? 1.35);
      return { pos: [o.p[0] + o.n[0] * d, o.p[1] + o.n[1] * d + 0.04, o.p[2] + o.n[2] * d], look: o.p, fov: c.fov ?? 38 }; }
    if (type === 'pov') { const A = by[c.from], B = by[c.on]; const [dx, dz] = fdir(A.ry); return { pos: [A.head[0] + dx * 0.05, A.head[1], A.head[2] + dz * 0.05], look: B.head, fov: c.fov ?? 44, hide: c.from }; }
    if (type === 'over') { const A = by[c.from], B = by[c.on]; const to = [B.head[0] - A.head[0], B.head[2] - A.head[2]], L = Math.hypot(...to); const u = [to[0] / L, to[1] / L], sd = c.side === 'left' ? -1 : 1;
      const pos = [A.head[0] - u[0] * 0.6 + u[1] * 0.32 * sd, A.head[1] + 0.12, A.head[2] - u[1] * 0.6 - u[0] * 0.32 * sd];
      return { pos, look: [B.head[0], B.head[1] - 0.05, B.head[2]], fov: c.fov ?? 40 }; }
    if (type === 'two') { const [a, b] = c.on; return frameTwo(by[a], by[b], fov, others([a, b]), c.loose ?? 1); }
    const T = by[c.on]; if (!T) throw new Error(`shot ${s.i}: cam.on "${c.on}" is not in the cast`);
    return frameOn(T, type, fov, c.side, others([c.on]), c.loose ?? 1);
  }
  // a camera that never cuts a text sign: tilt down / loosen until every sign is fully in or fully out
  function safeSpec(s, f) {
    const c0 = camSpec(s, f), t = (s.cam || {}).type || 'wide'; if (!signCut(c0) || t === 'free') return c0;
    const tries = t === 'wide' || t === 'est' || t === 'insert' ? [[0, 1.0, -0.15], [0, 1.0, 0.15], [0, 1.0, -0.3], [0, 1.0, 0.3], [0, 1.0, -0.45]].map(([l, k, dy]) => ({ dy, fovK: 1 }))
      : [0.12, 0.25, 0.4, 0.55].map((dy) => ({ dy })).concat([{ loose: 1.25 }, { loose: 1.5 }, { loose: 1.25, dy: 0.25 }, { loose: 1.5, dy: 0.4 }]);
    for (const tr of tries) { const s2 = tr.loose ? { ...s, cam: { ...s.cam, loose: (s.cam.loose ?? 1) * tr.loose } } : s; const c = { ...camSpec(s2, f) };
      if (tr.dy) c.look = [c.look[0], c.look[1] - tr.dy, c.look[2]]; if (!signCut(c)) return c; }
    return { ...c0, signBad: signCut(c0) };
  }
  const cache = new Map();
  function camOf(s, f) {   // camera for shot s at frame f (move applied)
    const key = s.i; let K = cache.get(key);
    if (!K) { const subj = [].concat((s.cam || {}).on || []), last = Math.max(s.f0, s.f1 - 1);
      let fa = s.f0; for (const n of subj) { const A = s.castFull[n]; if (A && A.enter) fa = Math.max(fa, Math.min(last, at(A.enter.until ?? (at(A.enter.start ?? s.f0) + (A.enter.dur ?? 45))))); }
      let fb = last; for (const n of subj) { const A = s.castFull[n]; if (A && A.exit) fb = Math.min(fb, Math.max(fa, at(A.exit.start ?? s.f1 - (A.exit.dur ?? 45)) - 1)); }
      K = { a: safeSpec(s, fa), b: safeSpec(s, fb) }; cache.set(key, K); }
    let mv = K.mv || (s.cam || {}).move || ((s.cam || {}).type === 'est' ? 'crane' : 'creep'); const t = M.smooth(clamp((f - s.f0) / Math.max(1, s.f1 - s.f0)));
    if (!K.mv) { K.mv = mv; for (const tt of [0, 0.25, 0.5, 0.75, 1]) { const c = camOf(s, s.f0 + tt * (s.f1 - s.f0 - 1)); if (signCut(c)) { K.mv = mv === 'static' ? 'hold' : 'static'; if (K.mv === 'hold') K.b = K.a; break; } } return camOf(s, f); }
    const A = { ...K.a }, B = { ...K.b }, dir = (c) => c.pos.map((v, i) => v - c.look[i]);
    const scale = (c, k) => ({ ...c, pos: c.look.map((v, i) => v + dir(c)[i] * k) });
    let P, Q; if (mv === 'push') { P = scale(A, 1.08); Q = scale(B, 0.92); } else if (mv === 'pull') { P = scale(A, 0.9); Q = scale(B, 1.1); }
    else if (mv === 'crane') { P = { ...A, pos: [A.pos[0] + 0.6, A.pos[1] + 1.4, A.pos[2] + 0.8], look: [A.look[0], A.look[1] + 0.6, A.look[2]] }; Q = B; }
    else if (mv === 'static' || mv === 'hold') { P = A; Q = B; } else { P = scale(A, 1.03); Q = scale(B, 0.98); }
    const fv = P.fov ?? 40, fv2 = Q.fov ?? fv;
    return { pos: P.pos.map((v, i) => lerp(v, Q.pos[i], t)), look: P.look.map((v, i) => lerp(v, Q.look[i], t)), fov: lerp(fv, fv2, t), roll: 0, hide: K.a.hide, bad: K.a.bad || K.b.bad };
  }

  // ---------- engine shots ----------
  const shots = SH.map((s) => ({ f0: s.f0, light: LIGHT[s.light || 'night'] || s.light, fadeIn: s.fadeIn, fadeOut: s.fadeOut, creep: 0, flash: s.flash === true,
    lightMod: s.lightMod ? () => s.lightMod : undefined,
    dof: s.dof ?? ((s.cam || {}).type === 'cu' || (s.cam || {}).type === 'mcu' || (s.cam || {}).type === 'over' ? { cinf: 8 } : (s.cam || {}).type === 'insert' ? { cinf: 6 } : undefined),
    cam: [{ u: 0, pos: [0, 1, 0], look: [0, 1, -1], fov: 40 }], world: (lf, f) => worldOf(s, f) }));
  const S = build(TOTAL, shots, { world: () => ({ hut: 1.4 }) });
  const shotIdx = (f) => { let i = 0; while (i + 1 < SH.length && SH[i + 1].f0 <= f) i++; return SH[i]; };
  function camAt(f) { const s = shotIdx(f); const c = camOf(s, f), base = S.camAt(f);
    // flash: true (white flash at the shot start) or [cue…] (photo flash at each cue)
    const flash = Array.isArray(s.flash) ? Math.max(0, ...s.flash.map((h) => { const d = f - at(h); return d >= 0 && d < 7 ? (1 - d / 7) * 0.9 : 0; })) : base.flash;
    return { ...base, pos: c.pos, look: c.look, fov: c.fov, roll: 0, flash }; }
  function dofAt(f) { const s = shotIdx(f), sh = shots[SH.indexOf(s)]; if (!sh || !sh.dof) return { focus: 5, cinf: 0 }; const c = camAt(f); const T = (s.cam || {}).on;
    const tgt = typeof T === 'string' ? (castAt(s, f).find((a) => a.name === T) || {}).head || (OBJECTS[T] || {}).p : null;
    return { focus: sh.dof.focus ?? Math.hypot(...(tgt || c.look).map((v, i) => v - c.pos[i])), cinf: sh.dof.cinf }; }
  function worldOf(s, f) { const w = s.world || {}, t = clamp((f - s.f0) / Math.max(1, s.f1 - s.f0)), o = {};
    for (const [k, v] of Object.entries(w)) { if (k === 'kentongan') o.kSwing = v.reduce((acc, h) => acc + (f >= at(h) ? 0.4 * Math.exp(-(f - at(h)) * 0.1) * Math.sin((f - at(h)) * 0.45) : 0), 0);
      else if (k === 'flicker') { const dim = [].concat(v).some((c) => f >= at(c) && f < at(c) + 6) ? 0.15 : 1; o.hut = (o.hut ?? 1) * dim; o.warung = (o.warung ?? 1) * dim; o.field = (o.field ?? 1) * dim; o.rumah = (o.rumah ?? 1) * dim; }
      else o[k] = Array.isArray(v) ? lerp(v[0], v[1], M.smooth(t)) : v; }
    return o; }

  // ---------- 2D fx ----------
  const pop = (key, text, col, size, a, p, s) => (a > 0.01 ? card(key + q(a, 2), (g, dw) => bigText(g, dw, text, col, size), p[0], p[1], p[2], s * a, { asp: 1, fog: false }) : null);
  function actorsAt(f) { const s = shotIdx(f), out = [], cast = castAt(s, f), by = Object.fromEntries(cast.map((a) => [a.name, a]));
    for (const [i, fx] of (s.fx || []).entries()) {
      const near = fx.near ? (by[fx.near] ? by[fx.near].head : OBJECTS[fx.near] ? OBJECTS[fx.near].p : pos3(fx.near)) : null;
      if (fx.type === 'pop') { const f0 = at(fx.at), dur = fx.dur ?? 14; if (f >= f0 && f < f0 + dur) out.push(pop('p' + s.i + i, fx.text, fx.color || '#ffe81a', fx.size || 240, M.back(clamp((f - f0) / 4)), [near[0] + (fx.dx ?? 0), near[1] + (fx.dy ?? 0.35), near[2] + (fx.dz ?? 0)], fx.scale ?? 0.2)); }
      if (fx.type === 'zzz') { const ph = q((f / 40) % 1, 2), h = by[fx.on].head;
        out.push(card('z' + ph, (g, dw) => { for (let k = 0; k < 3; k++) { const t = (ph + k / 3) % 1; g.save(); g.globalAlpha = Math.sin(t * PI); g.translate(dw * (0.3 + t * 0.4), 850 - t * 650); bigText(g, 0, 'Z', '#ffffff', 120 + 90 * t); g.restore(); } }, h[0], h[1] + 0.12, h[2] + 0.1, 0.24, { asp: 1, fog: false })); }
      // mist: { at: [x,y,z], w, alpha, n, spread, drift } — kabut tipis merayap di dekat tanah (gumpalan lembut transparan), sejak ep22
      if (fx.type === 'mist') { const c0 = pos3(fx.at), n = fx.n ?? 5; for (let k = 0; k < n; k++) { const u = (k + 0.5) / n - 0.5, dr = (fx.drift ?? 0.004) * (f - s.f0);
        out.push({ ...card('mist', (g, dw) => { for (let j = 0; j < 5; j++) { const x = dw * (0.22 + 0.14 * j), y = 500 + 90 * Math.sin(j * 2.1), r = 330 + 60 * Math.cos(j * 1.7), gr = g.createRadialGradient(x, y, 0, x, y, r); [[0, .22], [.25, .18], [.5, .09], [.75, .025], [1, 0]].forEach(([q0, a0]) => gr.addColorStop(q0, `rgba(205,215,240,${a0})`)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } },
          c0[0] + u * (fx.spread ?? 3) + dr * (k % 2 ? 1 : -0.7), c0[1] + 0.05 * Math.sin(k * 2.3 + f * 0.03), c0[2] + 0.25 * Math.sin(k * 4.1), fx.w ?? 0.7, { asp: 2, order: 1 }), alphaTest: 0, alpha: (fx.alpha ?? 0.6) * (0.75 + 0.25 * Math.sin(f * 0.05 + k * 1.9)) }); } }
      // kuku: { at: cue, p: [x,y,z], w, n, dir: 1|-1, grow, dur } — pop grafis kuku hitam panjang melengkung yang menjulur di lantai (2D, bukan prop/desain tokoh), sejak ep24
      if (fx.type === 'kuku') { const f0 = at(fx.at), dur = fx.dur ?? 9999; if (f >= f0 && f < f0 + dur) { const gr = q(M.smooth(clamp((f - f0) / (fx.grow ?? 24))), 2), wb = q(Math.sin(f * 0.45), 1), n = fx.n ?? 3, dir = fx.dir ?? 1, c0 = pos3(fx.p);
        out.push(card('ku' + n + dir + gr + wb, (g, dw) => { for (let k = 0; k < n; k++) { const x0 = dir > 0 ? 80 : dw - 80, y0 = 560 + k * 85, L = (1500 - k * 160) * gr, x1 = x0 + dir * L, y1 = 930 + wb * 10 * (k % 2 ? 1 : -1), cx = x0 + dir * L * 0.55, cy = 380 + k * 70;
            const P = (t) => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1], top = [], bot = [];
            for (let i = 0; i <= 24; i++) { const t = i / 24, [x, y] = P(t), [xa, ya] = P(Math.min(1, t + 0.01)), [xb, yb] = P(Math.max(0, t - 0.01)), dx = xa - xb, dy = ya - yb, l = Math.hypot(dx, dy) || 1, w = 46 * (1 - t) + 6;
              top.push([x - dy / l * w, y + dx / l * w]); bot.push([x + dy / l * w, y - dx / l * w]); }
            g.beginPath(); top.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); bot.reverse().forEach(([x, y]) => g.lineTo(x, y)); g.closePath();
            g.fillStyle = '#1e1712'; g.strokeStyle = '#000000'; g.lineWidth = 10; g.lineJoin = 'round'; g.stroke(); g.fill();
            g.beginPath(); for (let i = 2; i <= 20; i++) { const [x, y] = P(i / 24); i === 2 ? g.moveTo(x, y - 10) : g.lineTo(x, y - 10); } g.strokeStyle = 'rgba(150,120,95,0.55)'; g.lineWidth = 7; g.stroke(); } },
          c0[0], c0[1], c0[2], fx.w ?? 0.5, { asp: 2, fog: false })); } }
      if (fx.type === 'steam') { const P = propPos(fx.on); for (let k = 0; k < 3; k++) { const t = ((f / 40) + k / 3) % 1;
        out.push(card('st' + k + q(t, 2), (g, dw) => { g.strokeStyle = `rgba(255,255,255,${0.55 * Math.sin(t * PI)})`; g.lineWidth = 28; g.lineCap = 'round'; g.beginPath();
          for (let y = 950; y > 200; y -= 30) { const x = dw / 2 + Math.sin(y * 0.012 + k * 2) * 80; y === 950 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }, P[0] + (k - 1) * 0.08, P[1] + 0.35 + t * 0.15, P[2], 0.22, { asp: 0.6, fog: false })); } }
    }
    return out.filter(Boolean); }
  const propPos = (id) => { for (const s of SH) for (const p of s.props || []) if (p.id === id) return pos3(p.at); return [0, 0, 0]; };

  // ---------- 3D cast & props ----------
  let R = null;
  function init(api) { const K = makeCast(api), P = makeProps(api, K); R = { api, K, X: makeHantu(api), P, v: new Map(), props: new Map() };
    const fill = new api.THREE.PointLight('#ffe6c8', 1.6, 5, 1.2); api.scene.add(fill); R.fill = fill; }
  function variant(name, a) {
    const hold = a.hold, key = JSON.stringify([name, a.pose, a.expr, a.L, a.R, a.arms, hold, a.look, a.headTurn, a.headTilt, a.headUp, a.scale, a.glow, a.redEyes, a.redGlow, a.glowEyes, a.shade, a.tan, !!a.torch, !!a.garuk]);
    if (R.v.has(key)) return R.v.get(key);
    const { K, P, api } = R; let g; const o = { pose: a.pose, expr: a.expr || 'smile', L: a.L, R: a.R, arms: a.arms, look: a.look, headTurn: a.headTurn, headTilt: a.headTilt, headUp: a.headUp, glowEyes: a.glowEyes, torch: !!a.torch, garuk: !!a.garuk };
    if (hold === 'book') { o.arms = 'book'; o.hold = (B, h) => { const b = P.bookClosed(); b.position.set(0, h[0][1] + 0.03, h[0][2] + 0.02); b.rotation.x = -0.25; B.add(b); }; }
    if (hold === 'gorengan') { o.L = o.R = 'carry'; o.hold = (B, h) => { const b = P.gorengan(); b.position.set(0, h[0][1] + 0.04, h[0][2] + 0.02); B.add(b); }; }
    if (hold === 'stick') { o.R = 'hit'; o.hold = (B, h) => { const st = P.stick(); st.position.set(...h[1]); st.rotation.x = 1.1; B.add(st); }; }
    if (hold === 'stick_low') { o.R = 'hang'; o.hold = (B, h) => { const st = P.stick(); st.position.set(...h[1]); st.rotation.x = 2.2; B.add(st); }; }   // pemukul dijinjing rendah (tidak menutupi wajah), sejak ep22
    if (hold === 'garuk') { o.garuk = true; o.R = 'reach'; o.hold = (B, h) => { const st = P.stick(); st.position.set(...h[1]); st.rotation.x = 1.75; B.add(st); }; }   // pemukul diarahkan ke depan, dipakai menggaruk
    if (hold === 'phone') o.R = 'phone';
    if (hold === 'rantang' && name !== 'gendu') { o.L = o.R = 'carry'; o.hold = (B, h) => { const r = P.rantang(); r.scale.setScalar(0.72); r.position.set(0, h[0][1] - 0.07, h[0][2] + 0.03); B.add(r); }; }
    if (hold === 'bakwan') { o.R = o.R || 'phone'; o.hold = (B, h) => { P.bakwan(B, h[1][0], h[1][1] + 0.07, h[1][2] + 0.04); }; }
    if (name === 'poci') { g = K.pocong({ expr: o.expr === 'grin' || o.expr === 'smile' || o.expr === 'sleep' || o.expr === 'memelas' ? o.expr : 'grin', look: a.look }); g.userData.s0 = a.scale ?? (a.pose === 'sit' ? 0.62 : 0.78); }
    else if (name === 'gendu') { g = K.gendu(hold === 'rantang' ? { hold: (G) => { const r = P.rantang(); r.position.set(0, 0.5, 0.42); G.add(r); } } : {}); g.userData.s0 = a.scale ?? 1; }
    else if (name in HANTU) { const e = ['smile', 'grin', 'shock', 'flat', 'sleep'].includes(o.expr) ? o.expr : 'smile';
      g = R.X[name]({ expr: e, look: a.look, headTurn: a.headTurn, headTilt: a.headTilt, arms: a.arms === 'up' ? 'up' : undefined, redEyes: a.redEyes, redGlow: a.redGlow }); g.userData.s0 = a.scale ?? HANTU[name]; }
    else g = K.person(name, o);
    // shade: true — tokoh jadi siluet gelap (bayangan); bagian yang menyala (MeshBasicMaterial, mis. glowEyes) tetap menyala
    if (a.shade) { const dark = new api.THREE.MeshStandardMaterial({ color: a.shade === true ? '#07070c' : a.shade, roughness: 1, metalness: 0 });
      g.traverse((m) => { if (m.isMesh && !(m.material && m.material.isMeshBasicMaterial)) m.material = dark; }); }
    // tan: '#warna' — kulit tokoh manusia jadi gosong/kecokelatan (opsi per shot, sejak ep21); baju & desain bawaan tidak berubah
    if (a.tan && SPEC[name]) { const sk = new api.THREE.Color(SPEC[name].skin), cache = new Map();
      g.traverse((m) => { if (!m.isMesh || !m.material || !m.material.color || m.material.map) return; const c = m.material.color;
        if (Math.abs(c.r - sk.r) + Math.abs(c.g - sk.g) + Math.abs(c.b - sk.b) > 0.04) return;
        if (!cache.has(m.material)) { const mm = m.material.clone(); mm.color = new api.THREE.Color(a.tan); cache.set(m.material, mm); } m.material = cache.get(m.material); }); }
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; }
      if (m.isLight) { if (a.glow) { m.intensity = a.glow[0]; m.distance = a.glow[1] ?? m.distance; } m.userData.i0 = m.intensity; } });   // glow: [intensitas, jangkauan] cahaya tokoh (Banas/Yaya)
    g.visible = false; api.scene.add(g); R.v.set(key, g); return g;
  }
  function propObj(p) { const key = JSON.stringify([p.id, p.lines, p.names, p.n, p.title, p.sub, p.post]); if (R.props.has(key)) return R.props.get(key); const { P, api } = R; let g;
    switch (p.type || p.id) {
      case 'rantang': g = P.rantang(); break; case 'rantang_open': g = new api.THREE.Group(); [['#d8392b', -0.15], ['#e6a229', 0], ['#2f7d5a', 0.15]].forEach(([c, z]) => { const r = P.rantang([c]); r.position.set(0, 0, z * 1.6); r.children.slice(-2).forEach((m) => (m.visible = false)); g.add(r); }); break;
      case 'gorengan': g = P.gorengan(p.n ?? 6); break; case 'bakwan': g = P.bakwan(); break; case 'book': g = P.bookClosed(); break; case 'book_open': g = P.bookOpen((p.names || []).map((t) => (typeof t === 'string' ? { t } : t)), p.title, p.sub); break;
      case 'coin': { const T = api.THREE; g = new T.Group(); const c = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 0.014, 28), new T.MeshStandardMaterial({ color: '#e8b830', metalness: 0.55, roughness: 0.32, emissive: '#6a4400', emissiveIntensity: 0.6 }));
        c.position.y = 0.008; g.add(c); break; }   // koin 500 tergeletak di tanah (sejak ep17)
      case 'phone': g = P.phone(); break; case 'stick': g = P.stick(); break; case 'sign': g = P.sign(p.lines || ['...'], p.post); break;
      default: g = new api.THREE.Group(); }
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); g.visible = false; api.scene.add(g); R.props.set(key, g); return g; }
  function update3d(api, f) {
    if (!R) init(api);
    for (const g of R.v.values()) g.visible = false; for (const g of R.props.values()) g.visible = false;
    const s = shotIdx(f), c = camOf(s, f); R.fill.position.set(c.pos[0], c.pos[1] + 0.35, c.pos[2]); R.fill.intensity = s.fill ?? 1.6;   // fill: intensitas lampu isi di kamera per shot (bawaan 1,6), sejak ep24
    for (const A of castAt(s, f)) { if (c.hide === A.name) continue; const g = variant(A.name, A.a);
      g.visible = true; g.position.set(...A.p); g.rotation.set(0, A.ry, 0); g.rotateX(A.lean); g.rotateZ(A.tilt);
      const s0 = (g.userData.s0 || 1) * (A.gk || 1); g.scale.set(s0, s0 * A.sq, s0);
      g.traverse((m) => { if (m.isLight && m.userData.i0 !== undefined) m.intensity = m.userData.i0 * Math.pow(A.gk || 1, 1.5) * (m.userData.torch ? torchAt(A.a.torch, f) : 1);
        else if (m.userData.torch) m.material.color.set(m.geometry.type === 'BoxGeometry' ? '#bfe3ff' : '#ffffff').multiplyScalar(0.06 + 0.94 * torchAt(A.a.torch, f)); });
      // garuk: { at, until, period, amp, base } — ayunan lengan kanan di poros bahu
      if (g.userData.armR) { const k = A.a.garuk === true ? {} : A.a.garuk || {}, on = f >= at(k.at ?? s.f0) && f < (k.until !== undefined ? at(k.until) : s.f1); g.userData.armR.rotation.x = (k.base ?? 0.12) + (on ? (k.amp ?? 0.13) * Math.sin(2 * PI * (f - at(k.at ?? s.f0)) / (k.period ?? 14)) : 0); } }
    for (const p of s.props || []) { const g = propObj(p); g.visible = true; g.position.set(...pos3(p.at)); g.rotation.set(0, p.ry ?? 0, 0);
      if (p.fall) { const t = M.easeIn(clamp((f - at(p.fall.at)) / 14)); const a2 = pos3(p.fall.from); g.position.set(lerp(a2[0], g.position.x, t), lerp(a2[1], g.position.y, t), lerp(a2[2], g.position.z, t)); g.rotation.x = t * 1.2; } }
  }
  // torch: true | { flicker: [cue…], off: cue } — cahaya HP; kedip = pola redup-terang ±18 frame per cue
  const FLK = [1, .15, .1, .7, 1, .2, .08, .08, .5, 1, 1, .3, .1, .4, .9, .2, .6, 1];
  const torchAt = (t, f) => { if (!t || t === true) return 1; if (t.off !== undefined && f >= at(t.off)) return 0.0; for (const c of t.flicker || []) { const d = f - at(c); if (d >= 0 && d < FLK.length) return FLK[d]; } return 1; };
  // debug hooks for check.mjs
  const enterEnd = (s, n) => { const A = s.castFull[n]; return A && A.enter ? at(A.enter.until ?? (at(A.enter.start ?? s.f0) + (A.enter.dur ?? 45))) : -1; };
  const exitStart = (s, n) => { const A = s.castFull[n]; return A && A.exit ? at(A.exit.start ?? s.f1 - (A.exit.dur ?? 45)) : 1e9; };
  const debug = { shots: SH, shotIdx, castAt, camOf, enterEnd, exitStart };
  return { shotAt: S.shotAt, camAt, dofAt, lightFor: S.lightFor, worldAt: S.worldAt, actorsAt, update3d, INK: 0, debug };
}
