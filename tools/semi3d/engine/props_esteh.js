// Fakta "Brain freeze / es teh" (Brainova × Arka, tayang 17 Des 2026). Gelas polos tanpa merek, diagram kepala kartun (tanpa wajah nyata).
// Hand props: glassSip (sedotan ke mulut, pose R = SIP), glassUp (gelas tegak di atas tangan).
// 3D cards: bolt(a) (kilat biru di dahi), throb(k) (garis nyut-nyut). HUD: casePin, mouthSection(k), flowMonitor(ph,k), headVessel(k,ph),
// stopwatch60(sec), iceIcons(ph).
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fffaf0') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
/** plain iced-tea glass, centred at x, bottom at y; w = top width. straw: [tx,ty] end point (absolute) or null for upright straw */
export function glass(g, x, y, w = 110, level = 0.85, straw = null, water = false) {
  const h = w * 1.45, bw = w * 0.78;
  const top = y - h;
  // straw behind front glass
  g.lineCap = 'round';
  const sx = x + w * 0.12, sy = top + h * 0.35;
  const end = straw || [x + w * 0.28, top - w * 0.45];
  g.strokeStyle = OL; g.lineWidth = 17; g.beginPath(); g.moveTo(sx, sy); g.lineTo(end[0], end[1]); g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.stroke(); g.strokeStyle = '#e0362f'; g.lineWidth = 10; g.setLineDash([12, 12]); g.stroke(); g.setLineDash([]);
  // tea
  const ly = y - h * level;
  g.save(); g.beginPath(); g.moveTo(x - w / 2, top); g.lineTo(x + w / 2, top); g.lineTo(x + bw / 2, y); g.lineTo(x - bw / 2, y); g.closePath(); g.clip();
  g.fillStyle = lg(g, 0, ly, 0, y, water ? [[0, '#cdeeff'], [1, '#7ac8ef']] : [[0, '#e8963a'], [1, '#a8501e']]); g.fillRect(x - w, ly, w * 2, y - ly);
  for (const [a, b, r] of [[-0.22, 0.12, 0.2], [0.18, 0.2, 0.18], [-0.05, 0.36, 0.19], [0.2, 0.5, 0.16]]) { const cx = x + a * w, cy = ly + b * h * 0.7; g.save(); g.translate(cx, cy); g.rotate(a * 3);
    g.beginPath(); g.roundRect(-r * w, -r * w, r * w * 2, r * w * 2, r * w * 0.4); g.fillStyle = 'rgba(235,250,255,0.82)'; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(120,150,170,0.8)'; g.stroke(); g.restore(); }
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x - w * 0.36, top + 6, w * 0.1, h - 16);
  g.restore();
  g.beginPath(); g.moveTo(x - w / 2, top); g.lineTo(x + w / 2, top); g.lineTo(x + bw / 2, y); g.lineTo(x - bw / 2, y); g.closePath(); g.fillStyle = 'rgba(220,240,255,0.18)'; g.fill(); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
  ell(g, x, top, w / 2, w * 0.08); g.lineWidth = 4; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.75)'; for (const [a, b] of [[0.3, 0.3], [0.34, 0.5], [0.28, 0.7], [-0.3, 0.6]]) { ell(g, x + a * w, top + b * h, 4, 6); g.fill(); }
}
/** sip: glass held under the chin, straw end at the mouth (0, 352). Use with R: SIP. */
export const SIP = [20, -150];
export const glassSip = mk('gSip', (g, x, y) => { glass(g, x + 8, y + 40, 112, 0.85, [6, 350]); ball(g, x, y, 22, '#ffffff'); });
export const glassLow = mk('gLow', (g, x, y) => { glass(g, x + 4, y + 50, 112, 0.6, [6, 350]); ball(g, x, y, 22, '#ffffff'); });
export const glassWater = mk('gW', (g, x, y) => { glass(g, x + 8, y + 40, 104, 0.8, [6, 350], true); ball(g, x, y, 22, '#ffffff'); });
export const glassUp = mk('gUp', (g, x, y) => { glass(g, x, y + 30, 112, 0.6); ball(g, x, y, 22, '#ffffff'); });
export const glassHold = mk('gHold', (g, x, y) => { glass(g, x + 6, y + 60, 104, 0.8); ball(g, x, y, 22, '#ffffff'); });
/** 3D card: blue lightning bolt (asp 1) */
export const bolt = (g, dw) => { g.save(); g.translate(dw / 2, 500); g.beginPath(); g.moveTo(40, -420); g.lineTo(-160, 40); g.lineTo(-10, 40); g.lineTo(-80, 420); g.lineTo(180, -80); g.lineTo(20, -80); g.lineTo(110, -420); g.closePath();
  g.fillStyle = lg(g, 0, -420, 0, 420, [[0, '#bff2ff'], [1, '#3aa8ff']]); g.fill(); g.lineWidth = 30; g.strokeStyle = OL; g.stroke(); g.restore(); };
/** 3D card: throb arcs around a head (asp 1.4), k 0..1 pulse */
export const throb = (k) => (g, dw) => { const cx = dw / 2, cy = 520; g.lineCap = 'round';
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const r = 330 + i * 80 + k * 40; const a0 = s > 0 ? -0.9 : Math.PI - 0.5, a1 = s > 0 ? 0.5 : Math.PI + 0.9;
    g.strokeStyle = OL; g.lineWidth = 34 - i * 6; g.beginPath(); g.arc(cx, cy, r, a0 + 0.25 * i, a1 - 0.25 * i); g.stroke(); g.strokeStyle = '#ff5a6a'; g.lineWidth = 20 - i * 5; g.stroke(); }
  txtO(g, 'NYUT!', cx + 330, 130, 120, '#ff5a6a', 16); };
/** HUD: cork note with red pin and 2012 */
export const casePin = (k) => (g, dw) => { g.save(); g.translate(dw / 2, 520); g.rotate(-0.06);
  g.beginPath(); g.roundRect(-330, -300, 660, 600, 20); fillStroke(g, '#fff6c8', 10);
  txt(g, 'KASUS:', 0, -170, 90, '#5a4a3a'); txt(g, 'OTAK BEKU', 0, -50, 120, '#2a6ad0');
  g.strokeStyle = '#c8bca8'; g.lineWidth = 14; for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(-220, 60 + i * 50); g.lineTo(200 - i * 80, 60 + i * 50); g.stroke(); }
  if (k > 0) { g.save(); g.translate(150, 200); g.rotate(-0.18); const sc = 1 + 0.5 * (1 - C(k)); g.scale(sc, sc); g.globalAlpha = C(k * 1.6); g.lineWidth = 14; g.strokeStyle = '#c0281e';
    g.beginPath(); g.roundRect(-150, -66, 300, 132, 18); g.stroke(); txt(g, '2012', 0, 4, 100, '#c0281e'); g.restore(); }
  ball(g, 0, -300, 34, '#e0362f'); g.restore(); };
/** HUD: side cross-section of a cartoon head (profile to the right): straw shoots ice water onto the palate. k = water 0..1 */
export const mouthSection = (k) => (g, dw) => { panel(g, dw, '#eef8ff'); const cx = dw / 2 - 60, cy = 470;
  // head profile
  g.beginPath(); g.moveTo(cx - 250, cy + 330); g.bezierCurveTo(cx - 330, cy - 100, cx - 200, cy - 380, cx + 40, cy - 370); g.bezierCurveTo(cx + 230, cy - 360, cx + 300, cy - 200, cx + 290, cy - 60);
  g.lineTo(cx + 330, cy + 10); g.lineTo(cx + 300, cy + 40); g.lineTo(cx + 310, cy + 120); g.bezierCurveTo(cx + 300, cy + 230, cx + 200, cy + 260, cx + 120, cy + 250); g.lineTo(cx + 60, cy + 330); g.closePath();
  fillStroke(g, '#f2c8a0', 10);
  // brain
  g.beginPath(); g.ellipse(cx - 10, cy - 170, 220, 150, -0.1, 0, 7); fillStroke(g, '#f4a8b8', 7);
  g.strokeStyle = '#d0788a'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(cx - 110 + i * 70, cy - 190 + (i % 2) * 40, 40, 0.3, 2.6); g.stroke(); }
  // eye
  ell(g, cx + 190, cy - 70, 26, 22); fillStroke(g, '#ffffff', 5); ell(g, cx + 205, cy - 70, 10, 12); g.fillStyle = OL; g.fill();
  // mouth cavity + palate (blue when cold)
  g.beginPath(); g.moveTo(cx + 300, cy + 75); g.bezierCurveTo(cx + 150, cy + 20, cx + 20, cy + 40, cx - 30, cy + 110); g.bezierCurveTo(cx + 40, cy + 170, cx + 180, cy + 160, cx + 300, cy + 95); g.closePath(); fillStroke(g, '#8a2a3a', 6);
  g.lineWidth = 14; g.strokeStyle = k > 0.5 ? '#5ac8ff' : '#e0707a'; g.beginPath(); g.moveTo(cx + 280, cy + 70); g.bezierCurveTo(cx + 150, cy + 26, cx + 30, cy + 46, cx - 20, cy + 106); g.stroke();
  // straw from right into mouth
  g.lineCap = 'round'; g.strokeStyle = OL; g.lineWidth = 34; g.beginPath(); g.moveTo(dw - 40, cy + 170); g.lineTo(cx + 190, cy + 92); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 22; g.stroke();
  if (k > 0) { // water jet hits palate
    const t = C(k); g.strokeStyle = '#7ad8ff'; g.lineWidth = 18; g.beginPath(); g.moveTo(cx + 190, cy + 92); g.quadraticCurveTo(cx + 140, cy + 70, cx + 140 - 30 * t, cy + 40 + 4 * (1 - t)); g.stroke();
    if (t > 0.6) { for (const [a, b] of [[-60, -10], [-20, -30], [20, -20]]) { ell(g, cx + 120 + a, cy + 60 + b, 12, 8); g.fillStyle = '#bfefff'; g.fill(); } txtO(g, 'LANGIT-LANGIT', cx + 40, cy + 300, 70, '#7ad8ff', 12); txtO(g, 'MULUT', cx + 40, cy + 380, 70, '#7ad8ff', 12); }
    txtO(g, '❄', cx + 330, cy - 280, 140, '#bff2ff', 14); }
};
/** HUD: lab monitor with scrolling blood-flow wave; ph = phase (quantised by caller), k = amplitude boost 0..1 */
export const flowMonitor = (ph, k = 0) => (g, dw) => { g.beginPath(); g.roundRect(30, 120, dw - 60, 760, 40); fillStroke(g, '#1e2433', 12);
  g.beginPath(); g.roundRect(70, 160, dw - 140, 620, 24); g.fillStyle = '#0c1a1c'; g.fill();
  g.strokeStyle = 'rgba(43,179,163,0.25)'; g.lineWidth = 2; for (let x = 70; x < dw - 70; x += 60) { g.beginPath(); g.moveTo(x, 160); g.lineTo(x, 780); g.stroke(); } for (let y = 160; y < 780; y += 60) { g.beginPath(); g.moveTo(70, y); g.lineTo(dw - 70, y); g.stroke(); }
  g.strokeStyle = '#ff5a6a'; g.lineWidth = 12; g.lineJoin = 'round'; g.beginPath();
  for (let x = 80; x <= dw - 80; x += 6) { const u = (x - 80) / (dw - 160); const t = u * 9 + ph; const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI)), 6);
    const y = 560 - (60 + 180 * k * u) - beat * (90 + 120 * k * u); if (x === 80) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke();
  txt(g, 'ALIRAN DARAH KEPALA', dw / 2, 230, 56, '#7dffb0'); ball(g, dw - 130, 230, 16, '#ff5a6a');
  g.font = 'bold 46px monospace'; g.textAlign = 'center'; g.fillStyle = '#7dffb0'; g.fillText('2012 · UJI AIR ES', dw / 2, 740);
};
/** HUD: transparent cartoon head (front view): a big vessel behind the eyes widens (k) and red flow rushes in (flow 0..1, ph phase). */
export const headVessel = (k, flow, ph) => (g, dw) => { const cx = dw / 2, cy = 470;
  g.globalAlpha = 0.95; ell(g, cx, cy, 330, 360); g.fillStyle = 'rgba(232,246,255,0.92)'; g.fill(); g.globalAlpha = 1; g.lineWidth = 12; g.strokeStyle = OL; g.stroke();
  // neck
  g.beginPath(); g.moveTo(cx - 130, cy + 330); g.lineTo(cx - 140, cy + 470); g.lineTo(cx + 140, cy + 470); g.lineTo(cx + 130, cy + 330); g.fillStyle = 'rgba(232,246,255,0.92)'; g.fill(); g.stroke();
  // brain halves
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 120, cy - 110, 150, 170, s * 0.15, 0, 7); fillStroke(g, '#f8c0cc', 7);
    g.strokeStyle = '#e08a9a'; g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(cx + s * (70 + i * 40), cy - 180 + i * 60, 34, 0.4, 2.7); g.stroke(); } }
  // eyes
  for (const s of [-1, 1]) { ell(g, cx + s * 110, cy + 90, 50, 40); fillStroke(g, '#ffffff', 6); ell(g, cx + s * 110, cy + 94, 20, 22); g.fillStyle = '#4a2a18'; g.fill(); }
  // vessel: from neck up the middle behind the eyes, then branching over the front of the brain
  const w = 16 + 30 * C(k);
  const path = (gg) => { gg.beginPath(); gg.moveTo(cx, cy + 470); gg.bezierCurveTo(cx - 10, cy + 300, cx + 10, cy + 160, cx, cy + 40); gg.bezierCurveTo(cx - 6, cy - 60, cx - 20, cy - 160, cx - 80, cy - 260); };
  const path2 = (gg) => { gg.beginPath(); gg.moveTo(cx, cy + 40); gg.bezierCurveTo(cx + 10, cy - 60, cx + 30, cy - 170, cx + 90, cy - 260); };
  for (const p of [path, path2]) { p(g); g.lineCap = 'round'; g.strokeStyle = OL; g.lineWidth = w + 14; g.stroke(); g.strokeStyle = '#d8283a'; g.lineWidth = w; g.stroke(); g.strokeStyle = '#ff7a8a'; g.lineWidth = w * 0.35; g.stroke(); }
  if (flow > 0) { g.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) { const t = ((i / 9 + ph) % 1); const y = cy + 470 - t * 430; ell(g, cx + Math.sin(t * 6) * 4, y, w * 0.22, w * 0.32); g.globalAlpha = C(flow) * 0.9; g.fill(); } g.globalAlpha = 1;
    for (const s of [-1, 1]) { g.save(); g.translate(cx + s * 60, cy - 20); g.rotate(s * 0.5); g.fillStyle = '#ff5a6a'; g.globalAlpha = C(flow); g.beginPath(); g.moveTo(0, -40); g.lineTo(26, 0); g.lineTo(10, 0); g.lineTo(10, 40); g.lineTo(-10, 40); g.lineTo(-10, 0); g.lineTo(-26, 0); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = OL; g.stroke(); g.restore(); } g.globalAlpha = 1; }
  if (k > 0.3) { g.globalAlpha = C((k - 0.3) * 2); for (const s of [-1, 1]) { g.strokeStyle = '#ffe81a'; g.lineWidth = 10; g.beginPath(); g.moveTo(cx + s * (w * 0.5 + 24), cy + 200); g.lineTo(cx + s * (w * 0.5 + 70), cy + 200); g.stroke();
      g.beginPath(); g.moveTo(cx + s * (w * 0.5 + 70), cy + 200); g.lineTo(cx + s * (w * 0.5 + 50), cy + 186); g.moveTo(cx + s * (w * 0.5 + 70), cy + 200); g.lineTo(cx + s * (w * 0.5 + 50), cy + 214); g.stroke(); } g.globalAlpha = 1; }
};
/** HUD: 60-second stopwatch; sec = elapsed seconds (0..60), stopAt marks */
export const stopwatch60 = (sec, done) => (g, dw) => { const cx = dw / 2, cy = 520, r = 340;
  g.beginPath(); g.roundRect(cx - 50, cy - r - 110, 100, 90, 16); fillStroke(g, '#c9ccd4', 8); ball(g, cx + r * 0.72, cy - r * 0.72, 46, '#d6d9e0');
  ell(g, cx, cy, r, r); fillStroke(g, rg(g, cx, cy, 20, r, [[0, '#ffffff'], [0.8, '#eef1f6'], [1, '#c9cfdb']], cx - 90, cy - 120), 14);
  g.fillStyle = 'rgba(43,179,163,0.25)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r - 50, -Math.PI / 2, -Math.PI / 2 + (sec / 60) * Math.PI * 2); g.closePath(); g.fill();
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; const l = i % 5 ? 18 : 40; g.strokeStyle = i % 5 ? '#9aa2b2' : '#2a2030'; g.lineWidth = i % 5 ? 4 : 8;
    g.beginPath(); g.moveTo(cx + Math.sin(a) * (r - 50), cy - Math.cos(a) * (r - 50)); g.lineTo(cx + Math.sin(a) * (r - 50 - l), cy - Math.cos(a) * (r - 50 - l)); g.stroke(); }
  txt(g, '60', cx, cy - r + 120, 60, '#e0362f');
  const a = (sec / 60) * Math.PI * 2; g.strokeStyle = '#e0362f'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(a) * (r - 70), cy - Math.cos(a) * (r - 70)); g.stroke(); ball(g, cx, cy, 22, '#e0362f');
  g.beginPath(); g.roundRect(cx - 170, cy + 80, 340, 110, 18); fillStroke(g, '#1e2433', 6);
  g.font = 'bold 92px monospace'; g.textAlign = 'center'; g.fillStyle = done ? '#7dffb0' : '#ffffff'; g.fillText('0:' + String(Math.floor(sec)).padStart(2, '0'), cx, cy + 168);
};
function iceCream(g, x, y) { g.beginPath(); g.moveTo(x - 60, y - 40); g.lineTo(x, y + 120); g.lineTo(x + 60, y - 40); g.closePath(); fillStroke(g, '#e0a860', 6);
  g.strokeStyle = '#b8803a'; g.lineWidth = 4; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(x + i * 24 - 20, y - 40); g.lineTo(x + i * 10 + 10, y + 60); g.stroke(); }
  ball(g, x - 28, y - 60, 44, '#f8b8c8'); ball(g, x + 28, y - 60, 44, '#fff2d0'); ball(g, x, y - 110, 44, '#8a5a3a'); }
function esCampur(g, x, y) { g.beginPath(); g.moveTo(x - 110, y - 20); g.quadraticCurveTo(x, y + 140, x + 110, y - 20); g.closePath(); fillStroke(g, '#dff4ff', 6);
  g.beginPath(); g.ellipse(x, y - 40, 100, 60, 0, 0, 7); fillStroke(g, '#f8f8ff', 5); for (const [a, b, c] of [[-50, -50, '#e0362f'], [0, -70, '#2bb35a'], [40, -40, '#f2b530'], [-10, -30, '#f070a0'], [60, -70, '#8a5a3a']]) { ell(g, x + a, y + b, 18, 14); fillStroke(g, c, 3); }
  g.strokeStyle = '#e0362f'; g.lineWidth = 10; g.beginPath(); g.moveTo(x + 20, y - 80); g.quadraticCurveTo(x + 60, y - 160, x + 30, y - 200); g.stroke(); }
/** HUD: three bubbles es teh / es krim / es campur (ph = bob phase, slow) */
export const iceIcons = (ph) => (g, dw) => { const xs = [dw * 0.18, dw * 0.5, dw * 0.82], labels = ['ES TEH', 'ES KRIM', 'ES CAMPUR'];
  xs.forEach((x, i) => { const y = 420 + Math.sin(ph + i * 2.1) * 22; ell(g, x, y, 150, 150); fillStroke(g, 'rgba(255,255,255,0.95)', 9);
    if (i === 0) glass(g, x - 10, y + 100, 110, 0.85); if (i === 1) iceCream(g, x, y + 20); if (i === 2) esCampur(g, x, y + 50);
    txtO(g, labels[i], x, y + 220, 62, '#ffffff', 12); }); };
