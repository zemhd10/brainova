// Props for "Pinjaman Laut" (7 Des 2026): hand props + HUD cards.
import { OL, ell, fillStroke, lg } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
/** mop held upright; ph = slow sway 0..1 */
export const mopHand = (ph = 0) => mk('mop' + Math.round(ph * 12), (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.15 + Math.sin(ph * Math.PI * 2) * 0.12);
  g.beginPath(); g.roundRect(-9, -260, 18, 560, 8); fillStroke(g, '#a8784a', 5); g.beginPath(); g.moveTo(-70, 300); g.lineTo(70, 300); g.lineTo(90, 380); g.lineTo(-90, 380); g.closePath(); fillStroke(g, '#d8d4c8', 5);
  g.strokeStyle = '#a8a498'; g.lineWidth = 6; for (let i = -70; i <= 70; i += 20) { g.beginPath(); g.moveTo(i, 312); g.lineTo(i * 1.2, 376); g.stroke(); } g.restore(); });
export const coffeeHand = mk('coffee', (g, x, y) => { g.save(); g.translate(x, y - 40); g.beginPath(); g.moveTo(-34, -50); g.lineTo(34, -50); g.lineTo(26, 50); g.lineTo(-26, 50); g.closePath(); fillStroke(g, '#f4efe4', 5);
  g.beginPath(); g.roundRect(-36, -62, 72, 16, 5); fillStroke(g, '#5a3a2a', 4); g.fillStyle = '#b8743a'; g.fillRect(-30, -10, 60, 22); g.restore(); });
/** denim jacket bundled in both arms (drawn at left hand) */
export const jacketHug = mk('jacket', (g, x, y) => { g.save(); g.translate(x + 90, y - 30); ell(g, 0, 0, 120, 80); fillStroke(g, lg(g, 0, -80, 0, 80, [[0, '#4a6a9a'], [1, '#26406a']]), 6);
  g.strokeStyle = '#d8b060'; g.lineWidth = 5; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(-90, -10); g.quadraticCurveTo(0, 30, 90, -14); g.stroke(); g.setLineDash([]); ell(g, 30, 0, 8, 8); fillStroke(g, '#c8a050', 3); g.restore(); });
/** mop lying on the floor (card design) */
export function mopFloor(g, dw) { g.save(); g.translate(dw / 2, 500); g.rotate(0); g.beginPath(); g.roundRect(-380, -10, 620, 20, 8); fillStroke(g, '#a8784a', 6); g.beginPath(); g.roundRect(240, -50, 90, 100, 14); fillStroke(g, '#d8d4c8', 6); g.restore(); }
/** wall clock face; h in hours (0..12) */
export function clock(g, dw, h = 0) { const cx = dw / 2, cy = 500; ell(g, cx, cy, 340, 340); fillStroke(g, '#f4f4ee', 22); g.fillStyle = '#2a2030';
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.arc(cx + Math.sin(a) * 280, cy - Math.cos(a) * 280, 14, 0, 7); g.fill(); }
  const hand = (a, L, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(a) * L, cy - Math.cos(a) * L); g.stroke(); };
  hand((h / 12) * Math.PI * 2, 170, 26, '#2a2030'); hand((h % 1) * Math.PI * 2, 250, 16, '#2a2030'); ell(g, cx, cy, 24, 24); g.fillStyle = '#e0362f'; g.fill(); }
/** two hands clasped (insert) */
export function clasp(g, dw, k = 0) { g.save(); g.translate(dw / 2, 520); ell(g, -60, 0, 170, 120); fillStroke(g, '#e2b48c', 12); ell(g, 70, -10, 160, 115); fillStroke(g, '#e8bf9a', 12);
  g.strokeStyle = '#2a2030'; g.lineWidth = 10; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(-20, -60 + i * 50); g.lineTo(130, -70 + i * 50); g.stroke(); } ell(g, -150, 60, 34, 16); g.lineWidth = 12; g.strokeStyle = '#9a6a3a'; g.stroke(); g.restore(); }
