// HUD cards for "Paus 52 Hertz" (3 Des 2026).
import { OL, ell, fillStroke, lg } from './chars.js';
const panel = (g, dw) => { g.beginPath(); g.roundRect(40, 80, dw - 80, 840, 50); fillStroke(g, 'rgba(14,30,56,0.92)', 10); };
/** Map of the North Pacific with hydrophone dots that pop in with k. */
export function pacificMap(g, dw, k = 1) {
  panel(g, dw); g.save(); g.beginPath(); g.roundRect(70, 110, dw - 140, 780, 36); g.clip(); g.fillStyle = '#2a6a9a'; g.fillRect(0, 0, dw, 1000);
  g.fillStyle = '#d8c89a'; g.strokeStyle = OL; g.lineWidth = 6;
  g.beginPath(); g.moveTo(70, 110); g.lineTo(dw * 0.3, 110); g.bezierCurveTo(dw * 0.34, 300, dw * 0.22, 500, dw * 0.14, 700); g.lineTo(70, 760); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(dw - 70, 110); g.lineTo(dw * 0.72, 110); g.bezierCurveTo(dw * 0.76, 330, dw * 0.82, 560, dw * 0.86, 890); g.lineTo(dw - 70, 890); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#ffffff'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.fillText('PASIFIK UTARA', dw / 2, 470);
  const dots = [[0.36, 0.25], [0.5, 0.2], [0.62, 0.3], [0.68, 0.5], [0.45, 0.62], [0.58, 0.72], [0.3, 0.75]];
  dots.forEach(([x, y], i) => { if (k <= i / dots.length) return; ell(g, x * dw, 110 + y * 780, 20, 20); fillStroke(g, '#f2c23a', 6); });
  g.restore(); g.fillStyle = '#ffffff'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('● MIKROFON BAWAH LAUT', dw / 2, 870);
}
/** Waveform with a big frequency label. */
export function waveCard(g, dw, ph = 0, label = '52 Hz') {
  panel(g, dw); g.strokeStyle = '#7ae0ff'; g.lineWidth = 12; g.beginPath();
  for (let x = 90; x < dw - 90; x += 4) { const t = (x - 90) / (dw - 180); const y = 360 + Math.sin(t * Math.PI * 2 * 5.2 + ph) * 120 * Math.sin(t * Math.PI); x > 90 ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 230px sans-serif'; g.lineWidth = 26; g.strokeStyle = OL; g.strokeText(label, dw / 2, 700); g.fillStyle = '#ffe81a'; g.fillText(label, dw / 2, 700); g.textBaseline = 'alphabetic';
}
/** Frequency bars: blue whale, fin whale, the 52 Hz whale. */
export function freqBars(g, dw, k = 1) {
  panel(g, dw); const base = 700, items = [['PAUS BIRU', 18, '±15–20 Hz', '#5a7ab0'], ['PAUS SIRIP', 20, '±20 Hz', '#8a8f9a'], ['PAUS 52', 52, '52 Hz', '#ffd23a']];
  items.forEach(([n, v, l, c], i) => { const w = (dw - 240) / 3, x = 120 + i * w + w * 0.15, h = 520 * v / 52 * Math.min(1, k * 1.5 - i * 0.25 > 0 ? Math.min(1, k * 1.5 - i * 0.25) : 0);
    g.beginPath(); g.roundRect(x, base - h, w * 0.7, Math.max(2, h), 16); fillStroke(g, c, 8);
    g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = 'bold 34px sans-serif'; const [a1, a2] = n.split(' '); g.fillText(a1, x + w * 0.35, base + 50); g.fillText(a2, x + w * 0.35, base + 92); g.font = 'bold 30px sans-serif'; g.fillStyle = '#bfe6ff'; g.fillText(l, x + w * 0.35, base + 138); });
}
/** Route map: known whale routes vs the zig-zag route. */
export function routeMap(g, dw, k = 1) {
  panel(g, dw); g.save(); g.beginPath(); g.roundRect(70, 110, dw - 140, 780, 36); g.clip(); g.fillStyle = '#2a6a9a'; g.fillRect(0, 0, dw, 1000);
  g.strokeStyle = 'rgba(220,230,240,.7)'; g.lineWidth = 10; g.setLineDash([22, 16]);
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(dw * 0.7 + i * 30, 140); g.bezierCurveTo(dw * 0.62 + i * 20, 400, dw * 0.66, 620, dw * 0.74 + i * 20, 880); g.stroke(); } g.setLineDash([]);
  const pts = [[0.3, 0.12], [0.46, 0.2], [0.36, 0.3], [0.52, 0.38], [0.4, 0.48], [0.56, 0.56], [0.38, 0.66], [0.5, 0.76], [0.42, 0.86]];
  g.strokeStyle = '#ff4a3a'; g.lineWidth = 14; g.beginPath(); const n = Math.max(1, Math.floor(k * (pts.length - 1) + 1e-6));
  for (let i = 0; i <= n; i++) { const [x, y] = pts[i]; i ? g.lineTo(x * dw, 110 + y * 780) : g.moveTo(x * dw, 110 + y * 780); } g.stroke(); g.restore();
  g.textAlign = 'center'; g.font = 'bold 38px sans-serif'; g.fillStyle = '#ff8a7a'; g.fillText('PAUS 52', dw * 0.3, 960 - 30); g.fillStyle = '#e8eef4'; g.fillText('PAUS LAIN', dw * 0.72, 960 - 30);
}
/** Two hypothesis icons. */
export function guesses(g, dw, k = 1) {
  panel(g, dw); g.textAlign = 'center';
  const whaleIcon = (x, y, c1, c2) => { g.save(); g.translate(x, y); g.beginPath(); g.ellipse(0, 0, 150, 60, 0, 0, Math.PI * 2); g.fillStyle = c1; g.fill(); if (c2) { g.save(); g.clip(); g.fillStyle = c2; g.fillRect(0, -80, 200, 160); g.restore(); } g.lineWidth = 8; g.strokeStyle = OL; g.stroke();
    g.beginPath(); g.moveTo(-140, 0); g.lineTo(-230, -50); g.lineTo(-215, 0); g.lineTo(-230, 50); g.closePath(); g.fillStyle = c2 || c1; g.fill(); g.stroke(); ell(g, 100, -10, 10, 10); g.fillStyle = OL; g.fill(); g.restore(); };
  whaleIcon(dw / 2 + 40, 280, '#5a7ab0', '#8a8f9a'); g.fillStyle = '#ffffff'; g.font = 'bold 60px sans-serif'; g.fillText('CAMPURAN?', dw / 2, 430);
  if (k > 0.5) { whaleIcon(dw / 2 + 40, 640, '#4a6a8a'); g.fillStyle = '#ff6a5a'; g.font = 'bold 110px sans-serif'; g.fillText('!', dw / 2 + 140, 660); g.fillStyle = '#ffffff'; g.font = 'bold 60px sans-serif'; g.fillText('KELAINAN?', dw / 2, 800); }
}
export function qmark(g, dw) { g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 700px sans-serif'; g.lineWidth = 50; g.strokeStyle = OL; g.strokeText('?', dw / 2, 520); g.fillStyle = '#ffe81a'; g.fillText('?', dw / 2, 520); g.textBaseline = 'alphabetic'; }
export function endCard(g, dw) {
  g.beginPath(); g.roundRect(60, 260, dw - 120, 480, 60); fillStroke(g, '#1d2340', 12);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 20; g.strokeStyle = OL; g.font = 'bold 190px sans-serif'; g.strokeText('BRAINOVA', dw / 2, 430); g.fillStyle = '#ffe81a'; g.fillText('BRAINOVA', dw / 2, 430);
  g.font = 'bold 90px sans-serif'; g.fillStyle = '#ffffff'; g.fillText('TULIS KOMENTARMU', dw / 2, 610); g.textBaseline = 'alphabetic';
}
