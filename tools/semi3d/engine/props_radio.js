// Props for "The Buzzer" (7 Des 2026): HUD cards.
import { OL, ell, fillStroke, lg } from './chars.js';
/** frequency readout panel */
export function freqPanel(g, dw, text = '4625 kHz') { g.beginPath(); g.roundRect(30, 330, dw - 60, 340, 40); fillStroke(g, '#101a14', 14);
  g.font = 'bold 190px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#5aff8a'; g.shadowColor = '#5aff8a'; g.shadowBlur = 30; g.fillText(text, dw / 2, 505); g.shadowBlur = 0; g.textBaseline = 'alphabetic'; }
/** buzz waveform: k = pulse envelope 0..1 */
export function buzzWave(g, dw, k = 0, col = '#ffe81a') { g.strokeStyle = OL; g.lineWidth = 34; const path = () => { g.beginPath(); for (let x = 0; x <= dw; x += 6) { const u = x / dw; const env = Math.exp(-Math.pow((u - 0.5) * 3.2, 2)) * k; const y = 500 + Math.sin(u * 90) * 260 * env + Math.sin(u * 17) * 8; x ? g.lineTo(x, y) : g.moveTo(x, y); } };
  path(); g.stroke(); g.strokeStyle = col; g.lineWidth = 16; path(); g.stroke(); }
/** cassette tape with label; rot = reel angle */
export function cassette(g, dw, rot = 0, label = '1982') { const x0 = 40, y0 = 260, w = dw - 80, h = 480;
  g.beginPath(); g.roundRect(x0, y0, w, h, 30); fillStroke(g, '#2a2a30', 12); g.beginPath(); g.roundRect(x0 + 50, y0 + 40, w - 100, 150, 14); fillStroke(g, '#f4ead0', 8);
  g.font = 'bold 110px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#c8301e'; g.fillText(label, dw / 2, y0 + 118);
  g.beginPath(); g.roundRect(x0 + 120, y0 + 230, w - 240, 150, 20); fillStroke(g, '#6a5a4a', 8);
  for (const s of [-1, 1]) { const cx = dw / 2 + s * 150, cy = y0 + 305; ell(g, cx, cy, 62, 62); fillStroke(g, '#f4f4f4', 8); g.save(); g.translate(cx, cy); g.rotate(rot); g.fillStyle = '#2a2a30'; for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.fillRect(-8, 20, 16, 34); } g.restore(); }
  g.textBaseline = 'alphabetic'; }
/** old microphone with floating Cyrillic letters (k = letters drift 0..1) */
export function micVoice(g, dw, k = 0) { g.save(); g.translate(dw / 2, 560);
  g.beginPath(); g.roundRect(-20, 0, 40, 300, 10); fillStroke(g, '#3a3a40', 8); ell(g, 0, 300, 140, 34); fillStroke(g, '#2a2a30', 8);
  g.beginPath(); g.roundRect(-110, -260, 220, 280, 110); fillStroke(g, lg(g, -110, 0, 110, 0, [[0, '#d8dce4'], [1, '#6a6e78']]), 10);
  g.strokeStyle = '#4a4e58'; g.lineWidth = 6; for (let y = -220; y < 0; y += 30) { g.beginPath(); g.moveTo(-90, y); g.lineTo(90, y); g.stroke(); } g.restore();
  const L = ['Ж', 'Б', 'Я', 'Д', 'Ф', 'Ц', 'Ш', 'Э']; g.font = 'bold 120px serif'; g.textAlign = 'center';
  L.forEach((c, i) => { const a = i / L.length * Math.PI * 2 + k * 1.2, r = 260 + 120 * k; g.globalAlpha = 0.75 * (1 - k * 0.6); g.lineWidth = 10; g.strokeStyle = OL; g.strokeText(c, dw / 2 + Math.cos(a) * r, 380 + Math.sin(a) * r * 0.7); g.fillStyle = '#ffffff'; g.fillText(c, dw / 2 + Math.cos(a) * r, 380 + Math.sin(a) * r * 0.7); }); g.globalAlpha = 1; }
/** rubber stamp */
export function stamp(g, dw, text = 'BELUM\nDIKONFIRMASI') { g.save(); g.translate(dw / 2, 500); g.rotate(-0.18); g.strokeStyle = '#d8241e'; g.lineWidth = 26; g.beginPath(); g.roundRect(-dw / 2 + 50, -230, dw - 100, 460, 30); g.stroke();
  g.fillStyle = '#d8241e'; g.font = 'bold 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; text.split('\n').forEach((l, i, a) => g.fillText(l, 0, (i - (a.length - 1) / 2) * 170)); g.restore(); g.textBaseline = 'alphabetic'; }
/** callsign morph UVB-76 -> UZB-76; k 0..1 (the V shakes then becomes Z) */
export function callsign(g, dw, k = 0) { g.font = 'bold 230px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const mid = k < 0.5 ? 'V' : 'Z'; const parts = ['U', mid, 'B', '-', '7', '6']; const w = 150, x0 = dw / 2 - (parts.length - 1) * w / 2;
  parts.forEach((c, i) => { const x = x0 + i * w; g.lineWidth = 26; g.strokeStyle = OL; g.strokeText(c, x, 500); g.fillStyle = i === 1 ? (k < 0.5 ? '#ffffff' : '#ffe81a') : '#ffffff'; g.fillText(c, x, 500); });
  if (k > 0.15 && k < 0.5) { g.strokeStyle = '#d8241e'; g.lineWidth = 18; g.beginPath(); g.moveTo(x0 + w - 70, 410); g.lineTo(x0 + w + 70, 590); g.stroke(); }
  g.textBaseline = 'alphabetic'; }
/** day/night badge */
export function dayNight(g, dw, k = 0) { const cx = dw / 2, cy = 500; ell(g, cx, cy, 330, 330); fillStroke(g, '#1e2a58', 16); g.save(); g.translate(cx, cy); g.rotate(k * Math.PI * 2);
  ell(g, 0, -200, 80, 80); fillStroke(g, '#ffd23a', 10); ell(g, 0, 200, 70, 70); fillStroke(g, '#e8ecf4', 10); g.restore(); }
