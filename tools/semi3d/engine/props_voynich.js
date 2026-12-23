// Misteri "Manuskrip Voynich" (Brainova × Arka, tayang 24 Des 2026). Design space dw x 1000. Pakai world_voynich.js.
// Aksara di sini KARANGAN SENDIRI (glyph prosedural: lingkaran, kait, lengkung tinggi), bukan salinan halaman asli. Ilustrasi digambar ulang bergaya sendiri.
// Ekspor: glyph(g, x, y, s, id), scriptLine(g, x, y, w, s, seed, o), plantDraw(g, cx, cy, s), wheelDraw(g, cx, cy, r, ph), poolDraw(g, cx, cy, w, ph) (dipakai juga untuk tekstur 3D).
// HUD: pagesCard(sh, ph) close-up buku terbuka (sh 0..1 = aksara berkilau & bergeser pelan), globeQ(k, ph), caseCard(k, ph) kartu MANUSKRIP VOYNICH,
//      panelsCard(a, b, c, hl, ph), carbonCard(k, ph) mikroskop + garis waktu ke AWAL 1400-AN, codeCard(st, ph) siluet ahli sandi generik + cap GAGAL,
//      headlinesCard(n, x, ph) judul berita fiktif generik "TERPECAHKAN!" lalu dicoret, choiceCard2(k, ph) BAHASA RAHASIA vs TIPUAN.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const S = (x) => { x = C(x); return x * x * (3 - 2 * x); };
const TAU = Math.PI * 2;
const rnd = (seed) => { let s = (seed * 2654435761) >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
function txt(g, s, x, y, size, col = '#2a2030', align = 'center', font = 'sans-serif') { g.font = `bold ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const INK = '#4a3424', VELLUM = '#efdfb8';
/** invented glyph (id 0..8), baseline y, x-height s */
export function glyph(g, x, y, s, id) { g.beginPath(); const h = s;
  switch (id % 9) {
    case 0: g.ellipse(x, y - h * 0.5, h * 0.42, h * 0.5, 0, 0, TAU); break;
    case 1: g.ellipse(x, y - h * 0.5, h * 0.4, h * 0.48, 0, 0, TAU); g.moveTo(x + h * 0.4, y - h * 0.6); g.quadraticCurveTo(x + h * 0.5, y, x + h * 0.75, y + h * 0.05); break;
    case 2: g.arc(x + h * 0.1, y - h * 0.5, h * 0.45, Math.PI * 0.3, Math.PI * 1.7); break;
    case 3: g.ellipse(x, y - h * 0.6, h * 0.36, h * 0.38, 0, 0, TAU); g.moveTo(x + h * 0.36, y - h * 0.6); g.quadraticCurveTo(x + h * 0.4, y + h * 0.5, x - h * 0.2, y + h * 0.6); break;
    case 4: g.moveTo(x - h * 0.3, y); g.lineTo(x - h * 0.3, y - h * 1.6); g.bezierCurveTo(x + h * 0.6, y - h * 2.0, x + h * 0.7, y - h * 0.9, x + h * 0.1, y - h * 1.0); g.moveTo(x + h * 0.3, y); g.lineTo(x + h * 0.3, y - h * 1.2); break;
    case 5: g.moveTo(x - h * 0.25, y - h); g.lineTo(x - h * 0.25, y); g.moveTo(x + h * 0.25, y - h); g.lineTo(x + h * 0.25, y); g.quadraticCurveTo(x + h * 0.35, y + h * 0.2, x + h * 0.6, y - h * 0.15); break;
    case 6: g.ellipse(x, y - h * 0.75, h * 0.3, h * 0.28, 0, 0, TAU); g.moveTo(x + h * 0.38, y - h * 0.25); g.ellipse(x, y - h * 0.25, h * 0.38, h * 0.26, 0, 0, TAU); break;
    case 7: g.arc(x, y - h * 0.45, h * 0.42, Math.PI * 0.15, Math.PI * 1.95); g.moveTo(x - h * 0.42, y - h * 0.45); g.lineTo(x + h * 0.4, y - h * 0.45); break;
    default: g.moveTo(x - h * 0.4, y); g.bezierCurveTo(x - h * 0.4, y - h * 1.2, x + h * 0.5, y - h * 1.2, x + h * 0.3, y - h * 0.3); g.lineTo(x + h * 0.6, y + h * 0.1); }
  g.stroke(); }
/** one line of invented script; o.shift (px) drifts glyphs slowly, o.glint 0..1 adds a soft gold shine travelling along the line */
export function scriptLine(g, x, y, w, s, seed, o = {}) { const r = rnd(seed); g.strokeStyle = o.col || INK; g.lineWidth = Math.max(1.5, s * 0.14); g.lineCap = 'round';
  let cx = x + s * 0.5; let i = 0; while (cx < x + w - s) { const n = 2 + Math.floor(r() * 5); for (let k = 0; k < n && cx < x + w - s * 0.6; k++) {
      const dy = o.shift ? Math.sin(i * 1.7 + (o.ph || 0) * TAU) * o.shift * 0.6 : 0, dx = o.shift ? Math.cos(i * 2.3 + (o.ph || 0) * TAU) * o.shift : 0;
      glyph(g, cx + dx, y + dy, s, Math.floor(r() * 9)); cx += s * (0.95 + r() * 0.25); i++; } cx += s * 0.9; }
  if (o.glint) { const gx = x + w * ((o.ph || 0) % 1); const gr = g.createRadialGradient(gx, y - s * 0.5, 0, gx, y - s * 0.5, s * 3); gr.addColorStop(0, `rgba(255,230,140,${0.55 * o.glint})`); gr.addColorStop(1, 'rgba(255,230,140,0)'); g.fillStyle = gr; g.fillRect(gx - s * 3, y - s * 3.5, s * 6, s * 6); } }
/** odd plant: leaves of different shapes, bulbous root */
export function plantDraw(g, cx, cy, s = 1) { g.save(); g.translate(cx, cy); g.scale(s, s); g.lineWidth = 4; g.strokeStyle = INK;
  for (const [a, l] of [[-0.6, 70], [-0.2, 95], [0.25, 85], [0.6, 60]]) { g.beginPath(); g.moveTo(0, 40); g.quadraticCurveTo(a * 60, -40, a * 140, 40 - l * 1.6); g.stroke(); g.beginPath(); g.ellipse(a * 140, 40 - l * 1.6, 22, 36, a, 0, TAU); g.fillStyle = '#7aa05a'; g.fill(); g.stroke(); }
  g.beginPath(); g.ellipse(-40, -150, 26, 26, 0, 0, TAU); g.fillStyle = '#5a7ab0'; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(0, 70, 46, 34, 0, 0, TAU); g.fillStyle = '#b8845a'; g.fill(); g.stroke();
  for (const a of [-0.9, -0.3, 0.3, 0.9]) { g.beginPath(); g.moveTo(a * 30, 96); g.bezierCurveTo(a * 60, 130, a * 20, 150, a * 70, 175); g.stroke(); }
  g.restore(); }
/** star wheel: concentric rings, rays and little stars (not any real calendar) */
export function wheelDraw(g, cx, cy, r, ph = 0) { g.save(); g.translate(cx, cy); g.rotate(ph * 0.3); g.lineWidth = 4; g.strokeStyle = INK;
  g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = '#e8d49a'; g.fill(); g.stroke(); g.beginPath(); g.arc(0, 0, r * 0.66, 0, TAU); g.fillStyle = '#b8cce8'; g.fill(); g.stroke();
  g.beginPath(); g.arc(0, 0, r * 0.3, 0, TAU); g.fillStyle = '#f2c050'; g.fill(); g.stroke();
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.66, Math.sin(a) * r * 0.66); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); g.stroke();
    const sa = a + TAU / 24, sr = r * 0.83; g.save(); g.translate(Math.cos(sa) * sr, Math.sin(sa) * sr); g.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * 0.025 : r * 0.06, aa = k * TAU / 10; g.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } g.closePath(); g.fillStyle = '#d8a030'; g.fill(); g.restore(); }
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.3); g.lineTo(Math.cos(a) * r * 0.66, Math.sin(a) * r * 0.66); g.stroke(); }
  g.restore(); }
/** generic simple figures (plain dress, round heads) sitting in a green pool, drawn modestly */
export function poolDraw(g, cx, cy, w, ph = 0) { g.save(); g.translate(cx, cy); g.lineWidth = 4; g.strokeStyle = INK; const u = w / 10;
  g.beginPath(); g.moveTo(-5 * u, -0.6 * u); g.bezierCurveTo(-5 * u, 2.4 * u, 5 * u, 2.4 * u, 5 * u, -0.6 * u); g.closePath(); g.fillStyle = '#7ab870'; g.fill(); g.stroke();
  [-3, 0, 3].forEach((x, i) => { const bob = Math.sin(ph * TAU + i) * u * 0.08; g.beginPath(); g.moveTo(x * u - 0.7 * u, -0.5 * u + bob); g.lineTo(x * u - 0.55 * u, -2.0 * u + bob); g.lineTo(x * u + 0.55 * u, -2.0 * u + bob); g.lineTo(x * u + 0.7 * u, -0.5 * u + bob); g.closePath(); g.fillStyle = ['#d8a0a0', '#a0b8d8', '#e0c890'][i]; g.fill(); g.stroke();
    g.beginPath(); g.arc(x * u, -2.6 * u + bob, 0.55 * u, 0, TAU); g.fillStyle = '#f0d4b0'; g.fill(); g.stroke(); });
  g.beginPath(); g.moveTo(-5 * u, -0.5 * u); g.bezierCurveTo(-2 * u, -0.2 * u, 2 * u, -0.8 * u, 5 * u, -0.5 * u); g.lineTo(5 * u, 0.4 * u); g.lineTo(-5 * u, 0.4 * u); g.closePath(); g.fillStyle = 'rgba(110,180,100,0.92)'; g.fill();
  g.beginPath(); g.moveTo(-5 * u, -0.5 * u); g.bezierCurveTo(-2 * u, -0.2 * u, 2 * u, -0.8 * u, 5 * u, -0.5 * u); g.stroke();
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(5 * u, -1.5 * u + i * 0.5 * u); g.bezierCurveTo(6 * u, -1.8 * u + i * 0.5 * u, 6.5 * u, -0.5 * u, 7.2 * u, -1.2 * u + i * 0.7 * u); g.stroke(); }
  g.restore(); }
/** vellum page (x,y,w,h) with content: 'plant' | 'text' | 'wheel' | 'pool' */
export function pageDraw(g, x, y, w, h, kind, seed, o = {}) { g.fillStyle = VELLUM; g.fillRect(x, y, w, h); const r = rnd(seed + 99);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(150,110,60,${0.04 + r() * 0.06})`; g.beginPath(); g.ellipse(x + r() * w, y + r() * h, 10 + r() * 40, 6 + r() * 20, 0, 0, TAU); g.fill(); }
  const s = o.s || h / 34, pad = w * 0.08;
  if (kind === 'plant') { plantDraw(g, x + w / 2, y + h * 0.42, w / 420); for (let i = 0; i < 4; i++) scriptLine(g, x + pad, y + h * 0.78 + i * s * 1.9, w - pad * 2, s, seed + i, o); }
  else if (kind === 'wheel') { wheelDraw(g, x + w / 2, y + h * 0.45, w * 0.36, o.ph || 0); for (let i = 0; i < 2; i++) scriptLine(g, x + pad, y + h * 0.86 + i * s * 1.9, w - pad * 2, s, seed + i, o); }
  else if (kind === 'pool') { poolDraw(g, x + w / 2, y + h * 0.5, w * 0.8, o.ph || 0); for (let i = 0; i < 3; i++) scriptLine(g, x + pad, y + h * 0.12 + i * s * 1.9, w - pad * 2, s, seed + i, o); }
  else { const n = Math.floor((h - pad * 2) / (s * 1.9)); for (let i = 0; i < n; i++) scriptLine(g, x + pad, y + pad + s * 1.2 + i * s * 1.9, w - pad * 2, s, seed + i, o); } }
/** close-up of the open book (HUD), sh = shimmer/drift 0..1 */
export const pagesCard = (sh = 0, ph = 0) => (g, dw) => { const cx = dw / 2, cy = 500, pw = 440, phh = 620;
  g.save(); g.translate(cx, cy); g.rotate(-0.02 + 0.008 * Math.sin(ph * TAU));
  g.beginPath(); g.roundRect(-pw - 30, -phh / 2 - 26, pw * 2 + 60, phh + 52, 26); fillStroke(g, '#6a3e22', 10);
  const o = { shift: sh * 7, glint: sh, ph, s: 17 };
  g.save(); g.beginPath(); g.rect(-pw, -phh / 2, pw * 2, phh); g.clip(); pageDraw(g, -pw, -phh / 2, pw, phh, 'plant', 3, o); pageDraw(g, 0, -phh / 2, pw, phh, 'text', 7, o);
  const sh2 = g.createLinearGradient(-60, 0, 60, 0); sh2.addColorStop(0, 'rgba(80,50,20,0)'); sh2.addColorStop(0.5, 'rgba(80,50,20,0.35)'); sh2.addColorStop(1, 'rgba(80,50,20,0)'); g.fillStyle = sh2; g.fillRect(-60, -phh / 2, 120, phh); g.restore();
  g.beginPath(); g.rect(-pw, -phh / 2, pw * 2, phh); g.lineWidth = 6; g.strokeStyle = OL; g.stroke(); g.beginPath(); g.moveTo(0, -phh / 2); g.lineTo(0, phh / 2); g.stroke();
  g.restore(); };
/** globe with question marks around it (everyone, everywhere) */
export const globeQ = (k = 1, ph = 0) => (g, dw) => { const cx = dw / 2, cy = 500, r = 230 * (0.7 + 0.3 * S(k)); g.globalAlpha = C(k * 1.5);
  g.beginPath(); g.arc(cx, cy, r, 0, TAU); fillStroke(g, '#4a9ad8', 10); g.save(); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.clip(); g.fillStyle = '#6ac070';
  const off = ph * 200; for (const [x, y, rx, ry] of [[-120, -60, 90, 70], [60, -100, 70, 50], [40, 60, 110, 70], [-150, 110, 60, 50], [180, 20, 60, 90]]) { ell(g, cx + ((x + off + 400) % 560) - 280, cy + y, rx, ry); g.fill(); } g.restore();
  g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  for (let i = 0; i < 7; i++) { const a = i * TAU / 7 + ph * 0.6; txtO(g, '?', cx + Math.cos(a) * (r + 80), cy + Math.sin(a) * (r + 70), 80 + (i % 3) * 14, '#ffe81a', 10); } g.globalAlpha = 1; };
/** case card on the cork board */
export const caseCard = (k = 1, ph = 0) => (g, dw) => { const s = 0.6 + 0.4 * S(k); g.save(); g.translate(dw / 2, 500); g.rotate(-0.05 + 0.01 * Math.sin(ph * TAU)); g.scale(s, s); g.globalAlpha = C(k * 1.6);
  g.beginPath(); g.rect(-420, -260, 840, 520); fillStroke(g, '#fff6c8', 10); ball(g, -330, -235, 20, '#e0362f'); ball(g, 330, -235, 20, '#e0362f');
  g.strokeStyle = '#d82a2a'; g.lineWidth = 6; g.beginPath(); g.moveTo(-330, -235); g.lineTo(-480, -400); g.moveTo(330, -235); g.lineTo(480, -420); g.stroke();
  txt(g, 'KASUS:', 0, -170, 54, '#b8402a'); txt(g, 'MANUSKRIP', 0, -50, 112, '#24305a'); txt(g, 'VOYNICH', 0, 80, 112, '#24305a');
  g.strokeStyle = INK; g.lineWidth = 4; scriptLine(g, -300, 195, 600, 26, 41); g.restore(); };
/** three manuscript-style panels; a/b/c reveal 0..1, hl = active panel (0..2) */
export const panelsCard = (a = 0, b = 0, c = 0, hl = 0, ph = 0) => (g, dw) => { const pw = dw / 2 - 50, H = 420;
  const P = [[40, 40, 'plant', a], [dw / 2 + 10, 40, 'wheel', b], [dw / 4 + 10, 500, 'pool', c]];
  P.forEach(([x, y, kind, k], i) => { if (k <= 0) return; const s = 0.7 + 0.3 * S(k); g.save(); g.translate(x + pw / 2, y + H / 2); g.rotate((i - 1) * 0.03); g.scale(s, s); g.globalAlpha = C(k * 1.6);
    g.beginPath(); g.rect(-pw / 2 - 12, -H / 2 - 12, pw + 24, H + 24); fillStroke(g, i === hl ? '#ffe81a' : '#6a3e22', 10);
    pageDraw(g, -pw / 2, -H / 2, pw, H, kind, 11 + i, { ph, s: 13 }); g.lineWidth = 5; g.strokeStyle = OL; g.strokeRect(-pw / 2, -H / 2, pw, H);
    const lab = ['TANAMAN?', 'PETA LANGIT?', 'CAIRAN HIJAU?'][i]; txtO(g, lab, 0, H / 2 - 4, 46, i === hl ? '#ffe81a' : '#ffffff', 9); g.restore(); }); };
/** microscope + sample snippet + timeline marker sliding to early 1400s */
export const carbonCard = (k = 0, ph = 0) => (g, dw) => { const cx = dw / 2; g.beginPath(); g.roundRect(30, 40, dw - 60, 920, 46); fillStroke(g, '#eaf4f6', 10);
  // microscope (generic)
  g.save(); g.translate(cx - 150, 400); g.lineWidth = 7; g.strokeStyle = OL;
  g.beginPath(); g.roundRect(-120, 170, 240, 50, 12); g.fillStyle = '#3a4a6a'; g.fill(); g.stroke(); g.beginPath(); g.moveTo(40, 170); g.quadraticCurveTo(110, 40, 40, -110); g.lineWidth = 34; g.strokeStyle = '#3a4a6a'; g.stroke(); g.lineWidth = 7; g.strokeStyle = OL;
  g.beginPath(); g.roundRect(-90, 70, 180, 22, 6); g.fillStyle = '#9aa8b8'; g.fill(); g.stroke();
  g.save(); g.translate(-10, -60); g.rotate(-0.45); g.beginPath(); g.roundRect(-26, -200, 52, 230, 12); g.fillStyle = '#e8ecf0'; g.fill(); g.stroke(); g.beginPath(); g.roundRect(-34, -230, 68, 40, 10); g.fillStyle = '#2a2a30'; g.fill(); g.stroke(); g.restore();
  g.beginPath(); g.rect(-24, 56, 48, 14); g.fillStyle = VELLUM; g.fill(); g.stroke(); g.restore();
  // zoom circle: vellum fibres
  const zx = cx + 210, zy = 300; g.save(); g.beginPath(); g.arc(zx, zy, 170, 0, TAU); g.clip(); g.fillStyle = VELLUM; g.fillRect(zx - 170, zy - 170, 340, 340);
  g.strokeStyle = 'rgba(150,110,60,0.5)'; g.lineWidth = 5; for (let i = 0; i < 14; i++) { g.beginPath(); const y = zy - 160 + i * 24; g.moveTo(zx - 170, y + Math.sin(ph * TAU + i) * 6); g.bezierCurveTo(zx - 60, y - 20, zx + 60, y + 24, zx + 170, y); g.stroke(); } g.restore();
  g.beginPath(); g.arc(zx, zy, 170, 0, TAU); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); txt(g, 'KULIT HALAMAN', zx, zy + 205, 40, '#24305a');
  // timeline 1200..1700
  const tx0 = 90, tx1 = dw - 90, ty = 780, X = (yr) => tx0 + (tx1 - tx0) * (yr - 1200) / 500;
  g.lineWidth = 10; g.strokeStyle = OL; g.beginPath(); g.moveTo(tx0, ty); g.lineTo(tx1, ty); g.stroke();
  for (let yr = 1200; yr <= 1700; yr += 100) { g.beginPath(); g.moveTo(X(yr), ty - 18); g.lineTo(X(yr), ty + 18); g.lineWidth = 6; g.stroke(); txt(g, String(yr), X(yr), ty + 50, 34, '#24305a'); }
  const kk = S(k); const mx = X(1700 - (1700 - 1420) * kk); if (kk > 0.95) { g.fillStyle = 'rgba(255,214,40,0.45)'; g.fillRect(X(1400), ty - 34, X(1440) - X(1400), 68); }
  g.beginPath(); g.moveTo(mx, ty - 26); g.lineTo(mx - 26, ty - 76); g.lineTo(mx + 26, ty - 76); g.closePath(); fillStroke(g, '#e0362f', 6); };
/** generic codebreaker silhouette at a desk with code sheets + red stamp GAGAL (st 0..1) */
export const codeCard = (st = 0, ph = 0) => (g, dw) => { const cx = dw / 2; g.beginPath(); g.roundRect(30, 60, dw - 60, 880, 46); fillStroke(g, '#dfe6ee', 10);
  // papers with letter grids
  const r = rnd(5); for (let i = 0; i < 5; i++) { g.save(); g.translate(cx - 300 + i * 150, 690 + (i % 2) * 30); g.rotate((r() - 0.5) * 0.4 + 0.01 * Math.sin(ph * TAU + i)); g.beginPath(); g.rect(-90, -110, 180, 220); fillStroke(g, '#ffffff', 5);
    g.fillStyle = '#5a6a8a'; g.font = 'bold 26px monospace'; g.textAlign = 'center'; for (let rr = 0; rr < 6; rr++) g.fillText(['QXJT', 'RZOM', 'LKVA', 'WEHS', 'PNDU', 'CYBG'][(rr + i) % 6], 0, -70 + rr * 32); g.restore(); }
  // desk
  g.beginPath(); g.rect(60, 820, dw - 120, 40); fillStroke(g, '#8a5a34', 6);
  // silhouette (generic: round head, shoulders, no face)
  g.fillStyle = '#2a2a38'; g.beginPath(); g.arc(cx, 330, 95, 0, TAU); g.fill(); g.beginPath(); g.moveTo(cx - 200, 640); g.quadraticCurveTo(cx - 190, 440, cx, 430); g.quadraticCurveTo(cx + 190, 440, cx + 200, 640); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(cx + 140, 300, 40, 30, 0.3, 0, TAU); g.fill(); // hand on head (thinking)
  for (let i = 0; i < 3; i++) txtO(g, '?', cx - 160 + i * 160, 160 + Math.sin(ph * TAU + i) * 10, 70, '#ffe81a', 9);
  if (st > 0) { const s = 0.6 + 0.4 * S(st); g.save(); g.translate(cx, 520); g.rotate(-0.15); g.scale(s, s); g.globalAlpha = C(st * 1.5); g.strokeStyle = '#e0362f'; g.lineWidth = 28; g.beginPath(); g.roundRect(-300, -120, 600, 240, 30); g.stroke(); txt(g, 'GAGAL', 0, 8, 170, '#e0362f'); g.restore(); } };
/** fake generic headlines popping (n = 0..4 shown), x = crossed-out count */
export const headlinesCard = (n = 0, x = 0, ph = 0) => (g, dw) => { const items = [[-0.06, 160, 'TERPECAHKAN!'], [0.05, 370, 'AKHIRNYA TERBACA!'], [-0.04, 580, 'SANDI TERBONGKAR!'], [0.06, 790, 'TERPECAHKAN?!']];
  items.forEach(([rot, y, t], i) => { const k = C(n - i); if (k <= 0) return; const s = 0.6 + 0.4 * S(k); g.save(); g.translate(dw / 2 + (i % 2 ? 40 : -40), y); g.rotate(rot + 0.008 * Math.sin(ph * TAU + i)); g.scale(s, s);
    g.beginPath(); g.rect(-400, -90, 800, 180); fillStroke(g, '#fbf8f0', 8); g.fillStyle = '#24305a'; g.fillRect(-380, -74, 230, 16); g.fillStyle = 'rgba(40,40,60,.35)'; g.fillRect(-380, 52, 600, 10);
    txt(g, t, 0, 0, 72, '#1c1c28'); const xx = C(x - i); if (xx > 0) { g.strokeStyle = '#e0362f'; g.lineWidth = 16; g.beginPath(); g.moveTo(-380, 30); g.lineTo(-380 + 760 * S(xx), -30); g.stroke(); } g.restore(); }); };
/** BAHASA RAHASIA vs TIPUAN */
export const choiceCard2 = (k = 1, ph = 0) => (g, dw) => { const s1 = S(k * 2), s2 = S(k * 2 - 1); const bob = Math.sin(ph * TAU) * 8;
  if (s1 > 0) { g.save(); g.translate(dw * 0.27, 500 + bob); g.scale(s1, s1); g.beginPath(); g.roundRect(-200, -220, 400, 440, 40); fillStroke(g, '#2bb3a3', 10);
    g.beginPath(); g.roundRect(-90, -60, 180, 140, 16); fillStroke(g, '#f2b530', 8); g.beginPath(); g.arc(0, -60, 60, Math.PI, 0); g.lineWidth = 18; g.strokeStyle = OL; g.stroke(); ball(g, 0, 10, 16, '#2a2030');
    txtO(g, 'BAHASA', 0, 130, 54, '#ffffff', 9); txtO(g, 'RAHASIA', 0, 185, 54, '#ffffff', 9); g.restore(); }
  if (s2 > 0) { g.save(); g.translate(dw * 0.73, 500 - bob); g.scale(s2, s2); g.beginPath(); g.roundRect(-200, -220, 400, 440, 40); fillStroke(g, '#e0703a', 10);
    g.beginPath(); g.moveTo(-70, 40); g.quadraticCurveTo(-90, -130, 0, -130); g.quadraticCurveTo(90, -130, 70, 40); g.closePath(); fillStroke(g, '#ffffff', 8); ball(g, -28, -60, 12, '#2a2030'); ball(g, 28, -60, 12, '#2a2030');
    g.beginPath(); g.moveTo(-30, -10); g.quadraticCurveTo(0, 10, 30, -10); g.lineWidth = 7; g.strokeStyle = OL; g.stroke();
    txtO(g, 'TIPUAN', 0, 150, 60, '#ffffff', 9); g.restore(); }
  if (s2 > 0.5) txtO(g, 'ATAU', dw / 2, 500, 60, '#ffe81a', 10); };
