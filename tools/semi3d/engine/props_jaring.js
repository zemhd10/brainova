// Props for "Jaring Bapak" (3 Des 2026): hand props + HUD cards.
import { OL, ell, fillStroke, lg, ball } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
/** wet blue sandal held in a hand; crumble 0..1 turns it into falling sand. */
export const sandalHand = (crumble = 0) => mk('sandal' + Math.round(crumble * 20), (g, x, y) => {
  const c = Math.round(crumble * 20) / 20;
  g.save(); g.translate(x + 10, y - 70); g.rotate(-0.35);
  if (c < 1) { g.globalAlpha = 1 - c * 0.85; g.beginPath(); g.roundRect(-34, -95, 68, 190, 32); fillStroke(g, c > 0 ? '#9a8a6a' : '#1f5a9a', 6);
    g.strokeStyle = c > 0 ? '#7a6a4a' : '#123a6a'; g.lineWidth = 12; g.beginPath(); g.moveTo(0, -62); g.lineTo(-30, 2); g.moveTo(0, -62); g.lineTo(30, 2); g.stroke();
    g.strokeStyle = '#c8c8d0'; g.lineWidth = 5; ell(g, 26, -8, 9, 9); g.stroke(); g.globalAlpha = 1; }
  g.restore();
  if (c === 0) { g.fillStyle = '#bfe6ff'; for (let i = 0; i < 3; i++) { ell(g, x - 10 + i * 18, y + 60 + i * 26, 6, 9); g.fill(); } }
  else { g.fillStyle = '#b9a888'; for (let i = 0; i < 26; i++) { const yy = y - 120 + ((i * 37) % 160) + c * 260; ell(g, x - 40 + (i * 23) % 90, yy, 6, 6); g.fill(); } }
  ball(g, x, y, 22, '#ffffff'); });
export const peciHand = mk('peci', (g, x, y) => { g.save(); g.translate(x, y - 40); ell(g, 0, 0, 70, 40); fillStroke(g, '#1e1e24', 6); g.strokeStyle = '#4a4a5a'; g.lineWidth = 5; ell(g, 0, -4, 48, 24); g.stroke();
  g.fillStyle = '#bfe6ff'; ell(g, -20, 48, 5, 8); g.fill(); ell(g, 22, 62, 5, 8); g.fill(); g.restore(); ball(g, x, y, 22, '#ffffff'); });
export const ankletHand = mk('anklet', (g, x, y) => { g.save(); g.translate(x, y - 50); g.lineWidth = 12; g.strokeStyle = OL; ell(g, 0, 0, 48, 30); g.stroke(); g.lineWidth = 7; g.strokeStyle = '#e8eaf0'; g.stroke(); ball(g, 0, 32, 13, '#e0e4ee'); g.restore(); ball(g, x, y, 22, '#ffffff'); });
export const netHand = mk('net', (g, x, y) => { g.save(); g.translate(x - 60, y - 20); g.strokeStyle = '#2a5a36'; g.lineWidth = 6; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(i * 22, 0); g.lineTo(i * 22 + 60, 120); g.moveTo(i * 22 + 60, 0); g.lineTo(i * 22, 120); g.stroke(); } g.restore(); ball(g, x, y, 22, '#ffffff'); });
/** HUD: back of the old rusty watch with "DARSA" engraved. */
export function watchBack(g, dw, k = 1) {
  const cx = dw / 2, cy = 500;
  g.fillStyle = '#5a4630'; g.beginPath(); g.roundRect(cx - 90, 60, 180, 220, 20); fillStroke(g, '#5a4630', 8); g.beginPath(); g.roundRect(cx - 90, 720, 180, 220, 20); fillStroke(g, '#5a4630', 8);
  ell(g, cx, cy, 300, 300); fillStroke(g, lg(g, cx - 300, cy - 300, cx + 300, cy + 300, [[0, '#d8d4c8'], [0.5, '#9a9488'], [1, '#6a645a']]), 12);
  ell(g, cx, cy, 250, 250); g.lineWidth = 6; g.strokeStyle = 'rgba(40,30,20,.5)'; g.stroke();
  g.fillStyle = 'rgba(150,80,30,.55)'; for (let i = 0; i < 18; i++) { ell(g, cx + Math.cos(i * 2.1) * (120 + (i * 37) % 140), cy + Math.sin(i * 2.1) * (110 + (i * 53) % 130), 14 + (i % 4) * 8, 10 + (i % 3) * 6); g.fill(); }
  g.save(); g.globalAlpha = k; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 150px serif'; g.fillStyle = 'rgba(30,24,18,.85)'; g.fillText('DARSA', cx + 3, cy + 4); g.fillStyle = '#efe9da'; g.fillText('DARSA', cx - 2, cy - 2); g.restore();
  g.fillStyle = '#bfe6ff'; for (let i = 0; i < 4; i++) { ell(g, cx - 160 + i * 110, cy + 330 + (i % 2) * 40, 12, 18); g.fill(); }
  g.textBaseline = 'alphabetic';
}
/** HUD: sound rings "KLING" */
export function kling(g, dw, ph = 0) { g.strokeStyle = '#dff2ff'; for (let i = 0; i < 3; i++) { const r = ((i / 3 + ph) % 1); g.globalAlpha = 1 - r; g.lineWidth = 18 * (1 - r) + 4; g.beginPath(); g.arc(dw / 2, 520, 60 + r * 330, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } g.globalAlpha = 1; }
