// Fakta "Kenapa langit malam gelap? (paradoks Olbers)" (Brainova × Arka, tayang 18 Des 2026). Design space dw x 1000.
// Figur sejarah = siluet generik (tanpa wajah nyata). Tanpa sosok hantu.
// Hand props: spyglassHand (teropong kuningan), oldBookHand (buku tua polos tanpa judul).
// HUD: sightLines(k), starGlare(a), olbersCard(k), timeline(k), lightTravel(k, ph), expand(k), writerCard(k, ph), mixHex(a, b, t).
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
function txt(g, s, x, y, size, col = '#2a2030', align = 'center', font = 'sans-serif') { g.font = `bold ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panelD = (g, dw, bg = '#0c1028') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
const clip = (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip(); };
export const mixHex = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * C(t)).toString(16).padStart(2, '0')).join(''); };
function star(g, x, y, r, col = '#fff6c8') { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fillStyle = col; g.fill(); }
const rnd = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
// ---------- hand props ----------
export const spyglassHand = mk('sgH', (g, x, y) => { ball(g, x, y, 22, '#ffffff'); g.save(); g.translate(x - 92, y - 88); g.rotate(-0.85);
  g.beginPath(); g.roundRect(-30, -22, 120, 44, 10); fillStroke(g, lg(g, 0, -22, 0, 22, [[0, '#f4d27a'], [1, '#b8862a']]), 5);
  g.beginPath(); g.roundRect(80, -30, 110, 60, 10); fillStroke(g, lg(g, 0, -30, 0, 30, [[0, '#f4d27a'], [1, '#a87a22']]), 5);
  g.fillStyle = '#3a2a1a'; g.fillRect(70, -26, 12, 52); ell(g, 192, 0, 8, 28); g.fillStyle = '#bfe3ff'; g.fill(); g.restore(); });
export const oldBookHand = mk('obH', (g, x, y) => { g.save(); g.translate(x + 10, y - 30); g.rotate(-0.12);
  g.beginPath(); g.roundRect(-80, -100, 160, 200, 10); fillStroke(g, lg(g, -80, 0, 80, 0, [[0, '#5a3a24'], [1, '#7a5034']]), 6);
  g.fillStyle = '#4a2e1c'; g.fillRect(-80, -100, 22, 200); g.strokeStyle = '#c8a060'; g.lineWidth = 4; g.strokeRect(-48, -76, 110, 152); g.restore(); ball(g, x, y, 22, '#ffffff'); });
// ---------- HUD ----------
/** eye at bottom-left; dashed sight lines in every direction, each ending at a star; k reveal */
export const sightLines = (k) => (g, dw) => { panelD(g, dw); g.save(); clip(g, dw);
  const r = rnd(7); for (let i = 0; i < 70; i++) { g.globalAlpha = 0.25 + r() * 0.3; g.fillStyle = '#ffffff'; g.fillRect(40 + r() * (dw - 80), 80 + r() * 840, 3, 3); } g.globalAlpha = 1;
  const ex = dw / 2, ey = 820; const N = 9;
  for (let i = 0; i < N; i++) { const a = -Math.PI * (0.08 + 0.84 * i / (N - 1)); const L = [560, 700, 640, 740, 600, 720, 660, 690, 560][i]; const t = C(k * 2.2 - i * 0.12);
    if (t <= 0) continue; const x1 = ex + Math.cos(a) * L * t, y1 = ey + Math.sin(a) * L * t;
    g.setLineDash([22, 16]); g.strokeStyle = '#7ad8ff'; g.lineWidth = 8; g.beginPath(); g.moveTo(ex, ey); g.lineTo(x1, y1); g.stroke(); g.setLineDash([]);
    if (t >= 1) { g.fillStyle = 'rgba(255,240,170,.35)'; ell(g, x1, y1, 46, 46); g.fill(); star(g, x1, y1, 34); } }
  // eye
  ell(g, ex, ey, 90, 54); fillStroke(g, '#ffffff', 8); ball(g, ex, ey, 34, '#5a3a24'); ell(g, ex, ey, 16, 16); g.fillStyle = '#120c08'; g.fill(); ell(g, ex - 10, ey - 12, 8, 8); g.fillStyle = '#fff'; g.fill();
  g.restore(); };
/** dense bright star field overlay (full screen, asp 0.5625), alpha via card */
export const starGlare = (g, dw) => { const r = rnd(11); const gr = g.createLinearGradient(0, 0, 0, 1000); gr.addColorStop(0, 'rgba(255,252,235,0.6)'); gr.addColorStop(0.7, 'rgba(255,252,235,0.3)'); gr.addColorStop(1, 'rgba(255,252,235,0)'); g.fillStyle = gr; g.fillRect(0, 0, dw, 1000);
  for (let i = 0; i < 520; i++) { const x = r() * dw, y = Math.pow(r(), 1.6) * 900, s = 3 + r() * 9; g.fillStyle = r() < 0.7 ? '#fffbe0' : '#ffe9a0'; ell(g, x, y, s, s); g.fill(); }
  for (let i = 0; i < 40; i++) star(g, r() * dw, r() * 700, 14 + r() * 14, '#fff6c8'); };
/** paper card: PARADOKS OLBERS + silhouette astronomer (generic) at a telescope; k reveal */
export const olbersCard = (k) => (g, dw) => { const cx = dw / 2; g.save(); g.translate(cx, 500); g.rotate(-0.04); g.translate(-cx, -500);
  g.beginPath(); g.roundRect(60, 90, dw - 120, 820, 20); fillStroke(g, '#fff6dc', 10);
  txt(g, 'PARADOKS', cx, 190, 84, '#2a2030'); txt(g, 'OLBERS', cx, 290, 110, '#c0281e');
  // night window
  g.beginPath(); g.roundRect(cx - 280, 360, 560, 480, 16); fillStroke(g, '#14204a', 8);
  g.save(); g.beginPath(); g.roundRect(cx - 280, 360, 560, 480, 16); g.clip(); const r = rnd(3); for (let i = 0; i < 40; i++) { g.fillStyle = '#fff'; g.fillRect(cx - 270 + r() * 540, 370 + r() * 250, 4, 4); }
  // telescope on tripod + generic silhouette (coat, no face)
  g.globalAlpha = C(k * 2); const sil = '#0a0a14';
  g.save(); g.translate(cx + 40, 700); g.rotate(-0.6); g.beginPath(); g.roundRect(-40, -20, 260, 40, 8); g.fillStyle = sil; g.fill(); g.beginPath(); g.roundRect(200, -28, 60, 56, 8); g.fill(); g.restore();
  g.strokeStyle = sil; g.lineWidth = 12; g.beginPath(); g.moveTo(cx + 60, 700); g.lineTo(cx + 10, 840); g.moveTo(cx + 60, 700); g.lineTo(cx + 120, 840); g.moveTo(cx + 60, 700); g.lineTo(cx + 60, 840); g.stroke();
  g.fillStyle = sil; ell(g, cx - 110, 610, 52, 56); g.fill(); // head
  g.beginPath(); g.moveTo(cx - 180, 860); g.lineTo(cx - 170, 690); g.quadraticCurveTo(cx - 110, 650, cx - 50, 690); g.lineTo(cx - 40, 860); g.closePath(); g.fill(); // coat
  g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 70, 700); g.lineTo(cx + 20, 690); g.stroke(); // arm to telescope
  g.restore(); g.globalAlpha = 1; g.restore();
  txt(g, 'ASTRONOM JERMAN', cx, 880, 46, '#5a4a3a'); };
/** timeline: burst at left -> SEKARANG at right; k progress */
export const timeline = (k) => (g, dw) => { panelD(g, dw, '#101634'); g.save(); clip(g, dw);
  const x0 = 120, x1 = dw - 120, y = 520, xe = x0 + (x1 - x0) * C(k);
  g.strokeStyle = '#3a4a80'; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
  g.strokeStyle = '#ffe81a'; g.beginPath(); g.moveTo(x0, y); g.lineTo(xe, y); g.stroke();
  // burst
  g.fillStyle = 'rgba(255,240,170,.5)'; ell(g, x0, y, 80, 80); g.fill(); star(g, x0, y, 70, '#fff3b0'); ball(g, x0, y, 26, '#ffffff');
  txtO(g, 'AWAL', x0 + 20, y + 140, 56, '#ffffff', 10);
  // small galaxies appear along the line
  for (let i = 1; i <= 4; i++) { const x = x0 + (x1 - x0) * i / 5; if (xe < x) continue; g.save(); g.translate(x, y - 110); g.rotate(i); g.fillStyle = 'rgba(200,210,255,.85)'; ell(g, 0, 0, 40, 14); g.fill(); ball(g, 0, 0, 10, '#fff6c8'); g.restore(); }
  if (k > 0.97) { g.save(); g.translate(x1, y); ball(g, 0, 0, 34, '#2f8ad0'); g.fillStyle = '#5ab84a'; ell(g, -8, -6, 14, 10); g.fill(); g.restore(); txtO(g, 'SEKARANG', x1 - 40, y + 140, 56, '#7dffb0', 10); }
  g.beginPath(); g.roundRect(dw / 2 - 330, 180, 660, 150, 30); fillStroke(g, '#fffaf0', 8); txt(g, '±13,8 MILIAR TAHUN', dw / 2, 257, 66, '#c0281e');
  g.restore(); };
/** light from a far star travelling toward a small Earth, still halfway; ph = dash phase */
export const lightTravel = (k, ph) => (g, dw) => { panelD(g, dw); g.save(); clip(g, dw);
  const r = rnd(5); for (let i = 0; i < 60; i++) { g.globalAlpha = 0.3 + r() * 0.4; g.fillStyle = '#fff'; g.fillRect(40 + r() * (dw - 80), 80 + r() * 840, 3, 3); } g.globalAlpha = 1;
  const sx = 150, sy = 200, ex = dw - 170, ey = 800; star(g, sx, sy, 60, '#fff3b0'); g.fillStyle = 'rgba(255,240,170,.35)'; ell(g, sx, sy, 90, 90); g.fill();
  txtO(g, 'BINTANG JAUH', sx + 120, sy - 90 + 30, 40, '#ffffff', 8);
  // Earth
  ball(g, ex, ey, 70, '#2f8ad0'); g.fillStyle = '#5ab84a'; g.beginPath(); g.ellipse(ex - 18, ey - 12, 30, 20, 0.4, 0, 7); g.fill(); g.beginPath(); g.ellipse(ex + 26, ey + 24, 20, 14, 0, 0, 7); g.fill();
  txtO(g, 'BUMI', ex, ey + 110, 46, '#ffffff', 8);
  // light packets moving, front stops at 55% of the way
  const front = 0.15 + 0.4 * C(k); g.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const t = front - i * 0.07 - (ph % 1) * 0.0; if (t < 0.08) continue; const x = sx + (ex - sx) * t, y = sy + (ey - sy) * t;
    g.strokeStyle = `rgba(255,236,140,${1 - i * 0.12})`; g.lineWidth = 16; g.beginPath(); g.moveTo(x - (ex - sx) * 0.03, y - (ey - sy) * 0.03); g.lineTo(x, y); g.stroke(); }
  g.setLineDash([10, 18]); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 4; g.beginPath(); g.moveTo(sx + (ex - sx) * front, sy + (ey - sy) * front); g.lineTo(ex - 60, ey - 60); g.stroke(); g.setLineDash([]);
  if (k > 0.6) txtO(g, 'BELUM SAMPAI', dw / 2 + 60, 520, 56, '#ffe81a', 10);
  g.restore(); };
function galaxy(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = 'rgba(190,200,255,.35)'; ell(g, 0, 0, 70, 26); g.fill();
  g.strokeStyle = 'rgba(220,226,255,.9)'; g.lineWidth = 6; for (const d of [0, Math.PI]) { g.beginPath(); for (let t = 0; t < 2.4; t += 0.2) { const rr = 8 + t * 22; g.lineTo(Math.cos(t * 2 + d) * rr, Math.sin(t * 2 + d) * rr * 0.4); } g.stroke(); }
  ball(g, 0, 0, 12, '#fff6c8'); g.restore(); }
/** galaxies drifting apart (top) + light wave stretching blue -> red -> invisible (bottom); k 0..1 */
export const expand = (k) => (g, dw) => { panelD(g, dw); g.save(); clip(g, dw); const cx = dw / 2, cy = 330;
  const sp = 1 + 1.4 * C(k / 0.6);
  for (const [a, d, s] of [[0.3, 90, 1], [1.5, 120, 0.8], [2.6, 100, 0.9], [3.7, 130, 0.7], [4.8, 95, 1], [5.8, 125, 0.75]]) { galaxy(g, cx + Math.cos(a) * d * sp, cy + Math.sin(a) * d * sp * 0.75, s, a); }
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 6; for (const a of [0.3, 2.6, 4.8]) { const x = cx + Math.cos(a) * 60, y = cy + Math.sin(a) * 45; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 60 * sp, y + Math.sin(a) * 45 * sp); g.stroke(); }
  // wave
  const kw = C((k - 0.35) / 0.65); const lam = 60 + 200 * kw; const amp = 70 * (1 - 0.75 * kw);
  const col = kw < 0.5 ? mixHex('#4aa0ff', '#ff4a3a', kw * 2) : mixHex('#ff4a3a', '#3a2030', (kw - 0.5) * 2);
  g.strokeStyle = col; g.lineWidth = 14; g.beginPath(); for (let x = 60; x <= dw - 60; x += 6) g.lineTo(x, 760 + Math.sin((x - 60) / lam * Math.PI * 2) * amp); g.stroke();
  txtO(g, kw < 0.3 ? 'CAHAYA' : kw < 0.75 ? 'MEREGANG...' : 'TAK TERLIHAT MATA', cx, 900, 50, kw < 0.75 ? '#ffffff' : '#ff9a8a', 8);
  g.restore(); };
/** generic silhouette writer at a desk with quill + candle (no ghost); k reveal, ph candle flicker phase (slow) */
export const writerCard = (k, ph) => (g, dw) => { const cx = dw / 2; panelD(g, dw, '#2a1e1a'); g.save(); clip(g, dw);
  const fl = 1 + 0.06 * Math.sin(ph * Math.PI * 2); g.fillStyle = 'rgba(255,190,90,.35)'; ell(g, cx + 200, 470, 260 * fl, 240 * fl); g.fill();
  // desk
  g.fillStyle = '#4a2e1e'; g.fillRect(40, 640, dw - 80, 300); g.strokeStyle = OL; g.lineWidth = 8; g.strokeRect(40, 640, dw - 80, 300);
  // candle
  g.beginPath(); g.roundRect(cx + 180, 520, 44, 120, 6); fillStroke(g, '#f4ead8', 6); g.beginPath(); g.ellipse(cx + 202, 494, 14 * fl, 30 * fl, 0, 0, 7); g.fillStyle = '#ffd25a'; g.fill();
  // paper + quill
  g.save(); g.translate(cx - 30, 660); g.rotate(-0.05); g.fillStyle = '#f6ead0'; g.fillRect(-140, -16, 260, 40); g.restore();
  // silhouette (generic: coat, no face)
  g.globalAlpha = C(k * 2); const sil = '#0c0a10'; g.fillStyle = sil;
  ell(g, cx - 220, 380, 70, 76); g.fill(); g.beginPath(); g.moveTo(cx - 330, 660); g.lineTo(cx - 310, 470); g.quadraticCurveTo(cx - 220, 430, cx - 130, 480); g.lineTo(cx - 100, 660); g.closePath(); g.fill();
  g.strokeStyle = sil; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 150, 520); g.lineTo(cx - 40, 630); g.stroke();
  g.globalAlpha = 1; g.strokeStyle = '#f4f0e8'; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 40, 640); g.quadraticCurveTo(cx - 10, 560, cx + 40, 520); g.stroke();
  g.fillStyle = '#f4f0e8'; g.beginPath(); g.moveTo(cx + 40, 520); g.quadraticCurveTo(cx + 10, 540, cx - 10, 590); g.quadraticCurveTo(cx + 30, 560, cx + 40, 520); g.fill();
  g.restore();
  g.beginPath(); g.roundRect(cx - 320, 110, 640, 130, 26); fillStroke(g, '#fffaf0', 8); txt(g, 'PENULIS CERITA SERAM', cx, 177, 52, '#6a1e1e'); };
