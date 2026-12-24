// Brainova shared 2D props + HUD helpers (1 Des 2026+). Design space: dw x 1000.
import { drawChar, CAST, shade, OL, ell, fillStroke, lg, rg, ball } from './chars.js';
import { bigText } from './props2d.js';
import { M, clamp, q } from './motion.js';
const ramp = (f, a, b) => clamp((f - a) / Math.max(1, b - a));
/** HUD title text that pops in at frame t0 (scale overshoot) and fades at t1. y in [-1..1] (keep > -0.3: captions live lower). */
export function hudText(f, text, t0, t1, y = 0.62, o = {}) {
  if (f < t0 || (t1 && f >= t1)) return null;
  const p = q(M.back(ramp(f, t0, t0 + 9)), 2), fo = t1 ? q(1 - ramp(f, t1 - 6, t1), 2) : 1;
  const size = o.size || 150, lines = text.split('\n'), asp = o.asp || Math.max(0.8, lines.reduce((m, l) => Math.max(m, l.length), 0) * size * 0.66 / 1000 + 0.2);
  let s = (o.lh || 0.115) * 1000 / size; if (s * asp > 1.04) s = 1.04 / asp;
  return { key: 'T' + text + (o.col || '') + size, draw: (g, dw) => bigText(g, dw, text, o.col || '#ffe81a', size, o.bg), asp, x: o.x || 0, y, s: s * p, alpha: fo, rot: o.rot || 0 };
}
/** HUD insert card (arbitrary drawing), pops in. */
export function hudCard(f, key, draw, t0, t1, x, y, s, asp = 1, o = {}) {
  if (f < t0 || (t1 && f >= t1)) return null;
  const p = o.noPop ? 1 : q(M.back(ramp(f, t0, t0 + 9)), 2), fo = t1 ? q(1 - ramp(f, t1 - 5, t1), 2) : 1;
  return { key, draw, asp, x, y, s: s * p, alpha: fo, rot: o.rot || 0 };
}
export function stopwatch(g, dw, val, opts = {}) {
  const cx = dw / 2, cy = 560, r = 330;
  g.beginPath(); g.roundRect(cx - 50, cy - r - 110, 100, 90, 16); fillStroke(g, '#c9ccd4', 8);
  ball(g, cx + r * 0.72, cy - r * 0.72, 46, '#d6d9e0');
  ell(g, cx, cy, r, r); fillStroke(g, rg(g, cx, cy, 20, r, [[0, '#ffffff'], [0.8, '#eef1f6'], [1, '#c9cfdb']], cx - 90, cy - 120), 14);
  ell(g, cx, cy, r - 40, r - 40); g.lineWidth = 6; g.strokeStyle = '#9aa2b2'; g.stroke();
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; const l = i % 5 ? 18 : 40; g.strokeStyle = i % 5 ? '#9aa2b2' : '#2a2030'; g.lineWidth = i % 5 ? 4 : 8;
    g.beginPath(); g.moveTo(cx + Math.sin(a) * (r - 50), cy - Math.cos(a) * (r - 50)); g.lineTo(cx + Math.sin(a) * (r - 50 - l), cy - Math.cos(a) * (r - 50 - l)); g.stroke(); }
  const a = (val % 1) * Math.PI * 2; g.strokeStyle = '#e0362f'; g.lineWidth = 12; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(a) * (r - 70), cy - Math.cos(a) * (r - 70)); g.stroke(); ball(g, cx, cy, 22, '#e0362f');
  g.beginPath(); g.roundRect(cx - 170, cy + 70, 340, 110, 18); fillStroke(g, '#1e2433', 6);
  g.font = 'bold 92px monospace'; g.textAlign = 'center'; g.fillStyle = opts.col || '#7dffb0'; g.fillText(val.toFixed(2).replace('.', ',') + 's', cx, cy + 158);
}
export function calendar(g, dw, day, date, mon = 'DES') {
  const x = dw / 2 - 300, y = 150, w = 600, h = 700;
  g.beginPath(); g.roundRect(x, y, w, h, 40); fillStroke(g, '#ffffff', 10);
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, 40); g.clip(); g.fillStyle = '#e0362f'; g.fillRect(x, y, w, 190); g.restore();
  g.strokeStyle = OL; g.lineWidth = 10; g.beginPath(); g.moveTo(x, y + 190); g.lineTo(x + w, y + 190); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.roundRect(dw / 2 + s * 170 - 18, y - 50, 36, 100, 14); fillStroke(g, '#c9ccd4', 6); }
  g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = 'bold 110px sans-serif'; g.fillText(day, dw / 2, y + 140);
  g.fillStyle = '#2a2030'; g.font = 'bold 300px sans-serif'; g.fillText(date, dw / 2, y + 500); g.font = 'bold 90px sans-serif'; g.fillStyle = '#7a7a80'; g.fillText(mon, dw / 2, y + 630);
}
/** Rising line chart of points (labels), revealed up to k in [0..1]. */
export function chart(g, dw, pts, k = 1, labels = []) {
  const x0 = 120, y0 = 860, x1 = dw - 120, y1 = 160;
  g.beginPath(); g.roundRect(40, 80, dw - 80, 880, 40); fillStroke(g, 'rgba(255,255,255,0.94)', 10);
  g.strokeStyle = '#2a2030'; g.lineWidth = 10; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0); g.lineTo(x1, y0); g.stroke();
  const mx = Math.max(...pts) * 1.15, X = (i) => x0 + 80 + (i / (pts.length - 1)) * (x1 - x0 - 160), Y = (v) => y0 - v / mx * (y0 - y1);
  const n = k * (pts.length - 1);
  g.strokeStyle = '#e0362f'; g.lineWidth = 22; g.beginPath(); g.moveTo(X(0), Y(pts[0]));
  for (let i = 1; i <= Math.ceil(n); i++) { const t = Math.min(1, n - (i - 1)); g.lineTo(X(i - 1) + (X(i) - X(i - 1)) * t, Y(pts[i - 1]) + (Y(pts[i]) - Y(pts[i - 1])) * t); } g.stroke();
  for (let i = 0; i <= Math.floor(n + 1e-6); i++) { ball(g, X(i), Y(pts[i]), 26, '#ffe81a'); g.font = 'bold 70px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#2a2030'; g.fillText(labels[i] ?? String(pts[i]), X(i), Y(pts[i]) - 50); }
}
export function notebook(g, dw, lines, k = 1) {
  const x = 80, y = 80, w = dw - 160, h = 840;
  g.beginPath(); g.roundRect(x, y, w, h, 24); fillStroke(g, '#fffbe8', 10);
  g.strokeStyle = '#9cc3e6'; g.lineWidth = 4; for (let yy = y + 150; yy < y + h; yy += 90) { g.beginPath(); g.moveTo(x + 20, yy); g.lineTo(x + w - 20, yy); g.stroke(); }
  g.strokeStyle = '#e07a7a'; g.beginPath(); g.moveTo(x + 110, y); g.lineTo(x + 110, y + h); g.stroke();
  for (let i = 0; i < 8; i++) { ell(g, x + 50, y + 80 + i * 100, 14, 14); g.fillStyle = '#2a2030'; g.fill(); }
  g.font = 'bold 84px sans-serif'; g.textAlign = 'left';
  const n = Math.floor(k * lines.length + 1e-6);
  lines.slice(0, n).forEach((l, i) => { g.fillStyle = l.col || '#24305a'; g.fillText(l.t || l, x + 140, y + 135 + i * 90); });
}
export function gorengan(g, x, y) { g.save(); g.translate(x, y - 30); g.rotate(-0.3); ell(g, 0, 0, 52, 30); fillStroke(g, lg(g, 0, -30, 0, 30, [[0, '#f0b45a'], [1, '#b8742a']]), 5);
  g.fillStyle = 'rgba(120,70,20,.5)'; for (const [a, b] of [[-20, -8], [10, 6], [25, -10], [-5, 12]]) { ell(g, a, b, 7, 4); g.fill(); } g.restore(); ball(g, x, y, 21, '#ffffff'); }
export function stopwatchHand(g, x, y) { g.save(); g.translate(x, y - 34); ell(g, 0, 0, 40, 40); fillStroke(g, '#eef1f6', 6); g.strokeStyle = '#e0362f'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(18, -22); g.stroke(); g.beginPath(); g.roundRect(-8, -56, 16, 16, 3); fillStroke(g, '#c9ccd4', 4); g.restore(); ball(g, x, y, 21, '#ffffff'); }
export function bookHand(g, x, y) { g.save(); g.translate(x - 20, y - 50); g.rotate(-0.15); g.beginPath(); g.roundRect(-55, -40, 110, 80, 8); fillStroke(g, '#3f6fb0', 5); g.fillStyle = '#fffbe8'; g.fillRect(-46, -32, 92, 64); g.strokeStyle = '#9cc3e6'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-40, -20 + i * 14); g.lineTo(40, -20 + i * 14); g.stroke(); } g.restore(); ball(g, x, y, 21, '#ffffff'); }
export function rings(g, dw, ph = 0, col = '#ffffff') { g.strokeStyle = col; for (let i = 0; i < 4; i++) { const r = ((i / 4 + ph) % 1); g.globalAlpha = 1 - r; g.lineWidth = 26 * (1 - r) + 4; ell(g, dw / 2, 500, 80 + r * 400, (80 + r * 400) * 0.9); g.stroke(); } g.globalAlpha = 1; }
export function puff(g, dw, k = 0) { g.fillStyle = 'rgba(235,245,255,0.75)'; for (let i = 0; i < 4; i++) { ell(g, dw / 2 + i * 60 * k, 500 - i * 30 * k, 60 + i * 30 * k, 50 + i * 24 * k); g.fill(); } }
export function logo(g, dw, sub = '') {
  g.beginPath(); g.roundRect(60, 280, dw - 120, sub ? 440 : 330, 60); fillStroke(g, '#1d2340', 12);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 190px sans-serif'; g.lineWidth = 22; g.strokeStyle = OL;
  g.strokeText('BRAINOVA', dw / 2, 440); g.fillStyle = '#ffe81a'; g.fillText('BRAINOVA', dw / 2, 440);
  if (sub) { g.font = 'bold 100px sans-serif'; g.fillStyle = '#ffffff'; g.fillText(sub, dw / 2, 620); }
  g.textBaseline = 'alphabetic';
}
/** 25 Des 2026: penutup "FOLLOW BRAINOVA" (logo + ajakan follow) untuk video yang VO-nya tidak mengucapkan follow. */
export function followLogo(g, dw) {
  g.beginPath(); g.roundRect(60, 180, dw - 120, 640, 60); fillStroke(g, '#1d2340', 12);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.font = 'bold 130px sans-serif'; g.lineWidth = 18; g.strokeStyle = OL; g.strokeText('FOLLOW', dw / 2, 350); g.fillStyle = '#ffffff'; g.fillText('FOLLOW', dw / 2, 350);
  g.font = 'bold 190px sans-serif'; g.lineWidth = 22; g.strokeText('BRAINOVA', dw / 2, 600); g.fillStyle = '#ffe81a'; g.fillText('BRAINOVA', dw / 2, 600);
  g.textBaseline = 'alphabetic';
}
/** Phone screen that shows a recording: label + rec dot + optional speed badge. */
export function recScreen(g, dw, opts = {}) {
  const x = 60, y = 60, w = dw - 120, h = 880;
  g.beginPath(); g.roundRect(x, y, w, h, 60); fillStroke(g, '#1d202b', 12);
  g.save(); g.beginPath(); g.roundRect(x + 24, y + 30, w - 48, h - 60, 40); g.clip();
  g.fillStyle = lg(g, 0, y, 0, y + h, [[0, '#4a3a2a'], [1, '#2a2018']]); g.fillRect(x, y, w, h);
  g.fillStyle = '#f1e2c2'; g.fillRect(x, y + 120, w, h * 0.62); g.fillStyle = '#c9b9a0'; g.fillRect(x, y + 120 + h * 0.62, w, h);
  ell(g, x + w * 0.3, y + 160, 26, 26); g.fillStyle = '#ffe39a'; g.fill();
  // mini Laras + her shadow on the wall
  const k = 0.44; const drawM = (ps, tint) => { g.save(); g.translate(dw / 2 - 300 * k + (tint ? 40 : 0), y + 180 + (tint ? -10 : 0)); g.scale(k * (tint ? 1.08 : 1), k * (tint ? 1.08 : 1)); if (tint) { g.globalAlpha = 0.5; g.filter = 'brightness(0)'; } drawChar(g, CAST.laras, ps); g.restore(); };
  drawM(opts.sh || { L: 'up', R: 'up' }, true); drawM(opts.me || { L: 'up', R: 'up', expr: 'smile' }, false);
  g.restore();
  g.fillStyle = '#e0362f'; ell(g, x + 90, y + 100, 18, 18); if (opts.blink !== false) g.fill();
  g.font = 'bold 46px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#fff'; g.fillText('REC  00:0' + (opts.sec ?? 7), x + 124, y + 116);
  g.beginPath(); g.roundRect(x + w - 300, y + 64, 240, 70, 35); fillStroke(g, '#ffe81a', 5); g.fillStyle = '#2a2030'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.fillText(opts.badge || 'SLOW-MO', x + w - 180, y + 114);
}
export function speedBadge(g, dw, text = '▶ 0,25x') { g.beginPath(); g.roundRect(30, 300, dw - 60, 400, 120); fillStroke(g, 'rgba(20,24,40,0.85)', 12); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffe81a'; g.font = 'bold 230px sans-serif'; g.fillText(text, dw / 2, 510); g.textBaseline = 'alphabetic'; }
export function ringPhone(g, dw, name, ph = 0) {
  const x = 80, y = 60, w = dw - 160, h = 880, cx = dw / 2;
  g.beginPath(); g.roundRect(x, y, w, h, 60); fillStroke(g, '#1d202b', 12);
  g.save(); g.beginPath(); g.roundRect(x + 24, y + 30, w - 48, h - 60, 40); g.clip(); g.fillStyle = lg(g, 0, y, 0, y + h, [[0, '#3a6a5a'], [1, '#14262a']]); g.fillRect(x, y, w, h); g.restore();
  g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 8; for (let i = 0; i < 2; i++) { const r = 130 + i * 40 + ((ph * 3) % 1) * 30; ell(g, cx, y + 330, r, r); g.stroke(); }
  g.save(); ell(g, cx, y + 330, 120, 120); g.fillStyle = '#f6d9c6'; g.fill(); g.clip(); const k = 0.42; g.translate(cx - 300 * k, y + 330 - 290 * k); g.scale(k, k); drawChar(g, CAST.mama, { expr: 'smile' }); g.restore();
  ell(g, cx, y + 330, 120, 120); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
  g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = 'bold 84px sans-serif'; g.fillText(name, cx, y + 560); g.font = '44px sans-serif'; g.fillStyle = '#cfe8df'; g.fillText('Panggilan masuk…', cx, y + 630);
  for (const [dx, col] of [[-130, '#e0362f'], [130, '#2fbf5a']]) { ell(g, cx + dx, y + h - 150, 60, 60); fillStroke(g, col, 6); }
}
// ---------- Emu (Perang Emu) ----------
/** one emu with feet at (x,y), height ~ 900*s design px. ph = gait phase 0..1, pose: walk|run|peck|stand|look */
export function emu(g, x, y, s = 1, ph = 0, pose = 'walk', flip = false) {
  g.save(); g.translate(x, y); g.scale(flip ? -s : s, s);
  const sw = pose === 'stand' || pose === 'look' || pose === 'peck' ? 0 : Math.sin(ph * Math.PI * 2) * (pose === 'run' ? 34 : 20);
  const leg = (off, a) => { g.strokeStyle = OL; g.lineWidth = 22; const hx = off, hy = -470, kx = off + 30 + a, ky = -250, fx = off + a * 1.8, fy = -10;
    g.beginPath(); g.moveTo(hx, hy); g.lineTo(kx, ky); g.lineTo(fx, fy); g.stroke(); g.strokeStyle = '#8a8478'; g.lineWidth = 13; g.beginPath(); g.moveTo(hx, hy); g.lineTo(kx, ky); g.lineTo(fx, fy); g.stroke();
    g.strokeStyle = OL; g.lineWidth = 9; g.beginPath(); g.moveTo(fx - 34, fy + 4); g.lineTo(fx + 40, fy + 2); g.moveTo(fx, fy); g.lineTo(fx + 30, fy - 14); g.stroke(); };
  leg(-30, -sw); leg(20, sw);
  // body: shaggy brown
  const by = pose === 'run' ? -560 : -580;
  ell(g, -10, by, 210, 150, pose === 'peck' ? 0.15 : 0); fillStroke(g, rg(g, -40, by - 50, 10, 230, [[0, '#8a6a4a'], [0.6, '#5e4630'], [1, '#3e2e20']], -70, by - 80), 9);
  g.strokeStyle = 'rgba(30,20,12,.55)'; g.lineWidth = 7; for (let i = 0; i < 12; i++) { const a = -2.6 + i * 0.32; const r1 = 120, r2 = 190; g.beginPath(); g.moveTo(-10 + Math.cos(a) * r1, by + Math.sin(a) * r1 * 0.7 + 30); g.lineTo(-10 + Math.cos(a) * r2, by + Math.sin(a) * r2 * 0.75 + 40); g.stroke(); }
  // neck + head
  let nx = 150, ny = -820, hx = 190, hy = -900;
  if (pose === 'peck') { nx = 230; ny = -420; hx = 300; hy = -250; }
  if (pose === 'run') { nx = 220; ny = -760; hx = 300; hy = -830; }
  if (pose === 'look') { nx = 140; ny = -860; hx = 150; hy = -960; }
  g.lineCap = 'round'; g.strokeStyle = OL; g.lineWidth = 64; g.beginPath(); g.moveTo(110, by - 60); g.quadraticCurveTo(nx, ny + 60, hx - 10, hy + 40); g.stroke();
  g.strokeStyle = '#7f8fa6'; g.lineWidth = 48; g.stroke(); g.strokeStyle = '#a6b4c6'; g.lineWidth = 16; g.beginPath(); g.moveTo(100, by - 70); g.quadraticCurveTo(nx - 10, ny + 60, hx - 22, hy + 40); g.stroke();
  ell(g, hx, hy, 62, 52); fillStroke(g, rg(g, hx, hy, 4, 70, [[0, '#a8bcd8'], [1, '#6e86a8']], hx - 20, hy - 20), 8);
  g.fillStyle = '#4a3a2a'; g.beginPath(); g.ellipse(hx - 20, hy - 40, 50, 20, -0.2, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(hx + 48, hy - 6); g.lineTo(hx + 128, hy + 14); g.lineTo(hx + 46, hy + 26); g.closePath(); fillStroke(g, '#3a3430', 6);
  ell(g, hx + 10, hy - 6, 22, 24); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 4; g.strokeStyle = OL; g.stroke(); ell(g, hx + 16, hy - 4, 12, 15); g.fillStyle = '#1a120c'; g.fill(); ell(g, hx + 10, hy - 12, 5, 5); g.fillStyle = '#fff'; g.fill();
  g.restore();
}
/** herd card drawer: list of [x (0..1 of dw), y (0..1), scale, phaseOffset, pose, flip] */
export const herd = (list, ph) => (g, dw) => { const L = [...list].sort((a, b) => a[1] - b[1]); for (const e of L) emu(g, e[0] * dw, e[1] * 1000, e[2], (ph + (e[3] || 0)) % 1, e[4] || 'walk', e[5]); };
export function puffSmoke(g, dw, k = 0) { g.fillStyle = `rgba(236,236,236,${0.9 * (1 - k)})`; g.strokeStyle = `rgba(42,32,48,${0.8 * (1 - k)})`; g.lineWidth = 10; for (let i = 0; i < 5; i++) { const a = i * 1.26; ell(g, dw / 2 + Math.cos(a) * 140 * (0.5 + k), 500 + Math.sin(a) * 110 * (0.5 + k), 110 + 60 * k, 100 + 50 * k); g.fill(); g.stroke(); } }
// ---------- Jari keriput ----------
const SKIN = '#f6d2b4';
/** cartoon hand (palm, fingers up). k = wrinkle amount 0..1; o.drops, o.nerve ('ok'|'cut'), o.skinCol */
export function hand(g, dw, k = 0, o = {}) {
  const cx = dw / 2, col = o.skinCol || SKIN;
  g.save(); g.translate(cx, 0);
  const fingers = [[-150, 300, 70, 300], [-50, 220, 72, 380], [55, 230, 72, 370], [155, 300, 66, 300]];
  g.beginPath(); g.roundRect(-210, 560, 420, 380, 140); fillStroke(g, rg(g, 0, 700, 20, 360, [[0, '#fde6d4'], [1, col]], -60, 640), 12);
  g.save(); g.translate(-230, 700); g.rotate(-0.7); g.beginPath(); g.roundRect(-55, -200, 110, 260, 55); fillStroke(g, col, 12); g.restore();
  for (const [x, top, w, h] of fingers) {
    g.beginPath(); g.roundRect(x - w, top, w * 2, h + 120, w); fillStroke(g, lg(g, x - w, 0, x + w, 0, [[0, '#fde6d4'], [0.6, col], [1, '#e8b898']]), 12);
    if (k > 0.02) { g.strokeStyle = `rgba(150,90,70,${0.4 + 0.5 * k})`; g.lineWidth = 9; const n = Math.round(2 + 4 * k);
      for (let i = 0; i < n; i++) { const y = top + 40 + i * (90 / n) * 1.6; g.beginPath(); g.moveTo(x - w * 0.7, y); for (let j = 1; j <= 6; j++) g.lineTo(x - w * 0.7 + j * w * 0.233, y + (j % 2 ? -12 : 12) * k); g.stroke(); } }
    g.strokeStyle = 'rgba(160,100,80,.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - w * 0.5, top + h); g.lineTo(x + w * 0.5, top + h); g.stroke();
  }
  if (o.drops) { for (const [x, y] of [[-60, 120], [90, 160], [-170, 200], [180, 110]]) { g.beginPath(); g.moveTo(x, y - 40); g.quadraticCurveTo(x + 30, y + 10, x, y + 20); g.quadraticCurveTo(x - 30, y + 10, x, y - 40); fillStroke(g, '#8fd3ea', 6); } }
  if (o.nerve) { g.strokeStyle = '#ffd23a'; g.lineWidth = 16; g.setLineDash(o.nerve === 'cut' ? [40, 30] : []); g.beginPath(); g.moveTo(-50, 990); g.bezierCurveTo(-40, 760, -60, 560, -50, 280); g.stroke(); g.setLineDash([]);
    if (o.nerve === 'cut') { g.strokeStyle = '#e0362f'; g.lineWidth = 26; g.beginPath(); g.moveTo(-110, 600); g.lineTo(10, 720); g.moveTo(10, 600); g.lineTo(-110, 720); g.stroke(); } }
  g.restore();
}
export function mark2(g, dw, ok = true) { g.lineWidth = 60; g.strokeStyle = OL; g.lineCap = 'round'; const c = ok ? '#2fbf5a' : '#e0362f';
  for (const [w, s] of [[90, OL], [60, c]]) { g.lineWidth = w; g.strokeStyle = s; g.beginPath(); if (ok) { g.moveTo(dw / 2 - 250, 520); g.lineTo(dw / 2 - 60, 720); g.lineTo(dw / 2 + 280, 260); } else { g.moveTo(dw / 2 - 250, 250); g.lineTo(dw / 2 + 250, 750); g.moveTo(dw / 2 + 250, 250); g.lineTo(dw / 2 - 250, 750); } g.stroke(); } }
/** skin cross-section: wavy skin on top, blood vessel below that narrows by k (0..1) */
export function skinSection(g, dw, k = 0, labels = true, wav = k) {
  g.beginPath(); g.roundRect(30, 60, dw - 60, 880, 50); fillStroke(g, 'rgba(255,255,255,0.95)', 10);
  const x0 = 80, x1 = dw - 80, top = 300;
  g.save(); g.beginPath(); g.roundRect(30, 60, dw - 60, 880, 50); g.clip();
  g.beginPath(); g.moveTo(x0, 900); g.lineTo(x0, top); for (let x = x0; x <= x1; x += 10) g.lineTo(x, top + Math.sin((x - x0) / 60) * 40 * wav); g.lineTo(x1, 900); g.closePath(); fillStroke(g, lg(g, 0, top, 0, 900, [[0, '#f8d6bc'], [0.35, '#f0b898'], [1, '#e89a80']]), 10);
  const vy = 640, r = 90 * (1 - 0.65 * k);
  g.beginPath(); g.roundRect(x0 - 20, vy - r, x1 - x0 + 40, r * 2, r); fillStroke(g, lg(g, 0, vy - r, 0, vy + r, [[0, '#ff6a6a'], [1, '#c0283a']]), 8);
  for (let i = 0; i < 6; i++) { ell(g, x0 + 80 + i * (x1 - x0 - 160) / 5, vy, 22 * (1 - 0.4 * k), 14 * (1 - 0.4 * k)); g.fillStyle = '#ffd0d0'; g.fill(); }
  g.restore();
  if (labels) { g.font = 'bold 66px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#2a2030'; g.fillText('KULIT', x0 + 10, 200); g.fillStyle = '#ffffff'; g.font = 'bold 54px sans-serif'; g.fillText('PEMBULUH DARAH', x0 + 30, vy + 20); }
  if (k > 0.3) { g.strokeStyle = '#2a2030'; g.lineWidth = 12; for (const s of [-1, 1]) { const y = vy + s * (r + 60); g.beginPath(); g.moveTo(dw / 2, y + s * 60); g.lineTo(dw / 2, y); g.lineTo(dw / 2 - 26, y + s * 30); g.moveTo(dw / 2, y); g.lineTo(dw / 2 + 26, y + s * 30); g.stroke(); } }
}
export function bars(g, dw, a, b, la, lb, title = '') {
  g.beginPath(); g.roundRect(40, 60, dw - 80, 880, 50); fillStroke(g, 'rgba(255,255,255,0.95)', 10);
  const base = 800, mx = Math.max(a, b, 1);
  for (const [i, v, l, c] of [[0, a, la, '#9aa2b2'], [1, b, lb, '#2f9ad8']]) { const x = 180 + i * (dw - 520) / 1, h = 520 * v / mx;
    g.beginPath(); g.roundRect(x, base - h, 160, h, 16); fillStroke(g, c, 8); g.font = 'bold 60px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#2a2030'; g.fillText(l, x + 80, base + 80); }
  if (title) { g.font = 'bold 70px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#2a2030'; g.fillText(title, dw / 2, 170); }
}
export function tread(g, dw) { g.save(); g.translate(dw / 2, 500); ell(g, 0, 0, 330, 400); fillStroke(g, '#2e3036', 14); ell(g, 0, 0, 200, 260); fillStroke(g, '#4a4e58', 10);
  g.strokeStyle = '#17181c'; g.lineWidth = 26; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * 230, Math.sin(a) * 290); g.lineTo(Math.cos(a + 0.12) * 315, Math.sin(a + 0.12) * 385); g.stroke(); }
  ell(g, 0, 0, 90, 110); fillStroke(g, '#c0c6ce', 10); g.restore(); }
export function nerveMap(g, dw, k = 1) {
  g.beginPath(); g.roundRect(40, 60, dw - 80, 880, 50); fillStroke(g, 'rgba(255,255,255,0.95)', 10);
  g.save(); g.translate(dw * 0.27, 300); ell(g, 0, 0, 150, 120); fillStroke(g, '#f2a0b8', 10); g.strokeStyle = '#c06080'; g.lineWidth = 8; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(-60 + i * 40, -10, 40, 3.6, 5.8); g.stroke(); } g.restore();
  g.strokeStyle = '#ffd23a'; g.lineWidth = 22; g.beginPath(); const L = 1 - k; g.moveTo(dw * 0.27, 420); g.bezierCurveTo(dw * 0.3, 700, dw * 0.6, 800, dw * 0.72, 600); g.stroke();
  g.strokeStyle = OL; g.lineWidth = 6; g.stroke();
  const p = Math.min(1, k); const t = p; const bx = (u) => { const a = dw * 0.27, b = dw * 0.3, c = dw * 0.6, d = dw * 0.72; return (1 - u) ** 3 * a + 3 * (1 - u) ** 2 * u * b + 3 * (1 - u) * u * u * c + u ** 3 * d; };
  const by = (u) => (1 - u) ** 3 * 420 + 3 * (1 - u) ** 2 * u * 700 + 3 * (1 - u) * u * u * 800 + u ** 3 * 600; ball(g, bx(t), by(t), 30, '#ffe81a');
  g.save(); g.translate(dw * 0.72, 340); g.scale(0.32, 0.32); g.translate(-500, 0); hand(g, 1000, p > 0.95 ? 1 : 0); g.restore();
  g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#2a2030'; g.fillText('OTAK', dw * 0.27, 520 + 260); g.fillText('JARI', dw * 0.72, 900);
}
