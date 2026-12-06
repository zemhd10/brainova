// Props for "Buku Ronda" (7 Des 2026): hand props + HUD cards (buku ronda pages).
import { OL, ell, fillStroke, lg } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
/** long iron torch held in a hand, lens pointing up-out. */
export const torchHand = mk('torch', (g, x, y) => { g.save(); g.translate(x, y - 20); g.rotate(-1.1);
  g.beginPath(); g.roundRect(-18, -20, 150, 36, 10); fillStroke(g, lg(g, 0, -20, 0, 16, [[0, '#c8ccd4'], [1, '#6a6e78']]), 5);
  g.beginPath(); g.roundRect(120, -30, 40, 56, 8); fillStroke(g, '#8a8e98', 5); ell(g, 162, -2, 10, 26); fillStroke(g, '#fffbe8', 4); g.restore(); });
export const penHand = mk('pen', (g, x, y) => { g.save(); g.translate(x, y - 10); g.rotate(0.6); g.beginPath(); g.roundRect(-6, -60, 12, 80, 4); fillStroke(g, '#2a4a9a', 4); g.restore(); });
export const kentHand = mk('kent', (g, x, y) => { g.save(); g.translate(x, y - 10); g.rotate(-0.4); g.beginPath(); g.roundRect(-8, -110, 16, 120, 6); fillStroke(g, '#8a6a3a', 4); g.restore(); });
const paper = (g, dw, col = '#efe3c2') => { g.beginPath(); g.roundRect(40, 60, dw - 80, 880, 18); fillStroke(g, lg(g, 0, 60, 0, 940, [[0, col], [1, '#d8c69a']]), 12);
  g.strokeStyle = 'rgba(120,90,50,.25)'; g.lineWidth = 3; for (let y = 200; y < 900; y += 70) { g.beginPath(); g.moveTo(80, y); g.lineTo(dw - 80, y); g.stroke(); } };
/** inside cover: Kakek's handwritten rule; k = reveal 0..1 (lines appear). */
export function coverRule(g, dw, k = 1) {
  paper(g, dw, '#e8d8b0');
  g.fillStyle = 'rgba(90,60,30,.18)'; for (let i = 0; i < 9; i++) { ell(g, 120 + i * 90 % (dw - 200), 240 + (i * 137) % 600, 40, 26); g.fill(); }
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#2f4a8a'; g.font = 'italic bold 66px serif';
  const L = ['Aturan pos:', 'Lewat jam 2,', 'jangan sebut', 'nama orang', 'yang pulang.'];
  L.forEach((l, i) => { if (k * L.length > i) { g.globalAlpha = Math.min(1, k * L.length - i); g.fillText(l, 100, 230 + i * 140); } }); g.globalAlpha = 1;
  g.font = 'italic 46px serif'; g.fillStyle = '#4a3a2a'; g.fillText('— Kakek', dw - 330, 880); g.textBaseline = 'alphabetic';
}
/** page of names, each struck through; strike = how many lines struck (fractional = drawing), extra: {mine:'Arka', mineK, year} */
export function namesPage(g, dw, names, strike = 99, o = {}) {
  paper(g, dw, o.old ? '#e0cc98' : '#efe3c2');
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = 'italic bold 60px serif';
  names.forEach((n, i) => { const y = 200 + i * 105; g.fillStyle = o.old ? '#3a5a9a' : '#22305a'; g.fillText(n, 110, y);
    const w = g.measureText(n).width; const s = Math.max(0, Math.min(1, strike - i));
    if (s > 0) { g.strokeStyle = '#a8241e'; g.lineWidth = 9; g.beginPath(); g.moveTo(96, y + 4); g.lineTo(96 + (w + 30) * s, y - 4); g.stroke(); } });
  if (o.year) { g.font = 'bold 54px serif'; g.fillStyle = '#6a4a2a'; g.fillText(o.year, dw - 330, 880); }
  if (o.finger) { g.save(); g.translate(dw * 0.4 + (1 - o.finger) * 400, 260); g.beginPath(); g.roundRect(-60, -40, 380, 90, 45); fillStroke(g, '#b98258', 8); g.restore(); }
  g.textBaseline = 'alphabetic';
}
/** soft torch glare (radial) for HUD. */
export function glare(g, dw, a = 1) { const gr = g.createRadialGradient(dw / 2, 500, 10, dw / 2, 500, 480); gr.addColorStop(0, `rgba(255,255,250,${a})`); gr.addColorStop(0.25, `rgba(240,245,255,${0.6 * a})`); gr.addColorStop(1, 'rgba(240,245,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, dw, 1000); }
/** breath mist puff. */
export function breath(g, dw, k = 0) { g.fillStyle = `rgba(235,242,255,${0.55 * (1 - k)})`; for (let i = 0; i < 4; i++) { ell(g, dw / 2 + i * 50 * k, 520 - i * 40 * k, 50 + i * 26 * k, 34 + i * 20 * k); g.fill(); } }
