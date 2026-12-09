// Props for fact video "Kretek Jari 50 Tahun" (10 Des 2026): cartoon hands, x-ray, bones, joint section, bubble, split end card.
import { drawChar, CAST, OL, ell, fillStroke, lg, rg, ball, tube, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const SK = '#f1d2b8';
function txt(g, s, x, y, size, col = '#ffffff', stroke = true) {
  g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (stroke) { g.lineWidth = size * 0.16; g.strokeStyle = OL; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic';
}
/** One cartoon hand seen from above, fingers pointing up. bend 0..1 curls the fingers (knuckle crack). mirror = left hand. */
export function hand(g, x, y, s = 1, bend = 0, mirror = false, skin = SK) {
  g.save(); g.translate(x, y); g.scale(mirror ? -s : s, s);
  const fx = [-72, -24, 24, 70], fl = [150, 175, 165, 125];
  for (let i = 0; i < 4; i++) { const L = fl[i] * (1 - 0.55 * bend), x0 = fx[i] * 0.9, y0 = -60;
    tube(g, x0, y0, fx[i], y0 - L, 40, skin);
    if (bend > 0.2) { ell(g, fx[i], y0 - L, 26, 22); fillStroke(g, shade(skin, -0.06), 5); g.strokeStyle = shade(skin, -0.3); g.lineWidth = 4; g.beginPath(); g.arc(fx[i], y0 - L + 4, 12, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else { g.strokeStyle = shade(skin, -0.25); g.lineWidth = 4; g.beginPath(); g.moveTo(fx[i] - 10, y0 - L * 0.55); g.lineTo(fx[i] + 10, y0 - L * 0.55); g.stroke(); } }
  tube(g, -100, 20, -170, -60 + 40 * bend, 44, skin); // thumb
  g.beginPath(); g.moveTo(-110, -70); g.quadraticCurveTo(0, -95, 110, -70); g.lineTo(115, 90); g.quadraticCurveTo(0, 130, -115, 90); g.closePath();
  fillStroke(g, lg(g, -110, 0, 110, 0, [[0, shade(skin, 0.15)], [0.6, skin], [1, shade(skin, -0.15)]]), 8);
  g.beginPath(); g.roundRect(-95, 110, 190, 160, 30); fillStroke(g, skin, 8);
  g.beginPath(); g.roundRect(-110, 230, 220, 120, 20); fillStroke(g, '#f6f7f9', 8); // white coat cuff
  g.restore();
}
/** burst star with text */
export function burst(g, x, y, r, text = 'KRETEK!', col = '#ffe81a', rot = -0.1) {
  g.save(); g.translate(x, y); g.rotate(rot); g.beginPath();
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr = i % 2 ? r * 0.62 : r; g.lineTo(Math.cos(a) * rr * 1.25, Math.sin(a) * rr * 0.8); }
  g.closePath(); fillStroke(g, col, 10); txt(g, text, 0, 0, r * 0.42, '#e0362f'); g.restore();
}
/** Two hands on the table: left cracks (k = crack pulse 0..1), right stays still. labels on/off, ring 0..1 around right hand. */
export function twoHands(g, dw, k = 0, o = {}) {
  hand(g, dw * 0.28, 640, 1.05, k, true); hand(g, dw * 0.72, 640, 1.05, 0, false);
  if (k > 0.5) burst(g, dw * 0.28, 300, 150 * (0.8 + 0.4 * (k - 0.5)));
  if (o.labels !== false) { txt(g, 'KIRI', dw * 0.28, 960, 80); txt(g, 'KANAN', dw * 0.72, 960, 80); }
  if (o.ring) { g.strokeStyle = '#2fbf5a'; g.lineWidth = 16; g.globalAlpha = o.ring; ell(g, dw * 0.72, 600, 230, 330); g.stroke(); g.globalAlpha = 1; }
}
/** X-ray of both hands, checks revealed per side. */
export function xray(g, dw, cl = 0, cr = 0) {
  g.beginPath(); g.roundRect(30, 80, dw - 60, 840, 30); fillStroke(g, '#0e1a2e', 10);
  const bones = (cx, mir) => { g.save(); g.translate(cx, 560); g.scale(mir ? -1 : 1, 1); g.strokeStyle = 'rgba(230,240,255,0.92)'; g.lineCap = 'round';
    const fx = [-64, -22, 22, 62], fl = [3, 3, 3, 3];
    for (let i = 0; i < 4; i++) { let y = -70; const seg = [70, 55, 42]; for (let k = 0; k < 3; k++) { g.lineWidth = 22 - k * 4; g.beginPath(); g.moveTo(fx[i] * (0.8 + k * 0.08), y); g.lineTo(fx[i] * (0.85 + k * 0.1), y - seg[k] * (i === 3 ? 0.8 : 1)); g.stroke(); y -= seg[k] * (i === 3 ? 0.8 : 1) + 14; } }
    g.lineWidth = 20; g.beginPath(); g.moveTo(-80, 10); g.lineTo(-140, -60); g.moveTo(-148, -72); g.lineTo(-170, -120); g.stroke();
    for (let i = 0; i < 4; i++) { g.lineWidth = 18; g.beginPath(); g.moveTo(fx[i] * 0.6, 120); g.lineTo(fx[i] * 0.8, -50); g.stroke(); }
    g.lineWidth = 26; g.beginPath(); g.moveTo(-40, 160); g.lineTo(-40, 330); g.moveTo(40, 160); g.lineTo(40, 330); g.stroke(); g.restore(); };
  bones(dw * 0.28, true); bones(dw * 0.72, false);
  txt(g, 'KIRI', dw * 0.28, 160, 64, '#bfe0ff', false); txt(g, 'KANAN', dw * 0.72, 160, 64, '#bfe0ff', false);
  const chk = (cx, a) => { if (a <= 0) return; g.save(); g.globalAlpha = C(a); g.translate(cx, 560); g.scale(0.6 + 0.4 * C(a), 0.6 + 0.4 * C(a));
    ell(g, 0, 0, 120, 120); fillStroke(g, '#2fbf5a', 10); g.strokeStyle = '#ffffff'; g.lineWidth = 30; g.beginPath(); g.moveTo(-55, 0); g.lineTo(-12, 45); g.lineTo(60, -45); g.stroke(); g.restore(); };
  chk(dw * 0.28, cl); chk(dw * 0.72, cr);
}
/** Two finger bones rubbing (ph = phase) with optional red cross (x 0..1). */
export function bonesRub(g, dw, ph = 0, x = 0) {
  g.beginPath(); g.roundRect(40, 120, dw - 80, 760, 40); fillStroke(g, 'rgba(255,255,255,0.94)', 10);
  const off = 30 * Math.sin(ph);
  const bone = (cx, cy, rot) => { g.save(); g.translate(cx, cy); g.rotate(rot); g.beginPath(); g.roundRect(-60, -170, 120, 340, 60); fillStroke(g, '#f4ead4', 10);
    ell(g, 0, -170, 80, 50); fillStroke(g, '#f4ead4', 10); ell(g, 0, 170, 80, 50); fillStroke(g, '#f4ead4', 10); g.restore(); };
  bone(dw / 2 + off, 330, 0.05); bone(dw / 2 - off, 690, -0.05);
  g.strokeStyle = '#e0a020'; g.lineWidth = 8; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(dw / 2 + s * 150, 500); g.lineTo(dw / 2 + s * 210, 480); g.moveTo(dw / 2 + s * 150, 520); g.lineTo(dw / 2 + s * 215, 530); g.stroke(); }
  if (x > 0) { g.strokeStyle = '#e0362f'; g.lineWidth = 50; g.globalAlpha = C(x); const L = 300 * C(x * 1.4);
    g.beginPath(); g.moveTo(dw / 2 - L, 500 - L); g.lineTo(dw / 2 + L, 500 + L); g.moveTo(dw / 2 + L, 500 - L); g.lineTo(dw / 2 - L, 500 + L); g.stroke(); g.globalAlpha = 1; }
}
/** Joint cross-section: two bone ends inside a capsule with blue synovial fluid. sep 0..1 pulls apart, gas 0..1 cavity, labels. */
export function jointSection(g, dw, sep = 0, gas = 0, o = {}) {
  g.beginPath(); g.roundRect(30, 60, dw - 60, 880, 40); fillStroke(g, '#1c2440', 10);
  const cx = dw / 2, d = 40 + 90 * sep;
  // capsule
  g.beginPath(); g.ellipse(cx, 500, 250, 120 + d, 0, 0, Math.PI * 2); fillStroke(g, 'rgba(120,180,255,0.18)', 8);
  g.save(); g.beginPath(); g.ellipse(cx, 500, 240, 110 + d, 0, 0, Math.PI * 2); g.clip(); g.fillStyle = lg(g, 0, 380, 0, 620, [[0, '#5aa8ff'], [1, '#2a6ad8']]); g.fillRect(0, 0, dw, 1000);
  if (gas > 0) { const r = 80 * C(gas) + (gas > 1 ? 0 : 0); g.fillStyle = '#ffffff'; ell(g, cx, 500, r * 1.4, r * 0.75 * (0.6 + 0.4 * sep)); g.fill(); g.strokeStyle = '#bfe0ff'; g.lineWidth = 6; g.stroke(); }
  g.restore();
  // bones
  const end = (y, up) => { g.beginPath(); if (up) { g.moveTo(cx - 110, 40); g.lineTo(cx - 110, y - 40); g.quadraticCurveTo(cx - 140, y + 30, cx, y + 30); g.quadraticCurveTo(cx + 140, y + 30, cx + 110, y - 40); g.lineTo(cx + 110, 40); }
    else { g.moveTo(cx - 110, 960); g.lineTo(cx - 110, y + 40); g.quadraticCurveTo(cx - 140, y - 30, cx, y - 30); g.quadraticCurveTo(cx + 140, y - 30, cx + 110, y + 40); g.lineTo(cx + 110, 960); }
    g.closePath(); fillStroke(g, lg(g, cx - 110, 0, cx + 110, 0, [[0, '#fff6e0'], [1, '#d8c8a0']]), 10);
    g.strokeStyle = '#9ad0ff'; g.lineWidth = 14; g.beginPath(); if (up) { g.moveTo(cx - 120, y + 10); g.quadraticCurveTo(cx, y + 50, cx + 120, y + 10); } else { g.moveTo(cx - 120, y - 10); g.quadraticCurveTo(cx, y - 50, cx + 120, y - 10); } g.stroke(); };
  end(500 - d - 30, true); end(500 + d + 30, false);
  if (o.arrows) { g.fillStyle = '#ffe81a'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + 230, 500 + s * 160); g.lineTo(cx + 270, 500 + s * 220); g.lineTo(cx + 190, 500 + s * 220); g.closePath(); g.fill(); } }
}
/** Bubble forming with sound waves (k 0..1) + popped bubble crossed out (x 0..1). */
export function bubbleWave(g, dw, k = 1, x = 0, ph = 0) {
  g.beginPath(); g.roundRect(30, 80, dw - 60, 840, 40); fillStroke(g, '#1c2440', 10);
  const cx = dw * 0.3, cy = 430;
  ell(g, cx, cy, 120 * C(k * 1.3), 120 * C(k * 1.3)); fillStroke(g, 'rgba(255,255,255,0.9)', 8);
  if (k > 0.6) { g.strokeStyle = '#ffe81a'; for (let i = 0; i < 3; i++) { const r = 160 + i * 50 + 20 * ((ph + i * 0.33) % 1); g.globalAlpha = 0.9 - i * 0.25; g.lineWidth = 12; g.beginPath(); g.arc(cx, cy, r, -0.7, 0.7); g.stroke(); g.beginPath(); g.arc(cx, cy, r, Math.PI - 0.7, Math.PI + 0.7); g.stroke(); } g.globalAlpha = 1; }
  txt(g, 'TERBENTUK', cx, 700, 64, '#7cff9a');
  if (k > 0.6) txt(g, 'KRETEK!', cx, 200, 70, '#ffe81a');
  const px = dw * 0.72; g.globalAlpha = 0.85; g.strokeStyle = '#ffffff'; g.lineWidth = 8; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.beginPath(); g.moveTo(px + Math.cos(a) * 60, cy + Math.sin(a) * 60); g.lineTo(px + Math.cos(a) * 110, cy + Math.sin(a) * 110); g.stroke(); } g.globalAlpha = 1;
  txt(g, 'PECAH', px, 700, 64, '#ff8a7a');
  if (x > 0) { g.strokeStyle = '#e0362f'; g.lineWidth = 36; g.globalAlpha = C(x); g.beginPath(); g.moveTo(px - 140, cy - 140); g.lineTo(px + 140, cy + 140); g.moveTo(px + 140, cy - 140); g.lineTo(px - 140, cy + 140); g.stroke(); g.globalAlpha = 1; }
}
/** End question: split card, left hand cracking vs right wincing face covering ears. k = crack pulse */
export function splitCard(g, dw, k = 0) {
  g.beginPath(); g.roundRect(30, 120, dw / 2 - 40, 760, 30); fillStroke(g, '#2a6ad8', 10);
  g.beginPath(); g.roundRect(dw / 2 + 10, 120, dw / 2 - 40, 760, 30); fillStroke(g, '#c0503a', 10);
  hand(g, dw * 0.26, 640, 0.72, k, true); if (k > 0.5) burst(g, dw * 0.26, 300, 95);
  g.save(); g.translate(dw * 0.75 - 300 * 0.62, 180); g.scale(0.62, 0.62); drawChar(g, { ...CAST.peneliti, top: 'tee', col: '#f4c430', pads: '#fff2bf' }, { expr: 'scared', L: 'head', R: 'head', headTilt: -6 }); g.restore();
  txt(g, 'KRETEK', dw * 0.26, 830, 64); txt(g, 'NGILU', dw * 0.75, 830, 64);
}
