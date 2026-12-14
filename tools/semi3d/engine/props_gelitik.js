// Fakta "Kenapa tidak bisa menggelitik diri sendiri" (Brainova × Arka, tayang 15 Des 2026). Design space dw x 1000.
// headBrain (kepala transparan samping, otak kecil menyala biru), predict (gerakan -> tebakan -> volume geli turun), meter GELI,
// delayClock (jam TUNDA), friendHand (tangan teman, kartu 3D), choices.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#f4fbff') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
/** side-view cartoon head (facing right) with brain; cereb 0..1 glow of the cerebellum; o.cx,cy,s */
export function head(g, cx, cy, s, cereb = 0, o = {}) {
  g.save(); g.translate(cx, cy); g.scale(s, s);
  // head silhouette (translucent skin)
  g.beginPath(); g.moveTo(-170, 60); g.bezierCurveTo(-200, -120, -90, -230, 30, -220); g.bezierCurveTo(150, -210, 210, -110, 200, -10);
  g.lineTo(232, 50); g.quadraticCurveTo(240, 66, 214, 70); g.lineTo(206, 110); g.quadraticCurveTo(214, 132, 196, 140); g.quadraticCurveTo(204, 170, 170, 186);
  g.quadraticCurveTo(120, 200, 70, 196); g.lineTo(60, 300); g.lineTo(-90, 300); g.lineTo(-100, 190); g.quadraticCurveTo(-160, 150, -170, 60); g.closePath();
  g.fillStyle = 'rgba(232,180,140,0.45)'; g.fill(); g.lineWidth = 9; g.strokeStyle = OL; g.stroke();
  ell(g, 120, -30, 14, 16); g.fillStyle = OL; g.fill();
  // cerebrum
  g.beginPath(); g.moveTo(-140, 20); g.bezierCurveTo(-170, -110, -60, -190, 40, -180); g.bezierCurveTo(140, -170, 170, -80, 150, 0); g.bezierCurveTo(120, 40, 20, 50, -40, 40); g.bezierCurveTo(-90, 40, -130, 50, -140, 20); g.closePath();
  g.fillStyle = '#f4a6b8'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#a84a62'; g.stroke();
  g.strokeStyle = '#d07890'; g.lineWidth = 5; for (const [x, y, r, a0, a1] of [[-60, -80, 50, 3.6, 5.8], [30, -110, 46, 3.4, 6.0], [80, -40, 40, 3.8, 6.2], [-20, -20, 44, 3.2, 5.6]]) { g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke(); }
  // cerebellum (back-bottom)
  if (cereb > 0) { g.fillStyle = `rgba(80,200,255,${0.45 * cereb})`; ell(g, -100, 80, 110 * (1 + 0.15 * cereb), 80 * (1 + 0.15 * cereb)); g.fill(); }
  g.beginPath(); ell(g, -100, 78, 70, 46, -0.25); g.fillStyle = cereb > 0 ? `rgb(${Math.round(220 - 150 * cereb)},${Math.round(150 + 60 * cereb)},${Math.round(170 + 85 * cereb)})` : '#dc96a8'; g.fill(); g.lineWidth = 7; g.strokeStyle = cereb > 0 ? '#1e6aa8' : '#a84a62'; g.stroke();
  g.strokeStyle = cereb > 0 ? 'rgba(255,255,255,.7)' : '#b86a80'; g.lineWidth = 4; for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(-100, 78 + i * 12, 60 - Math.abs(i) * 10, 6, -0.25, 0, Math.PI * 2); g.stroke(); }
  // brainstem
  g.beginPath(); g.roundRect(-46, 70, 36, 120, 14); g.fillStyle = '#e8a0b0'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#a84a62'; g.stroke();
  g.restore();
}
/** card: head + label (cereb glow, label 0/1) */
export const headCard = (cereb, label) => (g, dw) => { panel(g, dw, '#eaf6ff'); head(g, dw / 2 + 20, 470, 1.55, cereb);
  if (label) { g.strokeStyle = '#1e6aa8'; g.lineWidth = 8; g.beginPath(); g.moveTo(dw / 2 - 150, 600); g.lineTo(dw / 2 - 210, 820); g.stroke(); g.beginPath(); g.roundRect(dw / 2 - 400, 790, 420, 100, 24); fillStroke(g, '#2a9ae0', 8); txt(g, 'OTAK KECIL', dw / 2 - 190, 842, 64, '#ffffff'); } };
/** prediction diagram. k: {move 0..1, bubble 0..1 (travel), knob 0..1 (turned down)} */
export const predictCard = (k) => (g, dw) => { panel(g, dw, '#eaf6ff');
  head(g, 330, 420, 1.05, 1);
  // hand with motion arrows (bottom-right)
  const hx = dw - 210, hy = 760 - 40 * (k.move || 0);
  g.strokeStyle = '#e0703a'; g.lineWidth = 10; g.lineCap = 'round'; for (const o of [-40, 0, 40]) { g.beginPath(); g.moveTo(hx - 130, hy + o); g.lineTo(hx - 70, hy + o); g.stroke(); }
  ball(g, hx, hy, 60, '#ffffff'); for (const [x, y] of [[-30, -60], [0, -70], [30, -62], [55, -40]]) ball(g, hx + x, hy + y, 22, '#ffffff');
  txt(g, 'GERAK', hx, hy + 110, 52, '#e0703a');
  // bubble "TEBAKAN" travels from cerebellum to cerebrum top
  const b = C(k.bubble || 0); if (b > 0) { const bx = 225 + 120 * b, by = 500 - 260 * b;
    g.fillStyle = 'rgba(255,255,255,.95)'; ell(g, bx, by, 150, 70); g.fill(); g.lineWidth = 7; g.strokeStyle = '#1e6aa8'; g.stroke();
    ell(g, bx - 110, by + 80, 16, 16); g.fill(); g.stroke(); txt(g, 'TEBAKAN:', bx, by - 18, 40, '#1e6aa8'); txt(g, '"DISENTUH"', bx, by + 26, 40, '#1e6aa8'); }
  // volume knob GELI
  const kx = dw - 200, ky = 300, kn = C(k.knob || 0); g.beginPath(); g.arc(kx, ky, 110, 0, 7); fillStroke(g, rg(g, kx, ky, 10, 110, [[0, '#ffffff'], [1, '#c8d0dc']], kx - 30, ky - 40), 9);
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.75 + 1.5 * i / 10); g.strokeStyle = i / 10 <= 1 - kn ? '#e0362f' : '#9aa2b2'; g.lineWidth = 9; g.beginPath(); g.moveTo(kx + Math.cos(a) * 128, ky + Math.sin(a) * 128); g.lineTo(kx + Math.cos(a) * 150, ky + Math.sin(a) * 150); g.stroke(); }
  const a = Math.PI * (0.75 + 1.5 * (1 - kn)); g.strokeStyle = OL; g.lineWidth = 14; g.beginPath(); g.moveTo(kx, ky); g.lineTo(kx + Math.cos(a) * 85, ky + Math.sin(a) * 85); g.stroke();
  txt(g, 'RASA GELI', kx, ky + 190, 50, '#e0362f'); };
/** vertical GELI meter, v 0..1 */
export const meterCard = (v) => (g, dw) => { g.beginPath(); g.roundRect(40, 40, dw - 80, 920, 40); fillStroke(g, 'rgba(255,255,255,0.95)', 10);
  txt(g, 'GELI', dw / 2, 120, 90, '#e0362f'); const x = dw / 2 - 70, y0 = 860, h = 640; g.beginPath(); g.roundRect(x, y0 - h, 140, h, 30); fillStroke(g, '#e8ecf2', 8);
  const lv = C(v) * (h - 20); g.beginPath(); g.roundRect(x + 10, y0 - 10 - lv, 120, lv, 22); g.fillStyle = lg(g, 0, y0, 0, y0 - h, [[0, '#2fb34a'], [0.5, '#f2b530'], [1, '#e0362f']]); g.fill();
  for (let i = 1; i < 5; i++) { g.strokeStyle = 'rgba(40,30,50,.35)'; g.lineWidth = 5; g.beginPath(); g.moveTo(x + 10, y0 - i * h / 5); g.lineTo(x + 50, y0 - i * h / 5); g.stroke(); } };
/** small clock with TUNDA label; t = seconds hand angle progress */
export const delayCard = (t) => (g, dw) => { const cx = dw / 2, cy = 430; g.beginPath(); g.arc(cx, cy, 300, 0, 7); fillStroke(g, rg(g, cx, cy, 20, 300, [[0, '#ffffff'], [1, '#dfe6ee']], cx - 80, cy - 90), 14);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.strokeStyle = OL; g.lineWidth = 10; g.beginPath(); g.moveTo(cx + Math.sin(a) * 240, cy - Math.cos(a) * 240); g.lineTo(cx + Math.sin(a) * 275, cy - Math.cos(a) * 275); g.stroke(); }
  g.fillStyle = 'rgba(224,54,47,0.25)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 230, -Math.PI / 2, -Math.PI / 2 + t * 0.9); g.closePath(); g.fill();
  const a = -Math.PI / 2 + t * 0.9; g.strokeStyle = '#e0362f'; g.lineWidth = 14; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 230, cy + Math.sin(a) * 230); g.stroke(); ball(g, cx, cy, 24, '#e0362f');
  g.beginPath(); g.roundRect(cx - 230, 780, 460, 150, 30); fillStroke(g, '#e0362f', 10); txt(g, 'TUNDA', cx, 856, 100, '#ffffff'); };
/** bubble popping (meleset): k 0..1 */
export const popCard = (k) => (g, dw) => { const cx = dw / 2, cy = 480; if (k < 0.5) { const s = 1 + k * 0.3; g.fillStyle = 'rgba(255,255,255,.95)'; ell(g, cx, cy, 300 * s, 150 * s); g.fill(); g.lineWidth = 10; g.strokeStyle = '#1e6aa8'; g.stroke(); txt(g, 'TEBAKAN', cx, cy, 90, '#1e6aa8'); return; }
  const p = (k - 0.5) * 2; g.strokeStyle = '#1e6aa8'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (180 + 160 * p), cy + Math.sin(a) * (100 + 120 * p)); g.lineTo(cx + Math.cos(a) * (240 + 200 * p), cy + Math.sin(a) * (130 + 150 * p)); g.stroke(); }
  txtO(g, 'MELESET!', cx, cy, 150, '#ffe81a', 18); };
/** friend's tickling hand (3D card, pointing left), wiggle w (slow) */
export const friendHand = (w) => (g, dw) => { g.save(); g.translate(dw * 0.62, 470);
  g.lineCap = 'round'; g.strokeStyle = OL; g.lineWidth = 60; g.beginPath(); g.moveTo(400, 60); g.lineTo(60, 20); g.stroke(); g.strokeStyle = '#4a8ad0'; g.lineWidth = 48; g.stroke();
  ball(g, 20, 10, 70, '#ffffff');
  for (let i = 0; i < 4; i++) { const a = -0.5 + i * 0.32 + Math.sin(w + i) * 0.12; const fx = 20 + Math.cos(Math.PI + a) * 120, fy = 10 + Math.sin(Math.PI + a) * 120;
    g.strokeStyle = OL; g.lineWidth = 46; g.beginPath(); g.moveTo(10, 10); g.lineTo(fx, fy); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 34; g.stroke(); }
  g.strokeStyle = '#e0703a'; g.lineWidth = 8; for (const [x, y] of [[-170, -80], [-190, 20], [-170, 120]]) { g.beginPath(); g.arc(x, y, 26, 0.5, 2.6); g.stroke(); }
  g.restore(); };
/** label pill for split hook */
export const pill = (t, c) => (g, dw) => { g.beginPath(); g.roundRect(30, 300, dw - 60, 400, 120); fillStroke(g, c, 14); txt(g, t, dw / 2, 505, 220, '#ffffff'); };
