// HUD cards for "Upsweep" (8 Des 2026, fakta).
import { OL, ell, fillStroke, lg } from './chars.js';
const panel = (g, dw) => { g.beginPath(); g.roundRect(40, 80, dw - 80, 840, 50); fillStroke(g, 'rgba(14,30,56,0.92)', 10); };
const label = (g, dw, t, y, size = 54, col = '#ffffff') => { g.fillStyle = col; g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, dw / 2, y); g.textBaseline = 'alphabetic'; };
/** spectrogram: rising "upsweep" strokes appear left to right with k; amp scales brightness/size (fades for "melemah") */
export function spectro(g, dw, k = 1, amp = 1, title = '') {
  panel(g, dw); g.save(); g.beginPath(); g.roundRect(80, 140, dw - 160, 640, 30); g.clip();
  g.fillStyle = '#0a1430'; g.fillRect(0, 0, dw, 1000);
  g.strokeStyle = 'rgba(120,160,220,.15)'; g.lineWidth = 2; for (let y = 180; y < 780; y += 60) { g.beginPath(); g.moveTo(80, y); g.lineTo(dw - 80, y); g.stroke(); }
  const n = 7; for (let i = 0; i < n; i++) { if (k <= i / n) continue; const x0 = 120 + i * (dw - 240) / n, w = (dw - 240) / n * 0.7;
    const gr = g.createLinearGradient(x0, 0, x0 + w, 0); gr.addColorStop(0, `rgba(255,230,60,${0.35 * amp})`); gr.addColorStop(1, `rgba(255,120,40,${amp})`);
    g.strokeStyle = gr; g.lineWidth = 10 + 18 * amp; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, 690); g.quadraticCurveTo(x0 + w * 0.6, 680, x0 + w, 690 - 380 * (0.4 + 0.6 * amp)); g.stroke(); }
  g.restore();
  g.fillStyle = '#9ab8e0'; g.font = 'bold 34px sans-serif'; g.textAlign = 'left'; g.fillText('FREKUENSI ↑', 90, 125); g.textAlign = 'right'; g.fillText('WAKTU →', dw - 90, 830);
  if (title) { g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 150px sans-serif'; g.lineWidth = 22; g.strokeStyle = OL; g.strokeText(title, dw / 2, 460); g.fillStyle = '#ffe81a'; g.fillText(title, dw / 2, 460); g.textBaseline = 'alphabetic'; }
}
/** 12-month bars, peaks in spring (Mar-May) and autumn (Sep-Nov); k reveals */
export function months(g, dw, k = 1) {
  panel(g, dw); const M = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], v = [0.3, 0.4, 0.7, 0.95, 0.75, 0.35, 0.25, 0.3, 0.7, 0.95, 0.75, 0.35];
  const x0 = 110, bw = (dw - 220) / 12;
  M.forEach((m, i) => { const h = 520 * v[i] * Math.min(1, k * 1.4); const peak = i === 3 || i === 9;
    g.beginPath(); g.roundRect(x0 + i * bw + 6, 760 - h, bw - 12, h, 10); fillStroke(g, peak ? '#ffe81a' : '#5a8ad0', 5);
    g.fillStyle = '#ffffff'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText(m, x0 + i * bw + bw / 2, 820);
    if (peak && k > 0.7) { ell(g, x0 + i * bw + bw / 2, 760 - h - 40, 26, 26); fillStroke(g, '#ff7a3a', 6); } });
  g.font = 'bold 46px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#ffe81a'; g.fillText('SEMI', x0 + 3.5 * bw, 170); g.fillText('GUGUR', x0 + 9.5 * bw, 170);
}
/** South Pacific map with a marker at ~54°S 140°W */
export function southMap(g, dw, k = 1) {
  panel(g, dw); g.save(); g.beginPath(); g.roundRect(70, 110, dw - 140, 780, 36); g.clip(); g.fillStyle = '#2a6a9a'; g.fillRect(0, 0, dw, 1000);
  g.fillStyle = '#d8c89a'; g.strokeStyle = OL; g.lineWidth = 6;
  // Australia + NZ (left), South America (right), Antarctica (bottom)
  g.beginPath(); g.moveTo(70, 160); g.lineTo(dw * 0.2, 170); g.bezierCurveTo(dw * 0.24, 260, dw * 0.18, 330, 70, 340); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(dw * 0.27, 400, 22, 60, 0.5, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(dw - 70, 110); g.lineTo(dw * 0.83, 110); g.bezierCurveTo(dw * 0.86, 300, dw * 0.85, 500, dw * 0.88, 640); g.lineTo(dw - 70, 640); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#f2f6fa'; g.beginPath(); g.moveTo(70, 890); g.lineTo(70, 800); g.bezierCurveTo(dw * 0.3, 760, dw * 0.7, 780, dw - 70, 810); g.lineTo(dw - 70, 890); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.setLineDash([14, 12]); for (const y of [300, 500, 700]) { g.beginPath(); g.moveTo(70, y); g.lineTo(dw - 70, y); g.stroke(); } g.setLineDash([]);
  g.fillStyle = 'rgba(255,255,255,.8)'; g.font = 'bold 30px sans-serif'; g.textAlign = 'left'; g.fillText('30°LS', 84, 290); g.fillText('45°LS', 84, 490); g.fillText('60°LS', 84, 690);
  const mx = dw * 0.6, my = 570; if (k > 0.2) { const r = 30 + 50 * Math.min(1, k); g.strokeStyle = '#ff5a3a'; g.lineWidth = 10; ell(g, mx, my, r, r); g.stroke(); ell(g, mx, my, 16, 16); fillStroke(g, '#ffe81a', 6); }
  g.restore(); label(g, dw, 'PASIFIK SELATAN', 175, 46, '#ffffff'); if (k > 0.5) label(g, dw, '± 54°LS, 140°BB', 860, 50, '#ffe81a');
}
/** split choice: research ship vs rocket */
export function split(g, dw, k = 1) {
  const w2 = dw / 2;
  g.save(); g.beginPath(); g.roundRect(40, 120, dw - 80, 760, 50); g.clip();
  g.fillStyle = '#2a6a9a'; g.fillRect(0, 0, w2, 1000); g.fillStyle = '#5ab0e0'; g.fillRect(0, 120, w2, 360);
  g.fillStyle = '#10142e'; g.fillRect(w2, 0, w2, 1000); g.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) g.fillRect(w2 + ((i * 97) % w2), 130 + ((i * 53) % 700), 4, 4);
  // ship
  g.save(); g.translate(w2 / 2, 520); g.beginPath(); g.moveTo(-170, -10); g.lineTo(170, -10); g.lineTo(130, 70); g.lineTo(-140, 70); g.closePath(); fillStroke(g, '#f4f4f0', 7);
  g.beginPath(); g.roundRect(-80, -100, 120, 90, 8); fillStroke(g, '#e8e8e4', 6); g.fillStyle = '#2a4a7a'; g.fillRect(-64, -80, 30, 24); g.fillRect(-20, -80, 30, 24);
  g.beginPath(); g.moveTo(80, -10); g.lineTo(80, -150); g.lineTo(130, -10); g.strokeStyle = OL; g.lineWidth = 7; g.stroke(); g.fillStyle = '#d8402a'; g.fillRect(-170, 20, 340, 14); g.restore();
  g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(40, 620 + i * 60); g.quadraticCurveTo(w2 / 2, 600 + i * 60, w2 - 20, 620 + i * 60); g.stroke(); }
  // rocket
  const ry = 560 - 120 * k; g.save(); g.translate(w2 + w2 / 2, ry); g.beginPath(); g.moveTo(0, -200); g.quadraticCurveTo(60, -120, 55, 80); g.lineTo(-55, 80); g.quadraticCurveTo(-60, -120, 0, -200); fillStroke(g, '#f2f2f6', 7);
  ell(g, 0, -60, 26, 26); fillStroke(g, '#5ab0e0', 6); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 55, 20); g.lineTo(s * 100, 110); g.lineTo(s * 55, 80); g.closePath(); fillStroke(g, '#d8402a', 6); }
  g.beginPath(); g.moveTo(-40, 85); g.quadraticCurveTo(0, 260, 40, 85); fillStroke(g, '#ffb03a', 5); g.restore();
  g.restore(); g.beginPath(); g.roundRect(40, 120, dw - 80, 760, 50); g.strokeStyle = OL; g.lineWidth = 10; g.stroke(); g.beginPath(); g.moveTo(w2, 120); g.lineTo(w2, 880); g.stroke();
  g.fillStyle = '#ffffff'; g.font = 'bold 60px sans-serif'; g.textAlign = 'center'; g.fillText('LAUT', w2 / 2, 215); g.fillText('ANGKASA', w2 + w2 / 2, 215);
  ell(g, w2, 500, 70, 70); fillStroke(g, '#ffe81a', 8); g.fillStyle = OL; g.font = 'bold 60px sans-serif'; g.textBaseline = 'middle'; g.fillText('VS', w2, 502); g.textBaseline = 'alphabetic';
}
