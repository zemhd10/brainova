// Props for fakta "Suara di Rekaman" (11 Des 2026): voice note, head diagram (air vs bone path), mic diagram, frequency bars. Design dw x 1000.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const AIR = '#2f8fe8', BONE = '#f07a1e';
function txt(g, s, x, y, size, col = '#ffffff', align = 'center', stroke = true) {
  g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle';
  if (stroke) { g.lineWidth = size * 0.16; g.strokeStyle = OL; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic';
}
/** Voice note bubble with waveform; p = playback 0..1 */
export function voiceNote(g, dw, p = 0.4) {
  const x = 60, y = 330, w = dw - 120, h = 300;
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.roundRect(x + 8, y + 12, w, h, 60); g.fill();
  g.beginPath(); g.roundRect(x, y, w, h, 60); fillStroke(g, '#dcf8c6', 10);
  ball(g, x + 120, y + 150, 70, '#2fa860'); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(x + 100, y + 112); g.lineTo(x + 152, y + 150); g.lineTo(x + 100, y + 188); g.closePath(); g.fill();
  const n = 30; for (let i = 0; i < n; i++) { const hh = 30 + 90 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)); const bx = x + 230 + i * 21;
    g.fillStyle = i / n < p ? '#2fa860' : '#9ac8a8'; g.beginPath(); g.roundRect(bx, y + 150 - hh / 2, 12, hh, 6); g.fill(); }
  g.font = 'bold 44px sans-serif'; g.textAlign = 'right'; g.fillStyle = '#5a7a62'; g.fillText('0:07', x + w - 40, y + h - 30);
}
function head(g, cx, cy, r) {
  // side profile facing right: skull circle + face bump + jaw, ear in the middle
  g.beginPath(); g.moveTo(cx - r * 0.9, cy + r * 0.45); g.bezierCurveTo(cx - r * 1.1, cy - r * 0.9, cx + r * 0.7, cy - r * 1.25, cx + r * 0.95, cy - r * 0.2);
  g.lineTo(cx + r * 1.12, cy + r * 0.05); g.lineTo(cx + r * 0.98, cy + r * 0.14); g.quadraticCurveTo(cx + r * 1.02, cy + r * 0.38, cx + r * 0.95, cy + r * 0.48);
  g.quadraticCurveTo(cx + r * 0.95, cy + r * 0.78, cx + r * 0.55, cy + r * 0.8); g.lineTo(cx + r * 0.1, cy + r * 0.72); g.lineTo(cx, cy + r * 1.25); g.lineTo(cx - r * 0.55, cy + r * 1.25);
  g.quadraticCurveTo(cx - r * 0.6, cy + r * 0.8, cx - r * 0.9, cy + r * 0.45); g.closePath();
  fillStroke(g, rg(g, cx, cy, 10, r * 1.3, [[0, '#ffe2c8'], [0.7, '#f3c9a6'], [1, '#e2a882']], cx + r * 0.2, cy - r * 0.3), 10);
  // hair
  g.beginPath(); g.moveTo(cx - r * 0.92, cy + r * 0.2); g.bezierCurveTo(cx - r * 1.1, cy - r * 0.95, cx + r * 0.6, cy - r * 1.3, cx + r * 0.85, cy - r * 0.45); g.quadraticCurveTo(cx + r * 0.2, cy - r * 0.6, cx - r * 0.5, cy - r * 0.2); g.closePath();
  fillStroke(g, '#2a1d18', 8);
  ell(g, cx + r * 0.62, cy - r * 0.15, r * 0.07, r * 0.09); g.fillStyle = OL; g.fill(); // eye
  g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.moveTo(cx + r * 0.78, cy + r * 0.5); g.lineTo(cx + r * 0.95, cy + r * 0.48); g.stroke(); // mouth
  ell(g, cx - r * 0.12, cy + r * 0.05, r * 0.16, r * 0.24); fillStroke(g, '#f0b896', 8); ell(g, cx - r * 0.1, cy + r * 0.06, r * 0.05, r * 0.08); g.fillStyle = '#7a3a2a'; g.fill(); // ear
}
/** Head diagram. mode: 'both'|'air'|'bone'|'mic'. ph: animation phase (seconds). */
export function headPaths(g, dw, mode = 'both', ph = 0) {
  const cx = dw * 0.42, cy = 470, r = 250, mx = cx + r * 0.98, my = cy + r * 0.49, ex = cx - r * 0.1, ey = cy + r * 0.06;
  g.fillStyle = 'rgba(255,255,255,0.92)'; g.beginPath(); g.roundRect(30, 120, dw - 60, 780, 50); g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  head(g, cx, cy, r);
  const showAir = mode !== 'bone', showBone = mode === 'both' || mode === 'bone';
  if (showBone) { // vibration rings inside the skull from the jaw to the inner ear
    g.save(); g.beginPath(); g.ellipse(cx + r * 0.2, cy + r * 0.2, r * 0.95, r * 0.95, 0, 0, 7); g.clip();
    for (let i = 0; i < 4; i++) { const k = ((ph * 0.8 + i / 4) % 1); g.globalAlpha = 0.9 * (1 - k); g.strokeStyle = BONE; g.lineWidth = 16 * (1 - k * 0.5);
      g.beginPath(); g.arc(mx - r * 0.25, my, 20 + k * r * 1.05, Math.PI * 0.75, Math.PI * 1.25); g.stroke(); }
    g.restore(); g.globalAlpha = 1;
    ell(g, ex - r * 0.05, ey, r * 0.12, r * 0.12); g.lineWidth = 10; g.strokeStyle = BONE; g.stroke();
    txt(g, 'TULANG', dw * 0.3, cy + r * 1.42, 70, BONE);
  }
  if (showAir) { // air waves from the mouth curving around to the ear (or into the mic)
    const target = mode === 'mic' ? [dw - 140, my - 10] : [ex, ey + r * 0.28];
    const c1 = mode === 'mic' ? [mx + 80, my - 60] : [mx + 160, my + 260], c2 = mode === 'mic' ? [dw - 230, my + 40] : [cx - r * 0.5, cy + r * 0.85];
    g.setLineDash([26, 20]); g.lineDashOffset = -ph * 90; g.strokeStyle = AIR; g.lineWidth = 14; g.beginPath(); g.moveTo(mx + 20, my); g.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], target[0], target[1]); g.stroke(); g.setLineDash([]);
    for (let i = 0; i < 3; i++) { const k = ((ph * 0.9 + i / 3) % 1); g.globalAlpha = 1 - k; g.strokeStyle = AIR; g.lineWidth = 10; g.beginPath(); g.arc(mx + 10, my, 30 + k * 90, -0.6, 0.6); g.stroke(); } g.globalAlpha = 1;
    txt(g, 'UDARA', mode === 'mic' ? dw * 0.7 : dw * 0.78, mode === 'mic' ? cy - r * 0.35 : cy + r * 1.42, 70, AIR);
  }
  if (mode === 'mic') { // microphone
    const x = dw - 110, y = my - 10; g.save(); g.translate(x, y); g.rotate(-0.5);
    g.beginPath(); g.roundRect(-48, -90, 96, 150, 48); fillStroke(g, '#4a4e58', 8); g.strokeStyle = '#8a8e98'; g.lineWidth = 4; for (let i = -60; i < 50; i += 18) { g.beginPath(); g.moveTo(-40, i); g.lineTo(40, i); g.stroke(); }
    g.beginPath(); g.roundRect(-16, 60, 32, 150, 10); fillStroke(g, '#2a2c34', 8); g.restore();
    txt(g, 'MIKROFON', dw * 0.72, 210, 62, '#ffffff');
  }
  if (mode === 'both') txt(g, '2 JALAN', dw / 2, 205, 80, '#ffe81a');
}
/** Frequency bars: kind 'head' (strong lows) or 'mic' (thinner). */
export function freqBars(g, dw, kind = 'head', k = 1) {
  const H = kind === 'head' ? [0.95, 0.92, 0.85, 0.72, 0.6, 0.52, 0.46, 0.42] : [0.36, 0.42, 0.5, 0.58, 0.64, 0.62, 0.58, 0.52];
  const col = kind === 'head' ? BONE : AIR;
  g.fillStyle = 'rgba(255,255,255,0.94)'; g.beginPath(); g.roundRect(40, 140, dw - 80, 760, 50); g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  txt(g, kind === 'head' ? 'DI KEPALAMU' : 'DI REKAMAN', dw / 2, 230, 78, col);
  const x0 = 110, bw = (dw - 220) / H.length;
  H.forEach((h, i) => { const hh = 480 * h * C(k * 1.4 - i * 0.05); g.beginPath(); g.roundRect(x0 + i * bw + 10, 800 - hh, bw - 20, hh, 16); fillStroke(g, lg(g, 0, 800 - hh, 0, 800, [[0, shade(col, 0.25)], [1, shade(col, -0.2)]]), 7); });
  g.font = 'bold 44px sans-serif'; g.fillStyle = '#3a3e48'; g.textAlign = 'left'; g.fillText('RENDAH', x0, 860); g.textAlign = 'right'; g.fillText('TINGGI', dw - x0, 860);
}
