// Fakta "Dentuman Krakatau" (Brainova × Arka, tayang 23 Des 2026). Design space dw x 1000. Pakai world_krakatau.js.
// HUD: oceanMap(k, ph) peta Samudra Hindia kartun generik (garis putus-putus Selat Sunda → Rodrigues), dateCard(k, ph) kartu "27 AGU 1883 · ±10.00",
//      logCard(k, ph) buku log kapal dengan kutipan log kapten (bahasa asli), candleCard(ph) lilin kecil, baroCard(k, n, ph) barometer kuno + bola dunia
//      dengan titik kota menyala, globeCard(t, n, ph) cincin gelombang mengelilingi bumi + penghitung. Semua kartu bergerak pelan (ph).
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const S = (x) => { x = C(x); return x * x * (3 - 2 * x); };
const TAU = Math.PI * 2;
function txt(g, s, x, y, size, col = '#2a2030', align = 'center', font = 'sans-serif') { g.font = `bold ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const blob = (g, pts, fill) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); fillStroke(g, fill, 6); };
/** cartoon Indian Ocean (generic, not to scale): Africa left, India top, Sumatra/Java right, Australia bottom right */
export const oceanMap = (k = 0, ph = 0) => (g, dw) => { const x0 = 30, y0 = 70, w = dw - 60, h = 860;
  g.save(); g.beginPath(); g.roundRect(x0, y0, w, h, 46); g.clip(); g.fillStyle = '#5aa8dc'; g.fillRect(x0, y0, w, h);
  g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 4; for (let i = 0; i < 6; i++) { g.beginPath(); for (let x = x0; x < x0 + w; x += 20) { const y = y0 + 140 + i * 130 + Math.sin(x * 0.03 + ph * TAU + i) * 8; if (x === x0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke(); }
  const land = '#e8d49a';
  blob(g, [[x0 - 10, y0 + 60], [x0 + 150, y0 + 90], [x0 + 190, y0 + 260], [x0 + 150, y0 + 420], [x0 + 110, y0 + 600], [x0 + 60, y0 + 760], [x0 - 10, y0 + 800]], land); // Africa coast
  ell(g, x0 + 215, y0 + 520, 22, 60, 0.3); fillStroke(g, land, 5); // Madagascar
  blob(g, [[x0 + 300, y0 - 10], [x0 + 520, y0 - 10], [x0 + 470, y0 + 120], [x0 + 420, y0 + 230], [x0 + 380, y0 + 120]], land); // India
  blob(g, [[x0 + 660, y0 + 160], [x0 + 760, y0 + 270], [x0 + 860, y0 + 380], [x0 + 830, y0 + 400], [x0 + 720, y0 + 300], [x0 + 640, y0 + 190]], land); // Sumatra
  blob(g, [[x0 + 870, y0 + 400], [x0 + 1000, y0 + 420], [x0 + 1000, y0 + 450], [x0 + 860, y0 + 425]], land); // Java
  blob(g, [[x0 + 760, y0 + 600], [x0 + 1000, y0 + 560], [x0 + 1000, y0 + 900], [x0 + 800, y0 + 880], [x0 + 740, y0 + 740]], land); // Australia
  g.restore(); g.beginPath(); g.roundRect(x0, y0, w, h, 46); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  const A = [x0 + 860, y0 + 405], Bp = [x0 + 255, y0 + 470]; // Selat Sunda, Rodrigues
  const kk = S(k); if (kk > 0) { g.setLineDash([26, 18]); g.lineWidth = 12; g.strokeStyle = '#ffe24a'; g.beginPath(); g.moveTo(...A); const mx = (A[0] + Bp[0]) / 2, my = Math.min(A[1], Bp[1]) - 120;
    const N = 40; for (let i = 1; i <= N * kk; i++) { const t = i / N; g.lineTo((1 - t) * (1 - t) * A[0] + 2 * (1 - t) * t * mx + t * t * Bp[0], (1 - t) * (1 - t) * A[1] + 2 * (1 - t) * t * my + t * t * Bp[1]); } g.stroke(); g.setLineDash([]); }
  const pr = 1 + 0.15 * Math.sin(ph * TAU); ball(g, A[0], A[1], 20 * pr, '#e0362f'); ball(g, Bp[0], Bp[1], 16, '#ffffff');
  txtO(g, 'SELAT SUNDA', A[0] - 120, A[1] + 60, 40, '#ffffff', 9); txtO(g, 'RODRIGUES', Bp[0] + 40, Bp[1] + 50, 40, '#ffffff', 9);
  txtO(g, 'SAMUDRA HINDIA', dw / 2 + 40, y0 + 720, 46, '#dff2ff', 9); };
/** note card on the cork board style */
export const dateCard = (k = 1, ph = 0) => (g, dw) => { const s = S(k); g.save(); g.translate(dw / 2, 500); g.rotate(-0.04 + Math.sin(ph * TAU) * 0.012); g.scale(s, s);
  g.beginPath(); g.rect(-380, -230, 760, 460); fillStroke(g, '#fff6c8', 10); ball(g, 0, -205, 22, '#e0362f');
  txt(g, '27 AGU 1883', 0, -50, 120, '#24305a'); txt(g, '± 10.00 PAGI', 0, 100, 80, '#b8402a'); g.restore(); };
/** ship's log book: quote from the captain's log (original wording) */
export const logCard = (k = 1, ph = 0) => (g, dw) => { const cx = dw / 2, cy = 500;
  g.beginPath(); g.roundRect(cx - 460, cy - 340, 920, 680, 30); fillStroke(g, '#5a3a22', 12);
  for (const s of [-1, 1]) { g.beginPath(); g.rect(s > 0 ? cx : cx - 430, cy - 310, 430, 620); fillStroke(g, '#f4e6c4', 5); }
  g.strokeStyle = '#d8c49a'; g.lineWidth = 3; for (let i = 0; i < 12; i++) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s > 0 ? cx + 20 : cx - 410, cy - 250 + i * 48); g.lineTo(s > 0 ? cx + 410 : cx - 20, cy - 250 + i * 48); g.stroke(); }
  txt(g, 'LOG KAPAL · 27-8-1883', cx - 215, cy - 270, 30, '#5a3a22');
  g.fillStyle = 'rgba(60,50,80,.55)'; for (let i = 0; i < 9; i++) g.fillRect(cx - 400, cy - 214 + i * 48, 360 - (i * 37 % 120), 6);
  const lines = ['"...the ear-drums', 'of over half my', 'crew have been', 'shattered."']; const n = k * lines.length;
  lines.forEach((l, i) => { const a = C(n - i); if (a <= 0) return; g.globalAlpha = a; txt(g, l, cx + 30, cy - 200 + i * 96, 50, '#1e2a5a', 'left', 'cursive'); g.globalAlpha = 1; });
  if (k > 0.95) { g.strokeStyle = 'rgba(224,54,47,.8)'; g.lineWidth = 8; g.beginPath(); g.ellipse(cx + 215, cy + 90, 210, 70 + Math.sin(ph * TAU) * 4, -0.03, 0, TAU); g.stroke(); }
  txt(g, '— kapten, ±64 km dari Krakatau', cx + 215, cy + 250, 26, '#5a3a22'); };
/** small candle (respectful) */
export const candleCard = (ph = 0) => (g, dw) => { const cx = dw / 2, by = 860;
  const gl = g.createRadialGradient(cx, by - 470, 10, cx, by - 470, 260); gl.addColorStop(0, 'rgba(255,220,140,.55)'); gl.addColorStop(1, 'rgba(255,220,140,0)'); g.fillStyle = gl; g.fillRect(cx - 280, by - 740, 560, 560);
  g.beginPath(); g.roundRect(cx - 80, by - 380, 160, 380, 20); fillStroke(g, '#f6f0e0', 8);
  const fw = 1 + 0.06 * Math.sin(ph * TAU); g.save(); g.translate(cx, by - 400); g.scale(fw, 1 / fw);
  g.beginPath(); g.moveTo(0, -140); g.bezierCurveTo(50, -70, 46, -10, 0, 0); g.bezierCurveTo(-46, -10, -50, -70, 0, -140); fillStroke(g, '#ffc84a', 6);
  g.beginPath(); g.moveTo(0, -80); g.bezierCurveTo(20, -40, 18, -10, 0, -4); g.bezierCurveTo(-18, -10, -20, -40, 0, -80); g.fillStyle = '#fff4c8'; g.fill(); g.restore();
  g.strokeStyle = OL; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, by - 380); g.lineTo(cx, by - 400); g.stroke(); };
/** globe disc helper: centered (cx,cy) radius R, simple continents, rot = slow spin offset */
function globe(g, cx, cy, R, rot = 0) { ell(g, cx, cy, R, R); g.fillStyle = rg(g, cx, cy, R * 0.1, R, [[0, '#7ac4f0'], [1, '#3a86c8']], cx - R * 0.3, cy - R * 0.3); g.fill();
  g.save(); ell(g, cx, cy, R, R); g.clip(); const land = '#9ac86a';
  const cont = [[-0.55, -0.35, 0.28, 0.42], [-0.1, -0.55, 0.32, 0.22], [0.35, -0.05, 0.25, 0.2], [0.5, 0.45, 0.24, 0.18], [-0.35, 0.35, 0.18, 0.3]];
  cont.forEach(([u, v, a, b], i) => { const x = cx + ((u + rot + 1.6) % 3.2 - 1.6) * R; ell(g, x, cy + v * R, a * R, b * R, i * 0.5); g.fillStyle = land; g.fill(); });
  g.restore(); ell(g, cx, cy, R, R); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); }
/** antique barometer with jumping needle + globe with n city dots */
export const baroCard = (k = 1, n = 0, ph = 0) => (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); fillStroke(g, '#1e2a48', 10);
  const gx = dw * 0.62, gy = 360, R = 250; globe(g, gx, gy, R, ph * 0.2);
  const rr = (i) => { const a = Math.sin(i * 12.9898) * 43758.5453; return a - Math.floor(a); };
  for (let i = 0; i < 50; i++) { const u = rr(i) * 2 - 1, v = rr(i + 99) * 1.6 - 0.8; if (u * u + v * v > 0.85) continue; const on = i < n; ball(g, gx + u * R * 0.95, gy + v * R * 0.95, on ? 11 : 6, on ? '#ffe24a' : '#56789a'); }
  const bx = dw * 0.3, by = 650, br = 200; ell(g, bx, by, br + 26, br + 26); fillStroke(g, '#b8862a', 10); ell(g, bx, by, br, br); fillStroke(g, '#f6eed8', 8);
  for (let i = 0; i <= 20; i++) { const a = -Math.PI * 0.8 + i / 20 * Math.PI * 1.6; g.strokeStyle = OL; g.lineWidth = i % 5 ? 3 : 7; const l = i % 5 ? 18 : 34;
    g.beginPath(); g.moveTo(bx + Math.sin(a) * (br - 16), by - Math.cos(a) * (br - 16)); g.lineTo(bx + Math.sin(a) * (br - 16 - l), by - Math.cos(a) * (br - 16 - l)); g.stroke(); }
  txt(g, 'TEKANAN UDARA', bx, by + 90, 26, '#5a3a22');
  const spike = Math.max(0, Math.sin(ph * TAU * 3)) ** 3 * S(k); const a = -0.4 + 1.1 * spike; g.strokeStyle = '#c8302a'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.sin(a) * (br - 50), by - Math.cos(a) * (br - 50)); g.stroke(); g.lineCap = 'butt'; ball(g, bx, by, 20, '#b8862a');
  if (n > 0) txtO(g, String(Math.min(50, n)) + ' KOTA', gx + 40, 700, 70, '#ffe24a', 12); };
/** pressure wave circling the globe: t = progress in laps (0..4), n = counter shown */
export const globeCard = (t = 0, n = 0, ph = 0) => (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); fillStroke(g, '#101830', 10);
  const sr = (i) => { const a = Math.sin(i * 78.233) * 43758.5453; return a - Math.floor(a); }; for (let i = 0; i < 60; i++) ball(g, 50 + sr(i) * (dw - 100), 90 + sr(i + 7) * 820, 2 + sr(i + 3) * 3, '#ffffff');
  const cx = dw / 2, cy = 470, R = 330; globe(g, cx, cy, R, ph * 0.3);
  const src = [cx + R * 0.15, cy - R * 0.05]; const lap = t % 1, th = (lap < 0.5 ? lap * 2 : (1 - lap) * 2) * Math.PI; // one lap = source -> antipode -> source
  g.save(); ell(g, cx, cy, R, R); g.clip();
  for (const off of [0, -0.06, -0.12]) { const tt = th + off; if (tt <= 0.02 || tt >= Math.PI - 0.02) continue; const rr = R * Math.sin(tt), front = tt < Math.PI / 2;
    const ox = src[0] + (cx - src[0]) * (tt / Math.PI) * 1.0, oy = src[1] + (cy - src[1]) * (tt / Math.PI);
    g.globalAlpha = (off === 0 ? 1 : 0.45) * (front ? 1 : 0.7); g.setLineDash(front ? [] : [18, 14]); g.lineWidth = off === 0 ? 14 : 8; g.strokeStyle = '#ffe24a'; ell(g, ox, oy, rr, rr); g.stroke(); }
  g.setLineDash([]); g.globalAlpha = 1; g.restore(); ball(g, src[0], src[1], 14 + 3 * Math.sin(ph * TAU * 2), '#e0362f');
  txtO(g, 'SELAT SUNDA', src[0], src[1] + 50, 34, '#ffffff', 8);
  if (n > 0) { g.beginPath(); g.roundRect(dw / 2 - 170, 820, 340, 100, 50); fillStroke(g, '#ffe24a', 8); txt(g, n >= 4 ? '3–4×' : n + '×', dw / 2, 872, 64, '#2a2030'); } };
