// Props for "Mesin Nomor Empat" (8 Des 2026): sticker, timer, porthole, phone cards, tote, jacket in hand.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
const mix = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const MUSTARD = '#d8a531', WHITE = '#f2f2ee', FLAN = '#2f5a3a';
export const toteHand = mk('tote', (g, x, y) => { g.strokeStyle = OL; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 30, y + 6); g.lineTo(x - 40, y + 60); g.moveTo(x + 30, y + 6); g.lineTo(x + 40, y + 60); g.stroke();
  g.beginPath(); g.roundRect(x - 80, y + 55, 160, 170, 14); fillStroke(g, '#efe6d0', 6); ell(g, x - 20, y + 60, 40, 18); fillStroke(g, MUSTARD, 4); ell(g, x + 30, y + 62, 34, 16); fillStroke(g, FLAN, 4); ball(g, x, y, 22, '#ffffff'); });
export const phoneHand = mk('ph', (g, x, y) => { g.save(); g.translate(x, y - 40); g.rotate(-0.1); g.beginPath(); g.roundRect(-30, -55, 60, 100, 10); fillStroke(g, '#1d1f2a', 5); g.fillStyle = '#ffb04a'; g.fillRect(-23, -47, 46, 82); g.restore(); ball(g, x, y, 22, '#ffffff'); });
export const jacketHand = (t = 0) => mk('jk' + Math.round(t * 10), (g, x, y) => { g.beginPath(); g.moveTo(x - 70, y - 10); g.lineTo(x + 70, y - 10); g.lineTo(x + 80, y + 150); g.lineTo(x - 80, y + 150); g.closePath(); fillStroke(g, mix(MUSTARD, WHITE, t), 6);
  g.strokeStyle = shade(mix(MUSTARD, WHITE, t), -0.25); g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 140); g.stroke(); ball(g, x, y, 22, '#ffffff'); });
/** yellow handwritten sticker; k = reveal of lines 0..1 */
export function sticker(g, dw, k = 1) {
  g.save(); g.translate(dw / 2, 500); g.rotate(-0.04);
  g.beginPath(); g.moveTo(-380, -300); g.lineTo(380, -300); g.lineTo(380, 250); g.lineTo(320, 310); g.lineTo(-380, 300); g.closePath(); fillStroke(g, lg(g, 0, -300, 0, 300, [[0, '#ffe96a'], [1, '#f2cf3a']]), 12);
  g.beginPath(); g.moveTo(380, 250); g.lineTo(320, 310); g.lineTo(330, 240); g.closePath(); fillStroke(g, '#d8b42a', 6);
  const L = ['MESIN INI MENCUCI', 'SAMPAI BERSIH.', 'TERMASUK INGATAN', 'PEMILIK PAKAIAN.', 'JANGAN DIBUKA SEBELUM', 'TIMER HABIS!'];
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 52px "Comic Sans MS", sans-serif';
  const n = Math.ceil(k * L.length); L.slice(0, n).forEach((l, i) => { g.fillStyle = i >= 4 ? '#c0302a' : '#2a2030'; g.fillText(l, 0, -215 + i * 88); });
  g.restore(); g.textBaseline = 'alphabetic';
}
/** green digital timer */
export function timerCard(g, dw, txt = '35:00') {
  g.beginPath(); g.roundRect(40, 300, dw - 80, 400, 40); fillStroke(g, '#e8eaee', 14);
  g.fillStyle = '#04120a'; g.beginPath(); g.roundRect(90, 350, dw - 180, 300, 20); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 230px monospace'; g.shadowColor = '#3aff7a'; g.shadowBlur = 40; g.fillStyle = '#5aff8a'; g.fillText(txt, dw / 2, 505); g.shadowBlur = 0;
  g.font = 'bold 50px sans-serif'; g.fillStyle = '#2a6ac0'; g.fillText('MESIN 4', dw / 2, 270); g.textBaseline = 'alphabetic';
}
/** porthole close-up: drum spinning (ang), jacket colour fade t (0 mustard -> 1 white), flannel shown */
export function porthole(g, dw, ang = 0, t = 0, o = {}) {
  const cx = dw / 2, cy = 500;
  ell(g, cx, cy, 440, 440); fillStroke(g, lg(g, 0, 60, 0, 940, [[0, '#ffffff'], [1, '#c8ccd2']]), 14);
  ell(g, cx, cy, 360, 360); fillStroke(g, '#2e343c', 12);
  g.save(); ell(g, cx, cy, 350, 350); g.clip(); g.translate(cx, cy); g.rotate(ang);
  g.fillStyle = '#4a525c'; for (let i = 0; i < 30; i++) { const a = i * 2.4, r = 60 + (i * 37) % 280; ell(g, Math.cos(a) * r, Math.sin(a) * r, 10, 10); g.fill(); }
  const blobs = [[0.2, 150, 120, mix(MUSTARD, WHITE, t)], [2.6, 120, 100, mix(MUSTARD, WHITE, t)], [1.3, 160, 110, o.flan || FLAN], [4.3, 130, 90, '#e8e8ec'], [5.3, 150, 80, '#5a7ab0']];
  for (const [a, r, s, c] of blobs) { g.save(); g.rotate(a); ell(g, r, 0, s, s * 0.6); fillStroke(g, c, 8); if (c === (o.flan || FLAN)) { g.strokeStyle = 'rgba(10,30,15,.5)'; g.lineWidth = 10; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(r + k * 30, -s * 0.5); g.lineTo(r + k * 30, s * 0.5); g.stroke(); } } g.restore(); }
  g.restore();
  g.fillStyle = 'rgba(200,230,255,0.22)'; ell(g, cx - 120, cy - 140, 160, 90, -0.6); g.fill();
  if (o.face) { g.globalAlpha = 0.28; ell(g, cx + 80, cy - 40, 120, 120); g.fillStyle = '#f2d2b4'; g.fill(); g.fillStyle = '#1a1414'; ell(g, cx + 40, cy - 60, 14, 18); g.fill(); ell(g, cx + 120, cy - 60, 14, 18); g.fill(); g.globalAlpha = 1; }
  if (o.sticker) { g.save(); g.translate(cx + 240, cy + 300); g.rotate(-0.15); g.beginPath(); g.roundRect(-120, -70, 240, 140, 8); fillStroke(g, '#ffe14a', 8); g.fillStyle = '#2a2030'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.fillText('JANGAN', 0, -10); g.fillText('DIBUKA!', 0, 45); g.restore(); }
}
/** phone screen: 'cat' wallpaper with question, or 'photo' (Ratih alone, empty spot) */
export function phoneCard(g, dw, mode = 'cat', k = 1) {
  g.save(); g.translate(dw / 2, 500); g.rotate(0.03);
  g.beginPath(); g.roundRect(-250, -440, 500, 880, 60); fillStroke(g, '#1d1f2a', 14);
  g.save(); g.beginPath(); g.roundRect(-220, -400, 440, 800, 30); g.clip();
  if (mode === 'cat') { g.fillStyle = '#ffd9a0'; g.fillRect(-220, -400, 440, 800);
    ell(g, 0, 120, 150, 110); fillStroke(g, '#f08a2a', 8); ell(g, 0, -40, 110, 95); fillStroke(g, '#f08a2a', 8);
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 40, -110); g.lineTo(s * 95, -170); g.lineTo(s * 100, -80); g.closePath(); fillStroke(g, '#f08a2a', 8); ell(g, s * 40, -40, 14, 18); g.fillStyle = '#1a1414'; g.fill(); }
    g.fillStyle = '#ffffff'; g.font = 'bold 120px sans-serif'; g.textAlign = 'center'; g.fillText('12:41', 0, -250);
    if (k > 0.5) { g.fillStyle = 'rgba(20,20,30,.75)'; g.beginPath(); g.roundRect(-190, 230, 380, 120, 20); g.fill(); g.fillStyle = '#ffe14a'; g.font = 'bold 54px sans-serif'; g.fillText('NAMANYA... ?', 0, 310); }
  } else {
    const sky = g.createLinearGradient(0, -400, 0, 400); sky.addColorStop(0, '#7ac8f0'); sky.addColorStop(0.55, '#bfe6f8'); sky.addColorStop(0.56, '#3a8ac0'); sky.addColorStop(0.75, '#f0d8a0'); g.fillStyle = sky; g.fillRect(-220, -400, 440, 800);
    g.save(); g.translate(-70, 160); g.scale(0.55, 0.55);
    ell(g, 0, -260, 120, 120); fillStroke(g, '#f3d2b4', 8); g.fillStyle = '#1a1414'; g.beginPath(); g.arc(0, -290, 125, Math.PI, 0); g.fill(); ell(g, -40, -260, 14, 18); g.fill(); ell(g, 40, -260, 14, 18); g.fill();
    g.strokeStyle = OL; g.lineWidth = 7; g.beginPath(); g.arc(0, -225, 30, 0.2, Math.PI - 0.2); g.stroke(); for (const s of [-1, 1]) { ell(g, s * 40, -260, 32, 30); g.stroke(); }
    g.beginPath(); g.roundRect(-110, -140, 220, 300, 30); fillStroke(g, '#f4f1ea', 8); g.fillStyle = '#2d5fa8'; for (let y = -110; y < 150; y += 50) g.fillRect(-100, y, 200, 18);
    g.restore();
    if (k > 0) { g.setLineDash([22, 16]); g.strokeStyle = `rgba(255,255,255,${k})`; g.lineWidth = 8; g.beginPath(); g.roundRect(30, -120, 150, 360, 30); g.stroke(); g.setLineDash([]); }
  }
  g.restore(); g.restore();
}
/** flannel shirt close-up in the basket; grey 0..1 */
export function flannel(g, dw, grey = 0) {
  const c = mix('#2f5a3a', '#9a9aa0', grey), d = mix('#18301e', '#6a6a70', grey);
  ell(g, dw / 2, 640, 420, 220); fillStroke(g, '#3a8ad0', 12);
  g.save(); g.beginPath(); g.moveTo(dw / 2 - 330, 560); g.quadraticCurveTo(dw / 2, 330, dw / 2 + 330, 560); g.lineTo(dw / 2 + 300, 700); g.lineTo(dw / 2 - 300, 700); g.closePath(); fillStroke(g, c, 10); g.clip();
  g.strokeStyle = d; g.lineWidth = 26; for (let x = -400; x < 400; x += 80) { g.beginPath(); g.moveTo(dw / 2 + x, 300); g.lineTo(dw / 2 + x, 720); g.stroke(); } for (let y = 360; y < 720; y += 80) { g.beginPath(); g.moveTo(dw / 2 - 400, y); g.lineTo(dw / 2 + 400, y); g.stroke(); }
  g.restore(); g.beginPath(); g.moveTo(dw / 2 - 60, 420); g.lineTo(dw / 2, 500); g.lineTo(dw / 2 + 60, 420); g.strokeStyle = OL; g.lineWidth = 8; g.stroke();
  for (let i = 0; i < 3; i++) ball(g, dw / 2, 520 + i * 55, 12, '#e8e0c8');
  ell(g, dw / 2, 760, 420, 120); g.fillStyle = '#2a6ab0'; g.fill();
}
export { mix };
