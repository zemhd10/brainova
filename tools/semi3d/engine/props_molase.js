// Fakta "Banjir Tetes Tebu Boston 1919" (Brainova × Arka, tayang 22 Des 2026). Design space dw x 1000. Pakai world_molase.js (markas + dapur + Boston 1919).
// Tanpa nama/logo perusahaan; korban & penolong hanya siluet generik; peneliti = siluet tanpa wajah.
// Hand prop: jarHand (toples madu polos).
// HUD: honeyCard(ph) sendok madu menetes pelan, caseMap(k1, k2) peta pelabuhan lama + pin + kartu tanggal, heightCard(k), speedCard(k),
//      viscCard(kT, kV, kH, ph) termometer + gelas mengental + label Harvard, verdictCard(k1, k2, ph) kartu 1925 + dinding tangki tipis bocor.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const S = (x) => { x = C(x); return x * x * (3 - 2 * x); };
const TAU = Math.PI * 2;
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fff8e8') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); fillStroke(g, bg, 10); };
const HONEY = '#e89a18';
/** plain honey jar drawn at (x,y) bottom-centre, height h */
function jar(g, x, y, h, fill = 1) { const w = h * 0.8;
  g.beginPath(); g.roundRect(x - w / 2, y - h, w, h, w * 0.18); fillStroke(g, 'rgba(255,255,255,.35)', 6);
  g.save(); g.beginPath(); g.roundRect(x - w / 2, y - h, w, h, w * 0.18); g.clip(); g.fillStyle = lg(g, x - w / 2, 0, x + w / 2, 0, [[0, '#c87a10'], [0.4, '#f2b030'], [1, '#b86a08']]); g.fillRect(x - w / 2, y - h * fill * 0.9, w, h); g.restore();
  g.beginPath(); g.roundRect(x - w / 2 - 6, y - h - h * 0.16, w + 12, h * 0.2, 10); fillStroke(g, '#c84a2a', 6);
  g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x - w * 0.36, y - h * 0.8, w * 0.08, h * 0.55); }
export const jarHand = mk('jarH', (g, x, y) => { jar(g, x + 6, y + 30, 110); ball(g, x, y, 22, '#ffffff'); });
/** spoon tilted over a jar, honey thread + slow drop; ph 0..1 loops (slow) */
export const honeyCard = (ph = 0) => (g, dw) => { panel(g, dw, '#fff4dc');
  jar(g, dw / 2 + 40, 880, 330, 0.85);
  const sx = dw / 2 - 40, sy = 250; g.save(); g.translate(sx, sy); g.rotate(0.35);
  g.beginPath(); g.roundRect(-380, -18, 330, 36, 16); fillStroke(g, lg(g, 0, -18, 0, 18, [[0, '#f0f2f6'], [1, '#9aa2b2']]), 6);
  ell(g, 0, 0, 120, 64); fillStroke(g, lg(g, 0, -64, 0, 64, [[0, '#f4f6f8'], [1, '#a8b0bc']]), 7); ell(g, 6, -6, 92, 40); g.fillStyle = HONEY; g.fill(); g.restore();
  // thread from spoon tip down to the jar, slowly thinning; a drop slides down
  const tipX = sx + 100, tipY = sy + 60, botY = 560; g.strokeStyle = '#d8860c'; g.lineCap = 'round';
  g.lineWidth = 16; g.beginPath(); g.moveTo(tipX, tipY); g.bezierCurveTo(tipX + 8, tipY + 80, tipX + 4, botY - 120, tipX + 6, botY); g.stroke();
  g.strokeStyle = '#f6c040'; g.lineWidth = 6; g.beginPath(); g.moveTo(tipX - 3, tipY + 20); g.lineTo(tipX + 1, botY - 20); g.stroke();
  const dy = tipY + 30 + ((ph % 1) * (botY - tipY - 40)); ell(g, tipX + 5, dy, 16, 22); g.fillStyle = '#e89a18'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#a0600a'; g.stroke();
  ell(g, tipX + 6, botY + 6, 60, 16); g.fillStyle = '#d8860c'; g.fill();
  txt(g, 'lambat sekali…', dw / 2, 140, 56, '#8a5a10'); };
/** old harbour map (parchment) + pin; k2 = date card */
export const caseMap = (k1, k2, ph = 0) => (g, dw) => { g.save(); g.translate(dw / 2, 500); g.rotate(-0.03); g.translate(-dw / 2, -500);
  g.beginPath(); g.roundRect(50, 120, dw - 100, 700, 20); fillStroke(g, '#e8d8b0', 10);
  g.save(); g.beginPath(); g.roundRect(50, 120, dw - 100, 700, 20); g.clip();
  g.fillStyle = '#9ab8c0'; g.beginPath(); g.moveTo(600, 120); g.bezierCurveTo(560, 300, 700, 420, 620, 560); g.bezierCurveTo(560, 680, 700, 760, 760, 820); g.lineTo(dw, 820); g.lineTo(dw, 120); g.closePath(); g.fill();
  g.strokeStyle = '#8a6a40'; g.lineWidth = 6; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(80, 180 + i * 90); g.lineTo(560 - (i % 3) * 30, 200 + i * 85); g.stroke(); }
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(120 + i * 100, 140); g.lineTo(100 + i * 110, 800); g.stroke(); }
  g.strokeStyle = 'rgba(120,90,50,.4)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(800, 400, 60 + i * 40, 2.2, 4.0); g.stroke(); }
  g.restore();
  g.font = 'bold 44px serif'; g.textAlign = 'center'; g.fillStyle = '#5a3a1a'; g.fillText('PELABUHAN', 760, 200);
  const kp = S(k1); if (kp > 0) { const px = 520, py = 520 - (1 - kp) * 60; g.globalAlpha = kp; ell(g, px, py + 60, 40, 12); g.fillStyle = 'rgba(0,0,0,.25)'; g.fill();
    g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.moveTo(px, py); g.lineTo(px, py + 60); g.stroke(); ball(g, px, py, 30, '#e0362f');
    g.beginPath(); g.roundRect(px - 150, py - 120, 300, 76, 20); fillStroke(g, '#ffffff', 6); txt(g, 'BOSTON', px, py - 82, 50, '#e0362f'); g.globalAlpha = 1; }
  g.restore();
  const kd = S(k2); if (kd > 0) { g.save(); g.globalAlpha = kd; g.translate(250, 790); g.rotate(-0.08 + 0.015 * Math.sin(ph * TAU)); g.beginPath(); g.roundRect(-190, -80, 380, 160, 12); fillStroke(g, '#ffffff', 7);
    g.fillStyle = '#e07a7a'; g.fillRect(-190, -40, 380, 4); txt(g, '15 JAN 1919', 0, 20, 64, '#24305a'); ball(g, 0, -70, 14, '#2bb3a3'); g.restore(); } };
/** height marker "4+ m" next to a two-storey house outline */
export const heightCard = (k) => (g, dw) => { g.beginPath(); g.roundRect(30, 60, dw - 60, 880, 40); fillStroke(g, 'rgba(255,255,255,.94)', 8);
  const base = 860, top = 860 - 680 * S(k);
  g.fillStyle = '#c87a4a'; g.fillRect(dw / 2 - 40, 300, 260, 560); g.lineWidth = 6; g.strokeStyle = OL; g.strokeRect(dw / 2 - 40, 300, 260, 560);
  for (const y of [380, 600]) for (const x of [dw / 2 - 10, dw / 2 + 110]) { g.fillStyle = '#2a3040'; g.fillRect(x, y, 70, 110); }
  g.fillStyle = 'rgba(90,42,14,.85)'; g.fillRect(dw / 2 - 120, top, 380, base - top);
  g.strokeStyle = '#e0362f'; g.lineWidth = 12; g.beginPath(); g.moveTo(140, base); g.lineTo(140, top); g.moveTo(110, top); g.lineTo(170, top); g.moveTo(110, base); g.lineTo(170, base); g.stroke();
  txt(g, '4+ m', 140, top - 60, 76, '#e0362f'); };
/** speedometer "50+ km/jam" */
export const speedCard = (k) => (g, dw) => { const cx = dw / 2, cy = 560; ell(g, cx, cy, 380, 380); fillStroke(g, '#1d2340', 12);
  for (let i = 0; i <= 8; i++) { const a = -Math.PI * 0.75 + i * Math.PI * 1.5 / 8; g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.beginPath(); g.moveTo(cx + Math.sin(a) * 280, cy - Math.cos(a) * 280); g.lineTo(cx + Math.sin(a) * 340, cy - Math.cos(a) * 340); g.stroke();
    if (i % 2 === 0) txt(g, String(i * 10), cx + Math.sin(a) * 220, cy - Math.cos(a) * 220, 50, '#ffffff'); }
  const a = -Math.PI * 0.75 + S(k) * 5.4 / 8 * Math.PI * 1.5; g.strokeStyle = '#e0362f'; g.lineWidth = 18; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(a) * 300, cy - Math.cos(a) * 300); g.stroke(); ball(g, cx, cy, 34, '#e0362f');
  g.beginPath(); g.roundRect(cx - 220, cy + 150, 440, 120, 30); fillStroke(g, '#ffe81a', 8); txt(g, '50+ km/jam', cx, cy + 212, 66, '#2a2030'); };
/** thermometer (warm -> cold) + glass of molasses thickening; kH = Harvard label */
export const viscCard = (kT, kV, kH, ph = 0) => (g, dw) => { panel(g, dw, '#eef4fa');
  // thermometer
  const tx = 200, ty0 = 200, ty1 = 760; g.beginPath(); g.roundRect(tx - 40, ty0, 80, ty1 - ty0, 40); fillStroke(g, '#ffffff', 8); ball(g, tx, ty1 + 30, 70, kT > 0.5 ? '#4a8ae0' : '#e0503a');
  const lvl = ty1 - (1 - 0.6 * S(kT)) * (ty1 - ty0 - 60); g.fillStyle = kT > 0.5 ? '#4a8ae0' : '#e0503a'; g.fillRect(tx - 18, lvl, 36, ty1 - lvl + 20);
  txt(g, kT < 0.5 ? 'hangat' : 'dingin', tx, 140, 52, kT < 0.5 ? '#e0503a' : '#4a8ae0');
  if (kT > 0.05) { g.strokeStyle = '#4a8ae0'; g.lineWidth = 10; const yy = 420; g.beginPath(); g.moveTo(tx + 70, yy); g.lineTo(tx + 70, yy + 120 * S(kT)); g.stroke(); g.beginPath(); g.moveTo(tx + 50, yy + 100 * S(kT)); g.lineTo(tx + 70, yy + 125 * S(kT)); g.lineTo(tx + 90, yy + 100 * S(kT)); g.stroke(); }
  // glass with molasses; spoon slows as it thickens
  const gx = 430, gy = 330, gw = 420, gh = 470; const v = S(kV);
  g.save(); g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + 26, gy + gh); g.lineTo(gx + gw - 26, gy + gh); g.lineTo(gx + gw, gy); g.closePath(); g.clip();
  g.fillStyle = lg(g, 0, gy + 80, 0, gy + gh, [[0, shade('#7a3a10', -0.4 * v)], [1, shade('#3a1a06', -0.2 * v)]]); g.fillRect(gx, gy + 90, gw, gh);
  const sp = (1 - 0.8 * v); g.strokeStyle = `rgba(255,190,110,${0.5 - 0.3 * v})`; g.lineWidth = 8; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(gx + gw / 2, gy + 160 + i * 90, 120 - i * 20, 18, 0, ph * TAU * sp, ph * TAU * sp + 2.4); g.stroke(); }
  g.restore();
  g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + 26, gy + gh); g.lineTo(gx + gw - 26, gy + gh); g.lineTo(gx + gw, gy); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  const sa = 0.3 * Math.sin(ph * TAU * sp); g.save(); g.translate(gx + gw / 2, gy + 200); g.rotate(0.25 + sa * 0.3); g.beginPath(); g.roundRect(-12, -300, 24, 300, 10); fillStroke(g, '#c8ccd2', 6); g.restore();
  if (kV > 0.05) { g.globalAlpha = S(kV * 2); g.beginPath(); g.roundRect(gx + 20, 160, gw - 40, 110, 30); fillStroke(g, '#ffe81a', 8); txt(g, 'kekentalan ×4', gx + gw / 2, 216, 58, '#2a2030'); g.globalAlpha = 1; }
  const kh = S(kH); if (kh > 0) { g.globalAlpha = kh; g.beginPath(); g.roundRect(80, 830, dw - 160, 90, 30); fillStroke(g, '#ffffff', 6);
    g.fillStyle = '#2a2030'; ell(g, 150, 860, 18, 18); g.fill(); g.beginPath(); g.roundRect(128, 880, 44, 34, 12); g.fill();
    txt(g, 'peneliti Harvard, 2016', dw / 2 + 30, 876, 46, '#24305a'); g.globalAlpha = 1; } };
/** case card "1925 — BERSALAH" + thin leaking tank wall with a red cross */
export const verdictCard = (k1, k2, ph = 0) => (g, dw) => {
  const kc = S(k1); g.save(); g.translate(dw / 2, 270); g.rotate(-0.05); g.globalAlpha = kc; g.beginPath(); g.roundRect(-340, -130, 680, 250, 14); fillStroke(g, '#ffffff', 8);
  g.fillStyle = '#e07a7a'; g.fillRect(-340, -60, 680, 5); txt(g, '1925', 0, -96, 56, '#24305a'); txt(g, 'BERSALAH', 0, 30, 110, '#e0362f'); ball(g, 0, -118, 16, '#e0362f'); g.restore(); g.globalAlpha = 1;
  const kw = S(k2); if (kw <= 0) return; g.globalAlpha = kw;
  g.beginPath(); g.roundRect(80, 450, dw - 160, 480, 40); fillStroke(g, '#eef2f6', 8);
  // thin wall section with rivets; molasses on the left, seeping through
  const wx = dw / 2 - 12; g.fillStyle = '#4a220c'; g.fillRect(110, 500, wx - 110, 400); g.fillStyle = '#7a7e86'; g.fillRect(wx, 490, 24, 420); g.lineWidth = 5; g.strokeStyle = OL; g.strokeRect(wx, 490, 24, 420);
  for (let y = 520; y < 900; y += 60) { ball(g, wx + 12, y, 7, '#3a3e44'); }
  for (let i = 0; i < 4; i++) { const y0 = 560 + i * 90, len = 40 + ((ph + i * 0.27) % 1) * 90; g.strokeStyle = '#5a2a0e'; g.lineWidth = 12; g.beginPath(); g.moveTo(wx + 24, y0); g.quadraticCurveTo(wx + 40, y0 + 10, wx + 44, y0 + len); g.stroke(); ell(g, wx + 44, y0 + len + 6, 10, 13); g.fillStyle = '#5a2a0e'; g.fill(); }
  txt(g, 'terlalu tipis', dw * 0.76, 540, 46, '#24305a');
  g.strokeStyle = '#e0362f'; g.lineWidth = 26; g.lineCap = 'round'; const cx = dw * 0.76, cy = 740; g.beginPath(); g.moveTo(cx - 90, cy - 90); g.lineTo(cx + 90, cy + 90); g.moveTo(cx + 90, cy - 90); g.lineTo(cx - 90, cy + 90); g.stroke();
  g.globalAlpha = 1; };
