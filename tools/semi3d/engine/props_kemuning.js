// Props for "Lampu Merah Kemuning" (9 Des 2026): LED countdown, inhaler, throttle hand, headlight glare, bar counter.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
/** blue inhaler held in a hand */
export const inhalerHand = mk('inhaler', (g, x, y) => { g.save(); g.translate(x + 4, y - 40); g.rotate(-0.2);
  g.beginPath(); g.roundRect(-20, -46, 40, 70, 10); fillStroke(g, '#2f7fe0', 4); g.beginPath(); g.roundRect(-24, 18, 48, 22, 6); fillStroke(g, '#e8eef6', 4);
  g.restore(); ball(g, x, y, 22, '#ffffff'); });
/** big LED countdown board (2 digits) */
export function ledCount(g, dw, txt = '99', col = '#ff3a2a', red = 1) {
  g.beginPath(); g.roundRect(40, 120, dw - 80, 760, 40); fillStroke(g, '#15161c', 14);
  // signal head on the left, LED panel on the right
  const hx = 160; g.beginPath(); g.roundRect(hx - 90, 170, 180, 660, 30); fillStroke(g, '#1e2028', 8);
  [['#ff2a1e', '#3a0a08'], ['#3a2a10', '#3a2a10'], ['#0a3a1a', '#2aff6a']].forEach(([on, off], i) => { const c = i === 0 ? (red ? on : off) : i === 2 ? (red ? on : off) : on;
    ell(g, hx, 280 + i * 220, 72, 72); g.fillStyle = c; if ((i === 0 && red) || (i === 2 && !red)) { g.shadowColor = c; g.shadowBlur = 50; } g.fill(); g.shadowBlur = 0; g.lineWidth = 6; g.strokeStyle = OL; g.stroke(); });
  g.fillStyle = '#0c0606'; g.fillRect(300, 230, dw - 380, 540);
  g.fillStyle = 'rgba(255,50,30,0.09)'; for (let x = 310; x < dw - 90; x += 24) for (let y = 240; y < 760; y += 24) g.fillRect(x, y, 13, 13);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 420px monospace'; g.shadowColor = col; g.shadowBlur = 50; g.fillStyle = col; g.fillText(txt, 300 + (dw - 380) / 2, 515); g.shadowBlur = 0;
  g.textBaseline = 'alphabetic';
}
/** inhaler close-up with dose counter "000" (empty) */
export function inhalerBig(g, dw, shakeA = 0) {
  g.save(); g.translate(dw / 2, 520); g.rotate(-0.12 + shakeA);
  g.beginPath(); g.roundRect(-150, -330, 300, 480, 60); fillStroke(g, lg(g, -150, 0, 150, 0, [[0, '#5aa0ff'], [0.5, '#2f7fe0'], [1, '#1e5ab0']]), 14);
  g.beginPath(); g.roundRect(-180, 130, 360, 170, 36); fillStroke(g, lg(g, 0, 130, 0, 300, [[0, '#f4f8fc'], [1, '#c8d4e0']]), 14);
  g.beginPath(); g.roundRect(-70, -240, 140, 100, 14); fillStroke(g, '#ffffff', 8); g.fillStyle = '#d8302a'; g.font = 'bold 70px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('000', 0, -188);
  g.fillStyle = '#ffffff'; g.font = 'bold 44px sans-serif'; g.fillText('KOSONG', 0, -60);
  g.restore(); g.textBaseline = 'alphabetic';
}
/** right hand on the throttle grip; k 0..1 = twist */
export function throttle(g, dw, k = 0, sleeve = '#2fb34a') {
  const cx = dw / 2; g.save(); g.translate(cx, 560);
  g.beginPath(); g.roundRect(-dw / 2 + 20, -40, dw - 40, 90, 20); fillStroke(g, '#2a2c34', 10);           // handlebar
  g.save(); g.rotate(-k * 0.0); g.beginPath(); g.roundRect(-40, -60, 330, 130, 40); fillStroke(g, '#1a1a1e', 10);
  g.strokeStyle = '#3a3a44'; g.lineWidth = 8; for (let i = 0; i < 9; i++) { const xx = -10 + i * 34 + k * 20; g.beginPath(); g.moveTo(xx, -50); g.lineTo(xx - 12, 60); g.stroke(); } g.restore();
  g.beginPath(); g.moveTo(-420, 420); g.lineTo(-260, 80); g.lineTo(-40, 120); g.lineTo(-120, 420); g.closePath(); fillStroke(g, sleeve, 12);
  g.save(); g.translate(120, 0); g.rotate(-k * 0.35);
  ell(g, 0, 0, 190, 130); fillStroke(g, rg(g, 0, 0, 10, 190, [[0, '#ffffff'], [1, '#d8d8e0']], -50, -40), 12);
  for (let i = 0; i < 4; i++) { ell(g, -110 + i * 72, 90, 40, 52); fillStroke(g, '#f2f2f6', 9); }
  g.restore();
  g.strokeStyle = '#ffe81a'; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.arc(120, 0, 300, -2.4, -2.4 + k * 1.3); g.stroke();
  if (k > 0.05) { const a = -2.4 + k * 1.3; const ex = 120 + Math.cos(a) * 300, ey = Math.sin(a) * 300; g.fillStyle = '#ffe81a'; g.beginPath(); g.moveTo(ex + Math.cos(a + 1.57) * 0 + Math.cos(a) * 40, ey + Math.sin(a) * 40); g.lineTo(ex + Math.cos(a + 1.57) * 50, ey + Math.sin(a + 1.57) * 50); g.lineTo(ex - Math.cos(a) * 40, ey - Math.sin(a) * 40); g.closePath(); g.fill(); }
  g.restore();
}
/** headlight glare from behind (alpha baked by caller) */
export function glare(g, dw) { const gr = g.createRadialGradient(dw / 2, 520, 10, dw / 2, 520, 520); gr.addColorStop(0, 'rgba(255,250,225,0.95)'); gr.addColorStop(0.25, 'rgba(255,240,200,0.55)'); gr.addColorStop(1, 'rgba(255,230,180,0)'); g.fillStyle = gr; g.fillRect(0, 0, dw, 1000); }
/** "N GARIS" counter chip */
export function barChip(g, dw, n) {
  g.beginPath(); g.roundRect(40, 330, dw - 80, 340, 60); fillStroke(g, 'rgba(20,24,40,0.88)', 12);
  for (let i = 0; i < 8; i++) { g.fillStyle = i < 8 - n ? '#5a6070' : '#ffffff'; g.fillRect(90 + i * ((dw - 180) / 8), 380, (dw - 180) / 8 - 18, 70); }
  g.fillStyle = '#ffe81a'; g.font = 'bold 120px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n + ' GARIS LAGI', dw / 2, 570); g.textBaseline = 'alphabetic';
}
