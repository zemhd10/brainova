// Series "Patok yang Pulang" (LOCKED for part 1-2, 2 Des 2026). Single location at origin:
// Kakek Sastro's wooden house (body z<-4.1), kamar belakang annex (x -3.5..-0.5, z -4..-1, brick chunks),
// veranda (x 0..4) with Kakek's chair facing the kebun (+z), kebun singkong (z 3..13), patok lane x=PX,
// Mbah Sum's empty house across the garden (z≈17).
// state: { patokZ, patokY, fresh, moss, tape, annex(0..1 build), demolish(0..1), plate, line, lamps, past, furn }
import { makeKit } from './wkit.js';
export const PX = -2.6;
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(77);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const plankM = (seed, col = '#ffffff') => toon({ map: K.tx(P.planks(seed), 1, 1), color: col });
  const wood = toon({ color: '#6e4a2c' }), woodD = toon({ color: '#4a3020' }), frame = toon({ color: '#e9dcc0' });
  // ground
  flat(60, 60, toon({ map: K.tx(P.grass(12), 15, 15) }), 0, 0, 10);
  const beds = flat(14, 10, toon({ map: K.tx(P.dirt(8), 4, 3) }), 0.5, 0.04, 8.2);
  // far hills + trees
  for (let i = 0; i < 9; i++) { const h = 8 + R() * 8; const m = add(new THREE.ConeGeometry(14 + R() * 8, h, 7), toon({ color: ['#4f7a44', '#5d8a4c', '#466c3e'][i % 3] }), -60 + i * 15, h / 2 - 0.5, 48 + R() * 10, W, { cast: false }); m.rotation.y = R() * 3; }
  for (let i = 0; i < 9; i++) { const side = i % 2 ? 1 : -1, x = side * (8 + R() * 6), z = -6 + i * 3.2, s = 0.9 + R() * 0.5;
    add(new THREE.CylinderGeometry(0.12 * s, 0.18 * s, 3.2 * s, 7), toon({ color: '#6a4a32' }), x, 1.6 * s, z);
    add(new THREE.SphereGeometry(1.5 * s, 12, 9), toon({ color: i % 3 ? '#3f7a36' : '#58944a' }), x, 3.6 * s, z); }
  // ---------- MAIN HOUSE (wood) ----------
  const H = new THREE.Group(); W.add(H);
  const hw = plankM(3, '#c89a6a');
  add(tbox(9, 3.0, 5, 2), hw, 0, 1.5, -6.6, H);                           // body z -9.1..-4.1
  for (const s of [-1, 1]) { const r = add(new THREE.BoxGeometry(10, 0.16, 3.8), toon({ map: K.tx(P.roof(9), 4, 2) }), 0, 3.85, -6.6 + s * 1.6, H); r.rotation.x = s * 0.5; }
  add(new THREE.BoxGeometry(1.0, 2.1, 0.06), woodD, -2.0, 1.05, -4.06, H, { cast: false });   // door into the back room
  add(new THREE.BoxGeometry(1.0, 2.1, 0.06), woodD, 2.6, 1.05, -4.06, H, { cast: false });    // veranda door
  add(new THREE.BoxGeometry(1.1, 0.9, 0.06), frame, 1.1, 1.7, -4.07, H, { cast: false });
  const hwin = add(new THREE.BoxGeometry(0.95, 0.75, 0.06), toon({ color: '#3a2a20', emissive: '#000000' }), 1.1, 1.7, -4.04, H, { cast: false });
  // veranda
  add(tbox(4.2, 0.3, 2.4, 2), plankM(5, '#d8b080'), 2.1, 0.15, -2.95, H);   // floor top 0.3
  add(new THREE.BoxGeometry(4.4, 0.12, 2.8), toon({ map: K.tx(P.roof(9), 2, 1) }), 2.1, 2.75, -2.9, H);
  for (const x of [0.1, 4.1]) add(new THREE.CylinderGeometry(0.07, 0.07, 2.45, 8), wood, x, 1.52, -1.85, H);
  // Kakek's chair (faces +z), seat top y=0.75
  const chair = new THREE.Group(); chair.position.set(2.0, 0.3, -2.75); H.add(chair);
  add(new THREE.BoxGeometry(0.62, 0.06, 0.55), wood, 0, 0.45, 0, chair);
  for (const [x, z] of [[-0.27, -0.23], [0.27, -0.23], [-0.27, 0.23], [0.27, 0.23]]) add(new THREE.BoxGeometry(0.05, 0.45, 0.05), woodD, x, 0.22, z, chair);
  add(new THREE.BoxGeometry(0.62, 0.55, 0.05), wood, 0, 0.75, -0.27, chair);
  // petromaks on the veranda
  const pet = new THREE.Group(); pet.position.set(0.9, 2.05, -2.2); H.add(pet);
  add(new THREE.CylinderGeometry(0.004, 0.004, 0.6, 4), woodD, 0, 0.35, 0, pet, { cast: false });
  add(new THREE.ConeGeometry(0.13, 0.1, 10), toon({ color: '#c8c8c8' }), 0, 0.02, 0, pet, { cast: false });
  const petGlow = add(new THREE.SphereGeometry(0.075, 10, 8), glow('#fff0b0'), 0, -0.08, 0, pet, { cast: false });
  add(new THREE.CylinderGeometry(0.05, 0.08, 0.14, 10), toon({ color: '#9a9aa2' }), 0, -0.22, 0, pet, { cast: false });
  const petL = new THREE.PointLight('#ffcf80', 5, 14, 1.4); petL.position.set(0.9, 1.9, -2.0); scene.add(petL);
  // ---------- KAMAR BELAKANG (annex, brick chunks) ----------
  const A = new THREE.Group(); W.add(A);
  const brickM = toon({ map: K.tx(K.bricks('#a65a42', 6), 1, 1) });
  const chunks = []; const CH = 2.6, rows = 4;
  const wallChunks = (axis, fixed, from, to, skip) => {   // axis 'x' => wall runs along x at z=fixed
    const n = 4, len = (to - from) / n;
    for (let i = 0; i < n; i++) for (let r = 0; r < rows; r++) {
      if (skip && skip(i, r)) continue;
      const c = from + len * (i + 0.5), y = 0.15 + (CH / rows) * (r + 0.5), h = CH / rows;
      const m = axis === 'x' ? add(tbox(len, h, 0.16, 0.8), brickM, c, y, fixed, A) : add(tbox(0.16, h, len, 0.8), brickM, fixed, y, c, A);
      chunks.push({ m, r, k: (r + R() * 0.6) / (rows + 0.6) });
    } };
  wallChunks('x', -1.0, -3.5, -0.5, (i, r) => i === 2 && (r === 1 || r === 2));  // front wall with window
  wallChunks('z', -3.5, -4.0, -1.0); wallChunks('z', -0.5, -4.0, -1.0);
  const aWin = add(new THREE.BoxGeometry(0.75, 1.3, 0.06), toon({ color: '#2a3048' }), -1.375, 1.45, -1.0, A, { cast: false });
  const aFloor = add(tbox(3.0, 0.15, 3.0, 1.5), plankM(8, '#b88a5a'), -2.0, 0.075, -2.5, A);   // top 0.15
  const aRoof = add(new THREE.BoxGeometry(3.4, 0.12, 3.4), toon({ map: K.tx(P.roof(9), 2, 2) }), -2.0, 2.81, -2.5, A);
  const aCeil = add(new THREE.PlaneGeometry(3.0, 3.0), toon({ color: '#e8dcc4' }), -2.0, 2.72, -2.5, A, { cast: false }); aCeil.rotation.x = Math.PI / 2;
  // furniture
  const F = new THREE.Group(); A.add(F);
  add(new THREE.BoxGeometry(1.05, 0.28, 1.95), wood, -2.85, 0.29, -2.98, F);               // bed frame
  add(new THREE.BoxGeometry(0.98, 0.14, 1.88), toon({ color: '#f2ece0' }), -2.85, 0.5, -2.98, F);   // mattress top 0.57
  add(new THREE.BoxGeometry(0.6, 0.12, 0.32), toon({ color: '#ffffff' }), -2.85, 0.62, -3.7, F);   // pillow
  const blanket = add(new THREE.BoxGeometry(1.0, 0.06, 1.1), toon({ color: '#6a9ac8' }), -2.85, 0.6, -2.45, F);
  add(new THREE.BoxGeometry(0.45, 0.55, 0.4), wood, -0.85, 0.42, -3.65, F);                 // side table
  const tep = add(new THREE.SphereGeometry(0.06, 10, 8), glow('#ffd890'), -0.85, 0.85, -3.65, F, { cast: false });
  add(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 10), toon({ color: '#5a8a6a' }), -0.85, 0.76, -3.65, F, { cast: false });
  const roomL = new THREE.PointLight('#ffc070', 4, 6, 1.4); roomL.position.set(-1.0, 1.0, -3.3); scene.add(roomL);
  add(new THREE.BoxGeometry(0.9, 0.04, 0.6), toon({ color: '#a8463a' }), -1.6, 0.17, -2.2, F, { cast: false }); // rug (2 cm over floor top)
  // brick pile (grows while demolishing) + dirt patch (tanah lapang)
  const pile = []; for (let i = 0; i < 14; i++) { const m = add(new THREE.BoxGeometry(0.42, 0.14, 0.2), brickM, 0.6 + (i % 4) * 0.45 + R() * 0.05, 0.07 + Math.floor(i / 4) * 0.15, 0.6 + R() * 0.15, W); m.rotation.y = R() * 0.3; pile.push(m); }
  const patch = flat(3.2, 3.2, toon({ map: K.tx(P.dirt(21), 2, 2) }), -2.0, 0.04, -2.5);
  // the "garis asli": dashed line across the patch + two stakes
  const line = new THREE.Group(); W.add(line);
  for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(0.22, 0.02, 0.05), toon({ color: '#ffffff' }), -3.6 + i * 0.4, 0.09, -1.6, line, { cast: false });
  for (const x of [-3.8, -0.2]) add(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 6), wood, x, 0.25, -1.6, line);
  // ---------- PATOK ----------
  const pk = new THREE.Group(); W.add(pk);
  const cement = toon({ color: '#cfcac0' }), redM = toon({ color: '#a8605a' });
  add(new THREE.BoxGeometry(0.36, 0.08, 0.36), cement, 0, 0.04, 0, pk);
  add(new THREE.BoxGeometry(0.28, 0.36, 0.28), cement, 0, 0.26, 0, pk);
  add(new THREE.BoxGeometry(0.285, 0.24, 0.285), redM, 0, 0.56, 0, pk);
  const tip = add(new THREE.ConeGeometry(0.2, 0.16, 4), redM, 0, 0.76, 0, pk); tip.rotation.y = Math.PI / 4;
  const decal = (m) => { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; return m; };
  const txtM = decal(K.textMat('TANAH\nSUMIRAH', 256, 256, '#d8d2c4', '#8a1c16', 'bold 50px sans-serif'));
  const mossC = (() => { const [c, g] = api.cv(256, 256), r = P.rng(5); for (let i = 0; i < 70; i++) { const x = 128 + (r() - 0.5) * 200, y = 128 + (r() - 0.5) * 120; g.fillStyle = ['#4f7a34', '#6a9a44', '#3e6a2c', '#7aa64e'][i % 4]; g.beginPath(); g.ellipse(x, y, 14 + r() * 26, 10 + r() * 18, r() * 3, 0, 7); g.fill(); } return c; })();
  const mossM = decal(toon({ map: K.tx(mossC, 1, 1), transparent: true, alphaTest: 0.3 }));
  const texts = [], mosses = [];
  for (const [rx, ry] of [[0, 0], [0, Math.PI / 2]]) {   // faces +z and +x
    const t = add(new THREE.PlaneGeometry(0.25, 0.25), txtM, 0, 0.26, 0, pk, { cast: false }); t.rotation.y = ry; t.translateZ(0.142); texts.push(t);
    const m = add(new THREE.PlaneGeometry(0.27, 0.3), mossM, 0, 0.26, 0, pk, { cast: false }); m.rotation.y = ry; m.translateZ(0.146); mosses.push(m); }
  const drips = []; for (let i = 0; i < 4; i++) { const d = add(new THREE.SphereGeometry(0.011, 6, 5), toon({ color: '#d81e1e' }), -0.09 + i * 0.06, 0.45, 0.146, pk, { cast: false }); d.scale.y = 1.8; drips.push(d); }
  const tufts = new THREE.Group(); pk.add(tufts);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const t = add(new THREE.ConeGeometry(0.014, 0.06 + R() * 0.04, 4), toon({ color: i % 2 ? '#4f8f3a' : '#6aa64a' }), Math.cos(a) * 0.22, 0.03, Math.sin(a) * 0.22, tufts, { cast: false }); t.rotation.z = Math.cos(a) * 0.3; t.rotation.x = -Math.sin(a) * 0.3; }
  // plate of boiled cassava + steam
  const plate = new THREE.Group(); plate.position.y = 0.84; pk.add(plate);
  add(new THREE.CylinderGeometry(0.17, 0.13, 0.03, 18), toon({ color: '#f4f4ee' }), 0, 0, 0, plate, { cast: false });
  for (let i = 0; i < 4; i++) { const c = add(new THREE.CapsuleGeometry(0.035, 0.16, 4, 8), toon({ color: '#f2dc8a' }), -0.06 + i * 0.04, 0.045 + (i % 2) * 0.03, (i % 2 ? 0.03 : -0.03), plate, { cast: false }); c.rotation.z = Math.PI / 2; c.rotation.y = (i - 1.5) * 0.25; }
  const steam = []; for (let i = 0; i < 4; i++) steam.push(add(new THREE.SphereGeometry(0.018 + i * 0.006, 8, 6), toon({ color: '#ffffff', transparent: true, opacity: 0.35 }), 0, 0.12, 0, plate, { cast: false }));
  // measuring tape (meteran jahit) from patok toward the wall along -z
  const tape = add(new THREE.BoxGeometry(0.03, 0.006, 1), toon({ color: '#f2d23a' }), PX + 0.2, 0.06, 0, W, { cast: false });
  // ---------- KEBUN SINGKONG ----------
  const stem = toon({ color: '#8a6a4a' }), lf1 = toon({ color: '#3f8a3a' }), lf2 = toon({ color: '#5aa047' });
  for (let row = 0; row < 7; row++) for (let i = 0; i < 11; i++) {
    const x = -5.6 + i * 1.15 + (row % 2) * 0.4, z = 3.8 + row * 1.25; if (Math.abs(x - PX) < 0.75) continue;
    const s = 0.8 + R() * 0.45;
    add(new THREE.CylinderGeometry(0.02, 0.03, 1.3 * s, 5), stem, x, 0.65 * s, z);
    for (let k = 0; k < 3; k++) { const a = k * 2.1 + R(); const l = add(new THREE.SphereGeometry(0.28 * s, 7, 5), k % 2 ? lf1 : lf2, x + Math.cos(a) * 0.2 * s, 1.3 * s + k * 0.06, z + Math.sin(a) * 0.2 * s); l.scale.y = 0.35; }
  }
  // bamboo fence at the garden end
  for (let i = 0; i < 30; i++) add(new THREE.CylinderGeometry(0.035, 0.035, 1.1, 5), toon({ color: '#c8b06a' }), -7.5 + i * 0.5, 0.55, 13.8);
  for (const y of [0.4, 0.85]) { const r = add(new THREE.CylinderGeometry(0.025, 0.025, 15, 5), toon({ color: '#b89a58' }), 0, y, 13.8); r.rotation.z = Math.PI / 2; }
  // ---------- MBAH SUM'S EMPTY HOUSE (faces -z) ----------
  const MS = new THREE.Group(); MS.position.set(-2.0, 0, 18.5); W.add(MS);
  add(tbox(6, 2.7, 4, 2), plankM(14, '#9a7a5a'), 0, 1.35, 0, MS);
  for (const s of [-1, 1]) { const r = add(new THREE.BoxGeometry(6.8, 0.14, 2.9), toon({ map: K.tx(P.roof(9), 3, 1), color: '#b89a8a' }), 0, 3.15, s * 1.15, MS); r.rotation.x = -s * 0.5; }
  add(new THREE.BoxGeometry(0.95, 2.0, 0.06), woodD, 0.9, 1.0, -2.03, MS, { cast: false });
  for (const x of [-1.6]) { add(new THREE.BoxGeometry(1.0, 0.85, 0.06), frame, x, 1.55, -2.04, MS, { cast: false }); add(new THREE.BoxGeometry(0.86, 0.7, 0.06), toon({ color: '#1e1a20' }), x, 1.55, -2.06, MS, { cast: false }); }
  add(tbox(6.4, 0.25, 1.4, 2), plankM(15, '#a8865e'), 0, 0.125, -2.7, MS);
  return {
    state(S, f) {
      const past = !!S.past;
      pk.position.set(PX, S.patokY ?? 0, S.patokZ ?? 2.0);
      const fresh = !!S.fresh; redM.color.set(fresh ? '#d81e1e' : '#a8605a');
      drips.forEach((d, i) => { d.visible = fresh && !S.plate; const ph = ((f / 90) + i * 0.27) % 1; d.position.y = 0.45 - ph * 0.12; });
      mosses.forEach((m) => (m.visible = S.moss ?? true)); texts.forEach((t) => (t.visible = !(S.moss ?? true)));
      tufts.visible = (S.patokY ?? 0) < 0.03;
      plate.visible = !!S.plate; steam.forEach((m, i) => { const ph = ((f / 50) + i / 4) % 1; m.position.y = 0.08 + ph * 0.22; m.position.x = Math.sin(ph * 5 + i) * 0.025; m.material.opacity = 0.35 * (1 - ph); });
      tape.visible = (S.tape || 0) > 0.01; if (tape.visible) { tape.scale.z = S.tape; tape.position.z = (S.patokZ ?? 2.0) - S.tape / 2; }
      const build = past ? (S.annex ?? 0) : 1, dem = S.demolish || 0;
      chunks.forEach((c) => { c.m.visible = build > c.k && !(dem > 0 && c.k > 1 - dem); });
      aWin.visible = build >= 0.99 && dem < 0.5; aRoof.visible = aCeil.visible = build >= 0.99 && dem < 0.15;
      aFloor.visible = build > 0.05 && dem < 0.95; F.visible = !past && dem < 0.3 && (S.furn ?? true);
      patch.visible = (past && build < 0.05) || dem >= 0.95; line.visible = !!S.line;
      pile.forEach((m, i) => (m.visible = !past && dem > 0.05 + i * 0.06));
      chair.visible = !past;
      const lamps = S.lamps ?? 0; petGlow.visible = lamps > 0.01; petL.intensity = 5 * lamps; tep.visible = lamps > 0.01 && F.visible; roomL.intensity = 4 * lamps * (F.visible ? 1 : 0);
      hwin.material.emissive.set(lamps > 0.01 ? '#5a3a10' : '#000000');
      beds.visible = true;
    },
  };
}
