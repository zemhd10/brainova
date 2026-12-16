// Fakta "Tambora → Frankenstein" (Brainova × Arka, tayang 17 Des 2026). Semua figur generik/siluet (tanpa wajah nyata),
// monster = siluet bayangan generik (tanpa kepala rata/baut ala versi film tertentu). Korban tidak digambar.
// 3D card: board(stamp) (papan bukti di papan gabus: buku tua + foto gunung + benang merah + stempel TERBUKTI).
// HUD: mapCard(mode,k), famine, calSnow(k), wheatRain(ph), candleRoom(ph), writer(k, ph).
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
function txt(g, s, x, y, size, col = '#2a2030', align = 'center', font = 'sans-serif') { g.font = `bold ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fffaf0') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
function stamp(g, x, y, k, text = 'TERBUKTI', rot = -0.2, col = '#c0281e', size = 96) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); const sc = 1 + 0.6 * (1 - C(k)); g.scale(sc, sc); g.globalAlpha = C(k * 1.6);
  g.font = `bold ${size}px sans-serif`; const w = g.measureText(text).width + 70; g.lineWidth = 14; g.strokeStyle = col; g.beginPath(); g.roundRect(-w / 2, -size * 0.72, w, size * 1.44, 18); g.stroke(); txt(g, text, 0, 4, size, col); g.restore(); }
function oldBook(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.06);
  g.beginPath(); g.roundRect(-150, -200, 300, 400, 14); fillStroke(g, lg(g, -150, 0, 150, 0, [[0, '#5a2a22'], [1, '#7a3a2a']]), 8);
  g.fillStyle = '#4a2018'; g.fillRect(-150, -200, 34, 400); g.strokeStyle = '#d8b060'; g.lineWidth = 5; g.strokeRect(-100, -160, 220, 320);
  txt(g, 'FRANKEN-', 10, -60, 46, '#f0d080'); txt(g, 'STEIN', 10, -6, 58, '#f0d080'); g.fillStyle = '#d8b060'; g.fillRect(-40, 50, 100, 6); g.fillRect(-20, 90, 60, 6); g.restore(); }
function mountainPhoto(g, x, y, s = 1, smoke = true) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(0.07);
  g.beginPath(); g.rect(-170, -170, 340, 340); fillStroke(g, '#ffffff', 6);
  g.save(); g.beginPath(); g.rect(-145, -145, 290, 250); g.clip(); g.fillStyle = lg(g, 0, -145, 0, 105, [[0, '#7ab8e8'], [1, '#d8ecf8']]); g.fillRect(-145, -145, 290, 250);
  g.fillStyle = '#2f7fb8'; g.fillRect(-145, 70, 290, 40);
  g.beginPath(); g.moveTo(-145, 80); g.lineTo(-30, -60); g.lineTo(30, -60); g.lineTo(145, 80); g.closePath(); fillStroke(g, '#8a7a6a', 5);
  if (smoke) for (const [a, b, r] of [[0, -90, 34], [-24, -120, 30], [22, -128, 34], [0, -150, 30]]) ball(g, a, b, r, '#8e888a');
  g.restore(); g.lineWidth = 4; g.strokeStyle = OL; g.strokeRect(-145, -145, 290, 250); txt(g, 'GUNUNG?', 0, 140, 40, '#2a2030'); g.restore(); }
/** 3D card on the cork board (asp 2): book left, mountain photo right, red string, ? note; stamp k */
export const board = (k) => (g, dw) => { const L = dw * 0.25, R = dw * 0.75;
  oldBook(g, L, 500, 1.6); mountainPhoto(g, R, 480, 1.5);
  g.strokeStyle = '#d82a2a'; g.lineWidth = 12; g.beginPath(); g.moveTo(L + 60, 250); g.quadraticCurveTo(dw / 2, 330, R - 30, 260); g.stroke();
  ball(g, L + 60, 250, 22, '#e0362f'); ball(g, R - 30, 260, 22, '#e0362f');
  if (k <= 0) { g.save(); g.translate(dw / 2, 470); g.rotate(0.08); g.fillStyle = '#fff6c8'; g.fillRect(-90, -90, 180, 180); g.lineWidth = 5; g.strokeStyle = OL; g.strokeRect(-90, -90, 180, 180); txt(g, '?', 0, 8, 150, '#e0362f'); g.restore(); }
  stamp(g, dw / 2, 470, k, 'TERBUKTI', -0.15, '#d82a2a', 120); };
// ---------- map ----------
function island(g, pts, col = '#8ac46a') { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); fillStroke(g, col, 6); }
/** stylised Nusantara map (cartoon, not to scale). mode 'pin' | 'sound'; k progress. Map space 1000x1000 scaled into dw. */
export const mapCard = (mode, k) => (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = '#7ac0e8'; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  g.save(); g.beginPath(); g.roundRect(30, 66, dw - 60, 868, 46); g.clip();
  g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 3; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, 140 + i * 110); g.lineTo(dw, 140 + i * 110); g.stroke(); }
  const sx = dw / 1000; g.scale(sx, 1);
  island(g, [[40, 250], [110, 300], [200, 400], [280, 520], [310, 590], [270, 600], [200, 520], [120, 420], [50, 330], [20, 270]]); // Sumatra
  island(g, [[300, 640], [420, 625], [560, 640], [600, 668], [540, 690], [420, 685], [320, 675]]); // Jawa
  island(g, [[350, 300], [480, 240], [560, 280], [590, 400], [540, 520], [440, 540], [370, 470], [340, 380]]); // Kalimantan
  island(g, [[640, 330], [700, 310], [690, 390], [740, 400], [760, 450], [710, 440], [690, 520], [660, 480], [650, 420]]); // Sulawesi
  island(g, [[610, 675], [640, 672], [645, 690], [612, 692]]); island(g, [[655, 678], [690, 676], [690, 694], [657, 694]]); // Bali, Lombok
  island(g, [[705, 672], [790, 664], [800, 690], [720, 698]], '#a8d47a'); // Sumbawa
  island(g, [[820, 690], [900, 686], [905, 702], [822, 704]]); // Flores
  island(g, [[860, 330], [960, 360], [1000, 420], [1000, 560], [930, 520], [880, 440], [850, 380]]); // Papua
  g.restore();
  const X = (x) => x * dw / 1000; const tx = X(752), ty = 668;
  txt(g, 'SUMBAWA', X(752), 735, 34, '#1e3a5a');
  if (mode === 'pin') { const p = C(k); g.save(); g.translate(tx, ty - 60 * (1 - p)); g.globalAlpha = p; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-40, -50, -40, -110, 0, -110); g.bezierCurveTo(40, -110, 40, -50, 0, 0); fillStroke(g, '#e0362f', 6); ball(g, 0, -72, 14, '#ffffff'); g.restore();
    if (p > 0.6) txtO(g, 'GUNUNG TAMBORA', X(560), 830, 70, '#ffe81a', 12); }
  if (mode === 'sound') { const sxp = X(150), syp = 430; // Sumatra target
    g.setLineDash([22, 18]); g.strokeStyle = '#ffffff'; g.lineWidth = 9; g.beginPath(); g.moveTo(tx, ty - 10); g.quadraticCurveTo(X(450), 560, sxp + 30 * 0, syp + 20); g.stroke(); g.setLineDash([]);
    for (let i = 0; i < 4; i++) { const r = ((k * 2.2 + i / 4) % 1); const rr = 30 + r * 700; g.globalAlpha = (1 - r) * C(k * 4); g.strokeStyle = '#ffe81a'; g.lineWidth = 16 * (1 - r) + 3; g.beginPath(); g.arc(tx, ty, rr, Math.PI * 0.85, Math.PI * 1.45); g.stroke(); }
    g.globalAlpha = 1; ball(g, tx, ty, 18, '#e0362f');
    const a = C((k - 0.45) / 0.3); if (a > 0) { g.globalAlpha = a; ball(g, sxp + 20, syp + 20, 22, '#ffe81a'); txtO(g, 'SUMATRA', sxp + 60, syp - 50, 46, '#ffffff', 10); g.globalAlpha = 1; }
    const b = C((k - 0.55) / 0.25); if (b > 0) { g.save(); g.translate(X(450), 470); g.scale(0.7 + 0.3 * b, 0.7 + 0.3 * b); g.globalAlpha = b; g.beginPath(); g.roundRect(-190, -60, 380, 120, 30); fillStroke(g, '#1d2340', 8); txt(g, '±2.000 KM', 0, 4, 72, '#ffe81a'); g.restore(); } }
};
/** HUD: dry cracked field + empty barn (no people), muted */
export const famine = (g, dw) => { panel(g, dw, '#e8d8b8');
  g.save(); g.beginPath(); g.roundRect(30, 66, dw - 60, 868, 46); g.clip();
  g.fillStyle = lg(g, 0, 66, 0, 520, [[0, '#d8c8a8'], [1, '#f0e0c0']]); g.fillRect(0, 66, dw, 460); ell(g, dw - 200, 220, 70, 70); g.fillStyle = 'rgba(255,240,200,0.8)'; g.fill();
  g.fillStyle = '#c8a870'; g.fillRect(0, 520, dw, 420);
  g.strokeStyle = '#8a6a40'; g.lineWidth = 5; for (let i = 0; i < 26; i++) { const x = (i * 97) % dw, y = 560 + (i * 53) % 360; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40, y + 20); g.lineTo(x + 70, y + 5); g.lineTo(x + 100, y + 35); g.stroke(); }
  for (let i = 0; i < 9; i++) { const x = 90 + i * 70, y = 640 + (i % 3) * 30; g.strokeStyle = '#9a7a4a'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 50, x + 30, y - 40); g.stroke(); }
  // empty barn (open door, nothing inside)
  const bx = dw - 330, by = 520; g.beginPath(); g.moveTo(bx - 150, by); g.lineTo(bx - 150, by - 200); g.lineTo(bx, by - 300); g.lineTo(bx + 150, by - 200); g.lineTo(bx + 150, by); g.closePath(); fillStroke(g, '#9a5a3a', 7);
  g.beginPath(); g.rect(bx - 60, by - 150, 120, 150); fillStroke(g, '#2a1e18', 6); g.save(); g.translate(bx + 60, by); g.beginPath(); g.moveTo(0, 0); g.lineTo(70, 20); g.lineTo(70, -130); g.lineTo(0, -150); g.closePath(); fillStroke(g, '#b8744a', 6); g.restore();
  txtO(g, 'KOSONG', bx, by - 230, 46, '#ffffff', 9);
  g.restore(); txtO(g, 'GAGAL PANEN & KELAPARAN', dw / 2, 170, 58, '#ffffff', 12); };
/** HUD: calendar JUNI 1816 with snow cap + snowflakes; k = snow amount */
export const calSnow = (k) => (g, dw) => { const x = dw / 2 - 290, y = 170, w = 580, h = 680;
  g.beginPath(); g.roundRect(x, y, w, h, 40); fillStroke(g, '#ffffff', 10);
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, 40); g.clip(); g.fillStyle = '#2a6ad0'; g.fillRect(x, y, w, 180); g.restore();
  g.strokeStyle = OL; g.lineWidth = 10; g.beginPath(); g.moveTo(x, y + 180); g.lineTo(x + w, y + 180); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.roundRect(dw / 2 + s * 170 - 18, y - 50, 36, 100, 14); fillStroke(g, '#c9ccd4', 6); }
  txt(g, 'JUNI', dw / 2, y + 95, 120, '#ffffff'); txt(g, '1816', dw / 2, y + 340, 210, '#2a2030');
  g.strokeStyle = '#c8ccd4'; g.lineWidth = 3; for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) g.strokeRect(x + 30 + j * 74, y + 470 + i * 48, 70, 44);
  if (k > 0) { g.globalAlpha = C(k * 2); g.beginPath(); g.moveTo(x - 20, y + 20); for (let i = 0; i <= 10; i++) g.quadraticCurveTo(x - 20 + i * 62 - 31, y - 40 - (i % 2) * 20, x - 20 + i * 62, y + 10); g.lineTo(x + w + 20, y + 40); g.lineTo(x - 20, y + 40); g.closePath(); fillStroke(g, '#ffffff', 6);
    for (let i = 0; i < 14; i++) { const fx = 60 + (i * 131) % (dw - 120), fy = 140 + (i * 211) % 760; txtO(g, '❄', fx, fy, 50 + (i % 3) * 16, '#e8f6ff', 6); } g.globalAlpha = 1; }
};
/** HUD: European wheat field rotting under rain; ph slow phase */
export const wheatRain = (ph) => (g, dw) => { panel(g, dw, '#7a8494');
  g.save(); g.beginPath(); g.roundRect(30, 66, dw - 60, 868, 46); g.clip();
  g.fillStyle = lg(g, 0, 66, 0, 560, [[0, '#5a6474'], [1, '#9aa4b0']]); g.fillRect(0, 66, dw, 500);
  for (const [x, y, r] of [[150, 170, 90], [300, 140, 110], [480, 170, 100], [640, 150, 110], [dw - 120, 180, 90]]) { ell(g, x, y, r, r * 0.6); g.fillStyle = '#4a5260'; g.fill(); }
  g.fillStyle = '#5a5034'; g.fillRect(0, 560, dw, 380);
  for (let i = 0; i < 22; i++) { const x = 40 + i * (dw - 80) / 21, y = 860 - (i % 2) * 40; g.strokeStyle = '#7a6a3a'; g.lineWidth = 7; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y - 150, x + 50, y - 160); g.stroke();
    ell(g, x + 56, y - 150, 14, 30, 1.0); g.fillStyle = '#6a5a2a'; g.fill(); g.lineWidth = 3; g.strokeStyle = OL; g.stroke(); ell(g, x + 52, y - 146, 6, 10); g.fillStyle = '#4a6a3a'; g.fill(); }
  g.strokeStyle = 'rgba(220,235,255,0.55)'; g.lineWidth = 4; for (let i = 0; i < 70; i++) { const x = (i * 83 + ph * 40) % dw, y = ((i * 137 + ph * 300) % 900) + 66; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 10, y + 50); g.stroke(); }
  g.restore(); txtO(g, 'EROPA: PANEN GAGAL', dw / 2, 160, 64, '#ffffff', 12); };
function personSil(g, x, y, s = 1, col = '#1a1626', hair = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  g.beginPath(); g.moveTo(-70, 0); g.quadraticCurveTo(-80, -150, -40, -190); g.lineTo(40, -190); g.quadraticCurveTo(80, -150, 70, 0); g.closePath(); g.fill();
  ell(g, 0, -235, 48, 52); g.fill(); if (hair === 1) { ball(g, 0, -290, 26, col); } if (hair === 2) { ell(g, 0, -250, 60, 34); g.fill(); } g.restore(); }
/** HUD: window view inside the villa: 4 generic silhouettes around a candle, a ghost-story bubble; ph slow flicker phase */
export const candleRoom = (ph) => (g, dw) => { g.beginPath(); g.roundRect(30, 70, dw - 60, 860, 30); fillStroke(g, '#5a4a3a', 12);
  g.save(); g.beginPath(); g.roundRect(70, 110, dw - 140, 780, 18); g.clip();
  const fl = 0.85 + 0.15 * Math.sin(ph * 6.28); g.fillStyle = '#2a1e1a'; g.fillRect(0, 0, dw, 1000);
  const gr = g.createRadialGradient(dw / 2, 640, 20, dw / 2, 640, 520 * fl); gr.addColorStop(0, 'rgba(255,200,110,0.95)'); gr.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = gr; g.fillRect(0, 0, dw, 1000);
  g.fillStyle = '#4a3020'; g.beginPath(); g.ellipse(dw / 2, 760, 300, 60, 0, 0, 7); g.fill();
  personSil(g, dw / 2 - 300, 860, 1.0, '#1a1420', 1); personSil(g, dw / 2 + 300, 860, 1.0, '#1a1420', 2); personSil(g, dw / 2 - 150, 820, 0.8, '#201824', 0); personSil(g, dw / 2 + 160, 820, 0.8, '#201824', 1);
  g.beginPath(); g.roundRect(dw / 2 - 20, 640, 40, 110, 6); fillStroke(g, '#f4ead4', 4); g.beginPath(); g.moveTo(dw / 2, 560 - 20 * fl); g.quadraticCurveTo(dw / 2 + 22, 610, dw / 2, 640); g.quadraticCurveTo(dw / 2 - 22, 610, dw / 2, 560 - 20 * fl); g.fillStyle = '#ffd25a'; g.fill();
  // ghost-story bubble
  g.fillStyle = 'rgba(255,255,255,0.92)'; ell(g, dw / 2 + 130, 300, 190, 130); g.fill(); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
  g.beginPath(); g.moveTo(dw / 2 + 110, 300); g.quadraticCurveTo(dw / 2 + 60, 200, dw / 2 + 130, 210); g.quadraticCurveTo(dw / 2 + 200, 200, dw / 2 + 150, 300);
  for (let i = 0; i < 3; i++) g.lineTo(dw / 2 + 150 - i * 14, 310 + (i % 2) * 14); g.closePath(); g.fillStyle = '#e8eef8'; g.fill(); g.lineWidth = 5; g.stroke();
  ell(g, dw / 2 + 118, 250, 6, 9); g.fillStyle = OL; g.fill(); ell(g, dw / 2 + 142, 250, 6, 9); g.fill();
  // rain on glass
  g.strokeStyle = 'rgba(200,220,255,0.35)'; g.lineWidth = 4; for (let i = 0; i < 24; i++) { const x = (i * 97) % dw, y = (i * 173 + ph * 200) % 800 + 110; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 40); g.stroke(); }
  g.restore(); g.strokeStyle = '#5a4a3a'; g.lineWidth = 14; g.beginPath(); g.moveTo(dw / 2, 110); g.lineTo(dw / 2, 890); g.moveTo(70, 470); g.lineTo(dw - 70, 470); g.stroke();
};
/** generic monster SHADOW (hulking silhouette, messy hair, stitched scar, glowing eyes) */
function monster(g, x, y, s, a) { if (a <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = a; g.fillStyle = 'rgba(40,60,50,0.92)';
  g.beginPath(); g.moveTo(-170, 0); g.lineTo(-190, -260); g.quadraticCurveTo(-200, -360, -120, -390); g.lineTo(-330, -340); g.lineTo(-340, -300); g.lineTo(-120, -320); g.lineTo(120, -320); g.lineTo(340, -300); g.lineTo(330, -340); g.lineTo(120, -390); g.quadraticCurveTo(200, -360, 190, -260); g.lineTo(170, 0); g.closePath(); g.fill();
  ell(g, 0, -470, 105, 110); g.fill(); for (let i = 0; i < 7; i++) { ell(g, -90 + i * 30, -560 + (i % 2) * 14, 30, 22); g.fill(); }
  g.fillStyle = '#c8ff6a'; ell(g, -38, -470, 14, 10); g.fill(); ell(g, 38, -470, 14, 10); g.fill();
  g.strokeStyle = '#9ab88a'; g.lineWidth = 6; g.beginPath(); g.moveTo(-70, -520); g.lineTo(40, -540); g.stroke(); for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-60 + i * 24, -540); g.lineTo(-56 + i * 24, -514); g.stroke(); }
  g.restore(); }
/** HUD: generic silhouette woman writing with a quill by candlelight; k = monster rising from the paper (0..1); ph flicker */
export const writer = (k, ph) => (g, dw) => { panel(g, dw, '#2a2030'); g.save(); g.beginPath(); g.roundRect(30, 66, dw - 60, 868, 46); g.clip();
  const fl = 0.88 + 0.12 * Math.sin(ph * 6.28); const gr = g.createRadialGradient(dw * 0.62, 620, 20, dw * 0.62, 620, 560 * fl); gr.addColorStop(0, 'rgba(255,200,120,0.9)'); gr.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, dw, 1000);
  monster(g, dw * 0.55, 700, 0.55 + 0.35 * C(k), C(k));
  g.fillStyle = '#5a3a24'; g.fillRect(0, 700, dw, 300); g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 700); g.lineTo(dw, 700); g.stroke();
  // paper + candle
  g.save(); g.translate(dw * 0.5, 720); g.rotate(-0.05); g.beginPath(); g.rect(-120, -40, 240, 70); fillStroke(g, '#f4ead4', 5); g.strokeStyle = '#8a7a6a'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-100, -24 + i * 18); g.lineTo(80 - i * 30, -24 + i * 18); g.stroke(); } g.restore();
  g.beginPath(); g.roundRect(dw * 0.78 - 18, 590, 36, 110, 6); fillStroke(g, '#f4ead4', 4); g.beginPath(); g.moveTo(dw * 0.78, 520 - 16 * fl); g.quadraticCurveTo(dw * 0.78 + 20, 565, dw * 0.78, 590); g.quadraticCurveTo(dw * 0.78 - 20, 565, dw * 0.78, 520 - 16 * fl); g.fillStyle = '#ffd25a'; g.fill();
  // writer silhouette (generic: hair bun, high-waisted dress), arm to the paper with quill
  g.fillStyle = '#140f18'; const wx = dw * 0.24;
  g.beginPath(); g.moveTo(wx - 130, 1000); g.lineTo(wx - 110, 620); g.quadraticCurveTo(wx - 60, 520, wx + 30, 540); g.quadraticCurveTo(wx + 90, 580, wx + 110, 700); g.lineTo(wx + 140, 1000); g.closePath(); g.fill();
  ell(g, wx + 10, 450, 70, 78); g.fill(); ball(g, wx - 40, 390, 36, '#140f18'); ell(g, wx + 74, 462, 14, 22); g.fill();
  g.strokeStyle = '#140f18'; g.lineWidth = 40; g.lineCap = 'round'; g.beginPath(); g.moveTo(wx + 40, 580); g.quadraticCurveTo(wx + 140, 690, dw * 0.46, 690); g.stroke();
  g.strokeStyle = '#f4f0e6'; g.lineWidth = 8; g.beginPath(); g.moveTo(dw * 0.46, 690); g.quadraticCurveTo(dw * 0.5, 600, dw * 0.56, 560); g.stroke(); g.fillStyle = '#f4f0e6'; ell(g, dw * 0.53, 600, 14, 44, 0.7); g.fill();
  g.restore(); };
