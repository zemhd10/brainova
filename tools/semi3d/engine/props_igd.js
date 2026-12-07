// Props for "Antrean Nol" (8 Des 2026): ticket 000, LED board, hand close-ups, old photo, tea.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
/** small ticket held in a hand */
export const ticketHand = mk('tick000', (g, x, y) => { g.save(); g.translate(x + 6, y - 46); g.rotate(-0.18);
  g.beginPath(); g.roundRect(-34, -48, 68, 96, 5); fillStroke(g, '#fbfbf6', 4); g.fillStyle = '#1a1a20'; g.font = 'bold 30px monospace'; g.textAlign = 'center'; g.fillText('000', 0, 10);
  g.fillStyle = '#c0302a'; g.fillRect(-26, -40, 52, 8); g.restore(); ball(g, x, y, 23, '#ffffff'); });
export const teaHand = mk('tea', (g, x, y) => { g.beginPath(); g.moveTo(x - 34, y - 70); g.lineTo(x + 34, y - 70); g.lineTo(x + 28, y); g.lineTo(x - 28, y); g.closePath(); fillStroke(g, '#f4f4f0', 5);
  g.fillStyle = '#b8742a'; g.fillRect(x - 30, y - 64, 60, 12); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 5; for (const k of [-12, 10]) { g.beginPath(); g.moveTo(x + k, y - 80); g.quadraticCurveTo(x + k + 10, y - 100, x + k, y - 120); g.stroke(); } ball(g, x, y, 22, '#ffffff'); });
/** big ticket card. digits = how many zeros revealed (0..3), crumple 0..1 */
export function ticket(g, dw, digits = 3, o = {}) {
  const cx = dw / 2; g.save(); g.translate(cx, 500); g.rotate(o.rot || -0.06);
  const w = 520, h = 780, cr = o.crumple || 0;
  g.beginPath(); g.moveTo(-w / 2, -h / 2); for (let i = 0; i <= 12; i++) g.lineTo(-w / 2 + i * w / 12, -h / 2 + (i % 2 ? 14 : 0) * (1 + cr * 3)); g.lineTo(w / 2, h / 2);
  for (let i = 12; i >= 0; i--) g.lineTo(-w / 2 + i * w / 12, h / 2 - (i % 2 ? 14 : 0) * (1 + cr * 3)); g.closePath();
  fillStroke(g, lg(g, -w / 2, 0, w / 2, 0, [[0, '#ffffff'], [1, '#e8e8e0']]), 12);
  if (cr > 0) { g.strokeStyle = 'rgba(80,80,90,.35)'; g.lineWidth = 6; for (let i = 0; i < 6 * cr; i++) { g.beginPath(); g.moveTo(-w / 2 + 40 + i * 70, -h / 2 + 30); g.lineTo(-w / 2 + 90 + i * 50, h / 2 - 40); g.stroke(); } }
  g.fillStyle = '#c0302a'; g.fillRect(-w / 2 + 30, -h / 2 + 40, w - 60, 70); g.fillStyle = '#fff'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RSUD KOTA • IGD', 0, -h / 2 + 76);
  g.fillStyle = '#2a2a30'; g.font = 'bold 46px sans-serif'; g.fillText('NOMOR ANTREAN', 0, -170);
  g.font = 'bold 230px monospace'; const z = '000'; for (let i = 0; i < 3; i++) if (i < digits) { g.fillStyle = '#111116'; g.fillText(z[i], (i - 1) * 140, 30); }
  g.font = 'bold 38px monospace'; g.fillStyle = '#4a4a52'; g.fillText('08-12-2026  02:00', 0, 220); g.fillText('MOHON MENUNGGU', 0, 290);
  g.restore(); g.textBaseline = 'alphabetic';
}
/** LED board close-up */
export function ledBoard(g, dw, txt = '009', on = 1, sub = 'NOMOR ANTREAN') {
  g.beginPath(); g.roundRect(30, 250, dw - 60, 500, 30); fillStroke(g, '#1a1418', 14);
  g.fillStyle = '#140808'; g.fillRect(70, 290, dw - 140, 420);
  g.fillStyle = 'rgba(255,40,30,0.1)'; for (let x = 80; x < dw - 80; x += 22) for (let y = 300; y < 700; y += 22) g.fillRect(x, y, 12, 12);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'bold 54px sans-serif'; g.fillStyle = '#ff8a6a'; g.fillText(sub, dw / 2, 345);
  if (on) { g.font = 'bold 300px monospace'; g.shadowColor = '#ff3a2a'; g.shadowBlur = 40; g.fillStyle = '#ff4a36'; g.fillText(txt, dw / 2, 540); g.shadowBlur = 0; }
  g.textBaseline = 'alphabetic';
}
/** two hands: Yoga's fist crumpling the ticket (k 0..1) */
export function fist(g, dw, k = 0, sleeve = '#4a4e58', skin = '#e2b48c') {
  const cx = dw / 2; g.save(); g.translate(cx, 560);
  g.beginPath(); g.moveTo(-260, 420); g.lineTo(-120, 60); g.lineTo(120, 60); g.lineTo(60, 420); g.closePath(); fillStroke(g, sleeve, 12);
  g.save(); g.translate(40, -60); g.rotate(-0.2 + k * 0.1); g.beginPath(); g.roundRect(-90, -230 + k * 60, 180, 260 - k * 60, 10); fillStroke(g, '#fbfbf6', 10);
  g.fillStyle = '#111'; g.font = 'bold 90px monospace'; g.textAlign = 'center'; g.fillText('000', 0, -110 + k * 40); g.restore();
  ell(g, 0, 0, 170, 140); fillStroke(g, rg(g, 0, 0, 10, 170, [[0, shade(skin, 0.25)], [1, shade(skin, -0.1)]], -40, -40), 12);
  for (let i = 0; i < 4; i++) { ell(g, -110 + i * 72, -70 + k * 18, 44, 56); fillStroke(g, shade(skin, 0.05 + i * 0.02), 9); }
  ell(g, 120, 20, 50, 80, -0.5); fillStroke(g, skin, 9);
  g.restore();
}
/** Mama's hand gripping the ticket, white patient bracelet. open 0..1 */
export function mamaHand(g, dw, open = 0, skin = '#e8bf9a') {
  const cx = dw / 2; g.save(); g.translate(cx, 560);
  g.beginPath(); g.moveTo(-300, 420); g.lineTo(-160, 80); g.lineTo(100, 80); g.lineTo(20, 420); g.closePath(); fillStroke(g, '#6b3f8a', 12);
  g.fillStyle = '#e8c86a'; for (let i = 0; i < 6; i++) { ell(g, -180 + i * 40, 200 + (i % 2) * 80, 14, 14); g.fill(); }
  g.beginPath(); g.roundRect(-150, 40, 250, 54, 12); fillStroke(g, '#ffffff', 9); g.fillStyle = '#3a6aa0'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.fillText('PASIEN IGD', -25, 76);
  g.save(); g.translate(30, -120 - open * 40); g.rotate(0.12 - open * 0.3); g.beginPath(); g.roundRect(-80, -150, 160, 220, 8); fillStroke(g, '#fbfbf6', 10);
  g.fillStyle = '#111'; g.font = 'bold 80px monospace'; g.fillText('000', 0, -30); g.restore();
  ell(g, -10, -30, 160, 120); fillStroke(g, rg(g, -10, -30, 10, 160, [[0, shade(skin, 0.25)], [1, shade(skin, -0.12)]], -60, -70), 12);
  for (let i = 0; i < 4; i++) { const a = open * (0.6 + i * 0.15); g.save(); g.translate(-120 + i * 68, -100); g.rotate(-a); ell(g, 0, -open * 60, 40, 52 + open * 40); fillStroke(g, shade(skin, 0.04 + i * 0.02), 9); g.restore(); }
  ell(g, 130, -20, 46, 74, -0.6); fillStroke(g, skin, 9);
  g.restore();
}
/** old photo of a man in a batik shirt (blurred-ish) */
export function oldPhoto(g, dw, a = 1) {
  g.globalAlpha = a; g.save(); g.translate(dw / 2, 500); g.rotate(0.05);
  g.beginPath(); g.roundRect(-260, -340, 520, 680, 14); fillStroke(g, '#6a4a2a', 14); g.fillStyle = '#d8c69c'; g.fillRect(-220, -300, 440, 600);
  g.fillStyle = 'rgba(120,90,60,0.5)'; g.beginPath(); g.arc(0, -90, 100, 0, 7); g.fill(); g.fillStyle = 'rgba(138,58,42,0.6)'; g.fillRect(-150, 30, 300, 270);
  g.fillStyle = 'rgba(224,176,64,0.6)'; for (let i = 0; i < 9; i++) { ell(g, -100 + (i % 3) * 100, 90 + Math.floor(i / 3) * 70, 22, 22); g.fill(); }
  g.restore(); g.globalAlpha = 1;
}
