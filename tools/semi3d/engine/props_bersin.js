// Fakta "Bersin Kena Matahari" (Brainova × Arka, tayang 25 Des 2026). Design space dw x 1000. Pakai world_bersin.js.
// HUD: glareCard(k, ph) silau matahari, hachih(k) letupan komik HACHIH!, familyCard(k, ph) dua bingkai foto orang tua generik (siluet),
//      caseCard(k) kartu kasus "REFLEKS BERSIN FOTIK", crowdCard(k, lit, ph) kerumunan ikon orang, ±1/3 menyala kuning + bersin,
//      achooCard(n, burst, ph) huruf A-C-H-O-O satu per satu lalu "meledak", treeCard(k1, k2, ph) silsilah: orang tua ber-ikon matahari → 2 anak (1 menyala, 50%),
//      nerveCard(k, spark, stamp, ph) kepala kartun tembus pandang: jalur cahaya dari mata + jalur dari hidung berdampingan, percikan lompat jalur, cap DUGAAN,
//      tunnelCard(t, white, sneeze, ph) mobil kartun generik (tanpa logo) keluar terowongan ke cahaya terang, Arka di kursi penumpang.
// Semua kartu punya gerak pelan (ph) supaya tidak terbaca frame beku; tidak ada kedip per frame.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
import { bust } from './props_cermin.js';
const C = (x) => Math.max(0, Math.min(1, x));
const S = (x) => { x = C(x); return x * x * (3 - 2 * x); };
const B = (x) => { x = C(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const TAU = Math.PI * 2;
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 14) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fff8e8', y = 60, h = 880) => { g.beginPath(); g.roundRect(24, y, dw - 48, h, 50); fillStroke(g, bg, 10); };
export function sunIcon(g, x, y, r, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#ffb21a'; g.strokeStyle = OL; g.lineWidth = Math.max(3, r * 0.08);
  for (let i = 0; i < 10; i++) { g.save(); g.rotate(i * TAU / 10); g.beginPath(); g.moveTo(-r * 0.22, -r * 1.05); g.lineTo(0, -r * 1.55); g.lineTo(r * 0.22, -r * 1.05); g.closePath(); g.fill(); g.stroke(); g.restore(); }
  ell(g, 0, 0, r, r); fillStroke(g, rg(g, 0, 0, r * 0.1, r, [[0, '#fff6a0'], [1, '#ffd21a']], -r * 0.3, -r * 0.3), Math.max(3, r * 0.08)); g.restore(); }
/** generic person icon (head + rounded body). col = body colour */
function person(g, x, y, s, col = '#8a96b0', head = '#e8c4a0') { g.beginPath(); g.moveTo(x - 40 * s, y + 70 * s); g.quadraticCurveTo(x - 40 * s, y + 4 * s, x, y + 4 * s); g.quadraticCurveTo(x + 40 * s, y + 4 * s, x + 40 * s, y + 70 * s); g.closePath(); fillStroke(g, col, Math.max(3, 5 * s));
  ell(g, x, y - 26 * s, 24 * s, 24 * s); fillStroke(g, head, Math.max(3, 5 * s)); }
/** small sneeze spray puff to the right of (x, y) */
function puff(g, x, y, s, a = 1) { g.save(); g.globalAlpha = a; for (const [dx, dy, r] of [[18, 0, 9], [34, -10, 7], [36, 10, 7], [50, -2, 6], [52, -18, 4], [54, 16, 4]]) { ell(g, x + dx * s, y + dy * s, r * s, r * s); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 2.5 * s; g.strokeStyle = '#6a8ab8'; g.stroke(); } g.restore(); }
/** sun glare overlay (top right), k 0..1 */
export const glareCard = (k = 1, ph = 0) => (g, dw) => { const a = S(k); if (a <= 0) return; const cx = dw * 0.86, cy = 90;
  g.save(); g.globalAlpha = a; g.translate(cx, cy); g.rotate(ph * 0.4);
  for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * TAU / 12); const gr = g.createLinearGradient(0, 0, 0, -900); gr.addColorStop(0, 'rgba(255,250,210,0.55)'); gr.addColorStop(1, 'rgba(255,250,210,0)'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(-18, 0); g.lineTo(-70, -900); g.lineTo(70, -900); g.lineTo(18, 0); g.closePath(); g.fill(); g.restore(); }
  g.restore(); g.save(); g.globalAlpha = a; const gr = g.createRadialGradient(cx, cy, 10, cx, cy, 620); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(0.18, 'rgba(255,248,200,0.85)'); gr.addColorStop(0.55, 'rgba(255,240,170,0.25)'); gr.addColorStop(1, 'rgba(255,240,170,0)');
  g.fillStyle = gr; g.fillRect(0, 0, dw, 1000); g.restore(); };
/** comic sneeze burst HACHIH! */
export const hachih = (k = 1) => (g, dw) => { const s = 0.4 + 0.6 * B(k); g.save(); g.translate(dw / 2, 500); g.rotate(-0.12); g.scale(s, s);
  g.beginPath(); const n = 18; for (let i = 0; i <= n * 2; i++) { const a = i / (n * 2) * TAU, r = i % 2 ? 300 : 410; const x = Math.cos(a) * r * 1.35, y = Math.sin(a) * r * 0.78; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); fillStroke(g, '#fff27a', 14);
  txtO(g, 'HACHIH!', 0, 10, 190, '#e0362f', 22); g.restore(); };
/** two floating family frames (generic silhouettes: parent with bun, parent with short hair) */
export const familyCard = (k = 1, ph = 0) => (g, dw) => { const a = 0.02 * Math.sin(ph * TAU);
  [[-1, '#c86a8a', true], [1, '#5a7ab0', false]].forEach(([sd, cl, bun], i) => { const kk = S(C(k * 1.6 - i * 0.6)); if (kk <= 0) return;
    g.save(); g.translate(dw / 2 + sd * 230, 520 + (i ? 30 : -20) + 10 * Math.sin((ph + i * 0.3) * TAU)); g.rotate(sd * 0.1 + a); g.scale(0.6 + 0.4 * kk, 0.6 + 0.4 * kk); g.globalAlpha = kk;
    g.beginPath(); g.roundRect(-190, -250, 380, 470, 20); fillStroke(g, lg(g, -190, 0, 190, 0, [[0, '#c89a52'], [1, '#a8743a']]), 10);
    g.beginPath(); g.roundRect(-150, -210, 300, 390, 10); fillStroke(g, '#e8f2f8', 6);
    g.save(); g.beginPath(); g.roundRect(-150, -210, 300, 390, 10); g.clip(); g.fillStyle = '#2e3448';
    g.beginPath(); g.moveTo(-140, 190); g.quadraticCurveTo(-130, 40, 0, 40); g.quadraticCurveTo(130, 40, 140, 190); g.fill(); ell(g, 0, -50, 78, 88); g.fill(); if (bun) ell(g, 0, -150, 46, 40), g.fill(); g.restore();
    ball(g, 0, -232, 16, '#e0362f'); g.restore(); }); };
/** case card pinned on the board */
export const caseCard = (k = 1) => (g, dw) => { const s = 0.6 + 0.4 * B(k); g.save(); g.translate(dw / 2, 500); g.rotate(-0.05); g.scale(s, s); g.globalAlpha = C(k * 1.6);
  g.beginPath(); g.rect(-420, -230, 840, 460); fillStroke(g, '#fff6c8', 10); ball(g, 0, -210, 24, '#e0362f');
  txt(g, 'KASUS', 0, -140, 56, '#8a6a3a'); txt(g, 'REFLEKS', 0, -40, 110, '#24305a'); txt(g, 'BERSIN FOTIK', 0, 80, 110, '#24305a'); txt(g, '(cahaya → bersin)', 0, 170, 46, '#5a6a8a'); g.restore(); };
/** crowd of 30 generic icons; lit 0..1 lights up ~1/3 (10 icons) in yellow with a sneeze puff */
const LIT = [1, 4, 8, 11, 13, 17, 20, 22, 26, 28];
export const crowdCard = (k = 1, lit = 0, ph = 0) => (g, dw) => { panel(g, dw, '#1d2340'); const cols = 6, rows = 5, sx = (dw - 140) / cols;
  for (let i = 0; i < 30; i++) { const r = Math.floor(i / cols), c = i % cols; const kk = S(C(k * 2.2 - (r * cols + c) / 30 * 1.2)); if (kk <= 0) continue;
    const x = 70 + sx * (c + 0.5) + (r % 2 ? 14 : -14), y = 175 + r * 155 + 4 * Math.sin((ph + i * 0.13) * TAU);
    const on = LIT.indexOf(i) >= 0 ? S(C(lit * 1.8 - LIT.indexOf(i) * 0.08)) : 0;
    if (on > 0) { const gr = g.createRadialGradient(x, y + 10, 5, x, y + 10, 90); gr.addColorStop(0, `rgba(255,230,90,${0.55 * on})`); gr.addColorStop(1, 'rgba(255,230,90,0)'); g.fillStyle = gr; g.fillRect(x - 95, y - 85, 190, 190); }
    g.save(); g.globalAlpha = kk; person(g, x, y, 0.95, on > 0.5 ? '#ffd21a' : '#8a96b0', on > 0.5 ? '#ffe8a0' : '#d8c0a8'); if (on > 0.5) puff(g, x + 10, y - 26, 0.9, on); g.restore(); }
  if (lit > 0.2) { g.save(); g.globalAlpha = S((lit - 0.2) * 2); g.beginPath(); g.roundRect(dw / 2 - 260, 860, 520, 64, 30); fillStroke(g, '#ffd21a', 6); txt(g, '±1 DARI 3 ORANG', dw / 2, 893, 44, '#24305a'); g.restore(); } };
/** A-C-H-O-O letters appear (n 0..5, fractional pop), burst 0..1 explodes them with spray */
export const achooCard = (n = 5, burst = 0, ph = 0) => (g, dw) => { panel(g, dw, '#fff8e8'); g.save(); g.beginPath(); g.roundRect(30, 66, dw - 60, 868, 46); g.clip(); const L = ['A', 'C', 'H', 'O', 'O'], cols = ['#e0362f', '#ff8a1a', '#2bb3a3', '#3a7ad8', '#9a4ad8'];
  const b = S(burst);
  if (b > 0) { g.save(); g.globalAlpha = C(1.2 - b); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + 0.3, r = 120 + b * (260 + (i % 5) * 40); ell(g, dw / 2 + Math.cos(a) * r, 470 + Math.sin(a) * r * 0.8, 14 - (i % 3) * 3, 14 - (i % 3) * 3); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#6a8ab8'; g.stroke(); } g.restore(); }
  for (let i = 0; i < 5; i++) { const kk = C(n - i); if (kk <= 0) continue; const p = B(kk); const x0 = dw / 2 + (i - 2) * 170, y0 = 470;
    const ang = (i - 2) * 0.5 - Math.PI / 2, d = b * (160 + Math.abs(i - 2) * 40);
    const x = x0 + Math.cos(ang) * d * 0.9 * (i === 2 ? 0 : 1), y = y0 + (i === 2 ? -d * 0.8 : Math.sin(ang) * d * 0.5) + 10 * Math.sin((ph + i * 0.2) * TAU);
    g.save(); g.translate(x, y); g.rotate(b * (i - 2) * 0.25 + 0.04 * Math.sin((ph + i * 0.17) * TAU)); g.scale(p * (1 + 0.15 * b), p * (1 + 0.15 * b)); txtO(g, L[i], 0, 0, 230, cols[i], 22); g.restore(); }
  txt(g, 'Autosomal Dominant Compelling', dw / 2, 760, 40, '#5a6a8a'); txt(g, 'Helio-Ophthalmic Outburst', dw / 2, 810, 40, '#5a6a8a'); g.restore(); };
/** family tree: parent (with sun icon) → two kids; k1 parent + arrows, k2 kid lights up + 50% */
export const treeCard = (k1 = 1, k2 = 0, ph = 0) => (g, dw) => { panel(g, dw, '#eef6f2'); const cx = dw / 2, p = S(k1), q2 = S(k2);
  g.save(); g.globalAlpha = p; person(g, cx, 230, 2.0, '#5a7ab0'); sunIcon(g, cx + 120, 140, 34, ph * 0.8); txt(g, 'ORANG TUA', cx, 410, 46, '#24305a'); g.restore();
  // arrows
  for (const sd of [-1, 1]) { const a = C(k1 * 2 - 0.6); if (a <= 0) continue; g.strokeStyle = '#24305a'; g.lineWidth = 12; g.beginPath(); g.moveTo(cx + sd * 40, 450); g.lineTo(cx + sd * (40 + 180 * a), 450 + 130 * a); g.stroke();
    if (a > 0.95) { const ex = cx + sd * 220, ey = 580; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex - sd * 46, ey - 8); g.lineTo(ex - sd * 14, ey - 42); g.closePath(); g.fillStyle = '#24305a'; g.fill(); } }
  const ka = C(k1 * 2 - 1); if (ka > 0) { for (const sd of [-1, 1]) { const on = sd < 0 ? q2 : 0; const x = cx + sd * 250, y = 690;
      if (on > 0) { const gr = g.createRadialGradient(x, y + 30, 10, x, y + 30, 170); gr.addColorStop(0, `rgba(255,220,60,${0.6 * on})`); gr.addColorStop(1, 'rgba(255,220,60,0)'); g.fillStyle = gr; g.fillRect(x - 170, y - 150, 340, 340); }
      g.save(); g.globalAlpha = S(ka); person(g, x, y, 1.4, on > 0.5 ? '#ffd21a' : '#8a96b0'); if (on > 0.5) sunIcon(g, x + 80, y - 80, 24, -ph * 0.8); g.restore(); } }
  if (q2 > 0) { g.save(); g.globalAlpha = q2; g.translate(cx, 870); g.scale(0.7 + 0.3 * B(k2), 0.7 + 0.3 * B(k2)); g.beginPath(); g.roundRect(-230, -56, 460, 112, 40); fillStroke(g, '#ffd21a', 8); txt(g, 'PELUANG ±50%', 0, 2, 64, '#24305a'); g.restore(); } };
/** transparent cartoon head (side view, facing right): eye + nose, optic path (yellow) and nasal path (blue) side by side; spark 0..1 jumps lanes; stamp 0..1 */
export const nerveCard = (k = 1, spark = 0, stamp = 0, ph = 0) => (g, dw) => { panel(g, dw, '#1d2340'); const cx = dw / 2 - 20, cy = 470;
  g.save(); g.globalAlpha = 0.9; g.beginPath(); g.moveTo(cx - 250, cy + 330); g.bezierCurveTo(cx - 330, cy + 120, cx - 340, cy - 250, cx - 60, cy - 320); g.bezierCurveTo(cx + 190, cy - 360, cx + 300, cy - 180, cx + 290, cy - 40);
  g.lineTo(cx + 345, cy + 40); g.quadraticCurveTo(cx + 352, cy + 70, cx + 300, cy + 80); g.lineTo(cx + 290, cy + 140); g.quadraticCurveTo(cx + 260, cy + 230, cx + 120, cy + 230); g.lineTo(cx + 100, cy + 330); g.closePath();
  g.fillStyle = 'rgba(160,200,255,0.16)'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#a8c8ff'; g.stroke(); g.restore();
  const eye = [cx + 210, cy - 60], nose = [cx + 300, cy + 40], hub = [cx - 60, cy - 10];
  ell(g, eye[0], eye[1], 46, 34); fillStroke(g, '#ffffff', 6); ell(g, eye[0] + 14, eye[1], 18, 22); g.fillStyle = '#4a2a18'; g.fill();
  const path = (pts, col, kk, lw) => { if (kk <= 0) return; g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    const n = Math.max(1, Math.floor(kk * (pts.length - 1) + 1e-6)); for (let i = 1; i <= n; i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke(); };
  const op = [eye, [cx + 120, cy - 70], [cx + 30, cy - 60], [cx - 60, cy - 50], [cx - 150, cy - 30]], tr = [nose, [cx + 200, cy + 30], [cx + 100, cy + 10], [cx + 10, cy - 10], [cx - 90, cy + 20], [cx - 160, cy + 40]];
  const kk = S(k);
  path(op, 'rgba(255,220,60,0.35)', kk, 34); path(op, '#ffd21a', kk, 14); path(tr, 'rgba(110,180,255,0.35)', kk, 34); path(tr, '#5aa8ff', kk, 14);
  if (kk > 0.9) { txt(g, 'jalur cahaya', cx + 60, cy - 120, 40, '#ffe27a'); txt(g, 'jalur bersin', cx + 70, cy + 90, 40, '#8ac4ff'); }
  // travelling pulse on the optic lane (slow)
  if (kk > 0.9) { const u = (ph * 2) % 1; const i = Math.floor(u * (op.length - 1)), t = u * (op.length - 1) - i; const px = op[i][0] + (op[i + 1][0] - op[i][0]) * t, py = op[i][1] + (op[i + 1][1] - op[i][1]) * t; ball(g, px, py, 14, '#fff6c0'); }
  if (spark > 0) { const sp = S(spark), x = cx + 40, y0 = cy - 58, y1 = cy - 2; g.save(); g.globalAlpha = C(spark * 2);
    g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.beginPath(); g.moveTo(x, y0); g.lineTo(x - 18, y0 + (y1 - y0) * 0.4); g.lineTo(x + 14, y0 + (y1 - y0) * 0.6); g.lineTo(x, y0 + (y1 - y0) * sp); g.stroke();
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.strokeStyle = '#fff6a0'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + Math.cos(a) * 30, (y0 + y1) / 2 + Math.sin(a) * 30); g.lineTo(x + Math.cos(a) * (50 + 20 * sp), (y0 + y1) / 2 + Math.sin(a) * (50 + 20 * sp)); g.stroke(); } g.restore();
    if (sp > 0.9) path(tr.slice(0).reverse().slice(0, 4).reverse(), '#ffffff', 1, 6); }
  if (stamp > 0) { const s = 0.6 + 0.4 * S(stamp); g.save(); g.translate(dw - 230, 830); g.rotate(-0.18); g.scale(s, s); g.globalAlpha = C(stamp * 1.5);
    g.strokeStyle = '#ff5a4a'; g.lineWidth = 16; g.beginPath(); g.roundRect(-190, -70, 380, 140, 24); g.stroke(); txt(g, 'DUGAAN', 0, 4, 84, '#ff5a4a'); g.restore(); } };
/** car leaving a tunnel. t 0..1 car position, white 0..1 whiteout, sneeze 0..1 (Arka sneezes), ph slow motion */
export const tunnelCard = (t = 0, white = 0, sneeze = 0, ph = 0) => (g, dw) => { g.save(); g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip();
  const sky = g.createLinearGradient(0, 60, 0, 600); sky.addColorStop(0, '#8ac8f0'); sky.addColorStop(1, '#e8f6ff'); g.fillStyle = sky; g.fillRect(0, 0, dw, 1000);
  g.fillStyle = '#8ab86a'; g.beginPath(); g.moveTo(0, 470); g.quadraticCurveTo(dw * 0.5, 400, dw, 450); g.lineTo(dw, 1000); g.lineTo(0, 1000); g.fill();
  // hill + tunnel mouth on the left
  g.fillStyle = '#6a9a4a'; g.beginPath(); g.moveTo(-50, 640); g.quadraticCurveTo(80, 160, 380, 230); g.quadraticCurveTo(520, 270, 470, 640); g.closePath(); fillStroke(g, '#6a9a4a', 8);
  g.beginPath(); g.moveTo(60, 700); g.lineTo(60, 470); g.arc(230, 470, 170, Math.PI, 0); g.lineTo(400, 700); g.closePath(); fillStroke(g, '#a8a49a', 10);
  g.beginPath(); g.moveTo(100, 700); g.lineTo(100, 480); g.arc(230, 480, 130, Math.PI, 0); g.lineTo(360, 700); g.closePath(); g.fillStyle = '#16141c'; g.fill();
  // road
  g.fillStyle = '#5a5e68'; g.fillRect(0, 690, dw, 170); g.strokeStyle = '#f4f4ee'; g.lineWidth = 10; g.setLineDash([60, 50]); g.lineDashOffset = -ph * 400; g.beginPath(); g.moveTo(0, 775); g.lineTo(dw, 775); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#4a7a3a'; g.fillRect(0, 860, dw, 140);
  // sun top right
  sunIcon(g, dw - 140, 170, 60, ph * 0.5);
  // car (side view, facing right), generic hatchback, no logo
  const x = 160 + t * (dw - 420), y = 735 + 3 * Math.sin(ph * TAU * 3);
  g.save(); g.translate(x, y);
  g.beginPath(); g.moveTo(-170, 20); g.lineTo(-170, -40); g.quadraticCurveTo(-160, -70, -120, -76); g.lineTo(-90, -78); g.lineTo(-40, -150); g.quadraticCurveTo(-30, -160, 0, -160); g.lineTo(80, -160); g.quadraticCurveTo(110, -158, 130, -110); g.lineTo(150, -70); g.quadraticCurveTo(190, -64, 196, -30); g.lineTo(196, 20); g.closePath();
  fillStroke(g, lg(g, 0, -160, 0, 20, [[0, '#4a9ad8'], [1, '#2a6aa8']]), 8);
  // windows: rear + front (passenger window shows Arka)
  g.beginPath(); g.moveTo(-74, -82); g.lineTo(-34, -142); g.lineTo(18, -142); g.lineTo(18, -82); g.closePath(); fillStroke(g, '#bfe3f4', 6);
  g.beginPath(); g.moveTo(30, -82); g.lineTo(30, -142); g.lineTo(84, -142); g.quadraticCurveTo(100, -140, 116, -104); g.lineTo(126, -82); g.closePath(); fillStroke(g, '#bfe3f4', 6);
  g.save(); g.beginPath(); g.moveTo(30, -82); g.lineTo(30, -142); g.lineTo(84, -142); g.quadraticCurveTo(100, -140, 116, -104); g.lineTo(126, -82); g.closePath(); g.clip();
  const ex = sneeze > 0.5 ? 'sneeze' : white > 0.3 ? 'squint' : 'shock'; const b = bust({ expr: ex, tuft: 1, look: [0.6, 0] }); g.drawImage(b, 78 - 300 * 0.27, -112 - 275 * 0.27, 600 * 0.27, 600 * 0.27); g.restore();
  g.beginPath(); g.moveTo(30, -82); g.lineTo(30, -142); g.lineTo(84, -142); g.quadraticCurveTo(100, -140, 116, -104); g.lineTo(126, -82); g.closePath(); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
  g.fillStyle = '#ffe27a'; g.beginPath(); g.roundRect(176, -46, 20, 22, 6); g.fill(); g.fillStyle = '#e0362f'; g.beginPath(); g.roundRect(-172, -40, 14, 20, 5); g.fill();
  for (const wx of [-100, 120]) { ell(g, wx, 22, 40, 40); fillStroke(g, '#22242c', 6); ell(g, wx, 22, 18, 18); fillStroke(g, '#c8ccd4', 4); }
  g.restore();
  if (sneeze > 0) { const s = 0.4 + 0.6 * B(sneeze); g.save(); g.translate(x + 150, y - 300); g.rotate(-0.1); g.scale(s * 0.55, s * 0.55); g.globalAlpha = C(sneeze * 2);
    g.beginPath(); const n = 14; for (let i = 0; i <= n * 2; i++) { const a = i / (n * 2) * TAU, r = i % 2 ? 260 : 350; if (i) g.lineTo(Math.cos(a) * r * 1.3, Math.sin(a) * r * 0.75); else g.moveTo(Math.cos(a) * r * 1.3, Math.sin(a) * r * 0.75); } g.closePath(); fillStroke(g, '#fff27a', 14);
    txtO(g, 'HACHIH!', 0, 8, 160, '#e0362f', 20); g.restore(); }
  if (white > 0) { const gr = g.createRadialGradient(dw - 140, 170, 20, dw - 140, 170, 1100); gr.addColorStop(0, `rgba(255,255,250,${C(white * 1.2)})`); gr.addColorStop(1, `rgba(255,255,240,${0.85 * white})`); g.fillStyle = gr; g.fillRect(0, 0, dw, 1000); }
  g.restore(); g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
/** flying notebook (3D card, mustard notebook tumbling) */
export { };
