// Props for "Bau Hujan" (9 Des 2026): aroma swirl with bacteria, Streptomyces card, springtail, perfume bottle, ratio card.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
const microbe = (g, x, y, s = 1, col = '#5cc8a8') => { g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(-60, 0); g.bezierCurveTo(-40, -40, 0, 20, 20, -20); g.bezierCurveTo(40, -50, 70, -10, 80, -30); g.lineWidth = 26; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); g.lineWidth = 16; g.strokeStyle = col; g.stroke();
  for (let k = 0; k < 3; k++) { ell(g, 80 + k * 16, -44 - k * 16, 11, 11); fillStroke(g, '#e8d870', 4); }
  ell(g, -18, -6, 7, 9); g.fillStyle = OL; g.fill(); ell(g, 6, -4, 7, 9); g.fill(); g.restore(); };
/** wavy aroma lines with little bacteria riding them; ph 0..1 loops */
export function aromaSwirl(g, dw, ph = 0) {
  for (let i = 0; i < 3; i++) { g.beginPath(); for (let y = 900; y > 120; y -= 20) { const x = dw * (0.3 + i * 0.2) + Math.sin(y / 70 + ph * 6.283 + i) * 40; y === 900 ? g.moveTo(x, y) : g.lineTo(x, y); }
    g.lineWidth = 22; g.strokeStyle = 'rgba(42,32,48,0.5)'; g.stroke(); g.lineWidth = 12; g.strokeStyle = 'rgba(216,168,255,0.95)'; g.stroke(); }
  microbe(g, dw * 0.32, 700 - ph * 200, 1.0); microbe(g, dw * 0.66, 460 - ph * 200, 0.9, '#7ad8b8'); microbe(g, dw * 0.45, 300 - ph * 120, 0.8);
}
/** Streptomyces card: branching threads with spore chains + label */
export function strepto(g, dw, label = 'STREPTOMYCES') {
  g.beginPath(); g.roundRect(30, 120, dw - 60, 760, 60); fillStroke(g, 'rgba(250,244,230,0.96)', 12);
  const br = (x, y, a, len, d) => { if (d > 3) { for (let k = 0; k < 4; k++) { ell(g, x + Math.cos(a) * k * 22, y + Math.sin(a) * k * 22, 12, 12); fillStroke(g, '#e8c84a', 4); } return; }
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2) / 2 + 20, (y + y2) / 2, x2, y2); g.lineWidth = 22 - d * 4; g.strokeStyle = OL; g.stroke(); g.lineWidth = 13 - d * 3; g.strokeStyle = '#3fb08e'; g.stroke();
    br(x2, y2, a - 0.5, len * 0.72, d + 1); br(x2, y2, a + 0.45, len * 0.7, d + 1); };
  br(dw / 2, 760, -Math.PI / 2, 210, 0);
  g.fillStyle = '#2a2030'; g.font = 'italic bold 78px serif'; g.textAlign = 'center'; g.fillText(label, dw / 2, 850);
}
/** springtail (side view), ph = walk phase, spores = dots on its back */
export function springtail(g, x, y, s = 1, ph = 0, spores = 0, chew = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  for (let i = 0; i < 3; i++) { const a = Math.sin(ph * 6.283 + i * 2) * 0.3; g.beginPath(); g.moveTo(-40 + i * 40, 20); g.lineTo(-48 + i * 40 + a * 30, 70); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); }
  g.beginPath(); g.moveTo(-110, 10); g.quadraticCurveTo(-150, 60, -90, 70); g.lineWidth = 9; g.strokeStyle = OL; g.stroke();   // furcula
  g.beginPath(); g.ellipse(-20, 0, 110, 52, 0, 0, Math.PI * 2); fillStroke(g, lg(g, 0, -50, 0, 50, [[0, '#a8a0d8'], [1, '#6a5aa8']]), 7);
  g.strokeStyle = 'rgba(42,32,48,0.45)'; g.lineWidth = 5; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-80 + i * 34, -46); g.quadraticCurveTo(-74 + i * 34, 0, -80 + i * 34, 46); g.stroke(); }
  ell(g, 95, -10 + chew * 4, 50, 44); fillStroke(g, '#b8b0e8', 7);
  for (const k of [-1, 1]) { g.beginPath(); g.moveTo(110, -46); g.quadraticCurveTo(140 + k * 10, -110, 170 + k * 30, -120); g.lineWidth = 8; g.strokeStyle = OL; g.stroke(); }
  ell(g, 108, -20, 15, 18); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 4; g.strokeStyle = OL; g.stroke(); ell(g, 112, -18, 8, 11); g.fillStyle = OL; g.fill(); ell(g, 108, -24, 3, 3); g.fillStyle = '#fff'; g.fill();
  g.beginPath(); g.arc(128, 6 + chew * 6, 10, 0.2, 2.6); g.lineWidth = 5; g.strokeStyle = OL; g.stroke();
  for (let i = 0; i < spores; i++) { ell(g, -90 + (i * 37) % 150, -30 + ((i * 53) % 50), 9, 9); fillStroke(g, '#e8d870', 3); }
  g.restore();
}
export function springCard(g, dw, ph = 0, spores = 0, chew = 0) { springtail(g, dw / 2, 520, 2.2 * dw / 1000, ph, spores, chew); }
/** perfume bottle (mitti attar) */
export function bottle(g, dw, label = 'MITTI ATTAR') {
  const cx = dw / 2; g.beginPath(); g.moveTo(cx - 60, 300); g.lineTo(cx + 60, 300); g.lineTo(cx + 60, 360); g.quadraticCurveTo(cx + 230, 420, cx + 220, 640); g.quadraticCurveTo(cx + 200, 860, cx, 860); g.quadraticCurveTo(cx - 200, 860, cx - 220, 640); g.quadraticCurveTo(cx - 230, 420, cx - 60, 360); g.closePath();
  fillStroke(g, lg(g, cx - 220, 0, cx + 220, 0, [[0, '#e8b46a'], [0.5, '#c8843a'], [1, '#8a5420']]), 12);
  g.beginPath(); g.roundRect(cx - 80, 180, 160, 130, 20); fillStroke(g, '#7a4a2a', 10); ball(g, cx, 170, 50, '#c8a050');
  g.beginPath(); g.roundRect(cx - 170, 560, 340, 140, 18); fillStroke(g, '#f4ead4', 8); g.fillStyle = '#5a3a1e'; g.font = 'bold 54px serif'; g.textAlign = 'center'; g.fillText(label, cx, 648);
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 16; g.beginPath(); g.moveTo(cx - 150, 480); g.quadraticCurveTo(cx - 170, 600, cx - 140, 720); g.stroke();
}
export const bottleHand = mk('bottle', (g, x, y) => { g.save(); g.translate(x, y - 50); g.beginPath(); g.moveTo(-14, -60); g.lineTo(14, -60); g.lineTo(14, -48); g.quadraticCurveTo(50, -36, 46, 0); g.quadraticCurveTo(42, 40, 0, 40); g.quadraticCurveTo(-42, 40, -46, 0); g.quadraticCurveTo(-50, -36, -14, -48); g.closePath();
  fillStroke(g, '#c8843a', 5); g.beginPath(); g.roundRect(-16, -84, 32, 26, 6); fillStroke(g, '#7a4a2a', 4); g.restore(); ball(g, x, y, 22, '#ffffff'); });
/** 100 per 1 trillion */
export function ratio(g, dw) {
  g.beginPath(); g.roundRect(30, 250, dw - 60, 520, 60); fillStroke(g, 'rgba(20,24,40,0.9)', 12);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#d8a8ff'; g.font = 'bold 190px sans-serif'; g.fillText('100', dw / 2, 380);
  g.fillStyle = '#ffffff'; g.fillRect(90, 470, dw - 180, 12);
  g.font = 'bold 92px sans-serif'; g.fillText('1.000.000.000.000', dw / 2, 570); g.fillStyle = '#ffe81a'; g.font = 'bold 60px sans-serif'; g.fillText('BAGIAN', dw / 2, 680); g.textBaseline = 'alphabetic';
}
