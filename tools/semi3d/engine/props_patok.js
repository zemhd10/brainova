// Props for "Patok yang Pulang" (2 Des 2026): hand props + HUD cards.
import { OL, ell, fillStroke, lg, ball } from './chars.js';
export function hammer(g, x, y) { g.save(); g.translate(x, y); g.rotate(-0.5);
  g.lineCap = 'round'; g.strokeStyle = OL; g.lineWidth = 24; g.beginPath(); g.moveTo(0, 40); g.lineTo(0, -150); g.stroke();
  g.strokeStyle = '#a8784a'; g.lineWidth = 15; g.stroke();
  g.beginPath(); g.roundRect(-55, -195, 110, 50, 10); fillStroke(g, lg(g, 0, -195, 0, -145, [[0, '#c8ccd4'], [1, '#6a707c']]), 6); g.restore(); }
export function brickHand(g, x, y) { g.beginPath(); g.roundRect(x - 70, y - 40, 140, 60, 6); fillStroke(g, lg(g, 0, y - 40, 0, y + 20, [[0, '#c86a4a'], [1, '#8a3e2a']]), 6); }
export function tapeHand(g, x, y) { ell(g, x, y - 10, 34, 34); fillStroke(g, '#f2d23a', 6); ell(g, x, y - 10, 12, 12); fillStroke(g, '#ffffff', 4);
  g.strokeStyle = OL; g.lineWidth = 14; g.beginPath(); g.moveTo(x + 30, y); g.lineTo(x + 120, y + 60); g.stroke(); g.strokeStyle = '#f2d23a'; g.lineWidth = 8; g.stroke(); }
/** "FOLLOW / BRAINOVA" end card (asp ~1.6). */
export function followLogo(g, dw) {
  g.beginPath(); g.roundRect(60, 230, dw - 120, 540, 60); fillStroke(g, '#1d2340', 12);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 20; g.strokeStyle = OL;
  g.font = 'bold 120px sans-serif'; g.fillStyle = '#ffffff'; g.strokeText('FOLLOW', dw / 2, 360); g.fillText('FOLLOW', dw / 2, 360);
  g.font = 'bold 190px sans-serif'; g.strokeText('BRAINOVA', dw / 2, 560); g.fillStyle = '#ffe81a'; g.fillText('BRAINOVA', dw / 2, 560);
  g.font = 'bold 70px sans-serif'; g.fillStyle = '#c9d2ff'; g.fillText('UNTUK CERITA LAINNYA', dw / 2, 700); g.textBaseline = 'alphabetic'; }
/** Meter badge: big "N M" on a sign; strike = cross out. */
export function meterBadge(g, dw, txt, col = '#ffe81a', strike = 0) {
  g.beginPath(); g.roundRect(40, 250, dw - 80, 500, 50); fillStroke(g, 'rgba(20,24,40,0.88)', 10);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 300px sans-serif'; g.lineWidth = 26; g.strokeStyle = OL; g.strokeText(txt, dw / 2, 510); g.fillStyle = col; g.fillText(txt, dw / 2, 510);
  if (strike > 0) { g.strokeStyle = '#ff3a3a'; g.lineWidth = 34; g.beginPath(); g.moveTo(110, 650); g.lineTo(110 + (dw - 220) * strike, 650 - 280 * strike); g.stroke(); }
  g.textBaseline = 'alphabetic'; }
