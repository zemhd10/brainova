// Series "Pinjaman Laut" (LOCKED for part 1-2, 7 Des 2026). Kapal feri malam at origin, bow +x, deck top DY=4.0.
// Open aft deck x -21..-2 (orange benches at z=BZ facing +z, rows at x = BENCH_X), superstructure x -2..16 (z ±4.5),
// covered starboard walkway z 4.5..6.3 with orange life rings + wet floor, funnel+horn at (6, DY+5.5..9, 0),
// white railings at z=±6.3 and stern x=-21. Pier (dock) on the starboard side z 7.5..20, top PY=2.0, gangway at x≈-6.
// state: { dock, horn 0..1 (rings), wet, shoreNear 0..1, sepia }
import { makeKit } from './wkit.js';
export const DY = 4.0, PY = 2.0, BZ = 3.0, BENCH_X = [-16, -12, -8, -4.5];
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, waterMat, waterU, flatNd, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(44);
  waterU.scale.value.set(0.25, 0.1);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), waterMat); sea.rotation.x = -Math.PI / 2; sea.userData.nd = flatNd; sea.receiveShadow = false; scene.add(sea);
  const white = toon({ color: '#e8ecf0' }), steel = toon({ color: '#5a6a7a' }), blue = toon({ color: '#1e3a6a' }), orange = toon({ color: '#f07a1e' }), rust = toon({ color: '#c8ccd0' });
  // hull
  add(new THREE.BoxGeometry(42, 4.6, 12.8), white, 0, 1.7, 0, W);
  add(new THREE.BoxGeometry(42.1, 1.4, 12.9), blue, 0, 0.2, 0, W, { cast: false });
  const bow = add(new THREE.CylinderGeometry(6.4, 6.4, 4.6, 3, 1), white, 21, 1.7, 0, W); bow.rotation.y = Math.PI; bow.scale.set(0.9, 1, 1);
  add(new THREE.BoxGeometry(1.2, 0.5, 13.2), blue, -20.6, DY - 0.6, 0, W, { cast: false });
  // deck floor (painted steel plates)
  const deckC = (() => { const [c, g] = cv(256, 256), r = P.rng(3); g.fillStyle = '#6a7a86'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.06})`; g.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); }
    g.strokeStyle = 'rgba(30,40,50,.5)'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.moveTo(0, i * 64); g.lineTo(256, i * 64); g.stroke(); } return c; })();
  const deck = add(new THREE.PlaneGeometry(42, 12.6), toon({ map: K.tx(deckC, 14, 4) }), 0, DY + 0.01, 0, W, { cast: false }); deck.rotation.x = -Math.PI / 2;
  const wetM = toon({ color: '#3e4e5c' }); const wet = add(new THREE.PlaneGeometry(9, 1.5), wetM, 5, DY + 0.05, 5.4, W, { cast: false }); wet.rotation.x = -Math.PI / 2;
  const yline = add(new THREE.PlaneGeometry(19, 0.12), toon({ color: '#e8c840' }), -11.5, DY + 0.05, 5.6, W, { cast: false }); yline.rotation.x = -Math.PI / 2;
  // railings
  const railM = toon({ color: '#eef0f2' });
  const railRun = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 1.2), a = Math.atan2(z1 - z0, x1 - x0);
    for (let i = 0; i <= n; i++) { const t = i / n; add(new THREE.BoxGeometry(0.06, 1.1, 0.06), railM, x0 + (x1 - x0) * t, DY + 0.55, z0 + (z1 - z0) * t, W); }
    for (const h of [0.45, 1.08]) { const r = add(new THREE.CylinderGeometry(0.035, 0.035, L, 6), railM, (x0 + x1) / 2, DY + h, (z0 + z1) / 2, W); r.rotation.z = Math.PI / 2; r.rotation.y = -a; } };
  railRun(-21, 6.3, -7.0, 6.3); railRun(-5.0, 6.3, 20, 6.3); railRun(-21, -6.3, 20, -6.3); railRun(-21, -6.3, -21, 6.3);
  // rust spots on rails
  for (let i = 0; i < 30; i++) add(new THREE.SphereGeometry(0.04, 5, 4), toon({ color: '#a8603a' }), -20 + R() * 40, DY + 1.08, (R() < 0.5 ? -1 : 1) * 6.3, W, { cast: false });
  // superstructure
  const winC = (() => { const [c, g] = cv(512, 128); g.fillStyle = '#e8ecf0'; g.fillRect(0, 0, 512, 128); for (let i = 0; i < 8; i++) { g.fillStyle = '#ffeec8'; g.fillRect(i * 64 + 10, 34, 44, 40); g.strokeStyle = '#3a4a5a'; g.lineWidth = 4; g.strokeRect(i * 64 + 10, 34, 44, 40); } g.fillStyle = '#1e3a6a'; g.fillRect(0, 108, 512, 12); return c; })();
  const supM = toon({ map: K.tx(winC, 3, 1), emissive: '#20201a' });
  add(new THREE.BoxGeometry(18, 3.0, 9), [supM, supM, white, white, supM, supM], 7, DY + 1.5, 0, W);
  add(new THREE.BoxGeometry(10, 2.4, 7), [supM, supM, white, white, supM, supM], 7, DY + 4.2, 0, W);
  add(new THREE.BoxGeometry(19, 0.15, 12.6), white, 7, DY + 3.05, 0, W);              // roof over walkway (z to ±6.3)
  for (const x of [-1.5, 3, 8, 13, 15.5]) for (const z of [-6.2, 6.2]) add(new THREE.BoxGeometry(0.1, 3.0, 0.1), railM, x, DY + 1.5, z, W);
  // aft door
  add(new THREE.BoxGeometry(0.06, 2.1, 1.1), steel, -2.03, DY + 1.05, 0, W, { cast: false });
  // funnel + horn
  const fun = add(new THREE.CylinderGeometry(0.95, 1.1, 3.6, 16), toon({ color: '#e8ecf0' }), 8, DY + 7.2, 0, W);
  add(new THREE.CylinderGeometry(0.97, 0.97, 0.6, 16), orange, 8, DY + 8.2, 0, W);
  add(new THREE.CylinderGeometry(0.98, 0.98, 0.25, 16), blue, 8, DY + 7.7, 0, W);
  for (const z of [-0.25, 0.25]) { const h = add(new THREE.ConeGeometry(0.22, 0.7, 10, 1, true), toon({ color: '#c8a040', side: THREE.DoubleSide }), 7.0, DY + 7.6, z, W); h.rotation.z = Math.PI / 2; }
  const steam = []; for (let i = 0; i < 5; i++) { const m = add(new THREE.SphereGeometry(0.5 + i * 0.15, 10, 8), toon({ color: '#c8d0dc', transparent: true, opacity: 0.4 }), 8, DY + 9.5 + i, 0, W, { cast: false }); m.userData.ndSkip = true; steam.push(m); }
  // lifeboats (orange)
  for (const z of [-4.2, 4.2]) { const b = add(new THREE.CapsuleGeometry(0.7, 3.2, 6, 12), orange, 4.5, DY + 3.9, z, W); b.rotation.z = Math.PI / 2; b.scale.set(1, 1, 0.8); }
  // life rings on the walkway wall (z=4.5 facing +z) + one on the aft wall
  const ringM = orange, bandM = toon({ color: '#f4f4f4' });
  const lifeRing = (x, y, z, ry = 0) => { const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; W.add(G); add(new THREE.TorusGeometry(0.32, 0.09, 8, 20), ringM, 0, 0, 0, G);
    for (let k = 0; k < 4; k++) { const b = add(new THREE.TorusGeometry(0.32, 0.095, 8, 3, 0.25), bandM, 0, 0, 0, G, { cast: false }); b.rotation.z = k * Math.PI / 2; } };
  for (const x of [0.5, 4.5, 9.5, 14]) lifeRing(x, DY + 1.6, 4.58);
  lifeRing(-2.08, DY + 1.6, 2.4, -Math.PI / 2); lifeRing(-2.08, DY + 1.6, -2.4, -Math.PI / 2);
  // benches (orange plastic seats) facing +z
  const benches = [];
  const bench = (x, z, ry = 0) => { const G = new THREE.Group(); G.position.set(x, DY, z); G.rotation.y = ry; W.add(G);
    for (let i = 0; i < 5; i++) { add(new THREE.BoxGeometry(0.48, 0.07, 0.44), orange, -1.0 + i * 0.5, 0.45, 0, G); const b = add(new THREE.BoxGeometry(0.46, 0.45, 0.06), orange, -1.0 + i * 0.5, 0.72, -0.24, G); b.rotation.x = -0.12; }
    add(new THREE.BoxGeometry(2.5, 0.06, 0.08), steel, 0, 0.38, 0, G); for (const x2 of [-1.1, 1.1]) add(new THREE.BoxGeometry(0.06, 0.4, 0.06), steel, x2, 0.2, 0, G); benches.push(G); return G; };
  BENCH_X.forEach((x) => bench(x, BZ)); BENCH_X.forEach((x) => bench(x, -BZ, Math.PI));
  // deck lamps (pale white)
  const lampHead = (x, y, z) => add(new THREE.BoxGeometry(0.5, 0.08, 0.2), glow('#f4f8ff'), x, y, z, W, { cast: false });
  for (const x of [-1, 4, 9, 14]) lampHead(x, DY + 2.95, 5.4);
  for (const [x, z] of [[-20.6, 6.0], [-20.6, -6.0], [-10, 6.1], [-10, -6.1]]) { add(new THREE.CylinderGeometry(0.04, 0.05, 2.6, 6), steel, x, DY + 1.3, z, W); lampHead(x, DY + 2.6, z); }
  const L1 = new THREE.PointLight('#e8f0ff', 9, 14, 1.3); L1.position.set(-10, DY + 3.0, 2.5); scene.add(L1);
  const L2 = new THREE.PointLight('#e8f0ff', 6, 9, 1.4); L2.position.set(6, DY + 2.6, 5.4); scene.add(L2);
  const L3 = new THREE.PointLight('#e8f0ff', 6, 12, 1.4); L3.position.set(-16, DY + 3.0, 0); scene.add(L3);
  // distant shore lights
  const shore = new THREE.Group(); W.add(shore);
  const sm = new THREE.MeshBasicMaterial({ color: '#ffd890', fog: false });
  for (let i = 0; i < 40; i++) { const m = add(new THREE.SphereGeometry(0.9, 6, 5), sm, -200 + i * 10 + R() * 5, 1.5 + R() * 3, 320 + R() * 20, shore, { cast: false }); m.userData.ndSkip = true; }
  for (let i = 0; i < 6; i++) { const h = 20 + R() * 20; add(new THREE.ConeGeometry(60 + R() * 30, h, 7), new THREE.MeshBasicMaterial({ color: '#0a1020', fog: false }), -240 + i * 100, h / 2 - 2, 380, shore, { cast: false }).userData.ndSkip = true; }
  // ---------- PIER (Part 2) ----------
  const D = new THREE.Group(); W.add(D);
  const conc = toon({ map: K.tx(P.stone(4, 30, 5, 55), 6, 2) });
  add(new THREE.BoxGeometry(60, PY + 1, 12), conc, -6, (PY - 1) / 2, 13.5, D);
  const yel = toon({ color: '#e8c030' }); add(new THREE.BoxGeometry(60, 0.03, 0.25), yel, -6, PY + 0.045, 7.9, D, { cast: false });
  for (const x of [-22, -14, -2, 8]) { add(new THREE.CylinderGeometry(0.22, 0.28, 0.5, 10), toon({ color: '#2a2e36' }), x, PY + 0.25, 8.3, D); add(new THREE.SphereGeometry(0.26, 10, 6), toon({ color: '#2a2e36' }), x, PY + 0.55, 8.3, D); }
  const sod = []; for (const x of [-20, -10, 2]) { add(new THREE.CylinderGeometry(0.08, 0.1, 6, 8), steel, x, PY + 3, 12.5, D); add(new THREE.BoxGeometry(0.9, 0.15, 0.4), glow('#ffb850'), x, PY + 5.95, 12.1, D, { cast: false });
    const l = new THREE.PointLight('#ffb050', 0, 16, 1.3); l.position.set(x, PY + 5.5, 11.5); scene.add(l); sod.push(l); }
  // terminal building
  add(tbox(20, 6, 6, 2), toon({ color: '#c8b89a' }), -10, PY + 3, 18, D); add(new THREE.BoxGeometry(14, 1.2, 0.1), K.textMat('PELABUHAN', 1024, 96, '#1e3a6a', '#ffffff', 'bold 72px sans-serif'), -10, PY + 5, 14.95, D, { cast: false });
  // gangway stairs from deck (x=-6, z=6.3) to pier (z≈9.6)
  const gw = new THREE.Group(); D.add(gw);
  const steps = 10; for (let i = 0; i < steps; i++) add(new THREE.BoxGeometry(1.3, 0.06, 0.34), steel, -6, DY - (DY - PY) * (i + 0.5) / steps, 6.4 + 3.2 * (i + 0.5) / steps, gw, { cast: false });
  for (const dx of [-0.65, 0.65]) { const r = add(new THREE.CylinderGeometry(0.03, 0.03, 3.8, 6), railM, -6 + dx, (DY + PY) / 2 + 0.9, 8.0, gw); r.rotation.x = Math.atan2(3.2, DY - PY); }
  // ring card plane for the horn (handled by story as a 2D card)
  return {
    state(S, f) {
      const dk = !!S.dock; D.visible = dk; sod.forEach((l) => (l.intensity = dk ? 10 : 0)); shore.visible = !dk;
      shore.position.z = -(S.shoreNear || 0) * 200;
      wet.visible = S.wet ?? true;
      steam.forEach((m, i) => { const ph = ((f / 120) + i / 5) % 1; m.position.set(8 - ph * 6, DY + 9.3 + ph * 5, 0); m.material.opacity = 0.45 * (1 - ph); m.scale.setScalar(1 + ph * 1.5); });
      L1.intensity = S.dim ? 4 : 9;
    },
  };
}
