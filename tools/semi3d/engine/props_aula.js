// Props for series "Panggilan Jam Empat S2" (2 Des 2026). Design space dw x 1000.
import { OL, ell, fillStroke, lg, ball } from './chars.js';
const panel = (g, x, y, w, h, fill = '#121a2e', r = 50) => { g.beginPath(); g.roundRect(x, y, w, h, r); fillStroke(g, fill, 12); };
const txt = (g, t, x, y, size, col = '#ffffff', align = 'left', stroke = 0) => { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle';
  if (stroke) { g.lineWidth = stroke; g.strokeStyle = OL; g.strokeText(t, x, y); } g.fillStyle = col; g.fillText(t, x, y); g.textBaseline = 'alphabetic'; };
/** playlist window. o: {items:[...], cur, prog (0..1), title, del (delete button state: 'off'|'on'), cut} */
export function playlist(g, dw, o = {}) {
  const items = o.items || [], x = 40, y = 120, w = dw - 80, h = 140 + items.length * 120 + 150;
  panel(g, x, y, w, h);
  g.fillStyle = '#1f2c4a'; g.beginPath(); g.roundRect(x + 14, y + 14, w - 28, 100, 36); g.fill();
  txt(g, o.title || '▶ PLAYLIST GLADI', x + 50, y + 64, 58, '#7fd0ff');
  for (const [i, c] of [[0, '#ff5f57'], [1, '#febc2e'], [2, '#28c840']]) { ell(g, x + w - 60 - i * 50, y + 64, 16, 16); g.fillStyle = c; g.fill(); }
  items.forEach((it, i) => { const yy = y + 140 + i * 120, on = i === o.cur;
    g.beginPath(); g.roundRect(x + 30, yy, w - 60, 100, 26); g.fillStyle = on ? (o.curCol || '#2f6aff') : '#1a2440'; g.fill();
    if (on) { g.lineWidth = 8; g.strokeStyle = '#ffe81a'; g.stroke(); }
    txt(g, (on ? '▶ ' : '') + it, x + 60, yy + 52, on ? 62 : 56, on ? '#ffffff' : '#b8c8e8'); });
  const by = y + h - 110; g.fillStyle = '#2a3658'; g.fillRect(x + 50, by, w - 100, 22); g.fillStyle = '#ffd23a'; g.fillRect(x + 50, by, (w - 100) * (o.prog || 0), 22);
  if (o.del) { g.beginPath(); g.roundRect(x + w - 330, by + 34, 280, 64, 20); fillStroke(g, o.del === 'on' ? '#e0362f' : '#5a5a66', 6); txt(g, 'HAPUS', x + w - 190, by + 67, 44, o.del === 'on' ? '#fff' : '#a0a0aa', 'center');
    if (o.del === 'off') { g.strokeStyle = '#ff5050'; g.lineWidth = 10; g.beginPath(); g.moveTo(x + w - 320, by + 40); g.lineTo(x + w - 60, by + 92); g.stroke(); } }
}
/** digital wall clock */
export function clock(g, dw, t = '16.07', col = '#ff4a4a') {
  panel(g, 60, 330, dw - 120, 340, '#1a1a22', 60);
  g.font = 'bold 230px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 30; g.fillText(t, dw / 2, 505); g.shadowBlur = 0; g.textBaseline = 'alphabetic';
}
/** waveform editor card (cut tool). o: {sel:[a,b] (0..1) selected region, cut (bool: region removed), label} */
export function waveEdit(g, dw, o = {}) {
  const x = 40, y = 200, w = dw - 80, h = 600; panel(g, x, y, w, h, '#14182a');
  txt(g, o.label || 'GALIH.wav', x + 50, y + 70, 56, '#7fd0ff');
  const n = 90, cx0 = x + 50, cw = w - 100, cy = y + 330;
  if (o.sel) { g.fillStyle = 'rgba(255,80,80,.28)'; g.fillRect(cx0 + cw * o.sel[0], y + 150, cw * (o.sel[1] - o.sel[0]), 360); }
  if (o.keep) { g.fillStyle = 'rgba(80,255,140,.25)'; g.fillRect(cx0 + cw * o.keep[0], y + 150, cw * (o.keep[1] - o.keep[0]), 360); }
  for (let i = 0; i < n; i++) { const u = i / n; if (o.cut && o.sel && u >= o.sel[0] && u <= o.sel[1]) continue;
    const a = Math.abs(Math.sin(i * 1.7) * Math.sin(i * 0.31)) * 150 + 12; g.fillStyle = o.keep && u >= o.keep[0] && u <= o.keep[1] ? '#5aff9a' : '#7fb0ff'; g.fillRect(cx0 + u * cw, cy - a, cw / n * 0.6, a * 2); }
  (o.words || []).forEach(([t, u, col]) => txt(g, t, cx0 + cw * u, y + 545, 50, col || '#ffffff', 'center'));
}
/** big countdown number in a ring */
export function countdown(g, dw, n, k = 0) {
  const cx = dw / 2, cy = 500, r = 330; ell(g, cx, cy, r, r); fillStroke(g, 'rgba(20,10,20,.85)', 14);
  g.strokeStyle = '#ff3b3b'; g.lineWidth = 34; g.beginPath(); g.arc(cx, cy, r - 40, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - k)); g.stroke();
  txt(g, String(n), cx, cy + 10, 360, '#ffffff', 'center', 30);
}
/** stamp / label pill */
export function stamp(g, dw, t, col = '#e0362f', rot = -0.12) {
  g.save(); g.translate(dw / 2, 500); g.rotate(rot); g.beginPath(); g.roundRect(-dw / 2 + 50, -150, dw - 100, 300, 40); g.lineWidth = 26; g.strokeStyle = col; g.stroke();
  txt(g, t, 0, 10, Math.min(190, (dw - 180) / (t.length * 0.62)), col, 'center'); g.restore();
}
/** handheld microphone */
export function micHand(g, x, y) { g.save(); g.translate(x, y); g.rotate(-0.5); g.beginPath(); g.roundRect(-14, -120, 28, 120, 10); fillStroke(g, '#2a2a30', 5); ball(g, 0, -138, 30, '#8a8f9a'); g.restore(); ball(g, x, y, 21, '#ffffff'); }
/** cable loop held in hand */
export function cableHand(g, x, y) { g.save(); g.translate(x, y + 10); g.strokeStyle = '#141418'; g.lineWidth = 10; for (let i = 0; i < 3; i++) { ell(g, 0, 30, 40 + i * 6, 54 + i * 6); g.stroke(); } g.restore(); ball(g, x, y, 21, '#ffffff'); }
/** name/role tag */
export function nameTag(g, dw, name, sub, col = '#2f6aff') {
  g.beginPath(); g.roundRect(40, 330, dw - 80, 340, 60); fillStroke(g, '#ffffff', 12);
  g.beginPath(); g.roundRect(40, 330, dw - 80, 130, [60, 60, 0, 0]); g.fillStyle = col; g.fill(); g.lineWidth = 12; g.strokeStyle = OL; g.beginPath(); g.roundRect(40, 330, dw - 80, 340, 60); g.stroke();
  txt(g, name, dw / 2, 398, 92, '#ffffff', 'center'); txt(g, sub, dw / 2, 568, 84, '#1d2340', 'center');
}
