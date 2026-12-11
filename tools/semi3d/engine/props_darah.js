// Props for fact video "Darahmu Tidak Pernah Biru" (12 Des 2026). Blood is ALWAYS red (dark in veins, bright from the lungs). Design: dw x 1000.
import { drawChar, CAST, OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const SK = '#efc3a0', DARK = '#7a1424', BRIGHT = '#ff2a2a', BLUE = '#3a7ae8';
function txt(g, s, x, y, size, col = '#ffffff', align = 'center', stroke = 0) {
  g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle';
  if (stroke) { g.lineWidth = stroke; g.strokeStyle = OL; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic';
}
function arrow(g, pts, col, w = 22, k = 1, head = true) { // polyline arrow drawn to fraction k
  if (k <= 0) return; let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  let rem = L * C(k); const path = [pts[0]];
  for (let i = 1; i < pts.length && rem > 0; i++) { const d = seg[i - 1], t = Math.min(1, rem / d); path.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t]); rem -= d; }
  for (const [lw, c] of [[w + 10, OL], [w, col]]) { g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); path.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
  if (head && path.length > 1) { const [x1, y1] = path[path.length - 1], [x0, y0] = path[path.length - 2]; const a = Math.atan2(y1 - y0, x1 - x0);
    g.beginPath(); g.moveTo(x1 + Math.cos(a) * w * 1.6, y1 + Math.sin(a) * w * 1.6); g.lineTo(x1 + Math.cos(a + 2.4) * w * 1.6, y1 + Math.sin(a + 2.4) * w * 1.6); g.lineTo(x1 + Math.cos(a - 2.4) * w * 1.6, y1 + Math.sin(a - 2.4) * w * 1.6); g.closePath(); fillStroke(g, col, 6); }
}
/** Wrist close-up (inner forearm, palm up), bluish veins. o: {cross 0..1, label 'DARAH BIRU', vena 0..1 (arrow label), glow} */
export function wrist(g, dw, o = {}) {
  g.save(); g.translate(dw / 2, 560); g.rotate(-0.12);
  g.beginPath(); g.roundRect(-700, -170, 900, 340, 150); fillStroke(g, lg(g, 0, -170, 0, 170, [[0, '#f8d8bc'], [0.5, SK], [1, '#dca888']]), 12); // forearm
  g.beginPath(); g.roundRect(150, -200, 300, 400, 140); fillStroke(g, lg(g, 0, -200, 0, 200, [[0, '#f8d8bc'], [0.5, SK], [1, '#dca888']]), 12); // palm
  for (const [y, l] of [[-150, 150], [-60, 190], [40, 180], [130, 140]]) { g.beginPath(); g.roundRect(400, y - 34, l, 68, 34); fillStroke(g, SK, 10); }
  g.strokeStyle = 'rgba(150,90,70,.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(140, -120); g.quadraticCurveTo(110, 0, 140, 120); g.stroke();
  g.globalAlpha = 0.85; g.strokeStyle = '#5a80d0'; g.lineCap = 'round';
  for (const [w, pts] of [[20, [[-700, -40], [-400, -20], [-150, -50], [120, -70]]], [16, [[-650, 60], [-350, 40], [-100, 70], [120, 40]]], [11, [[-400, -20], [-250, 30], [-100, 70]]]]) { g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
  g.globalAlpha = 1; g.restore();
  if (o.label) { txt(g, o.label, dw / 2, 190, 120, '#7aa8ff', 'center', 18); }
  if (o.cross) { const k = C(o.cross); for (const [lw, c] of [[44, OL], [28, '#e0362f']]) { g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(dw / 2 - 330, 110); g.lineTo(dw / 2 - 330 + 660 * Math.min(1, k * 2), 110 + 170 * Math.min(1, k * 2));
    if (k > 0.5) { g.moveTo(dw / 2 + 330, 110); g.lineTo(dw / 2 + 330 - 660 * (k * 2 - 1), 110 + 170 * (k * 2 - 1)); } g.stroke(); } }
  if (o.vena) { arrow(g, [[dw / 2 + 120, 860], [dw / 2 - 20, 640]], '#ffffff', 20, C(o.vena)); if (o.vena > 0.6) txt(g, 'VENA', dw / 2 + 200, 900, 90, '#ffffff', 'center', 14); }
}
/** Inside the vein: dark red cells flowing slowly (ph = seconds). */
export function veinInside(g, dw, ph = 0, col = DARK) {
  g.save(); g.beginPath(); g.roundRect(20, 220, dw - 40, 560, 280); g.clip();
  g.fillStyle = lg(g, 0, 220, 0, 780, [[0, shade(col, 0.15)], [0.5, col], [1, shade(col, -0.35)]]); g.fillRect(0, 200, dw, 600);
  for (let i = 0; i < 14; i++) { const x = ((i * 157 + ph * 90) % (dw + 300)) - 150, y = 300 + ((i * 97) % 400), r = 70 + (i % 3) * 12;
    g.save(); g.translate(x, y); g.rotate(i); ell(g, 0, 0, r, r * 0.62); fillStroke(g, shade(col, 0.25), 6); ell(g, 0, 0, r * 0.5, r * 0.28); g.fillStyle = shade(col, -0.2); g.fill(); g.restore(); }
  g.restore(); g.beginPath(); g.roundRect(20, 220, dw - 40, 560, 280); g.lineWidth = 14; g.strokeStyle = OL; g.stroke();
}
/** Lungs sending bright red blood into an artery. */
export function lungs(g, dw, ph = 0) {
  const cx = dw / 2; g.save();
  g.strokeStyle = OL; g.lineWidth = 34; g.beginPath(); g.moveTo(cx, 120); g.lineTo(cx, 330); g.stroke(); g.strokeStyle = '#f0d8d0'; g.lineWidth = 20; g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 40, 300); g.bezierCurveTo(cx + s * 330, 180, cx + s * 380, 620, cx + s * 260, 760); g.quadraticCurveTo(cx + s * 120, 800, cx + s * 60, 700); g.quadraticCurveTo(cx + s * 30, 500, cx + s * 40, 300); g.closePath();
    fillStroke(g, lg(g, cx, 200, cx + s * 300, 800, [[0, '#ffb8c0'], [1, '#e87a8a']]), 12); }
  const pts = [[cx + 60, 520], [cx + 200, 560], [cx + 330, 820], [cx + 420, 960]];
  for (const [lw, c] of [[70, OL], [52, BRIGHT]]) { g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
  for (let i = 0; i < 6; i++) { const t = ((i / 6 + ph * 0.25) % 1); const seg = t * 3, k = Math.min(2, Math.floor(seg)), u = seg - k; const x = pts[k][0] + (pts[k + 1][0] - pts[k][0]) * u, y = pts[k][1] + (pts[k + 1][1] - pts[k][1]) * u;
    ell(g, x, y, 18, 12); g.fillStyle = '#ffd0d0'; g.fill(); }
  g.restore();
}
/** Cartoon sun with rainbow rays (ph rotates slowly). */
export function sun(g, dw, ph = 0) {
  const cx = dw / 2, cy = 470, cols = ['#ff3a3a', '#ff9a2a', '#ffe02a', '#3ad06a', '#3a8aff', '#8a4aff'];
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2 + ph * 0.15; g.strokeStyle = cols[i % 6]; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + Math.cos(a) * 240, cy + Math.sin(a) * 240); g.lineTo(cx + Math.cos(a) * 400, cy + Math.sin(a) * 400); g.stroke(); }
  ell(g, cx, cy, 200, 200); fillStroke(g, rg(g, cx, cy, 10, 200, [[0, '#fff6a8'], [1, '#ffc81a']], cx - 60, cy - 60), 12);
  for (const s of [-1, 1]) { ell(g, cx + s * 60, cy - 20, 20, 28); g.fillStyle = OL; g.fill(); } g.strokeStyle = OL; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy + 30, 60, 0.3, Math.PI - 0.3); g.stroke();
}
/** Skin cross-section. mode: 'red' | 'blue' | 'eye'. k = progress 0..1, ph = seconds. */
export function skinCut(g, dw, mode = 'red', k = 1, ph = 0) {
  const x0 = 40, x1 = dw - 40, top = 330;
  g.save(); g.beginPath(); g.roundRect(20, 40, dw - 40, 930, 50); fillStroke(g, 'rgba(255,255,255,0.95)', 10); g.clip();
  g.fillStyle = mode === 'eye' ? '#2a2f48' : '#dfeefa'; g.fillRect(0, 40, dw, top - 40);
  const layer = (y0, y1, c) => { g.beginPath(); g.moveTo(0, y0); for (let x = 0; x <= dw; x += 20) g.lineTo(x, y0 + Math.sin(x / 70) * 10); g.lineTo(dw, y1); g.lineTo(0, y1); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = 'rgba(80,40,30,0.35)'; g.lineWidth = 5; g.stroke(); };
  layer(top, 1000, '#f6d2b4'); layer(top + 70, 1000, '#f0b4a0'); layer(top + 420, 1000, '#f6e0a0');
  const vy = 640; g.beginPath(); g.roundRect(-20, vy - 70, dw + 40, 140, 70); fillStroke(g, lg(g, 0, vy - 70, 0, vy + 70, [[0, '#a8283a'], [1, DARK]]), 8);
  for (let i = 0; i < 6; i++) { const x = ((i * 190 + ph * 50) % (dw + 200)) - 100; ell(g, x, vy, 34, 20); g.fillStyle = '#c84050'; g.fill(); }
  g.restore();
  txt(g, 'KULIT', x0 + 20, top + 36, 46, '#7a4a3a', 'left'); txt(g, 'VENA', x0 + 20, vy, 52, '#ffffff', 'left', 10);
  if (mode === 'red' || mode === 'eye') { const kk = mode === 'eye' ? 1 : C(k * 1.3); const sx = dw * 0.34;
    arrow(g, [[sx - 60, 80], [sx, top], [sx + 50, vy - 40]], BRIGHT, 26, kk, kk < 0.98);
    if (kk >= 0.98 && mode === 'red') { const a = C((k - 0.77) / 0.2); ell(g, sx + 55, vy - 20, 40 + 30 * a, 26 + 20 * a); g.fillStyle = `rgba(255,220,200,${0.6 * (1 - a)})`; g.fill(); } }
  if (mode === 'blue' || mode === 'eye') { const kk = mode === 'eye' ? 1 : C(k * 1.2); const sx = dw * 0.66;
    arrow(g, [[sx - 80, 80], [sx, top + 90], [sx + 80, 80]], BLUE, 26, kk); }
  if (mode === 'eye') { const cx = dw / 2, cy = 120; for (let i = 0; i < 3; i++) arrow(g, [[dw * 0.5 + (i - 1) * 140, top - 10], [cx + (i - 1) * 40, cy + 110]], BLUE, 18, C(k * 1.5 - i * 0.15));
    arrow(g, [[dw * 0.3, top - 10], [cx - 60, cy + 110]], '#ff6a6a', 10, C(k * 1.5 - 0.6));
    ell(g, cx, cy, 150, 90); fillStroke(g, '#ffffff', 10); ell(g, cx, cy + 6, 66, 66); fillStroke(g, '#5a3a24', 6); ell(g, cx, cy + 6, 32, 32); g.fillStyle = OL; g.fill(); ell(g, cx - 20, cy - 14, 14, 14); g.fillStyle = '#fff'; g.fill(); }
}
/** Noble (generic, centuries ago) showing the back of a pale hand with visible blue-looking veins + scroll "sangre azul". k reveals scroll. */
export function noble(g, dw, k = 1) {
  g.save(); g.fillStyle = lg(g, 0, 0, 0, 1000, [[0, '#6a3a5a'], [1, '#3a1e34']]); g.beginPath(); g.roundRect(20, 60, dw - 40, 900, 50); g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  g.strokeStyle = '#d8b04a'; g.lineWidth = 10; g.beginPath(); g.roundRect(46, 86, dw - 92, 848, 36); g.stroke();
  g.save(); g.translate(dw / 2 - 260, 130); g.scale(0.86, 0.86); drawChar(g, CAST.ningrat, { expr: 'skeptic', look: [0.3, 0], L: 'hang', R: 'chin' }); g.restore();
  // pale hand inset with blue-looking veins
  g.save(); g.translate(dw / 2 + 210, 640); ell(g, 0, 0, 150, 120); fillStroke(g, '#fbf1ea', 8); g.strokeStyle = 'rgba(90,130,220,0.8)'; g.lineWidth = 9; g.lineCap = 'round';
  for (const [a, b] of [[-90, -40], [-40, 10], [10, 60]]) { g.beginPath(); g.moveTo(a, 90); g.quadraticCurveTo(a + 20, 0, b, -90); g.stroke(); } g.restore();
  const s = C(k); if (s > 0) { g.save(); g.translate(dw / 2, 850); g.scale(s, 1); g.beginPath(); g.roundRect(-300, -60, 600, 120, 20); fillStroke(g, '#f4e6c0', 8);
    for (const d of [-1, 1]) { ell(g, d * 300, 0, 26, 66); fillStroke(g, '#e0cc98', 6); } txt(g, 'sangre azul', 0, 4, 76, '#2a3a8a'); g.restore(); }
  g.restore();
}
