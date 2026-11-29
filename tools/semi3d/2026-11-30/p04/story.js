// Mary Celeste (54.58 s, 1637 f)
import { build, ch, card, sec, ramp, M, q, lerp, clamp } from './slib.js';
import { bigText, mark } from './props2d.js';
import { OL, ell, fillStroke, lg, ball } from './chars.js';
const TOTAL = 1637, T = (t) => sec(t), DY = 2.61;
const bob = (f) => 0.06 * Math.sin(f * 0.06);
const pop = (f, t0, d = 10) => q(M.back(ramp(f, T(t0), T(t0) + d)), 2);
const on = (name, f, x, z, ps, o = {}) => ch(name, f, x, DY + bob(f), z, ps, o);
function mapCard(g, dw, k) {
  g.beginPath(); g.roundRect(20, 60, dw - 40, 880, 30); fillStroke(g, lg(g, 0, 60, 0, 940, [[0, '#f3e4c0'], [1, '#e2cd9e']]), 8);
  g.save(); g.beginPath(); g.roundRect(40, 80, dw - 80, 840, 24); g.clip();
  g.fillStyle = '#8fc3dc'; g.fillRect(40, 80, dw - 80, 840);
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (let y = 140; y < 920; y += 70) { g.beginPath(); for (let x = 40; x < dw; x += 20) g.lineTo(x, y + Math.sin(x * 0.05) * 6); g.stroke(); }
  // Iberia (right) + Africa tip
  g.beginPath(); g.moveTo(dw - 40, 120); g.lineTo(dw - 210, 150); g.quadraticCurveTo(dw - 250, 260, dw - 230, 330); g.quadraticCurveTo(dw - 260, 420, dw - 220, 470); g.lineTo(dw - 160, 520); g.lineTo(dw - 40, 520); g.closePath(); fillStroke(g, '#c9b27a', 5);
  g.beginPath(); g.moveTo(dw - 40, 600); g.lineTo(dw - 170, 620); g.quadraticCurveTo(dw - 260, 760, dw - 300, 920); g.lineTo(dw - 40, 920); g.closePath(); fillStroke(g, '#c9b27a', 5);
  // Azores
  for (const [x, y, r] of [[110, 330, 14], [150, 350, 18], [185, 340, 12], [220, 375, 16], [300, 405, 20], [330, 420, 12]]) { ell(g, x, y, r, r * 0.7); fillStroke(g, '#c9b27a', 4); }
  g.fillStyle = '#4a3a28'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center';
  g.fillText('KEP. AZORES', 210, 290); g.fillText('PORTUGAL', dw - 130, 330); g.font = 'italic bold 30px serif'; g.fillStyle = '#2f5a7a'; g.fillText('SAMUDRA ATLANTIK', 270, 700);
  if (k > 0) { const x = 420, y = 400; g.strokeStyle = '#d0302a'; g.lineWidth = 12; const s = 30 * k; g.beginPath(); g.moveTo(x - s, y - s); g.lineTo(x + s, y + s); g.moveTo(x + s, y - s); g.lineTo(x - s, y + s); g.stroke();
    g.setLineDash([14, 12]); g.lineWidth = 5; g.beginPath(); g.moveTo(330, 560); g.quadraticCurveTo(380, 500, x - 10, y + 40); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#d0302a'; g.font = 'bold 30px sans-serif'; g.fillText('DES 1872', x, y + 90); }
  g.restore();
}
function bookCard(g, dw) {
  g.save(); g.translate(dw / 2, 520); g.rotate(-0.06);
  g.beginPath(); g.roundRect(-230, -330, 460, 640, 18); fillStroke(g, lg(g, -230, 0, 230, 0, [[0, '#6a2a22'], [1, '#8a3a2e']]), 8);
  g.strokeStyle = '#d9b24a'; g.lineWidth = 6; g.strokeRect(-195, -295, 390, 570);
  g.fillStyle = '#f3dfa0'; g.textAlign = 'center'; g.font = 'bold 50px serif'; g.fillText('CERPEN', 0, -170); g.font = 'bold 40px serif'; g.fillText('Arthur', 0, -80); g.fillText('Conan Doyle', 0, -30);
  g.font = 'italic 34px serif'; g.fillText('cerita fiksi', 0, 60); g.font = 'bold 70px serif'; g.fillText('1884', 0, 200); g.restore();
}
function stamp(g, dw, text = 'MITOS') { g.save(); g.translate(dw / 2, 500); g.rotate(-0.22); g.strokeStyle = '#d0302a'; g.lineWidth = 22; g.beginPath(); g.roundRect(-dw * 0.42, -120, dw * 0.84, 240, 30); g.stroke();
  g.fillStyle = '#d0302a'; g.font = 'bold 190px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 10); g.restore(); }
function report(g, dw) { g.beginPath(); g.roundRect(60, 80, dw - 120, 840, 10); fillStroke(g, '#f7f2e6', 6); g.fillStyle = '#222'; g.font = 'bold 54px serif'; g.textAlign = 'center'; g.fillText('LAPORAN RESMI', dw / 2, 180);
  g.fillStyle = '#9a9488'; for (let i = 0; i < 11; i++) g.fillRect(120, 250 + i * 52, (dw - 240) * (0.6 + ((i * 37) % 40) / 100), 14); }
function steam(g, dw, ph) { g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 22; for (let i = 0; i < 3; i++) { const x = dw * (0.3 + i * 0.2); g.beginPath(); for (let y = 950; y > 250; y -= 25) { const xx = x + Math.sin(y * 0.02 + ph + i * 2) * 30; if (y === 950) g.moveTo(xx, y); else g.lineTo(xx, y); } g.stroke(); } }
const SAIL = ['sailor', 'sailor2', 'sailor', 'sailor2', 'sailor', 'sailor2', 'sailor'];
const family = (f, alpha = 1, tA = 0) => [
  on('briggs', f, 2.0, 0.4, { expr: 'determined', L: 'hip' }, { alpha }),
  f >= T(17.06) ? on('sarah', f, 2.75, 0.3, { expr: 'smile' }, { alpha: alpha * pop(f, 17.06) }) : null,
  f >= T(18.06) ? on('sophia', f, 3.35, 0.55, { expr: 'grin', L: 'wave' }, { s: 0.5, alpha: alpha * pop(f, 18.06) }) : null,
  ...SAIL.map((n, i) => f >= T(19.81) + i * 2 ? on(n, f, 0.55 + i * 0.55, -1.45 - (i % 2) * 0.3, { expr: i % 3 ? 'neutral' : 'smile' }, { s: 0.7, alpha: alpha * pop(f, 19.81 + i * 0.066, 8), seed: i + 3 }) : null)];
const SIDE0 = { pos: [2.5, DY + 1.25, 4.3], look: [2.5, DY + 0.95, 0.3], fov: 38 }, SIDE1 = { pos: [2.4, DY + 2.0, 8.2], look: [2.4, DY + 1.0, -0.6], fov: 42 };
const shots = [
  // 1 ship sailing alone, mid-Atlantic
  { f0: 0, light: 'seaGray', cam: [{ u: 0, pos: [34, 9, 26], look: [0, 6, 0], fov: 42 }, { u: 1, pos: [22, 6, 33], look: [-1, 6, 0], fov: 42 }], world: () => ({ dg: false }) },
  // 2 nobody aboard: empty deck
  { f0: T(4.27), light: 'seaGray', cam: [{ u: 0, pos: [-4.0, DY + 3.3, 1.9], look: [6, DY + 0.7, 0], fov: 46 }, { u: 1, pos: [-3.0, DY + 3.0, 1.6], look: [7, DY + 0.7, 0], fov: 44 }], world: () => ({ dg: false }),
    actors: (lf, f) => { const a = pop(f, 5.0); return [a > 0 ? card('ten' + a, (g, dw) => bigText(g, dw, '10 ORANG\nLENYAP', '#ffffff', 120), 4.5, DY + 0.9, 0.3, 1.15 * a, { asp: 1, fog: false }) : null]; } },
  // 3 the name on the stern
  { f0: T(6.93), light: 'seaGray', cam: [{ u: 0, pos: [-17.5, 2.6, 3.5], look: [-11, 2.0, 0], fov: 34 }, { u: 1, pos: [-15.5, 2.2, 1.5], look: [-11, 1.9, 0], fov: 30 }], world: () => ({ dg: false }) },
  // 4 December 1872: Dei Gratia approaches
  { f0: T(8.38), light: 'seaDay', cam: [{ u: 0, pos: [30, 7, 40], look: [-20, 5, -30], fov: 44 }, { u: 1, pos: [26, 6.5, 36], look: [-18, 5, -25], fov: 42 }],
    actors: (lf, f) => { const a = pop(f, 8.5); return [a > 0 ? card('y' + a, (g, dw) => bigText(g, dw, 'DESEMBER\n1872', '#ffe81a', 130), 2, 12.5, -6, 5 * a, { asp: 1, fog: false }) : null]; } },
  // 5 map: between the Azores and Portugal
  { f0: T(11.5), light: 'cabin', dof: { cinf: 10 }, cam: [{ u: 0, pos: [400, 1.37, 1.45], look: [400, 1.37, 0.55], fov: 40 }, { u: 1, pos: [400.03, 1.38, 1.32], look: [400.03, 1.38, 0.55], fov: 40 }],
    actors: (lf, f) => { const k = q(M.back(ramp(f, T(12.3), T(12.8))), 2); return [card('map' + k, (g, dw) => mapCard(g, dw, k), 400, 1.15, 0.55, 0.2, { asp: 0.62 })]; } },
  // 6 passengers: captain, wife, daughter, seven crew
  { f0: T(14.69), light: 'seaDay', cam: [{ u: 0, ...SIDE0 }, { u: 0.3, ...SIDE0, pos: [2.5, DY + 1.25, 4.1] }, { u: 0.75, ...SIDE1 }, { u: 1, ...SIDE1, pos: [2.4, DY + 2.05, 8.5] }],
    actors: (lf, f) => family(f) },
  // 7 all gone
  { f0: T(21.25), light: 'seaGray', cam: [{ u: 0, ...SIDE1, pos: [2.4, DY + 2.05, 8.5] }, { u: 1, ...SIDE1, pos: [2.4, DY + 2.2, 9.2] }],
    actors: (lf, f) => family(f, q(1 - M.smooth(ramp(lf, 4, 30)), 2)).filter((a) => a && a.alpha > 0.02) },
  // 8 the lifeboat is gone too: empty davit ropes
  { f0: T(22.84), light: 'seaGray', dof: { cinf: 6 }, cam: [{ u: 0, pos: [-1.1, DY + 0.9, 7.0], look: [-1.6, DY + 0.6, 3.2], fov: 42 }, { u: 1, pos: [-1.2, DY + 0.8, 6.3], look: [-1.6, DY + 0.6, 3.2], fov: 40 }] },
  // 9 cargo: 1,700+ barrels of alcohol
  { f0: T(24.89), light: 'cabin', cam: [{ u: 0, pos: [303.6, 1.6, 3.6], look: [299.5, 0.9, -1.5], fov: 44 }, { u: 1, pos: [302.0, 2.3, 3.4], look: [299.0, 0.8, -1.5], fov: 44 }],
    actors: (lf, f) => { const a = pop(f, 25.7); return [a > 0 ? card('t' + a, (g, dw) => bigText(g, dw, '1.700+\nTONG', '#ffe81a', 160), 299.6, 1.7, -0.6, 0.55 * a, { asp: 1 }) : null]; } },
  // 10 food & water for six months
  { f0: T(29.31), light: 'cabin', cam: [{ u: 0, pos: [297.2, 1.3, 2.6], look: [300.5, 1.0, -2.2], fov: 42 }, { u: 1, pos: [297.8, 1.3, 2.2], look: [300.5, 1.0, -2.2], fov: 40 }],
    actors: (lf, f) => { const a = pop(f, 30.6); return [a > 0 ? card('m' + a, (g, dw) => bigText(g, dw, 'CUKUP\n6 BULAN', '#ffffff', 150), 298.9, 1.45, 0.3, 0.42 * a, { asp: 1 }) : null]; } },
  // 11 but careful
  { f0: T(32.32), light: 'cabin', cam: [{ u: 0, pos: [400, 1.7, 2.8], look: [400, 1.0, -0.6], fov: 42 }, { u: 1, pos: [400, 1.6, 2.4], look: [400, 1.0, -0.6], fov: 40 }],
    actors: (lf, f) => { const a = pop(f, 32.4); return [a > 0 ? card('w' + a, (g, dw) => mark(g, dw, '!'), 400, 1.15, -0.4, 0.55 * a, { asp: 1 }) : null]; } },
  // 12 the "still-warm food on the table" story
  { f0: T(33.72), light: 'cabin', dof: { cinf: 5 }, cam: [{ u: 0, pos: [400.3, 1.45, 1.2], look: [400, 0.9, -0.5], fov: 40 }, { u: 1, pos: [400.2, 1.35, 0.8], look: [400, 0.9, -0.5], fov: 38 }],
    actors: (lf, f) => [-0.7, 0, 0.7].map((x, i) => card('st' + (Math.floor(f / 3) % 6) + i, (g, dw) => steam(g, dw, Math.floor(f / 3) * 0.5 + i), 400 + x, 0.9, -0.5, 0.18, { asp: 0.6, alpha: 0.85 })) },
  // 13 not in the official report -> MYTH
  { f0: T(35.9), light: 'cabin', dof: { cinf: 6 }, kicks: [{ f: 10, a: 0.3 }], cam: [{ u: 0, pos: [400.2, 1.35, 0.8], look: [400, 0.9, -0.5], fov: 38 }, { u: 1, pos: [400.2, 1.33, 0.7], look: [400, 0.9, -0.5], fov: 38 }],
    actors: (lf, f) => { const k = clamp(1.6 - ramp(lf, 4, 10) * 0.6, 1, 1.6); return [card('rep', (g, dw) => report(g, dw), 399.55, 0.9, -0.2, 0.36, { asp: 0.72 }), lf > 4 ? card('stamp', (g, dw) => stamp(g, dw), 400.05, 0.95, 0.05, 0.17 * k, { asp: 1.2 }) : null]; } },
  // 14 popularised by a Conan Doyle short story (1884)
  { f0: T(37.93), light: 'cabin', dof: { cinf: 8 }, cam: [{ u: 0, pos: [400.6, 1.3, 1.3], look: [400.4, 1.05, 0], fov: 38 }, { u: 1, pos: [400.5, 1.25, 1.0], look: [400.4, 1.05, 0], fov: 36 }],
    actors: (lf, f) => [card('book', (g, dw) => bookCard(g, dw), 400.4, 0.88, 0, 0.32, { asp: 0.7 })] },
  // 15 theory: captain thought the ship was in danger
  { f0: T(41.87), light: 'seaGold', dof: { cinf: 4 }, cam: [{ u: 0, pos: [-13.6, DY + 1.7, 1.2], look: [-9.7, DY + 1.0, 0], fov: 40 }, { u: 1, pos: [-13.2, DY + 1.6, 1.0], look: [-9.7, DY + 1.0, 0], fov: 38 }],
    actors: (lf, f) => [on('briggs', f, -9.75, 0.0, { expr: f > T(43.8) ? 'scared' : 'worry', sweat: f > T(43.8), L: 'wheel', R: 'wheel', look: [0.8, 0.3] })] },
  // 16 everyone into the lifeboat
  { f0: T(45.7), light: 'seaGold', cam: [{ u: 0, pos: [6, 4.2, 14], look: [-2, 1.5, 4.5], fov: 42 }, { u: 1, pos: [5, 4.0, 13], look: [-2, 1.3, 5], fov: 42 }], world: (lf) => ({ lb: [-2, 4.6 + lf * 0.01, 0.1] }),
    actors: (lf, f) => { const z = 4.6 + lf * 0.01, y = 0.33 + 0.06 * Math.sin(f * 0.09); return [ch('briggs', f, -3.3, y, z, { expr: 'worry' }, { s: 0.55, blob: false }), ch('sarah', f, -2.3, y, z + 0.2, { expr: 'worry' }, { s: 0.55, blob: false }), ch('sophia', f, -1.8, y, z, { expr: 'sad' }, { s: 0.38, blob: false }), ch('sailor', f, -1.0, y, z - 0.2, { expr: 'worry' }, { s: 0.55, blob: false }), ch('sailor2', f, -0.2, y, z, { expr: 'frown' }, { s: 0.55, blob: false })]; } },
  // 17 never found: the lifeboat fades into the fog
  { f0: T(47.82), light: 'seaGray', lightMod: (lf) => ({ fogNear: 5, fogFar: lerp(140, 45, clamp(lf / 70)) }), cam: [{ u: 0, pos: [-4, 9, -6], look: [-3, 0.5, 14], fov: 42 }, { u: 1, pos: [-4, 10, -8], look: [-3, 0.5, 20], fov: 42 }],
    world: (lf) => ({ lb: [-3, 10 + lf * 0.16, 0.25] }),
    actors: (lf, f) => { const z = 10 + lf * 0.16, y = 0.33 + 0.06 * Math.sin(f * 0.09); return [ch('briggs', f, -4.2, y, z, { expr: 'worry' }, { s: 0.55, blob: false }), ch('sarah', f, -3.3, y, z + 0.2, { expr: 'worry' }, { s: 0.55, blob: false }), ch('sailor', f, -2.2, y, z, { expr: 'worry' }, { s: 0.55, blob: false })]; } },
  // 18 if you were the captain, would you leave?
  { f0: T(50.39), light: 'seaGray', dof: { cinf: 4 }, cam: [{ u: 0, pos: [2.6, DY + 1.35, 5.0], look: [2.6, DY + 0.95, 0.3], fov: 40 }, { u: 1, pos: [2.6, DY + 1.25, 3.9], look: [2.6, DY + 0.95, 0.3], fov: 38 }],
    actors: (lf, f) => { const a = pop(f, 51.66); return [on('briggs', f, 2.4, 0.3, { expr: 'skeptic', L: 'chin', look: [0, 0] }), a > 0 ? card('q' + a, (g, dw) => mark(g, dw, '?'), 3.15, DY + 1.25 + bob(f), 0.2, 0.32 * a, { asp: 1 }) : null]; } },
];
const S = build(TOTAL, shots, { world: () => ({ dg: true }) });
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S; export { TOTAL };
