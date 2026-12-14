// ARKA — pemandu tetap Brainova (desain TERKUNCI sejak 14 Des 2026; spesifikasi: tokoh/arka.md).
// Desain tubuh ada di chars.js -> CAST.arkabv (hair 'wavy', hoodie oranye terakota, ransel toska, tahi lalat, alis tebal).
// File ini: properti tetap (buku catatan kuning mustard + pensil, senter hitam-perak), pose andalan, dan helper arka().
// Pakai ulang di setiap video Brainova:  import { arka, POSE, notebookHand, notebookOpen, torchHand } from './arka.js';
import { ch } from './slib.js';
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
const MUST = '#f2b530';
/** closed notebook (mustard, spiral on top, pencil tucked in spiral) */
function nbClosed(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.beginPath(); g.roundRect(-46, -62, 92, 120, 10); fillStroke(g, lg(g, -46, 0, 46, 0, [[0, shade(MUST, 0.2)], [1, shade(MUST, -0.15)]]), 5);
  g.fillStyle = shade(MUST, -0.25); g.fillRect(-30, -20, 60, 8); g.fillRect(-30, -4, 44, 6);
  g.strokeStyle = '#8a8e96'; g.lineWidth = 4; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(-34 + i * 14, -62, 6, Math.PI, 0); g.stroke(); }
  g.save(); g.rotate(-0.25); g.beginPath(); g.roundRect(-58, -78, 104, 10, 4); fillStroke(g, '#f4d24a', 3); g.fillStyle = '#f2c8a0'; g.beginPath(); g.moveTo(46, -78); g.lineTo(62, -73); g.lineTo(46, -68); g.fill(); g.restore();
  g.restore(); }
/** open notebook (two pages) */
function nbOpenDraw(g, x, y, s = 1, rot = 0, lines = 3) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  for (const k of [-1, 1]) { g.beginPath(); g.roundRect(k > 0 ? 0 : -92, -60, 92, 116, 8); fillStroke(g, k > 0 ? '#fffbe8' : '#fff6d8', 4); }
  g.beginPath(); g.roundRect(-96, -64, 192, 124, 10); g.lineWidth = 5; g.strokeStyle = shade(MUST, -0.2); g.stroke();
  g.strokeStyle = '#7a8ab0'; g.lineWidth = 4; for (let i = 0; i < lines; i++) { g.beginPath(); g.moveTo(-80, -34 + i * 24); g.lineTo(-14 - (i % 2) * 20, -34 + i * 24); g.moveTo(12, -34 + i * 24); g.lineTo(78 - (i % 2) * 24, -34 + i * 24); g.stroke(); }
  g.strokeStyle = '#8a8e96'; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(0, -48 + i * 24, 6, 0, Math.PI * 2); g.stroke(); }
  g.restore(); }
/** flashlight: body black, silver head, optional beam toward angle a (radians, 0 = right, -PI/2 = up) */
function torch(g, x, y, a = -0.6, beam = 0, s = 1) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  if (beam > 0) { const gr = g.createLinearGradient(40, 0, 420, 0); gr.addColorStop(0, `rgba(255,244,190,${0.75 * beam})`); gr.addColorStop(1, 'rgba(255,244,190,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(44, -18); g.lineTo(420, -120); g.lineTo(420, 120); g.lineTo(44, 18); g.closePath(); g.fill(); }
  g.beginPath(); g.roundRect(-56, -14, 80, 28, 8); fillStroke(g, lg(g, 0, -14, 0, 14, [[0, '#4a4e58'], [0.4, '#22242c'], [1, '#121318']]), 4);
  g.beginPath(); g.moveTo(20, -16); g.lineTo(48, -24); g.lineTo(48, 24); g.lineTo(20, 16); g.closePath(); fillStroke(g, lg(g, 0, -24, 0, 24, [[0, '#f0f2f6'], [0.5, '#b8bec8'], [1, '#7a808a']]), 4);
  g.beginPath(); g.ellipse(48, 0, 6, 22, 0, 0, Math.PI * 2); g.fillStyle = beam > 0 ? '#fff8d0' : '#d8e0ea'; g.fill(); g.lineWidth = 3; g.strokeStyle = OL; g.stroke();
  g.fillStyle = '#c8ccd2'; g.fillRect(-20, -16, 6, 32);
  g.restore(); }
// ---- hand props (use as ps.propL / ps.propR; the name is the card cache key) ----
export const notebookHand = mk('nbH', (g, x, y) => { nbClosed(g, x + 4, y - 40, 0.95, 0.12); ball(g, x, y, 22, '#ffffff'); });
export const notebookChest = mk('nbC', (g, x, y) => { nbClosed(g, x - 6, y - 10, 1.0, -0.2); ball(g, x, y + 30, 22, '#ffffff'); });
export const notebookOpen = mk('nbO', (g, x, y) => { nbOpenDraw(g, x + 30, y - 52, 0.95, -0.08); ball(g, x, y, 22, '#ffffff'); });
export const pencilHand = mk('pcH', (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.7); g.beginPath(); g.roundRect(-8, -70, 16, 70, 4); fillStroke(g, '#f4d24a', 3); g.fillStyle = '#f2c8a0'; g.beginPath(); g.moveTo(-8, -70); g.lineTo(0, -88); g.lineTo(8, -70); g.fill(); g.restore(); ball(g, x, y, 22, '#ffffff'); });
const torchCache = {};
/** torch in hand; a = beam angle (rad, 0 = right/outward, -PI/2 = up), beam 0..1 */
export const torchHand = (a = -0.5, beam = 1) => { const k = 'tH' + a.toFixed(2) + '_' + beam.toFixed(2);
  return torchCache[k] || (torchCache[k] = mk(k, (g, x, y) => { torch(g, x, y - 4, a, beam); ball(g, x, y, 22, '#ffffff'); })); };
export { nbClosed, nbOpenDraw, torch };
/** Pose andalan (tokoh/arka.md): penasaran / kaget / menjelaskan (+ variasi). */
export const POSE = {
  penasaran: { expr: 'curious', L: 'hip', R: 'point', tilt: -4, headTilt: -6, look: [0.4, 0] },
  kaget: { expr: 'shock', L: 'shock', R: 'chin', propR: notebookChest, tilt: 4, look: [0, -0.2] },
  menjelaskan: { expr: 'smile', L: 'hold', R: 'point', propL: notebookOpen, look: [0.2, 0] },
  datar: { expr: 'bored', L: 'hang', R: 'head', blink: 0.45 },
  tertawa: { expr: 'laugh', L: 'belly', R: 'belly' },
  mencatat: { expr: 'smile', L: 'hold', R: 'cross', propL: notebookOpen, propR: pencilHand, look: [0.1, 0.4] },
};
/** Arka card. o.s = scale (0.74 default ~ 1,66 m), seed fixed so blinks are consistent. */
export const arka = (f, x, z, ps = {}, o = {}) => ch('arkabv', f, x, o.y || 0, z, { expr: 'neutral', ...ps }, { s: 0.74, seed: 7, ...o });
