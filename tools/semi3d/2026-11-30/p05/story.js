// Danau Natron (52.26 s, 1568 f)
import { build, ch, card, sec, ramp, M, q, lerp, clamp } from './slib.js';
import { bigText, mark } from './props2d.js';
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const TOTAL = 1568, T = (t) => sec(t);
const pop = (f, t0, d = 10) => q(M.back(ramp(f, T(t0), T(t0) + d)), 2);
// ---------- 2D drawings ----------
function bird(g, dw, mode = 'stone', k = 0) {
  const stone = mode === 'stone';
  const back = stone ? '#8f8a84' : '#3a7fc9', chest = stone ? '#a9a39b' : '#f0a24a', head = stone ? '#9c968f' : '#4a9a8a';
  g.save(); g.translate(dw / 2, 520);
  // tail
  g.beginPath(); g.moveTo(-60, 60); g.lineTo(-220, 230); g.lineTo(-170, 250); g.lineTo(-30, 110); g.closePath(); fillStroke(g, shade(back, -0.15), 7);
  // body
  ell(g, 0, 60, 150, 110, -0.5); fillStroke(g, rg(g, -30, 20, 10, 170, [[0, shade(chest, 0.3)], [0.6, chest], [1, shade(chest, -0.25)]], -60, -20), 8);
  g.beginPath(); g.ellipse(-40, 40, 120, 80, -0.6, Math.PI * 0.9, Math.PI * 2.1); g.closePath(); fillStroke(g, lg(g, -150, 0, 60, 0, [[0, shade(back, -0.2)], [1, shade(back, 0.2)]]), 7);
  // head + beak + eye
  ell(g, 95, -95, 82, 78); fillStroke(g, rg(g, 95, -95, 5, 90, [[0, shade(head, 0.35)], [1, head]], 70, -120), 8);
  g.beginPath(); g.moveTo(165, -110); g.lineTo(250, -80); g.lineTo(165, -70); g.closePath(); fillStroke(g, stone ? '#7a756f' : '#e8c040', 6);
  if (stone) { g.strokeStyle = OL; g.lineWidth = 7; g.beginPath(); g.arc(115, -105, 16, 0.2, Math.PI - 0.2); g.stroke(); }
  else { ell(g, 115, -105, 17, 19); g.fillStyle = '#1a1210'; g.fill(); ell(g, 109, -112, 6, 6); g.fillStyle = '#fff'; g.fill(); }
  // legs
  g.strokeStyle = stone ? '#6f6a64' : '#c07a3a'; g.lineWidth = 14; for (const x of [-10, 50]) { g.beginPath(); g.moveTo(x, 150); g.lineTo(x + 6, 260); g.stroke(); g.beginPath(); g.moveTo(x - 30, 265); g.lineTo(x + 40, 265); g.stroke(); }
  if (stone) { g.strokeStyle = 'rgba(60,55,50,.6)'; g.lineWidth = 4; for (const [x, y] of [[-60, 20], [30, 90], [80, -60], [-110, 120]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 25, y + 18); g.lineTo(x + 18, y + 40); g.stroke(); } }
  if (k > 0) { g.globalAlpha = k; g.fillStyle = '#f7f3ec'; for (let i = 0; i < 40; i++) { const a = i * 2.4, r = 40 + (i * 37) % 120; ell(g, Math.cos(a) * r * 1.1, 20 + Math.sin(a) * r * 0.7, 26 + (i % 5) * 6, 18 + (i % 4) * 5); g.fill(); } g.globalAlpha = 1; }
  g.restore();
}
function bat(g, dw) { g.save(); g.translate(dw / 2, 500); g.fillStyle = '#8f8a84'; g.strokeStyle = OL; g.lineWidth = 8;
  g.beginPath(); g.moveTo(0, -60); for (const s of [-1, 1]) { g.moveTo(0, -40); g.quadraticCurveTo(s * 160, -160, s * 300, -60); g.lineTo(s * 240, 10); g.lineTo(s * 190, -20); g.lineTo(s * 130, 40); g.lineTo(s * 80, 0); g.lineTo(0, 60); } g.fill(); g.stroke();
  ell(g, 0, -40, 60, 70); fillStroke(g, '#9c968f', 8); g.beginPath(); g.moveTo(-40, -95); g.lineTo(-30, -150); g.lineTo(-10, -100); g.moveTo(40, -95); g.lineTo(30, -150); g.lineTo(10, -100); fillStroke(g, '#9c968f', 6); g.restore(); }
function flamingo(g, x, y, s, ph, chick = false) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (chick) { ell(g, 0, -40, 40, 32); fillStroke(g, '#b8b4ae', 4); ell(g, 28, -78, 20, 20); fillStroke(g, '#c4c0ba', 4); g.strokeStyle = '#333'; g.lineWidth = 5; g.beginPath(); g.moveTo(-6, -10); g.lineTo(-6, 20); g.moveTo(8, -10); g.lineTo(8, 20); g.stroke(); g.restore(); return; }
  g.strokeStyle = '#d9607a'; g.lineWidth = 6; g.beginPath(); g.moveTo(-6, -40); g.lineTo(-10, 40); g.moveTo(6, -40); g.lineTo(12 + Math.sin(ph) * 6, 40); g.stroke();
  ell(g, 0, -60, 46, 28, 0.1); fillStroke(g, '#f28aa0', 4); g.strokeStyle = OL; g.lineWidth = 13; g.beginPath(); g.moveTo(30, -68); g.bezierCurveTo(70, -90, 20, -130, 40, -170); g.stroke();
  g.strokeStyle = '#f59ab0'; g.lineWidth = 8; g.stroke(); ell(g, 44, -176, 13, 11); fillStroke(g, '#f59ab0', 3); g.beginPath(); g.moveTo(54, -178); g.lineTo(70, -160); g.lineTo(52, -168); fillStroke(g, '#222', 2); g.restore();
}
function flock(g, dw, seed = 1, n = 40, ph = 0, chick = false) { let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const L = []; for (let i = 0; i < n; i++) L.push([40 + r() * (dw - 80), 560 + r() * 380, 0.55 + r() * 0.45, r() * 6]); L.sort((a, b) => a[1] - b[1]);
  L.forEach(([x, y, sc, p], i) => flamingo(g, x, y, sc * (0.6 + (y - 560) / 700), ph + p, chick && i % 9 === 4)); }
function phScale(g, dw, v) { const x0 = 40, x1 = dw - 40, y = 520; const cols = ['#d0302a', '#e05a2a', '#f08a2a', '#f2b82a', '#e8d83a', '#a8d43a', '#5ac04a', '#3aa86a', '#2a9a9a', '#2a7ac0', '#3a5ac8', '#5a4ac0', '#7a3ab0', '#8a2a9a', '#6a1a7a'];
  g.beginPath(); g.roundRect(x0 - 20, 360, x1 - x0 + 40, 300, 30); fillStroke(g, '#ffffff', 8);
  for (let i = 0; i < 14; i++) { g.fillStyle = cols[i]; g.fillRect(x0 + (x1 - x0) * i / 14, y - 50, (x1 - x0) / 14 + 1, 100); }
  g.strokeStyle = OL; g.lineWidth = 6; g.strokeRect(x0, y - 50, x1 - x0, 100); g.fillStyle = '#222'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center';
  for (const t of [0, 7, 14]) g.fillText(String(t), x0 + (x1 - x0) * t / 14, y + 92); g.font = 'bold 60px sans-serif'; g.fillText('pH', dw / 2, 420);
  const ax = x0 + (x1 - x0) * v / 14; g.beginPath(); g.moveTo(ax, y - 60); g.lineTo(ax - 30, y - 130); g.lineTo(ax + 30, y - 130); g.closePath(); fillStroke(g, '#222', 4);
  g.font = 'bold 64px sans-serif'; g.fillStyle = '#5a4ac0'; g.fillText((Math.round(v * 2) / 2).toString().replace('.', ','), ax, y - 150); }
function thermo(g, dw, v) { const cx = dw / 2; g.beginPath(); g.roundRect(cx - 60, 80, 120, 720, 60); fillStroke(g, '#ffffff', 8); ell(g, cx, 830, 110, 110); fillStroke(g, '#e0362f', 8);
  const top = 760 - 640 * v / 80; g.fillStyle = '#e0362f'; g.fillRect(cx - 30, top, 60, 790 - top);
  g.strokeStyle = OL; g.lineWidth = 4; for (let t = 0; t <= 80; t += 10) { const y = 760 - 640 * t / 80; g.beginPath(); g.moveTo(cx + 60, y); g.lineTo(cx + 90, y); g.stroke(); }
  g.fillStyle = '#222'; g.font = 'bold 70px sans-serif'; g.textAlign = 'left'; g.lineWidth = 10; g.strokeStyle = '#fff'; const txt = Math.round(v) + '°C'; g.strokeText(txt, cx + 100, top + 25); g.fillText(txt, cx + 100, top + 25); }
function mummy(g, dw) { g.save(); g.translate(dw / 2, 0);
  g.beginPath(); g.roundRect(-150, 100, 300, 860, 140); fillStroke(g, lg(g, -150, 0, 150, 0, [[0, '#c9a24a'], [0.5, '#e8c45a'], [1, '#b08a3a']]), 8);
  g.beginPath(); g.roundRect(-115, 150, 230, 780, 110); fillStroke(g, '#ece4cf', 6);
  g.strokeStyle = '#c8bca2'; g.lineWidth = 6; for (let y = 200; y < 920; y += 34) { g.beginPath(); g.moveTo(-110, y); g.lineTo(110, y + 16); g.stroke(); }
  ell(g, -40, 290, 18, 10); g.fillStyle = '#2a2020'; g.fill(); ell(g, 40, 290, 18, 10); g.fill(); g.restore(); }
function mapAfrica(g, dw, k) { g.beginPath(); g.roundRect(20, 60, dw - 40, 880, 30); fillStroke(g, '#8fc3dc', 8);
  g.save(); g.beginPath(); g.roundRect(28, 68, dw - 56, 864, 24); g.clip();
  g.beginPath(); g.moveTo(30, 60); g.lineTo(dw * 0.75, 60); g.quadraticCurveTo(dw * 0.95, 200, dw * 0.78, 420); g.quadraticCurveTo(dw * 0.66, 620, dw * 0.6, 940); g.lineTo(30, 940); g.closePath(); fillStroke(g, '#d9c08a', 6);
  g.beginPath(); g.moveTo(dw * 0.25, 380); g.lineTo(dw * 0.66, 360); g.lineTo(dw * 0.72, 520); g.lineTo(dw * 0.6, 640); g.lineTo(dw * 0.24, 620); g.closePath(); fillStroke(g, '#e8a65a', 5);
  ell(g, dw * 0.36, 450, 50, 60); g.fillStyle = '#7aa8c8'; g.fill();
  g.fillStyle = '#4a3a28'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.fillText('TANZANIA', dw * 0.47, 560); g.font = 'bold 30px sans-serif'; g.fillText('AFRIKA TIMUR', dw * 0.35, 200);
  if (k > 0) { const px = dw * 0.52, py = 395; g.save(); g.translate(px, py); g.scale(k, k); ell(g, 0, -40, 30, 30); fillStroke(g, '#d0302a', 5); g.beginPath(); g.moveTo(-20, -25); g.lineTo(0, 10); g.lineTo(20, -25); fillStroke(g, '#d0302a', 5); ell(g, 0, -42, 10, 10); g.fillStyle = '#fff'; g.fill(); g.restore();
    g.fillStyle = '#d0302a'; g.font = 'bold 36px sans-serif'; g.fillText('DANAU NATRON', px + 20, py - 90); }
  g.restore(); }
function crystals(g, dw) { for (let i = 0; i < 9; i++) { const x = 120 + (i % 3) * 180 + (i * 37) % 50, y = 820 - Math.floor(i / 3) * 150, h = 140 + (i * 53) % 120;
  g.beginPath(); g.moveTo(x - 40, y); g.lineTo(x - 30, y - h); g.lineTo(x, y - h - 50); g.lineTo(x + 30, y - h); g.lineTo(x + 40, y); g.closePath(); fillStroke(g, lg(g, x - 40, 0, x + 40, 0, [[0, '#ffffff'], [1, '#d8e4ee']]), 6); } }
function hand(g, dw) { ball(g, dw / 2, 500, 200, '#ffffff'); ball(g, dw / 2 - 170, 640, 80, '#ffffff'); g.strokeStyle = '#d0d0d8'; g.lineWidth = 8; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(dw / 2 + i * 70, 330); g.lineTo(dw / 2 + i * 70, 420); g.stroke(); } }
// ---------- helpers ----------
const PERCH = [0.05, 0.835, 1.2];
const birdCard = (mode, k, o = {}) => card('bird' + mode + k, (g, dw) => bird(g, dw, mode, k), PERCH[0], PERCH[1], PERCH[2], 0.32, { asp: 1, alpha: o.alpha, shadow: true });
const insert = (key, draw, asp = 0.62, z = -6) => card(key, draw, 0, 1.15, z, 0.2, { asp });
const insCam = (z = -6, d0 = 0.78, d1 = 0.68) => [{ u: 0, pos: [0.01, 1.37, z + d0], look: [0, 1.37, z], fov: 40 }, { u: 1, pos: [-0.01, 1.38, z + d1], look: [0, 1.38, z], fov: 40 }];
const flocks = (f, near = true) => [card('fl1' + (Math.floor(f / 4) % 3), (g, dw) => flock(g, dw, 3, 46, Math.floor(f / 4)), -6, -0.6, -18, 3.2, { asp: 2.6, fog: true }),
  card('fl2' + (Math.floor(f / 4) % 3), (g, dw) => flock(g, dw, 9, 50, Math.floor(f / 4) + 1), 9, -0.9, -34, 5.0, { asp: 2.6 }),
  near ? card('fl3' + (Math.floor(f / 4) % 3), (g, dw) => flock(g, dw, 17, 26, Math.floor(f / 4) + 2, true), 1.5, -0.25, -7, 1.6, { asp: 2.6 }) : null];
const shots = [
  // 1 looks like a stone statue
  { f0: 0, light: 'lake', dof: { cinf: 9 }, cam: [{ u: 0, pos: [0.3, 1.05, 2.6], look: [0.05, 0.98, 1.2], fov: 38 }, { u: 1, pos: [0.25, 1.05, 2.3], look: [0.05, 0.98, 1.2], fov: 37 }], actors: (lf, f) => [birdCard('stone', 0)] },
  // 2 ...but it was a real bird
  { f0: T(3.06), light: 'lake', dof: { cinf: 9 }, cam: [{ u: 0, pos: [0.25, 1.05, 2.3], look: [0.05, 0.98, 1.2], fov: 37 }, { u: 1, pos: [0.2, 1.05, 2.1], look: [0.05, 0.98, 1.2], fov: 36 }],
    actors: (lf, f) => { const a = q(M.smooth(ramp(f, T(4.0), T(4.8))), 2); return [birdCard('stone', 0, { alpha: 1 }), a > 0 ? { ...birdCard('live', 0, { alpha: a }), z: PERCH[2] + 0.01, order: 3 } : null]; } },
  // 3 photographed at Lake Natron (tripod + flash)
  { f0: T(6.11), light: 'lake', cam: [{ u: 0, pos: [4.2, 1.5, 6.0], look: [0.6, 1.0, 1.4], fov: 42 }, { u: 1, pos: [3.8, 1.45, 5.4], look: [0.6, 1.0, 1.4], fov: 40 }], world: (lf, f) => ({ tripod: 1, flash: f > T(7.0) && f < T(7.0) + 3 }),
    lightMod: (lf) => (lf > T(7.0) - T(6.11) && lf < T(7.0) - T(6.11) + 3 ? { gain: '#ffffff', lift: '#666666' } : {}), actors: (lf, f) => [birdCard('stone', 0)] },
  // 4 map: Lake Natron, Tanzania
  { f0: T(8.3), light: 'lake', dof: { cinf: 10 }, cam: insCam(-6), actors: (lf, f) => { const k = pop(f, 8.6); return [insert('map' + k, (g, dw) => mapAfrica(g, dw, k))]; } },
  // 5 stiff carcasses of birds and bats along the shore
  { f0: T(10.04), light: 'lake', cam: [{ u: 0, pos: [-3.5, 0.9, 5.2], look: [0, 0.7, 0.5], fov: 42 }, { u: 1, pos: [-1.8, 0.85, 4.6], look: [0.8, 0.7, 0.4], fov: 40 }],
    actors: (lf, f) => [birdCard('stone', 0), card('bat', (g, dw) => bat(g, dw), -1.4, 0.15, 0.6, 0.28, { asp: 1.2, shadow: true }), card('b2', (g, dw) => bird(g, dw, 'stone', 0), 1.6, 0.05, 0.2, 0.22, { asp: 1, flip: true, shadow: true })] },
  // 6 why?
  { f0: T(14.4), light: 'lake', dof: { cinf: 5 }, cam: [{ u: 0, pos: [3.0, 1.35, 6.6], look: [3.0, 1.1, 4.0], fov: 40 }, { u: 1, pos: [3.0, 1.35, 6.3], look: [3.0, 1.12, 4.0], fov: 39 }],
    actors: (lf, f) => { const a = pop(f, 15.2); return [ch('guide', f, 3.0, 0, 4.0, { expr: 'skeptic', L: 'head', look: [-0.6, -0.4] }), a > 0 ? card('q' + a, (g, dw) => mark(g, dw, '?'), 3.6, 1.35, 4.0, 0.3 * a, { asp: 1 }) : null]; } },
  // 7 the water is highly alkaline (aerial)
  { f0: T(16.38), light: 'lake', cam: [{ u: 0, pos: [0, 30, 30], look: [10, 0, -60], fov: 46 }, { u: 1, pos: [0, 26, 22], look: [12, 0, -70], fov: 46 }] },
  // 8 pH ~10.5
  { f0: T(18.81), light: 'lake', dof: { cinf: 10 }, cam: insCam(-6, 0.95, 0.85), actors: (lf, f) => { const v = q(lerp(7, 10.5, M.smooth(ramp(f, T(18.9), T(20.0)))), 1); return [card('ph' + v, (g, dw) => phScale(g, dw, v), 0, 1.15, -6, 0.2, { asp: 1 })]; } },
  // 9 up to 60 C
  { f0: T(21.52), light: 'lake', dof: { cinf: 10 }, cam: insCam(-6), actors: (lf, f) => { const v = Math.round(lerp(25, 60, M.smooth(ramp(f, T(21.6), T(22.7))))); return [insert('th' + v, (g, dw) => thermo(g, dw, v), 0.62)]; } },
  // 10 natron: soda salt crystals
  { f0: T(24.61), light: 'lake', dof: { cinf: 6 }, cam: [{ u: 0, pos: [-1.2, 0.55, -1.2], look: [0.5, 0.15, -4.5], fov: 40 }, { u: 1, pos: [-0.8, 0.5, -1.8], look: [0.6, 0.15, -4.5], fov: 38 }],
    actors: (lf, f) => [card('cry', (g, dw) => crystals(g, dw), 0.4, 0.02, -4.2, 0.4, { asp: 0.8 })] },
  // 11 used by ancient Egyptians for mummies
  { f0: T(27.94), light: 'lake', lightMod: () => ({ sat: 1.0 }), dof: { cinf: 10 }, cam: insCam(-6, 0.8, 0.7),
    actors: (lf, f) => { const a = pop(f, 29.0); return [insert('mum', (g, dw) => mummy(g, dw), 0.62), a > 0 ? card('mk' + a, (g, dw) => bigText(g, dw, 'MESIR\nKUNO', '#ffe81a', 140), 0.05, 1.42, -5.95, 0.11 * a, { asp: 1 }) : null]; } },
  // 12 the dead don't rot normally
  { f0: T(31.31), light: 'lake', dof: { cinf: 9 }, cam: [{ u: 0, pos: [0.25, 1.05, 2.4], look: [0.05, 0.98, 1.2], fov: 37 }, { u: 1, pos: [0.2, 1.05, 2.2], look: [0.05, 0.98, 1.2], fov: 36 }],
    actors: (lf, f) => { const a = q(1 - M.smooth(ramp(lf, 6, 50)), 2); return [birdCard('stone', 0), a > 0 ? { ...birdCard('live', 0, { alpha: a }), z: PERCH[2] + 0.01, order: 3 } : null]; } },
  // 13 dried and coated in salt
  { f0: T(33.8), light: 'lake', dof: { cinf: 9 }, cam: [{ u: 0, pos: [0.2, 1.05, 2.2], look: [0.05, 0.98, 1.2], fov: 36 }, { u: 1, pos: [0.18, 1.05, 1.95], look: [0.05, 0.98, 1.2], fov: 35 }],
    actors: (lf, f) => { const k = q(M.smooth(ramp(lf, 8, 60)), 1); return [birdCard('stone', k)]; } },
  // 14 two rarely-told facts
  { f0: T(36.44), light: 'lake', cam: [{ u: 0, pos: [0, 2.2, 8], look: [0, 1.8, -10], fov: 44 }, { u: 1, pos: [0, 2.0, 6.5], look: [0, 1.8, -10], fov: 42 }],
    actors: (lf, f) => { const a = pop(f, 36.6); return [a > 0 ? card('two' + a, (g, dw) => bigText(g, dw, '2 FAKTA\nTERSEMBUNYI', '#ffffff', 110), 0, 1.6, 0, 1.3 * a, { asp: 1 }) : null]; } },
  // 15 first: the pose was arranged by the photographer
  { f0: T(38.64), light: 'lake', cam: [{ u: 0, pos: [1.0, 1.15, 3.2], look: [0.05, 1.0, 1.2], fov: 38 }, { u: 1, pos: [0.85, 1.12, 2.9], look: [0.05, 1.0, 1.2], fov: 36 }], world: () => ({ tripod: 1 }),
    actors: (lf, f) => { const d = M.smooth(ramp(f, T(39.5), T(41.6))); const a = pop(f, 38.7);
      return [{ ...birdCard('stone', 0.4), y: PERCH[1] + (1 - d) * 0.35 }, card('hand', (g, dw) => hand(g, dw), 0.12, PERCH[1] + 0.36 + (1 - d) * 0.35, PERCH[2] + 0.05, 0.14, { asp: 1, alpha: q(1 - ramp(f, T(42.0), T(42.6)), 1) }),
        a > 0 ? card('n1' + a, (g, dw) => bigText(g, dw, '1', '#ffe81a', 420), -0.55, 1.2, 1.2, 0.3 * a, { asp: 1 }) : null]; } },
  // 16 second: birthplace of most lesser flamingos
  { f0: T(43.2), light: 'lake', cam: [{ u: 0, pos: [-1, 1.4, 4], look: [1, 0.6, -12], fov: 42 }, { u: 1, pos: [-0.5, 1.2, 2.5], look: [1.5, 0.5, -12], fov: 40 }],
    actors: (lf, f) => { const a = pop(f, 43.25); return [...flocks(f), a > 0 && lf < 50 ? card('n2' + a, (g, dw) => bigText(g, dw, '2', '#ffe81a', 420), 0.6, 0.9, 0.5, 0.35 * a, { asp: 1 }) : null]; } },
  // 17 graveyard or home?
  { f0: T(47.74), light: 'lakeDusk', cam: [{ u: 0, pos: [0.28, 1.0, 2.8], look: [0.0, 0.95, -6], fov: 42 }, { u: 1, pos: [0.32, 1.08, 3.4], look: [0.0, 0.95, -6], fov: 44 }],
    actors: (lf, f) => { const a = pop(f, 49.97); return [birdCard('stone', 0.4), ...flocks(f, false), a > 0 ? card('q' + a, (g, dw) => mark(g, dw, '?'), 0.42, 1.05, 1.0, 0.22 * a, { asp: 1 }) : null]; } },
];
const S = build(TOTAL, shots, { world: () => ({ tripod: 0 }) });
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
