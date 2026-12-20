// Fakta "Wajah di Kamera Depan" (Brainova × Arka, tayang 21 Des 2026). Design space dw x 1000. Pakai world_cermin.js (markas + kamar mandi).
// Wajah Arka di HUD digambar dari CAST.arkabv (desain terkunci) lewat bust(): versi biasa, terbalik (cermin), dan "melar" (lensa dekat).
// Hand prop: phoneBack (HP generik dilihat dari belakang, tanpa logo).
// HUD: phoneCam(mode, ph) layar penuh kamera depan ('warp' | 'split'), twoCards(k1,k2), distCard(k, kf, hl), mirrorCard(k),
//      voteCard(stage, k), crowdCard(k). Figur "kamu"/teman = siluet generik tanpa wajah.
import { drawChar, CAST, OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#1d2340') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
const rnd = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
// ---------- Arka bust (600x600 canvas: head centre at (300, 275), r≈150) ----------
const bustCache = new Map();
/** Arka head + shoulders. flip = mirror image; warp 0..1 = close-lens bulge (centre magnified, nose base wider). */
export function bust(ps = {}, flip = false, warp = 0) {
  const key = JSON.stringify([ps, flip, warp]); if (bustCache.has(key)) return bustCache.get(key);
  const c = document.createElement('canvas'); c.width = 600; c.height = 600; const g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round';
  if (flip) { g.translate(600, 0); g.scale(-1, 1); }
  g.translate(0, 20); drawChar(g, CAST.arkabv, { expr: 'neutral', L: 'hang', R: 'hang', blink: 0, look: [0, 0], ...ps });
  let out = c;
  if (warp > 0) { // separable bulge: horizontal then vertical, centred on the nose (300, 340)
    const map = (u, a) => { const s = Math.sign(u), m = Math.min(1, Math.abs(u)); return s * (m * (1 - a * (1 - m) * (1 - m)) ) + (Math.abs(u) > 1 ? u - s : 0); };
    const h = document.createElement('canvas'); h.width = 600; h.height = 600; const hg = h.getContext('2d');
    const cx = 300, R = 260, aH = 0.58 * warp; for (let x = 0; x < 600; x += 2) { const s0 = cx + R * map((x - cx) / R, aH), s1 = cx + R * map((x + 2 - cx) / R, aH); hg.drawImage(c, s0, 0, Math.max(0.5, s1 - s0), 600, x, 0, 2, 600); }
    const v = document.createElement('canvas'); v.width = 600; v.height = 600; const vg = v.getContext('2d');
    const cy = 330, Rv = 300, aV = 0.3 * warp; for (let y = 0; y < 600; y += 2) { const s0 = cy + Rv * map((y - cy) / Rv, aV), s1 = cy + Rv * map((y + 2 - cy) / Rv, aV); vg.drawImage(h, 0, s0, 600, Math.max(0.5, s1 - s0), 0, y, 600, 2); }
    out = v; }
  if (bustCache.size > 60) bustCache.clear(); bustCache.set(key, out); return out;
}
const MOLE = [374, 338]; // mole in bust coords (unflipped); flipped -> x = 600 - 374
/** draw bust centred at (x, y) = head centre, scale s (1 = head r 150) */
function drawBust(g, x, y, s, ps, flip, warp) { const b = bust(ps, flip, warp); g.drawImage(b, x - 300 * s, y - 275 * s, 600 * s, 600 * s); }
function roomBg(g, x, y, w, h) { const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#2c3a5e'); gr.addColorStop(1, '#1c2640'); g.fillStyle = gr; g.fillRect(x, y, w, h);
  g.fillStyle = '#c89a62'; g.fillRect(x + w * 0.55, y + h * 0.12, w * 0.4, h * 0.2); g.fillStyle = '#fff6c8'; g.fillRect(x + w * 0.6, y + h * 0.15, w * 0.08, h * 0.06); g.fillStyle = '#ffffff'; g.fillRect(x + w * 0.75, y + h * 0.17, w * 0.08, h * 0.06);
  g.strokeStyle = '#d82a2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + w * 0.64, y + h * 0.16); g.lineTo(x + w * 0.79, y + h * 0.18); g.stroke();
  g.fillStyle = '#b8482e'; g.fillRect(x, y + h * 0.86, w, h * 0.14); }
// ---------- hand prop ----------
/** generic phone seen from the back (camera lens dots, no logo), held up for a selfie */
export const phoneBack = mk('phB', (g, x, y) => { g.save(); g.translate(x + 6, y - 64); g.rotate(-0.06);
  g.beginPath(); g.roundRect(-46, -86, 92, 170, 16); fillStroke(g, lg(g, -46, 0, 46, 0, [[0, '#5a6a8a'], [1, '#3a465e']]), 5);
  g.beginPath(); g.roundRect(-36, -76, 40, 46, 12); fillStroke(g, '#2a3040', 3); for (const [a, b] of [[-26, -64], [-6, -64], [-16, -42]]) { ell(g, a, b, 8, 8); fillStroke(g, '#10131c', 3); ell(g, a - 2, b - 2, 2.5, 2.5); g.fillStyle = '#8ab0ff'; g.fill(); }
  g.restore(); ball(g, x, y, 22, '#ffffff'); });
// ---------- HUD ----------
/** full-screen front-camera UI. mode 'warp' = face too close (bulged); 'split' = left mirror (CERMIN) | right camera (KAMERA). ph 0..1 gentle sway */
export const phoneCam = (mode, ph = 0, o = {}) => (g, dw) => { const W = dw, sx = 26, sy = 40, sw = W - 52, sh = 920;
  g.fillStyle = '#0a0b10'; g.fillRect(0, 0, W, 1000);
  g.save(); g.beginPath(); g.roundRect(sx, sy, sw, sh, 46); g.clip(); roomBg(g, sx, sy, sw, sh);
  const sway = Math.sin(ph * Math.PI * 2), bob = Math.cos(ph * Math.PI * 2);
  if (mode === 'warp') { const s = 1.42 + 0.02 * bob; drawBust(g, W / 2 + 10 * sway, 470 + 6 * bob, s, { expr: o.expr || 'skeptic', look: [0.05 * sway, 0], blink: o.blink || 0 }, false, 1); }
  else { const half = sw / 2; for (const side of [0, 1]) { g.save(); g.beginPath(); g.rect(sx + side * half, sy, half, sh); g.clip(); const cx = sx + side * half + half / 2;
      drawBust(g, cx + 4 * sway, 500 + 5 * bob, 0.78, { expr: 'grin', look: [0, 0], blink: o.blink || 0 }, side === 0, 0);
      g.restore(); }
    g.fillStyle = '#ffffff'; g.fillRect(W / 2 - 4, sy, 8, sh);
    for (const side of [0, 1]) { const cx = sx + side * sw / 2 + sw / 4; g.beginPath(); g.roundRect(cx - 120, 170, 240, 76, 24); fillStroke(g, side ? '#2bb3a3' : '#e0703a', 6); txt(g, side ? 'KAMERA' : 'CERMIN', cx, 208, 46, '#ffffff'); } }
  // UI: top bar icons, mode labels, shutter, gallery, flip icon (generic)
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(sx, sy, sw, 90); g.fillRect(sx, sy + sh - 170, sw, 170);
  ell(g, W / 2, sy + sh - 90, 58, 58); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 8; g.strokeStyle = 'rgba(255,255,255,.6)'; ell(g, W / 2, sy + sh - 90, 72, 72); g.stroke();
  g.beginPath(); g.roundRect(sx + 60, sy + sh - 126, 70, 70, 14); g.fillStyle = '#7a8ab0'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#ffffff'; g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 6; ell(g, sx + sw - 95, sy + sh - 90, 34, 34); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(sx + sw - 61, sy + sh - 100); g.lineTo(sx + sw - 50, sy + sh - 84); g.lineTo(sx + sw - 72, sy + sh - 84); g.fill();
  g.restore();
  g.beginPath(); g.roundRect(sx, sy, sw, sh, 46); g.lineWidth = 12; g.strokeStyle = '#2a2e3a'; g.stroke();
 };
/** cork board with two numbered suspect cards "1" and "2" (k1, k2 pop) */
export const twoCards = (k1, k2) => (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 40); fillStroke(g, '#c89a62', 10);
  const r = rnd(7); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${90 + r() * 60},${60 + r() * 30},20,.25)`; g.fillRect(30 + r() * (dw - 60), 66 + r() * 860, 3, 3); }
  g.save(); g.translate(dw / 2, 190); g.rotate(-0.02); g.beginPath(); g.roundRect(-320, -70, 640, 140, 14); fillStroke(g, '#fffbe8', 6); txt(g, 'KASUS: WAJAH ANEH', 0, 4, 58, '#2a2030'); g.restore(); ball(g, dw / 2, 130, 13, '#e0362f');
  const cardN = (n, k, x, y, rot) => { if (k <= 0) return; const s = 0.5 + 0.5 * C(k); g.save(); g.globalAlpha = C(k * 2); g.translate(x, y); g.rotate(rot); g.scale(s, s);
    g.beginPath(); g.roundRect(-170, -230, 340, 460, 16); fillStroke(g, n === 1 ? '#ffffff' : '#fff6c8', 7); g.fillStyle = '#e0362f'; g.fillRect(-170, -230, 340, 22);
    txtO(g, String(n), 0, -40, 250, n === 1 ? '#3a8ad0' : '#e0703a', 16); txt(g, '?', 0, 150, 110, '#e0362f'); g.restore(); g.globalAlpha = 1; ball(g, x, y - 210 * s, 14, '#e0362f'); };
  cardN(1, k1, dw * 0.29, 580, -0.06); cardN(2, k2, dw * 0.71, 590, 0.05);
  if (k2 > 0.5) { g.globalAlpha = C((k2 - 0.5) * 3); g.strokeStyle = '#d82a2a'; g.lineWidth = 5; g.beginPath(); g.moveTo(dw * 0.29, 380); g.quadraticCurveTo(dw / 2, 330, dw * 0.71, 390); g.stroke(); g.globalAlpha = 1; } };
/** distance study: top = side view head + phone at 30 cm vs camera at 1,5 m (k); bottom = two faces 30 cm (bulged) vs 1,5 m (kf); hl highlights the 1,5 m face */
export const distCard = (k, kf, hl = 0) => (g, dw) => { panel(g, dw, '#f4f1e8'); g.save(); g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip();
  const head = (x, y) => { ell(g, x, y, 46, 54); fillStroke(g, '#c68a5e', 6); g.beginPath(); g.moveTo(x + 40, y - 8); g.lineTo(x + 62, y + 8); g.lineTo(x + 42, y + 16); fillStroke(g, '#c68a5e', 5);
    g.beginPath(); g.ellipse(x - 8, y - 30, 52, 32, -0.2, Math.PI, Math.PI * 2.05); fillStroke(g, '#2b1e16', 5); };
  const dim = (x0, x1, y, label, col) => { g.strokeStyle = col; g.lineWidth = 6; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); for (const xx of [x0, x1]) { g.beginPath(); g.moveTo(xx, y - 16); g.lineTo(xx, y + 16); g.stroke(); } txtO(g, label, (x0 + x1) / 2, y + 44, 48, col, 8); };
  const a1 = C(k * 2), a2 = C(k * 2 - 1);
  // row 1: phone close
  g.globalAlpha = a1; head(110, 200); g.save(); g.translate(250, 196); g.beginPath(); g.roundRect(-14, -46, 28, 92, 8); fillStroke(g, '#3a465e', 5); g.restore(); dim(170, 250, 262, '30 CM', '#e0362f');
  // row 2: camera far
  g.globalAlpha = a2; head(110, 400); const camX = 110 + (dw - 200) * 0.82; g.save(); g.translate(camX, 396); g.beginPath(); g.roundRect(-40, -30, 80, 60, 10); fillStroke(g, '#3a465e', 5); ell(g, -48, 0, 16, 20); fillStroke(g, '#10131c', 4);
  g.strokeStyle = OL; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 30); g.lineTo(-26, 110); g.moveTo(0, 30); g.lineTo(26, 110); g.moveTo(0, 30); g.lineTo(0, 110); g.stroke(); g.restore();
  dim(170, camX - 60, 470, '1,5 M', '#2b8a5a'); g.globalAlpha = 1;
  // faces
  if (kf > 0) { const af = C(kf * 2); g.globalAlpha = af; g.fillStyle = '#e4ddcc'; g.fillRect(24, 540, dw - 48, 400);
    const fy = 730, s = 0.62; const L = dw * 0.27, Rr = dw * 0.73;
    g.save(); g.beginPath(); g.roundRect(L - 190, 560, 380, 360, 24); g.clip(); roomBg(g, L - 190, 560, 380, 360); drawBust(g, L, fy, s, { expr: 'neutral' }, false, 1); g.restore();
    g.save(); g.beginPath(); g.roundRect(Rr - 190, 560, 380, 360, 24); g.clip(); roomBg(g, Rr - 190, 560, 380, 360); drawBust(g, Rr, fy, s * 0.92, { expr: 'neutral' }, false, 0); g.restore();
    for (const [x, c] of [[L, '#e0362f'], [Rr, '#2b8a5a']]) { g.beginPath(); g.roundRect(x - 190, 560, 380, 360, 24); g.lineWidth = x === Rr && hl > 0 ? 8 + 8 * hl : 8; g.strokeStyle = x === Rr && hl > 0 ? '#2bb35a' : OL; g.stroke(); }
    g.beginPath(); g.roundRect(L - 110, 870, 220, 62, 20); fillStroke(g, '#e0362f', 5); txt(g, '30 CM', L, 902, 40, '#ffffff');
    g.beginPath(); g.roundRect(Rr - 110, 870, 220, 62, 20); fillStroke(g, '#2b8a5a', 5); txt(g, '1,5 M', Rr, 902, 40, '#ffffff');
    // nose-base arrows on the close face
    const ak = C(kf * 2.5 - 1.5); if (ak > 0) { g.globalAlpha = ak; const ny = fy + 62 * s * 1.2, w = 70 * ak; g.strokeStyle = '#ffe81a'; g.lineWidth = 9; g.lineCap = 'round';
      for (const sg of [-1, 1]) { g.beginPath(); g.moveTo(L + sg * 18, ny); g.lineTo(L + sg * (18 + w), ny); g.stroke(); g.beginPath(); g.moveTo(L + sg * (18 + w), ny); g.lineTo(L + sg * (4 + w), ny - 13); g.moveTo(L + sg * (18 + w), ny); g.lineTo(L + sg * (4 + w), ny + 13); g.stroke(); }
      g.beginPath(); g.roundRect(L - 95, 590, 190, 70, 22); fillStroke(g, '#ffe81a', 6); txt(g, '+30%', L, 626, 52, '#2a2030'); }
    g.globalAlpha = 1; }
  g.restore(); };
/** real face vs mirror image: mole + parting swap sides. k reveals the right (mirror) face + arrows */
export const mirrorCard = (k) => (g, dw) => { panel(g, dw, '#dff3f0'); const fy = 470, s = 0.82, L = dw * 0.27, Rr = dw * 0.73;
  const frame = (x, lab, col, flip) => { g.save(); g.beginPath(); g.roundRect(x - 200, 200, 400, 520, 30); g.clip(); g.fillStyle = flip ? '#c8e4ee' : '#f6efe0'; g.fillRect(x - 200, 200, 400, 520);
    if (flip) { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 14; for (const o of [-120, -60]) { g.beginPath(); g.moveTo(x + o, 200); g.lineTo(x + o - 120, 420); g.stroke(); } }
    drawBust(g, x, fy, s, { expr: 'smile' }, flip, 0); g.restore(); g.beginPath(); g.roundRect(x - 200, 200, 400, 520, 30); g.lineWidth = 10; g.strokeStyle = flip ? '#a8b8c0' : OL; g.stroke();
    g.beginPath(); g.roundRect(x - 150, 110, 300, 76, 24); fillStroke(g, col, 6); txt(g, lab, x, 149, 44, '#ffffff');
    const mx = flip ? x + (600 - MOLE[0] - 300) * s : x + (MOLE[0] - 300) * s, my = fy + (MOLE[1] - 275) * s; g.strokeStyle = '#e0362f'; g.lineWidth = 7; ell(g, mx, my, 30, 30); g.stroke(); return mx; };
  const m1 = frame(L, 'ASLI', '#e0703a', false);
  const a = C(k * 1.6); if (a > 0) { g.globalAlpha = a; const m2 = frame(Rr, 'DI CERMIN', '#3a8ad0', true);
    const b = C(k * 2 - 0.9); if (b > 0) { g.globalAlpha = b; g.strokeStyle = '#e0362f'; g.lineWidth = 10; g.lineCap = 'round'; const y = 800; g.beginPath(); g.moveTo(dw * 0.25, y); g.lineTo(dw * 0.75, y); g.stroke();
      for (const [x, d] of [[dw * 0.25, 1], [dw * 0.75, -1]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + d * 30, y - 22); g.moveTo(x, y); g.lineTo(x + d * 30, y + 22); g.stroke(); }
      txtO(g, 'KIRI-KANAN TERTUKAR', dw / 2, 870, 50, '#ffffff', 10); } g.globalAlpha = 1; } };
/** generic faceless figure (simple rounded silhouette), col = shirt colour, arm points toward dir (-1 left, 1 right, 0 none) */
function figure(g, x, y, s, col, dir = 0, label) { g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.roundRect(-46, -40, 92, 120, 30); fillStroke(g, col, 6); ell(g, 0, -86, 44, 46); fillStroke(g, '#9a8aa0', 6);
  if (dir) { g.strokeStyle = OL; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(dir * 36, -20); g.lineTo(dir * 110, -70); g.stroke(); g.strokeStyle = col; g.lineWidth = 10; g.stroke(); ball(g, dir * 112, -72, 14, '#ffffff'); }
  g.restore(); if (label) { g.beginPath(); g.roundRect(x - 90 * s - 20, y + 90 * s, 180 * s + 40, 56, 18); fillStroke(g, '#ffffff', 4); txt(g, label, x, y + 90 * s + 28, 34, '#2a2030'); } }
const check = (g, x, y, s = 1, col = '#2bb35a') => { g.save(); g.translate(x, y); g.scale(s, s); ball(g, 0, 0, 40, col); g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-18, 2); g.lineTo(-4, 16); g.lineTo(20, -14); g.stroke(); g.restore(); };
/** 1970s preference study: two framed photos (ASLI vs TERBALIK). stage 1: "KAMU" picks TERBALIK; stage 2: two friends pick ASLI. k = pop of the latest stage */
export const voteCard = (stage, k = 1) => (g, dw) => { panel(g, dw, '#f4ead8'); const L = dw * 0.27, Rr = dw * 0.73, fy = 330, s = 0.56;
  for (const [x, flip, lab] of [[L, true, 'TERBALIK'], [Rr, false, 'ASLI']]) { g.save(); g.translate(x, fy); g.rotate(flip ? -0.03 : 0.03); g.translate(-x, -fy);
    g.beginPath(); g.roundRect(x - 170, fy - 190, 340, 400, 12); fillStroke(g, '#8a5a34', 8); g.save(); g.beginPath(); g.rect(x - 150, fy - 170, 300, 300); g.clip(); roomBg(g, x - 150, fy - 170, 300, 300); drawBust(g, x, fy - 10, s, { expr: 'smile' }, flip, 0); g.restore();
    g.fillStyle = '#fbf6e8'; g.fillRect(x - 150, fy + 138, 300, 56); txt(g, lab, x, fy + 167, 40, '#2a2030'); g.restore(); }
  txt(g, '1977', dw / 2, 105, 44, '#8a5a34');
  if (stage >= 1) { const a = stage === 1 ? C(k * 2) : 1; g.globalAlpha = a; figure(g, L, 700, 0.95, '#e0703a', 0, 'KAMU'); check(g, L + 120, 560, 0.9 * (0.6 + 0.4 * a)); g.globalAlpha = 1; }
  if (stage >= 2) { const a = C(k * 2); g.globalAlpha = a; figure(g, Rr - 70, 710, 0.8, '#6b4fa8', 0); figure(g, Rr + 80, 710, 0.8, '#2bb3a3', 0); g.beginPath(); g.roundRect(Rr - 150, 800, 300, 56, 18); fillStroke(g, '#ffffff', 4); txt(g, 'TEMANMU', Rr, 828, 34, '#2a2030');
    check(g, Rr + 130, 560, 0.9 * (0.6 + 0.4 * a)); g.globalAlpha = 1; } };
/** crowd of faceless silhouettes looking at Arka's real (unflipped) face; k = sight lines */
export const crowdCard = (k) => (g, dw) => { panel(g, dw, '#1d2340'); const cx = dw / 2, cy = 420;
  g.save(); g.beginPath(); g.roundRect(cx - 190, cy - 230, 380, 430, 24); g.clip(); roomBg(g, cx - 190, cy - 230, 380, 430); drawBust(g, cx, cy - 20, 0.72, { expr: 'smile' }, false, 0); g.restore();
  g.beginPath(); g.roundRect(cx - 190, cy - 230, 380, 430, 24); g.lineWidth = 10; g.strokeStyle = '#ffe81a'; g.stroke();
  g.beginPath(); g.roundRect(cx - 110, cy + 170, 220, 64, 20); fillStroke(g, '#ffe81a', 5); txt(g, 'ASLI', cx, cy + 202, 42, '#2a2030');
  const P = [[90, 330], [dw - 90, 330], [110, 800], [dw - 110, 800], [cx - 230, 860], [cx + 230, 860], [cx, 900]];
  const a = C(k * 1.5); P.forEach(([x, y], i) => { const t = C(a * 1.4 - i * 0.06); if (t <= 0) return; g.globalAlpha = t;
    g.strokeStyle = 'rgba(255,232,26,0.55)'; g.lineWidth = 5; g.setLineDash([14, 12]); g.beginPath(); g.moveTo(x, y - 40); g.lineTo(cx + (x - cx) * 0.35, cy + (y - cy) * 0.35); g.stroke(); g.setLineDash([]);
    ell(g, x, y + 30, 60, 50); g.fillStyle = '#3a4466'; g.fill(); g.lineWidth = 5; g.strokeStyle = OL; g.stroke(); ell(g, x, y - 40, 44, 46); g.fillStyle = '#4a5478'; g.fill(); g.stroke();
    const dx = Math.sign(cx - x) * 8, dy = Math.sign(cy - y) * 5; for (const s of [-1, 1]) { ell(g, x + s * 15 + dx, y - 44 + dy, 9, 11); g.fillStyle = '#ffffff'; g.fill(); ell(g, x + s * 15 + dx * 1.5, y - 44 + dy * 1.4, 4, 5); g.fillStyle = '#111'; g.fill(); } });
  g.globalAlpha = 1; };
