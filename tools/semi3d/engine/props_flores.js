// Fakta "Homo floresiensis / Liang Bua" (Brainova × Arka, tayang 19 Des 2026). Design space dw x 1000.
// Manusia purba = siluet/rekonstruksi kartun generik (tanpa wajah orang nyata). Tidak ada adegan kekerasan.
// 3D cards (story: card(key, draw, x, y, z, s, {asp})): floresFig (s 0.501 -> 1.06 m, asp 0.5), ruler (s 0.6 -> 1 m garis di px 234, asp 0.22).
// HUD: mapFlores(k), digCard(k), skulls(k), feet(k), tools(k), speciesCard(k), threeQ(k), raftCard(ph), shrinkCard(k), fadeCard(k), timeline50(k).
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fff8e8') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); fillStroke(g, bg, 10); };
const clip = (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip(); };
const rnd = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
/** generic small hominin silhouette (no facial features), feet at y0, height h, facing right a little. col = fill */
function hominin(g, x, y0, h, col = '#4a3426', rim = '#8a6448', a = 1) { const u = h / 940; g.save(); g.translate(x, y0); g.scale(u, u); g.globalAlpha = a;
  const F = lg(g, -120, -900, 120, 0, [[0, rim], [0.45, col], [1, shade(col, -0.25)]]);
  g.lineJoin = 'round'; g.lineCap = 'round';
  // legs (short, sturdy) + big flat feet
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 40, -420); g.lineTo(s * 58, -60); g.lineWidth = 70 + 9; g.strokeStyle = OL; g.stroke(); g.lineWidth = 70; g.strokeStyle = F; g.stroke();
    g.beginPath(); g.ellipse(s * 58 + 38, -22, 82, 26, 0, 0, 7); fillStroke(g, col, 7); }
  // torso (barrel chest, no clothing detail)
  g.beginPath(); g.moveTo(-95, -430); g.quadraticCurveTo(-120, -620, -70, -700); g.lineTo(70, -700); g.quadraticCurveTo(125, -620, 95, -430); g.quadraticCurveTo(0, -390, -95, -430); g.closePath(); fillStroke(g, F, 8);
  // long arms
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 85, -680); g.quadraticCurveTo(s * 135, -520, s * 120, -360); g.lineWidth = 50 + 9; g.strokeStyle = OL; g.stroke(); g.lineWidth = 50; g.strokeStyle = F; g.stroke();
    ell(g, s * 120, -350, 30, 34); fillStroke(g, col, 6); }
  // neck + head (low forehead, rounded, no face)
  g.beginPath(); g.roundRect(-34, -760, 68, 80, 20); fillStroke(g, F, 7);
  g.beginPath(); g.ellipse(6, -838, 96, 92, 0.15, 0, 7); fillStroke(g, F, 8);
  g.beginPath(); g.ellipse(70, -820, 36, 42, 0.3, 0, 7); g.fillStyle = shade(col, 0.08); g.fill(); // brow/jaw mass
  g.restore(); }
/** 3D card: small hominin (asp 0.5); a = alpha */
export const floresFig = (a = 1) => (g, dw) => { hominin(g, dw / 2, 975, 940, '#5a3e2c', '#a27a58', a); };
/** 3D card: tall ruler (asp 0.22) 0..1.3 m, 1 m mark labelled; s must be 0.6 */
export const ruler = (g, dw) => { const y0 = 975, m = 741; g.beginPath(); g.roundRect(dw * 0.18, 10, dw * 0.64, 975, 12); fillStroke(g, lg(g, 0, 0, dw, 0, [[0, '#fff3c0'], [1, '#f2d26a']]), 8);
  g.strokeStyle = OL; for (let cm = 0; cm <= 130; cm += 10) { const y = y0 - m * cm / 100; if (y < 20) break; g.lineWidth = cm % 50 ? 4 : 8; g.beginPath(); g.moveTo(dw * 0.18, y); g.lineTo(dw * (cm % 50 ? 0.42 : 0.6), y); g.stroke(); }
  g.fillStyle = '#e0362f'; g.fillRect(dw * 0.18, y0 - m - 6, dw * 0.64, 12);
  txtO(g, '1 m', dw / 2, y0 - m - 50, 60, '#ffffff', 10); txt(g, '50', dw * 0.68, y0 - m * 0.5, 34, '#2a2030'); };
// ---------- map ----------
function island(g, pts, col = '#8ac46a') { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); fillStroke(g, col, 6); }
/** stylised Nusantara map (cartoon, not to scale) with a pin dropping on Flores; k 0..1 */
export const mapFlores = (k) => (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); fillStroke(g, '#7ac0e8', 10);
  g.save(); g.beginPath(); g.roundRect(30, 66, dw - 60, 868, 46); g.clip();
  g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 3; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, 140 + i * 110); g.lineTo(dw, 140 + i * 110); g.stroke(); }
  g.scale(dw / 1000, 1);
  island(g, [[40, 250], [110, 300], [200, 400], [280, 520], [310, 590], [270, 600], [200, 520], [120, 420], [50, 330], [20, 270]]);
  island(g, [[300, 640], [420, 625], [560, 640], [600, 668], [540, 690], [420, 685], [320, 675]]);
  island(g, [[350, 300], [480, 240], [560, 280], [590, 400], [540, 520], [440, 540], [370, 470], [340, 380]]);
  island(g, [[640, 330], [700, 310], [690, 390], [740, 400], [760, 450], [710, 440], [690, 520], [660, 480], [650, 420]]);
  island(g, [[610, 675], [640, 672], [645, 690], [612, 692]]); island(g, [[655, 678], [690, 676], [690, 694], [657, 694]]);
  island(g, [[705, 672], [790, 664], [800, 690], [720, 698]]);
  island(g, [[815, 688], [905, 680], [912, 700], [818, 708]], k > 0.5 ? '#f2b530' : '#8ac46a'); // Flores
  island(g, [[860, 330], [960, 360], [1000, 420], [1000, 560], [930, 520], [880, 440], [850, 380]]);
  g.restore();
  const X = (x) => x * dw / 1000; const tx = X(860), ty = 690;
  txtO(g, 'FLORES', X(840), 770, 54, '#ffe81a', 10); txt(g, 'INDONESIA', dw / 2, 140, 54, '#1e3a5a');
  const p = C(k); if (p > 0) { g.save(); g.translate(tx, ty - 80 * (1 - p)); g.globalAlpha = p; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-46, -56, -46, -124, 0, -124); g.bezierCurveTo(46, -124, 46, -56, 0, 0); fillStroke(g, '#e0362f', 7); ball(g, 0, -82, 16, '#ffffff'); g.restore(); } };
/** excavation close-up: soil with a small skeleton revealed by k (brush sweeps) + label 1 m */
export const digCard = (k) => (g, dw) => { panel(g, dw, '#7a5a3e'); g.save(); clip(g, dw); const r = rnd(9);
  g.fillStyle = '#8a6a4a'; g.fillRect(0, 0, dw, 1000); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '60,40,20' : '200,170,130'},${0.1 + r() * 0.2})`; g.beginPath(); g.arc(r() * dw, r() * 1000, 2 + r() * 6, 0, 7); g.fill(); }
  // skeleton (lying vertical, head top) drawn bone-white, revealed top->bottom by a soft mask
  const cx = dw / 2, top = 180, H = 660; const bone = '#f4ead2';
  g.save(); g.beginPath(); g.rect(0, 0, dw, top - 40 + (H + 80) * C(k)); g.clip();
  g.lineCap = 'round'; const B = (x0, y0, x1, y1, w = 22) => { g.strokeStyle = OL; g.lineWidth = w + 8; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = bone; g.lineWidth = w; g.stroke(); };
  ell(g, cx, top + 40, 58, 66); fillStroke(g, bone, 6); ell(g, cx - 20, top + 40, 14, 16); g.fillStyle = '#5a4030'; g.fill(); ell(g, cx + 20, top + 40, 14, 16); g.fill();
  B(cx, top + 110, cx, top + 360, 18); for (let i = 0; i < 5; i++) { g.strokeStyle = OL; g.lineWidth = 12; g.beginPath(); g.ellipse(cx, top + 160 + i * 36, 70 - i * 4, 14, 0, 0, Math.PI); g.stroke(); g.strokeStyle = bone; g.lineWidth = 6; g.stroke(); }
  B(cx - 60, top + 135, cx - 110, top + 300); B(cx - 110, top + 300, cx - 120, top + 440); B(cx + 60, top + 135, cx + 110, top + 300); B(cx + 110, top + 300, cx + 115, top + 440);
  ell(g, cx, top + 390, 70, 34); fillStroke(g, bone, 6);
  B(cx - 34, top + 420, cx - 50, top + 560); B(cx - 50, top + 560, cx - 56, top + 640); B(cx + 34, top + 420, cx + 50, top + 560); B(cx + 50, top + 560, cx + 56, top + 640);
  ell(g, cx - 72, top + 660, 34, 14); fillStroke(g, bone, 5); ell(g, cx + 76, top + 660, 34, 14); fillStroke(g, bone, 5);
  g.restore();
  // measuring tape at the side
  g.fillStyle = '#f2d24a'; g.fillRect(dw - 150, top, 46, H); g.lineWidth = 5; g.strokeStyle = OL; g.strokeRect(dw - 150, top, 46, H);
  for (let i = 0; i <= 10; i++) { g.beginPath(); g.moveTo(dw - 150, top + H * i / 10); g.lineTo(dw - 125, top + H * i / 10); g.stroke(); }
  g.restore(); if (k > 0.85) txtO(g, '±1 METER', dw / 2, 900, 72, '#ffe81a', 12); };
/** skull outline helper (side view); brainScale for coloured brain */
function skull(g, x, y, s, brainCol) { g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(-150, 20); g.bezierCurveTo(-170, -150, 80, -190, 140, -40); g.quadraticCurveTo(170, 30, 120, 70); g.lineTo(130, 120); g.quadraticCurveTo(60, 150, 20, 110); g.lineTo(-90, 80); g.quadraticCurveTo(-150, 70, -150, 20); g.closePath(); fillStroke(g, '#f4ead2', 8);
  g.save(); g.clip(); g.beginPath(); g.ellipse(-20, -40, 120, 85, -0.1, 0, 7); g.fillStyle = brainCol; g.globalAlpha = 0.85; g.fill(); g.restore();
  ell(g, 80, 0, 26, 22); g.fillStyle = '#3a2a20'; g.fill(); g.restore(); }
/** two skulls: small (Flores) vs modern; k reveal labels */
export const skulls = (k) => (g, dw) => { panel(g, dw); txt(g, 'UKURAN OTAK', dw / 2, 140, 62, '#2a2030');
  skull(g, dw * 0.3, 520, 0.95 * 0.72, '#f08aa8'); skull(g, dw * 0.68, 500, 0.95 * 1.12, '#f08aa8');
  g.globalAlpha = C(k * 2); txt(g, 'FLORES', dw * 0.3, 700, 44, '#c0281e'); txt(g, 'KITA', dw * 0.68, 720, 44, '#1e3a5a'); g.globalAlpha = 1;
  if (k > 0.5) txtO(g, '±1/3', dw / 2, 850, 110, '#ffe81a', 14); };
/** big flat foot print vs label (k) */
export const feet = (k) => (g, dw) => { panel(g, dw, '#f6ecd8'); txt(g, 'KAKI BESAR & DATAR', dw / 2, 140, 58, '#2a2030');
  const p = C(k * 1.5); g.save(); g.translate(dw / 2, 540); g.rotate(-0.12); g.globalAlpha = p;
  g.beginPath(); g.ellipse(0, 40, 130, 300, 0, 0, 7); g.fillStyle = '#7a5a3e'; g.fill(); g.lineWidth = 8; g.strokeStyle = OL; g.stroke();
  for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.42; ell(g, Math.sin(a) * 120 + 10, -250 + Math.abs(i - 1.5) * 18 - (i === 0 ? 20 : 0), i === 0 ? 40 : 28, i === 0 ? 46 : 34); g.fillStyle = '#7a5a3e'; g.fill(); g.stroke(); }
  g.restore(); g.globalAlpha = 1; txt(g, 'tanpa lengkung', dw / 2, 880, 44, '#5a4a3a'); };
/** stone tools on a cloth (k pops each) */
export const tools = (k) => (g, dw) => { panel(g, dw, '#efe2c8'); txt(g, 'ALAT BATU', dw / 2, 140, 66, '#2a2030');
  g.beginPath(); g.roundRect(80, 260, dw - 160, 560, 30); fillStroke(g, '#c8a060', 8);
  const T = [[0.3, 430, 0.3], [0.7, 420, -0.4], [0.32, 660, 0.8], [0.68, 650, -0.2], [0.5, 540, 0.1]];
  T.forEach(([fx, y, rot], i) => { const p = C(k * 5 - i); if (p <= 0) return; g.save(); g.translate(fx * dw, y); g.rotate(rot); g.scale(p, p);
    g.beginPath(); g.moveTo(-90, 30); g.lineTo(-40, -70); g.lineTo(60, -60); g.lineTo(100, 20); g.lineTo(30, 70); g.closePath(); fillStroke(g, i % 2 ? '#8a8e96' : '#6a6058', 7);
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-40, -50); g.lineTo(20, 10); g.moveTo(30, -50); g.lineTo(70, 10); g.stroke(); g.restore(); }); };
/** pinned species card: HOMO FLORESIENSIS + label HOBBIT (k) */
export const speciesCard = (k) => (g, dw) => { const cx = dw / 2; g.save(); g.translate(cx, 500); g.rotate(-0.025); g.translate(-cx, -500);
  g.beginPath(); g.roundRect(50, 90, dw - 100, 720, 20); fillStroke(g, '#fff6dc', 10); ell(g, cx, 122, 18, 18); fillStroke(g, '#e0362f', 5);
  txt(g, 'SPESIES MANUSIA BARU', cx, 200, 46, '#5a4a3a'); txt(g, 'HOMO', cx, 300, 96, '#2a2030'); txt(g, 'FLORESIENSIS', cx, 400, 84, '#c0281e');
  hominin(g, cx, 760, 300, '#5a3e2c', '#a27a58');
  g.restore();
  const p = C(k); if (p > 0) { g.save(); g.translate(cx + 40, 860); g.rotate(0.06); const sc = 1.5 - 0.5 * p; g.scale(sc, sc); g.globalAlpha = p;
    g.beginPath(); g.roundRect(-190, -56, 380, 112, 14); fillStroke(g, '#ffe81a', 8); txt(g, '"HOBBIT"', 0, 4, 74, '#2a2030'); g.restore(); } };
/** three question cards (k pops) */
export const threeQ = (k) => (g, dw) => { txtO(g, '3 MISTERI', dw / 2, 140, 110, '#ffe81a', 14);
  for (let i = 0; i < 3; i++) { const p = C(k * 3 - i); if (p <= 0) continue; const x = dw * (0.2 + i * 0.3), y = 520 + (i % 2) * 60;
    g.save(); g.translate(x, y); g.rotate((i - 1) * 0.08); g.scale(0.6 + 0.4 * p, 0.6 + 0.4 * p); g.globalAlpha = p;
    g.beginPath(); g.roundRect(-110, -150, 220, 300, 16); fillStroke(g, '#fff6dc', 8); ell(g, 0, -130, 12, 12); fillStroke(g, '#e0362f', 4);
    txt(g, '?', 0, 10, 190, '#c0281e'); txt(g, String(i + 1), 0, 120, 44, '#5a4a3a'); g.restore(); } };
/** mystery 1: raft between islands; ph wave phase */
export const raftCard = (ph) => (g, dw) => { panel(g, dw, '#7ac0e8'); g.save(); clip(g, dw);
  g.fillStyle = '#bfe3ff'; g.fillRect(0, 0, dw, 380);
  g.fillStyle = '#8ac46a'; g.beginPath(); g.ellipse(-40, 420, 220, 80, 0, Math.PI, 0); g.fill(); g.beginPath(); g.ellipse(dw + 40, 440, 260, 110, 0, Math.PI, 0); g.fill(); txt(g, 'FLORES', dw - 120, 400, 40, '#1e3a5a');
  g.fillStyle = '#4a9ad0'; g.fillRect(0, 420, dw, 600);
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 6; for (let r = 0; r < 6; r++) { g.beginPath(); for (let x = 0; x <= dw; x += 20) { const y = 480 + r * 80 + Math.sin(x * 0.03 + ph * 6.28 + r) * 10; if (x) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }
  // raft (logs) with a question mark sail, gently bobbing
  const bx = dw / 2, by = 600 + Math.sin(ph * 6.28) * 10; g.save(); g.translate(bx, by); g.rotate(Math.sin(ph * 6.28) * 0.04);
  for (let i = 0; i < 5; i++) { g.beginPath(); g.roundRect(-180, -40 + i * 16, 360, 22, 11); fillStroke(g, i % 2 ? '#a07a4a' : '#8a6a3e', 5); }
  g.strokeStyle = OL; g.lineWidth = 10; g.beginPath(); g.moveTo(0, -40); g.lineTo(0, -300); g.stroke();
  g.beginPath(); g.moveTo(6, -290); g.lineTo(150, -120); g.lineTo(6, -100); g.closePath(); fillStroke(g, '#fff6dc', 6); txt(g, '?', 52, -160, 90, '#c0281e'); g.restore();
  g.restore(); txt(g, 'MENYEBERANGI LAUT?', dw / 2, 870, 54, '#ffffff'); };
/** mystery 2: silhouettes shrinking (tall -> small) with note */
export const shrinkCard = (k) => (g, dw) => { panel(g, dw, '#fff8e8'); txt(g, 'KENAPA SEKECIL ITU?', dw / 2, 140, 56, '#2a2030');
  const hs = [520, 430, 340, 260]; hs.forEach((h, i) => { const p = C(k * 4 - i); if (p <= 0) return; hominin(g, dw * (0.18 + i * 0.22), 760, h, '#5a3e2c', '#a27a58', p); });
  g.strokeStyle = '#e0362f'; g.lineWidth = 10; g.beginPath(); g.moveTo(dw * 0.15, 800); g.lineTo(dw * 0.85, 800); g.stroke(); g.beginPath(); g.moveTo(dw * 0.85, 800); g.lineTo(dw * 0.8, 780); g.moveTo(dw * 0.85, 800); g.lineTo(dw * 0.8, 820); g.stroke();
  g.save(); g.translate(dw / 2, 880); g.rotate(-0.02); g.beginPath(); g.roundRect(-330, -40, 660, 80, 10); fillStroke(g, '#fff3a0', 5); txt(g, 'dugaan: hidup lama di pulau', 0, 2, 40, '#5a4a3a'); g.restore(); };
/** mystery 3: a silhouette fading out (k) */
export const fadeCard = (k) => (g, dw) => { panel(g, dw, '#1d2340'); txt(g, 'KENAPA MEREKA HILANG?', dw / 2, 140, 54, '#ffe81a');
  hominin(g, dw / 2, 820, 560, '#7a5a40', '#c89a70', 1 - 0.8 * C(k));
  g.globalAlpha = C(k); txtO(g, '?', dw * 0.78, 420, 200, '#e0362f', 16); g.globalAlpha = 1; };
/** timeline: ±50.000 tahun lalu; small silhouette fades left as a modern silhouette arrives from right (k) */
export const timeline50 = (k) => (g, dw) => { panel(g, dw, '#14203a'); g.save(); clip(g, dw);
  const y = 760, x0 = 80, x1 = dw - 80; g.strokeStyle = '#3a4a80'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
  const mx = dw * 0.5; g.strokeStyle = '#ffe81a'; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + (mx - x0) * C(k * 2), y); g.stroke();
  if (k > 0.3) { ball(g, mx, y, 26, '#ffe81a'); }
  txt(g, 'DULU', x0 + 40, y + 70, 36, '#9aa8d8', 'left'); txt(g, 'SEKARANG', x1 - 40, y + 70, 36, '#9aa8d8', 'right');
  hominin(g, mx - 150, y - 30, 260, '#7a5a40', '#c89a70', 1 - 0.75 * C((k - 0.45) / 0.4));
  // modern human silhouette (generic, plain)
  const a = C((k - 0.4) / 0.35); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(mx + 140 + 120 * (1 - a), y - 30); g.scale(0.85, 0.85); g.fillStyle = '#5a7ab0'; g.strokeStyle = OL; g.lineWidth = 6;
    ell(g, 0, -430, 48, 54); g.fill(); g.stroke(); g.beginPath(); g.roundRect(-60, -370, 120, 210, 40); g.fill(); g.stroke(); g.beginPath(); g.roundRect(-48, -170, 40, 170, 18); g.fill(); g.stroke(); g.beginPath(); g.roundRect(8, -170, 40, 170, 18); g.fill(); g.stroke(); g.restore(); }
  g.restore(); txt(g, 'JEJAK TERAKHIR', dw / 2, 160, 56, '#ffffff'); if (k > 0.25) txtO(g, '±50.000 TAHUN LALU', dw / 2, 280, 68, '#ffe81a', 12); };
