// Mary Celeste: open Atlantic, brigantine (origin, bow +x), Dei Gratia, cargo hold (x=300), cabin (x=400), lifeboat.
import { makeKit } from './wkit.js';
export const DECKY = 2.6;
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, waterMat, flatNd } = api; const K = makeKit(api);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), waterMat); sea.rotation.x = -Math.PI / 2; sea.userData.nd = flatNd; sea.receiveShadow = false; scene.add(sea);
  const wood = toon({ map: K.tx(P.planks(5), 1, 1), color: '#c9a27a' }), deckM = toon({ map: K.tx(P.planks(2, 0), 4, 1), color: '#e8cfa8' });
  const hullDark = toon({ color: '#2b2a2e' }), hullBand = toon({ color: '#e8e0cf' }), hullUp = toon({ color: '#5a3a28' });
  const canvasM = new THREE.MeshToonMaterial({ gradientMap: api.grad, color: '#efe6cf', side: THREE.DoubleSide });
  const rope = toon({ color: '#f0e6cc' });
  function ship(col = hullUp, sails = 'partial', name) {
    const S = new THREE.Group();
    const sh = new THREE.Shape(); sh.moveTo(-10, -2.2); sh.lineTo(5, -2.4); sh.quadraticCurveTo(10, -2.0, 12, 0); sh.quadraticCurveTo(10, 2.0, 5, 2.4); sh.lineTo(-10, 2.2); sh.quadraticCurveTo(-11, 0, -10, -2.2);
    const mk = (h, mat, y0, inset = 0) => { const g = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); if (inset) g.scale(1 - inset, 1, 1 - inset); return add(g, mat, 0, 0, 0, S); };
    mk(1.4, [hullDark, hullDark], -1.2); mk(0.35, [hullBand, hullBand], 0.2); mk(2.05, [col, col], 0.55);
    const dk = new THREE.ShapeGeometry(sh); dk.rotateX(-Math.PI / 2); const deck = add(dk, deckM, 0, DECKY + 0.01, 0, S, { cast: false }); deck.scale.set(0.97, 1, 0.94);
    // rail posts
    for (let x = -9; x <= 10; x += 1.5) for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.1, 0.7, 0.1), wood, x, DECKY + 0.35, s * (x > 5 ? 2.3 - (x - 5) * 0.3 : 2.25), S);
    // deck house + hatch
    add(tbox(4, 1.6, 2.6, 1), wood, -6.2, DECKY + 0.8, 0, S); add(new THREE.BoxGeometry(4.3, 0.15, 2.9), hullUp, -6.2, DECKY + 1.65, 0, S);
    for (const z of [-1.31, 1.31]) for (const x of [-7.2, -5.2]) add(new THREE.BoxGeometry(0.5, 0.45, 0.04), glow('#ffe7a8'), x, DECKY + 1.0, z, S, { cast: false });
    const hatch = add(new THREE.BoxGeometry(2.2, 0.45, 1.8), wood, 0.8, DECKY + 0.23, 0, S);
    // masts, yards, sails
    for (const [mx, h] of [[5, 15], [-2.5, 16]]) {
      add(new THREE.CylinderGeometry(0.16, 0.24, h, 10), wood, mx, DECKY + h / 2, 0, S);
      for (const [yy, w] of [[0.38, 7], [0.58, 6], [0.76, 4.6], [0.9, 3.4]]) {
        const yard = add(new THREE.CylinderGeometry(0.08, 0.08, w, 6), wood, mx, DECKY + h * yy, 0, S); yard.rotation.x = Math.PI / 2;
        const set = sails === 'full' || (sails === 'partial' && (yy === 0.58 || (yy === 0.38 && mx > 0)));
        if (set) { const g = new THREE.PlaneGeometry(w * 0.95, h * 0.17, 6, 3); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w; p.setZ(i, 0.6 * (1 - 4 * u * u)); } g.computeVertexNormals();
          const sail = add(g, canvasM, mx + 0.35, DECKY + h * yy - h * 0.09, 0, S); sail.rotation.y = Math.PI / 2; }
        else add(new THREE.CylinderGeometry(0.16, 0.16, w * 0.9, 8), canvasM, mx, DECKY + h * yy - 0.18, 0, S).rotation.x = Math.PI / 2;
      }
    }
    const bs = add(new THREE.CylinderGeometry(0.1, 0.14, 7, 8), wood, 14, DECKY + 1.4, 0, S); bs.rotation.z = Math.PI / 2 - 0.25;
    // jib
    { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([5, DECKY + 13, 0, 17, DECKY + 2.3, 0, 5.4, DECKY + 2.6, 0], 3)); g.computeVertexNormals(); add(g, canvasM, 0, 0, 0, S); }
    // wheel
    const wh = new THREE.Group(); wh.position.set(-9.2, DECKY + 1.2, 0); S.add(wh);
    add(new THREE.TorusGeometry(0.45, 0.05, 6, 20), wood, 0, 0, 0, wh).rotation.y = Math.PI / 2;
    for (let i = 0; i < 4; i++) { const sp = add(new THREE.CylinderGeometry(0.03, 0.03, 1.15, 5), wood, 0, 0, 0, wh); sp.rotation.x = i * Math.PI / 4; }
    add(new THREE.BoxGeometry(0.25, 1.2, 0.25), wood, -9.35, DECKY + 0.6, 0, S);
    if (name) { const nm = add(new THREE.PlaneGeometry(2.6, 0.45), K.textMat(name, 640, 110, '#5a3a28', '#f3e2b0', 'bold 80px serif'), -10.98, 1.9, 0, S, { cast: false }); nm.rotation.y = -Math.PI / 2; }
    return S;
  }
  const MC = ship(hullUp, 'partial', 'MARY CELESTE'); scene.add(MC);
  // empty davits + hanging ropes (starboard, z=+)
  const davit = new THREE.Group(); MC.add(davit);
  for (const x of [-4.2, -1.6]) { add(new THREE.CylinderGeometry(0.06, 0.06, 1.8, 6), toon({ color: '#3a3a3e' }), x, DECKY + 0.9, 2.45, davit); const arm = add(new THREE.CylinderGeometry(0.05, 0.05, 1.0, 6), toon({ color: '#3a3a3e' }), x, DECKY + 1.8, 2.85, davit); arm.rotation.x = Math.PI / 2;
    const r = add(new THREE.CylinderGeometry(0.055, 0.055, 2.4, 6), rope, x, DECKY + 0.6, 3.3, davit, { cast: false }); r.userData.swing = true; }
  const DG = ship(toon({ color: '#3a4a5a' }), 'full', 'DEI GRATIA'); DG.position.set(-55, 0, -70); DG.rotation.y = 0.5; scene.add(DG);
  // lifeboat (separate, drifting)
  const LB = new THREE.Group(); scene.add(LB);
  { const sh = new THREE.Shape(); sh.moveTo(-2, 0); sh.quadraticCurveTo(-1.8, 0.8, 0, 0.8); sh.quadraticCurveTo(2.2, 0.8, 2.4, 0); sh.quadraticCurveTo(2.2, -0.8, 0, -0.8); sh.quadraticCurveTo(-1.8, -0.8, -2, 0);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.7, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, -0.25, 0); add(g, [toon({ color: '#e8e0cf' }), toon({ color: '#8a5a3a' })], 0, 0, 0, LB);
    add(new THREE.BoxGeometry(0.2, 0.06, 1.4), wood, 0, 0.38, 0, LB); add(new THREE.BoxGeometry(0.2, 0.06, 1.4), wood, 1.1, 0.38, 0, LB); }
  // fog bank cards (clouds)
  // ---------- HOLD (x=300) ----------
  const H = new THREE.Group(); H.position.set(300, 0.04, 0); scene.add(H);
  const hf = add(new THREE.PlaneGeometry(10, 8), toon({ map: K.tx(P.planks(8), 3, 3), color: '#b08a62' }), 0, 0, 0, H, { cast: false }); hf.rotation.x = -Math.PI / 2;
  add(tbox(10, 3.4, 0.2, 2), wood, 0, 1.7, -3.5, H); add(tbox(0.2, 3.4, 8, 2), wood, -5, 1.7, 0, H); add(tbox(0.2, 3.4, 8, 2), wood, 5, 1.7, 0, H);
  for (let x = -4; x <= 4; x += 2) add(new THREE.BoxGeometry(0.25, 0.3, 8), toon({ color: '#5a3a28' }), x, 3.3, 0, H);
  const barrelM = toon({ map: K.tx(P.planks(12), 3, 1), color: '#c49a6a' }), hoop = toon({ color: '#3a3a3e' });
  const bGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.95, 14); const bulge = bGeo.attributes.position; for (let i = 0; i < bulge.count; i++) { const y = bulge.getY(i), k = 1 + 0.12 * (1 - (y / 0.475) ** 2); bulge.setX(i, bulge.getX(i) * k); bulge.setZ(i, bulge.getZ(i) * k); } bGeo.computeVertexNormals();
  for (let row = 0; row < 4; row++) for (let i = 0; i < 11; i++) for (let lay = 0; lay < 2; lay++) {
    const x = -4.2 + i * 0.82 + (lay % 2) * 0.4, z = -3.0 + row * 0.82, y = 0.48 + lay * 0.82; if (row === 3 && i > 5 && lay === 1) continue;
    const b = add(bGeo, barrelM, x, y, z, H); b.rotation.x = Math.PI / 2; b.rotation.z = Math.PI / 2;
    for (const o of [-0.3, 0.3]) { const hp = add(new THREE.TorusGeometry(0.4, 0.025, 4, 16), hoop, x + o, y, z, H, { cast: false }); hp.rotation.y = Math.PI / 2; }
  }
  const lantern = new THREE.PointLight('#ffcf80', 10, 14, 1.3); lantern.position.set(300, 2.8, 1.5); scene.add(lantern);
  add(new THREE.SphereGeometry(0.12, 8, 6), glow('#ffd890'), 0, 2.9, 1.5, H, { cast: false });
  // ---------- CABIN (x=400) ----------
  const C = new THREE.Group(); C.position.set(400, 0.04, 0); scene.add(C);
  const cf = add(new THREE.PlaneGeometry(8, 8), toon({ map: K.tx(P.planks(4), 3, 3), color: '#a87a52' }), 0, 0, 0, C, { cast: false }); cf.rotation.x = -Math.PI / 2;
  add(tbox(8, 3, 0.2, 2), toon({ map: K.tx(P.planks(6), 2, 1), color: '#9a6a44' }), 0, 1.5, -2.5, C); add(tbox(0.2, 3, 8, 2), wood, -3, 1.5, 0, C); add(tbox(0.2, 3, 8, 2), wood, 3, 1.5, 0, C);
  add(new THREE.CylinderGeometry(0.35, 0.35, 0.06, 20), glow('#bfe0f4'), -1.6, 1.8, -2.38, C, { cast: false }).rotation.x = Math.PI / 2; // porthole
  add(new THREE.CylinderGeometry(0.35, 0.35, 0.06, 20), glow('#bfe0f4'), 1.6, 1.8, -2.38, C, { cast: false }).rotation.x = Math.PI / 2;
  add(new THREE.BoxGeometry(2.4, 0.08, 1.3), toon({ color: '#7a4a2a' }), 0, 0.82, -0.6, C); for (const [x, z] of [[-1.1, -1.15], [1.1, -1.15], [-1.1, -0.05], [1.1, -0.05]]) add(new THREE.BoxGeometry(0.08, 0.8, 0.08), toon({ color: '#5a3a22' }), x, 0.4, z, C);
  add(new THREE.BoxGeometry(2.3, 0.01, 1.2), toon({ color: '#f2ece0' }), 0, 0.865, -0.6, C, { cast: false });
  for (const x of [-0.7, 0, 0.7]) { add(new THREE.CylinderGeometry(0.2, 0.15, 0.04, 16), toon({ color: '#ffffff' }), x, 0.89, -0.5, C); add(new THREE.SphereGeometry(0.1, 10, 6, 0, 6.3, 0, 1.4), toon({ color: '#c8742e' }), x, 0.9, -0.5, C);
    add(new THREE.CylinderGeometry(0.05, 0.04, 0.16, 10), toon({ color: '#d8ecf4', transparent: true, opacity: 0.8 }), x + 0.25, 0.95, -0.8, C); }
  const clamp = new THREE.PointLight('#ffd7a0', 8, 10, 1.3); clamp.position.set(400, 2.4, 0.5); scene.add(clamp);
  return {
    state(S, f) {
      const b = 0.06 * Math.sin(f * 0.06); MC.position.y = b; MC.rotation.x = 0.012 * Math.sin(f * 0.045); MC.rotation.z = 0.008 * Math.sin(f * 0.05);
      davit.children.forEach((c) => { if (c.userData.swing) c.rotation.x = 0.12 * Math.sin(f * 0.07 + c.position.x); });
      DG.visible = S.dg !== false; DG.position.y = 0.05 * Math.sin(f * 0.05 + 1);
      const lb = S.lb; LB.visible = !!lb; if (lb) { LB.position.set(lb[0], 0.1 + 0.06 * Math.sin(f * 0.09), lb[1]); LB.rotation.y = lb[2] || 0; LB.rotation.z = 0.04 * Math.sin(f * 0.08); }
      lantern.intensity = 10 * (1 + 0.06 * Math.sin(f * 0.4));
    },
  };
}
