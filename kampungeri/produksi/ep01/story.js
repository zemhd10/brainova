// Kampungeri ep01 "Kentongan Tiga Kali" — clay. Timing from cues.js (VO word starts; estimated until the VO exists).
import { build, card, M, q, lerp, clamp, LIGHTS } from './slib.js';
import { bigText } from './props2d.js';
import { makeCast } from './cast.js';
import { makeProps } from './props_clay.js';
import { CUE, TOTAL } from './cues.js';
export { TOTAL };
export const INK = 0;
const C = CUE, R = (f, a, b) => clamp((f - a) / Math.max(1, b - a)), PI = Math.PI;
LIGHTS.kgNight = { sky: '#9aa6d8', ground: '#5a4030', hemi: 1.25, sun: '#c8d4ff', sunI: 0.8, az: 120, el: 55, fog: '#1b2244', fogNear: 18, fogFar: 95, skyTop: '#070b22', skyHor: '#2a3463', stars: 1, sat: 1.15, vig: 0.3, gain: '#fff4e8' };
LIGHTS.kgDark = { ...LIGHTS.kgNight, hemi: 0.55, sunI: 0.35, vig: 0.45, gain: '#e8eaff' };
const BALE = 0.49, BIMO = [-2.36, BALE, -5.0], WIRYO = [-2.36, BALE, -4.1], KENT = [-2.15, 1.3, -6.12];
const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);      // rotation.y so local +z looks at (tx,tz)
const hop = (f, f0, per, n, from, to, h = 0.35) => { const k = Math.floor((f - f0) / per), t = ((f - f0) % per) / per;
  if (f < f0) return { p: from, sq: 1 }; if (k >= n) return { p: to, sq: 1 };
  const a = lerp(0, 1, k / n), b = (k + 1) / n, u = lerp(a, b, M.smooth(t)); const p = from.map((v, i) => lerp(v, to[i], u));
  p[1] += h * Math.sin(PI * t); return { p, sq: t < 0.12 || t > 0.88 ? 0.9 : 1.06 }; };

const shots = [
  // 1 CU kentongan swinging under the bulb
  { f0: 0, light: 'kgNight', dof: { cinf: 12 }, fadeIn: 8, cam: [{ u: 0, pos: [-1.05, 1.38, -5.45], look: [-2.15, 1.3, -6.12], fov: 38 }, { u: 1, pos: [-1.2, 1.36, -5.55], look: [-2.15, 1.3, -6.12], fov: 37 }],
    world: (lf) => ({ kSwing: 0.08 * Math.sin(lf * 0.12) }), show: { bimo: 'phone', wiryo: 'sit' } },
  // 2 pull back to the whole pos ronda, moon over the roofs
  { f0: C.s2, light: 'kgNight', cam: [{ u: 0, pos: [2.05, 1.9, -2.95], look: [-2.6, 1.5, -5.05], fov: 42 }, { u: 1, pos: [1.75, 1.82, -3.1], look: [-2.6, 1.5, -5.05], fov: 41 }],
    show: { bimo: 'phone', wiryo: 'sit' } },
  // 3 the rule board on the post
  { f0: C.s3, light: 'kgNight', dof: { cinf: 10 }, cam: [{ u: 0, pos: [-0.35, 1.58, -3.8], look: [-2.08, 1.55, -3.78], fov: 40 }, { u: 1, pos: [-0.5, 1.57, -3.8], look: [-2.08, 1.55, -3.78], fov: 39 }],
    show: { bimo: 'phone', wiryo: 'sit', sign: 1 } },
  // 4 Bimo alone on the bale, bored with his phone
  { f0: C.s4, light: 'kgNight', dof: { cinf: 6 }, cam: [{ u: 0, pos: [0.6, 1.25, -4.4], look: [-2.36, 1.0, -5.0], fov: 40 }, { u: 1, pos: [0.3, 1.22, -4.6], look: [-2.36, 1.02, -5.0], fov: 38 }],
    show: { bimo: 'phone', sign: 1 } },
  // 5 Pak Wiryo hurrying home down the alley, holding his belly
  { f0: C.s5, light: 'kgNight', cam: [{ u: 0, pos: [0.4, 1.35, -1.6], look: [0, 1.0, -9], fov: 40 }, { u: 1, pos: [0.35, 1.33, -2.0], look: [0, 1.0, -9.5], fov: 38 }],
    show: { bimo: 'phone', sign: 1, wiryo: 'walk' } },
  // 6 Bimo puts the phone down and stares at the kentongan; push in
  { f0: C.s6, light: 'kgNight', dof: { cinf: 9 }, cam: [{ u: 0, pos: [-1.25, 1.22, -4.65], look: [-2.36, 1.14, -5.0], fov: 40 }, { u: 0.68, pos: [-1.3, 1.22, -4.7], look: [-2.36, 1.14, -5.02], fov: 39 }, { u: 1, pos: [-1.3, 1.26, -5.25], look: [-2.15, 1.3, -6.1], fov: 37 }],
    show: { bimo: 'stare', sign: 1 } },
  // 7 three strikes
  { f0: C.tok1 - 10, light: 'kgNight', dof: { cinf: 6 }, cam: [{ u: 0, pos: [-0.95, 1.28, -7.25], look: [-1.98, 1.12, -5.8], fov: 40 }, { u: 1, pos: [-1.05, 1.27, -7.15], look: [-1.98, 1.13, -5.8], fov: 38 }],
    world: (lf, f) => ({ kSwing: [C.tok1, C.tok2, C.tok3].reduce((s, h) => s + (f >= h ? 0.4 * Math.exp(-(f - h) * 0.1) * Math.sin((f - h) * 0.45) : 0), 0) }), show: { bimo: 'hit', sign: 1 } },
  // 8 silence: Bimo waits
  { f0: C.s8, light: 'kgNight', dof: { cinf: 10 }, cam: [{ u: 0, pos: [-1.05, 1.16, -6.85], look: [-1.92, 1.08, -5.55], fov: 38 }, { u: 1, pos: [-1.12, 1.15, -6.75], look: [-1.92, 1.08, -5.55], fov: 36 }],
    show: { bimo: 'hitWait', sign: 1 } },
  // 9 the alley lamps go out one by one, far to near
  { f0: C.s9, light: 'kgNight', cam: [{ u: 0, pos: [0.5, 1.55, -3.0], look: [-0.2, 1.5, -30], fov: 42 }, { u: 1, pos: [0.45, 1.5, -3.3], look: [-0.2, 1.45, -30], fov: 40 }],
    world: (lf, f) => ({ lampOff: 5 * R(f, C.s9 + 10, C.s10 - 12) + (f > C.s10 - 12 ? 0.6 : 0) }), lightMod: (lf) => (lf > 40 ? { hemi: lerp(1.25, 0.6, R(lf, 40, 140)) } : {}), show: { sign: 1 } },
  // 10 out of the dark: something hops, something floats, something huge
  { f0: C.s10, light: 'kgDark', lightMod: () => ({ hemi: 0.4 }), dof: { focus: 9, cinf: 3 }, cam: [{ u: 0, pos: [-1.2, 1.25, -5.0], look: [-0.4, 1.2, -16], fov: 40 }, { u: 1, pos: [-1.2, 1.22, -5.4], look: [-0.4, 1.25, -16], fov: 38 }],
    world: () => ({ lampOff: 5.6 }), show: { sign: 1, ghostsIn: 1 } },
  // 11 they stop in front of Bimo and put down a rantang
  { f0: C.s11, light: 'kgDark', cam: [{ u: 0, pos: [-3.1, 1.5, -5.6], look: [-0.95, 1.0, -5.2], fov: 50 }, { u: 1, pos: [-3.1, 1.47, -5.5], look: [-0.95, 1.02, -5.2], fov: 48 }],
    world: () => ({ lampOff: 5.6 }), show: { bimo: 'freeze', sign: 1, ghosts: 'front', rantang: 'carry' } },
  // 12 Bimo's POV: face after face, all smiling
  { f0: C.s12, light: 'kgDark', dof: { cinf: 8 }, cam: [{ u: 0, pos: [-2.1, 0.88, -4.0], look: [-1.25, 0.83, -4.0], fov: 40 }, { u: 1, pos: [-1.98, 0.88, -4.0], look: [-1.25, 0.83, -4.0], fov: 38 }], world: () => ({ lampOff: 5.6 }), show: { sign: 1, ghosts: 'front', rantang: 'bale' } },
  { f0: C.kunti, light: 'kgDark', dof: { cinf: 8 }, cam: [{ u: 0, pos: [-2.1, 1.52, -4.7], look: [-1.2, 1.5, -4.7], fov: 40 }, { u: 1, pos: [-1.98, 1.52, -4.7], look: [-1.2, 1.5, -4.7], fov: 38 }], world: () => ({ lampOff: 5.6 }), show: { sign: 1, ghosts: 'front', rantang: 'bale' } },
  { f0: C.tuyul, light: 'kgDark', dof: { cinf: 8 }, cam: [{ u: 0, pos: [-2.4, 1.02, -5.4], look: [-1.25, 0.98, -5.4], fov: 48 }, { u: 1, pos: [-2.3, 1.02, -5.4], look: [-1.25, 0.98, -5.4], fov: 46 }], world: () => ({ lampOff: 5.6 }), show: { sign: 1, ghosts: 'front', rantang: 'bale' } },
  { f0: C.gend, light: 'kgDark', dof: { cinf: 8 }, cam: [{ u: 0, pos: [-1.95, 1.42, -6.0], look: [-0.8, 1.45, -6.2], fov: 46 }, { u: 1, pos: [-1.83, 1.42, -6.0], look: [-0.8, 1.45, -6.2], fov: 44 }], world: () => ({ lampOff: 5.6 }), show: { sign: 1, ghosts: 'front', rantang: 'bale' } },
  { f0: C.senyum, light: 'kgDark', cam: [{ u: 0, pos: [-3.15, 1.72, -5.75], look: [-0.95, 0.95, -4.95], fov: 52 }, { u: 1, pos: [-3.15, 1.7, -5.7], look: [-0.95, 0.97, -4.95], fov: 50 }], world: () => ({ lampOff: 5.6 }), show: { bimo: 'freeze', sign: 1, ghosts: 'front', rantang: 'bale' } },
  // 13 arisan hantu: everyone around the bale, rantang open, steam
  { f0: C.s13, light: 'kgDark', lightMod: () => ({ hemi: 0.75 }), creep: 0, cam: [{ u: 0, pos: [1.0, 2.25, -4.15], look: [-2.6, 1.08, -5.05], fov: 46 }, { u: 1, pos: [0.85, 2.2, -4.2], look: [-2.6, 1.1, -5.05], fov: 45 }],
    world: () => ({ lampOff: 5.6 }), show: { bimo: 'freeze', sign: 1, ghosts: 'circle', rantang: 'open' } },
  // 14 Kunti holds out the arisan book ... insert: last line BIMO
  { f0: C.s14, light: 'kgDark', lightMod: () => ({ hemi: 0.75 }), dof: { cinf: 7 }, cam: [{ u: 0, pos: [-1.05, 1.32, -4.35], look: [-2.65, 1.25, -4.85], fov: 40 }, { u: 1, pos: [-1.15, 1.31, -4.4], look: [-2.65, 1.25, -4.85], fov: 38 }],
    world: () => ({ lampOff: 5.6 }), show: { bimo: 'freeze', sign: 1, ghosts: 'circleBook', rantang: 'open' } },
  { f0: C.halaman, light: 'kgDark', lightMod: () => ({ hemi: 0.9 }), dof: { cinf: 6 }, cam: [{ u: 0, pos: [-2.02, 1.06, -4.82], look: [-2.52, 0.5, -4.84], fov: 38 }, { u: 1, pos: [-2.08, 1.0, -4.84], look: [-2.52, 0.5, -4.86], fov: 36 }],
    world: () => ({ lampOff: 5.6 }), show: { book: 1 } },
  // 15 Bimo goes pale, the phone slips
  { f0: C.s15, light: 'kgDark', lightMod: () => ({ hemi: 0.8 }), dof: { cinf: 10 }, cam: [{ u: 0, pos: [-1.15, 1.2, -5.0], look: [-2.36, 1.12, -5.0], fov: 38 }, { u: 1, pos: [-1.3, 1.19, -5.0], look: [-2.36, 1.12, -5.0], fov: 36 }],
    world: () => ({ lampOff: 5.6 }), show: { bimo: 'pale', sign: 1, ghosts: 'circleBook', rantang: 'open', phoneFall: 1 } },
  // 16 every ghost turns to the camera and smiles; the bulb flickers
  { f0: C.s16, light: 'kgDark', lightMod: () => ({ hemi: 0.8 }), fadeOut: 16, creep: 0, cam: [{ u: 0, pos: [1.25, 1.48, -4.85], look: [-2.55, 1.1, -5.1], fov: 45 }, { u: 1, pos: [1.1, 1.47, -4.88], look: [-2.55, 1.11, -5.1], fov: 44 }],
    world: (lf, f) => ({ lampOff: 5.6, hut: f > C.follow + 12 && f < C.follow + 18 ? 0.15 : 1 }), show: { bimo: 'pale', sign: 1, ghosts: 'circleTurn', rantang: 'open' } },
];
const S = build(TOTAL, shots, { world: () => ({ hut: 1.4 }) });
export const { shotAt, camAt, dofAt, lightFor, worldAt } = S;

// ---------- 2D overlays (onomatopoeia / steam) ----------
const pop = (key, text, col, size, a, x, y, z, s) => a > 0.01 ? card(key + q(a, 2), (g, dw) => bigText(g, dw, text, col, size), x, y, z, s * a, { asp: 1, fog: false }) : null;
export function actorsAt(f) {
  const out = [];
  [C.tok1, C.tok2, C.tok3].forEach((h, i) => { if (f >= h && f < h + 12) out.push(pop('tok' + i, 'TOK!', '#ffe81a', 240, M.back(R(f, h, h + 4)), -2.0 + i * 0.05, 1.62 + i * 0.07, -6.25, 0.2)); });
  const sh = S.shotAt(f).s;
  if ((sh.show || {}).rantang === 'open') for (let i = 0; i < 3; i++) { const t = ((f / 40) + i / 3) % 1;
    out.push(card('st' + i + q(t, 2), (g, dw) => { g.strokeStyle = `rgba(255,255,255,${0.55 * Math.sin(t * PI)})`; g.lineWidth = 28; g.lineCap = 'round'; g.beginPath();
      for (let y = 950; y > 200; y -= 30) { const x = dw / 2 + Math.sin(y * 0.012 + i * 2) * 80; y === 950 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }, -2.85 + (i - 1) * 0.08, 0.85 + t * 0.15, -4.65, 0.22, { asp: 0.6, fog: false })); }
  return out.filter(Boolean);
}

// ---------- clay cast & props ----------
let A = null;
function init(api) {
  const K = makeCast(api); const P = makeProps(api, K); const { THREE } = api; const v = {};
  const add = (k, g) => { g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); g.visible = false; api.scene.add(g); v[k] = g; return g; };
  const stickIn = (B, hands) => { const s = P.stick(); s.position.set(...hands[1]); s.rotation.x = 1.1; B.add(s); };
  add('bimo_phone', K.person('bimo', { pose: 'sit', expr: 'flat', L: 'lap', R: 'phone', look: [0.2, -0.8] }));
  add('bimo_stare', K.person('bimo', { pose: 'sit', expr: 'smile', L: 'lap', R: 'lap', look: [-0.9, 0.2], headTurn: -0.55 }));
  add('bimo_hit', K.person('bimo', { expr: 'grin', L: 'hang', R: 'hit', hold: stickIn }));
  add('bimo_hitWait', K.person('bimo', { expr: 'smile', L: 'hang', R: 'hit', hold: stickIn, look: [0.6, 0] }));
  add('bimo_freeze', K.person('bimo', { pose: 'sit', expr: 'shock', L: 'lap', R: 'phone' }));
  add('bimo_pale', K.person('bimo', { pose: 'sit', expr: 'shock', L: 'lap', R: 'lap', look: [0, -0.2] }));
  add('wiryo_sit', K.person('wiryo', { pose: 'sit', expr: 'smile', L: 'lap', R: 'lap' }));
  add('wiryo_walk', K.person('wiryo', { expr: 'flat', arms: 'belly' }));
  add('poci', (() => { const p = K.pocong({ expr: 'grin' }); p.scale.setScalar(0.78); return p; })());
  add('kunti', K.person('kunti', { arms: 'reach', expr: 'smile' }));
  add('kunti_book', K.person('kunti', { arms: 'book', expr: 'smile', hold: (B, h) => { const b = P.bookClosed(); b.position.set(0, h[0][1] + 0.03, h[0][2] + 0.02); b.rotation.x = -0.25; B.add(b); } }));
  add('ucil', K.person('ucil', { L: 'carry', R: 'carry', expr: 'grin', hold: (B, h) => { const g = P.gorengan(); g.position.set(0, h[0][1] + 0.04, h[0][2] + 0.02); B.add(g); } }));
  add('gendu', K.gendu({ hold: (G, h) => { const r = P.rantang(); r.position.set(0, 0.5, 0.42); r.name = 'held'; G.add(r); } }));
  add('gendu_free', K.gendu());
  const rt = add('rantang', P.rantang()); const ro = add('rantang_open', (() => { const g = new THREE.Group(); [['#d8392b', -0.15], ['#e6a229', 0], ['#2f7d5a', 0.15]].forEach(([c, z]) => {
      const r = P.rantang([c]); r.position.set(0, 0, z * 1.6); r.children.slice(-2).forEach((m) => (m.visible = false)); g.add(r); }); return g; })());
  add('gorengan', P.gorengan());
  const sg = add('sign', P.sign(['LEWAT JAM 12', 'JANGAN PUKUL 3X'])); sg.position.set(-2.08, 1.55, -3.78); sg.rotation.y = PI / 2;
  const bk = add('book', P.bookOpen([{ t: 'Poci' }, { t: 'Kunti' }, { t: 'Gendu' }, { t: 'Ucil' }, { t: 'BIMO', big: true }])); bk.position.set(-2.52, BALE, -4.74); bk.rotation.y = PI / 2;
  add('phone', P.phone());
  const fill = new THREE.PointLight('#ffe6c8', 1.6, 5, 1.2); api.scene.add(fill); v.__fill = fill;
  A = v;
}
const put = (g, p, ry = 0, s) => { g.visible = true; g.position.set(p[0], p[1], p[2]); g.rotation.set(0, ry, 0); g.scale.setScalar(s || g.userData.s0 || 1); };
export function update3d(api, f) {
  if (!A) init(api);
  Object.entries(A).forEach(([k, g]) => { if (k !== '__fill') g.visible = false; });
  { const c = S.camAt(f); A.__fill.position.set(c.pos[0], c.pos[1] + 0.35, c.pos[2]); }
  const sh = S.shotAt(f).s, lf = f - sh.f0, show = sh.show || {}, faceX = PI / 2;
  if (show.sign) A.sign.visible = true;
  if (show.bimo) { const k = 'bimo_' + show.bimo;
    if (show.bimo === 'hit' || show.bimo === 'hitWait') { const g = A[k]; const ry = face(-1.9, -5.55, KENT[0], KENT[2]);
      const lean = show.bimo === 'hit' ? [C.tok1, C.tok2, C.tok3].reduce((s, h) => Math.max(s, f >= h - 4 && f < h + 6 ? Math.sin(R(f, h - 4, h + 6) * PI) : 0), 0) : 0;
      put(g, [-1.9, 0, -5.55], ry); g.rotation.x = 0.12 * lean; }
    else put(A[k], BIMO, faceX); }
  if (show.wiryo === 'sit') put(A.wiryo_sit, WIRYO, faceX);
  if (show.wiryo === 'walk') { const d = lf / 30 * 0.9; const g = A.wiryo_walk; put(g, [0.15, 0.025 * Math.abs(Math.sin(lf * 0.45)), -4.2 - d], PI); g.rotation.z = 0.06 * Math.sin(lf * 0.225); }
  const GH = { poci: [-1.25, 0, -4.0], kunti: [-1.2, 0, -4.7], ucil: [-1.25, 0, -5.4], gendu: [-0.8, 0, -6.2] };
  const toBimo = (p) => -PI / 2;   // the row faces the bale straight on
  if (show.ghostsIn) { // silhouettes arriving from the dark end of the alley, one after the other
    const h = hop(f, C.s10, 14, 5, [-0.2, 0, -14.5], [-0.35, 0, -10.5], 0.3); put(A.poci, h.p, 0, 0.78); A.poci.scale.y = 0.78 * h.sq;
    if (f >= C.melayang - 6) { const t = R(f, C.melayang - 6, C.besar); put(A.kunti, [lerp(-1.3, -1.0, t), 0.12 + 0.05 * Math.sin(f * 0.15), lerp(-15.5, -11.5, t)], 0); }
    if (f >= C.besar - 4) { const t = R(f, C.besar - 4, C.s11); put(A.gendu_free, [0.35, 0.02 * Math.abs(Math.sin(f * 0.2)), lerp(-16, -12, M.easeOut(t))], 0, 1.25); } }
  if (show.ghosts === 'front' || show.ghosts === 'turn') {
    const arrive = show.ghosts === 'front' && sh.f0 === C.s11 ? M.easeOut(R(lf, 0, 40)) : 1;
    for (const [k, p] of Object.entries(GH)) { const kk = k === 'gendu' && show.rantang !== 'carry' ? 'gendu_free' : k; const g = A[kk];
      const pp = [p[0] + (1 - arrive) * 0.0, p[1] + (k === 'kunti' ? 0.12 + 0.04 * Math.sin(f * 0.12) : 0), p[2] - (1 - arrive) * 2.2];
      let ry = toBimo(p); if (show.ghosts === 'turn') ry = lerp(ry, face(p[0], p[2], 1.7, -4.6), M.smooth(R(lf, 6, 30)));
      put(g, pp, ry, k === 'poci' ? 0.78 : undefined); }
    if (show.rantang === 'carry') { const t = R(f, C.rantang, C.rantang + 24); if (t > 0.6) { A.gendu.visible = false; A.gendu_free.visible = true; put(A.gendu_free, GH.gendu, toBimo(GH.gendu)); put(A.rantang, [-2.05 + 0.0, BALE, -5.55], 0); } } }
  if (show.rantang === 'bale') put(A.rantang, [-2.15, BALE, -5.55], 0);
  if (show.ghosts && show.ghosts.startsWith('circle')) {   // arisan circle around the bale; Bimo stays in the middle
    const cam = S.camAt(f), turn = show.ghosts === 'circleTurn' ? M.smooth(R(lf, 6, 30)) : 0;
    const look = (p, c) => lerp(face(p[0], p[2], c[0], c[1]), face(p[0], p[2], cam.pos[0], cam.pos[2]), turn);
    const cen = [-2.75, -4.95];
    const pp = [-2.72, BALE, -4.1], up = [-2.78, BALE, -5.85], gp = [-1.45, 0, -6.95];
    put(A.poci, pp, look(pp, cen), 0.62); put(A.ucil, up, look(up, cen), 0.85); put(A.gendu_free, gp, look(gp, cen));
    put(A.gorengan, [-3.0, BALE, -5.4], 0);
    const kb = show.ghosts === 'circleBook'; const kp = kb ? [-2.95, 0.28 + 0.03 * Math.sin(f * 0.12), -4.6] : [-3.25, 0.25 + 0.04 * Math.sin(f * 0.12), -4.95];
    put(kb ? A.kunti_book : A.kunti, kp, kb ? face(kp[0], kp[2], BIMO[0], BIMO[2]) : look(kp, [BIMO[0], BIMO[2]])); }
  if (show.rantang === 'open') put(A.rantang_open, [-2.85, BALE, -4.65], 0);
  if (show.book) { A.book.visible = true; put(A.rantang_open, [-2.85, BALE, -4.1], 0); }
  if (show.phoneFall) { const t = M.easeIn(R(lf, 6, 20)); put(A.phone, [lerp(-2.14, -2.08, t), lerp(0.66, BALE + 0.01, t), -4.88], 0); A.phone.rotation.x = t * 1.2; }
}
