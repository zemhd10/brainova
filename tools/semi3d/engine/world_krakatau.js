// Fakta "Dentuman Krakatau" (Brainova × Arka, tayang 23 Des 2026). Membungkus world_tambora.js (markas, pantai malam, gunung api VL, dll.) + 2 zona baru:
//  PL (1380,0,0)  PULAU KECIL DI SAMUDRA HINDIA (ilustratif) siang: laut biru (waterMat, y=0), pulau pasir-karang bundar r 6 (puncak y 0.08) di z≈+3,
//                 pohon kelapa, batu karang, dermaga kayu dari pulau ke arah -z (timur): papan y=0.6, x -0.7..0.7, z -2..-13. Ujung dermaga di z≈-12.
//                 state wave {z, r: [..], a} = cincin gelombang suara kuning (bidang tegak menghadap +z, berpusat di (0, 0, z)); a = opasitas.
//                 Default z=-260 (cakrawala). Untuk loop, z bergerak melewati pulau.
//  SH (1440,0,0)  LAUT KELABU 1883: laut abu (waterMat), kapal layar-uap generik (lambung hitam garis merah, rumah geladak putih, satu cerobong,
//                 dua tiang dengan layar tergulung) panjang ±12 m, haluan ke +x, geladak y≈1.6; kolom abu gelap jauh di cakrawala (-z).
//                 state ship {x, bob, ry} (bob = fase goyang pelan), ash 0..1 (abu jatuh tipis). DECK = tinggi geladak (lokal).
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseTambora, MK, LB, GP, RF, PT, DS, VL, JN } from './world_tambora.js';
import { makeKit } from './wkit.js';
export const PL = [1380, 0, 0], SH = [1440, 0, 0];
export const DECK = 1.6;
export { MK, LB, GP, RF, PT, DS, VL, JN };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv, waterMat } = api; const K = makeKit(api);
  const B = baseTambora(api);
  const col = (c) => toon({ color: c });
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const lights = { pulau: [], kapal: [] };
  const L = (zone, par, c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); par.add(l); lights[zone].push([l, i]); return l; };
  // ======================= PULAU =======================
  const Pq = new THREE.Group(); Pq.position.set(...PL); scene.add(Pq);
  const sea = add(new THREE.PlaneGeometry(700, 700), waterMat, 0, 0, -200, Pq, { cast: false }); sea.rotation.x = -Math.PI / 2;
  add(new THREE.CylinderGeometry(6, 7.5, 0.6, 40), toon({ map: K.tx(P.dirt(101), 6, 6), color: '#f0e0b0' }), 0, -0.22, 3, Pq); // top y 0.08
  add(new THREE.CylinderGeometry(4.2, 5.5, 0.8, 32), toon({ map: K.tx(P.grass(102), 4, 4), color: '#a8c878' }), -0.5, -0.12, 5, Pq); // top y 0.28
  for (const [x, z, s] of [[4.6, 0.4, 0.5], [-4.8, 1.2, 0.6], [5.2, 4.5, 0.7], [-3, -2.4, 0.4]]) { const r = add(new THREE.DodecahedronGeometry(s, 0), col('#8a8478'), x, 0.1, z, Pq); r.scale.y = 0.6; }
  const palm = (x, z, h, lean) => { const g = new THREE.Group(); g.position.set(x, 0.1, z); g.rotation.z = lean; Pq.add(g);
    for (let i = 0; i < 6; i++) add(new THREE.CylinderGeometry(0.13 - i * 0.008, 0.15 - i * 0.008, h / 6, 8), col(i % 2 ? '#8a6a44' : '#7a5a38'), 0, h / 12 + i * h / 6, 0, g);
    for (let k = 0; k < 7; k++) { const lf = add(new THREE.BoxGeometry(2.0, 0.05, 0.45), col(k % 2 ? '#3f8a3a' : '#2f7a34'), Math.cos(k * 0.9) * 0.85, h - 0.15, Math.sin(k * 0.9) * 0.85, g); lf.rotation.y = -k * 0.9; lf.rotation.z = -0.35; }
    for (let k = 0; k < 3; k++) add(new THREE.SphereGeometry(0.12, 8, 6), col('#6a5a2a'), Math.cos(k * 2) * 0.15, h - 0.3, Math.sin(k * 2) * 0.15, g); };
  palm(-2.4, 3.5, 4.2, 0.1); palm(2.8, 4.8, 3.6, -0.15); palm(-4.2, 5.6, 3.9, 0.18); palm(1.2, 7.0, 4.4, 0.05);
  // small hut (generic colonial-era post)
  wb(2.2, 1.6, 1.8, -1.4, 0.95, 6.8, toon({ map: K.tx(P.planks(103, 1), 2, 1), color: '#e8dcc0' }), Pq);
  const hr = new THREE.Mesh(new THREE.ConeGeometry(1.75, 0.9, 4, 1), col('#8a5a3a')); hr.rotation.y = Math.PI / 4; hr.scale.set(1, 1, 0.85); hr.position.set(-1.4, 2.2, 6.8); hr.castShadow = true; Pq.add(hr);
  // jetty toward -z (east)
  const plank = toon({ map: K.tx(P.planks(104), 1, 6), color: '#b8925e' });
  wb(1.4, 0.08, 11, 0, 0.6, -7.5, plank, Pq); for (let z = -2.5; z >= -12.5; z -= 2) for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 8), col('#6a4a2e'), s * 0.62, 0.0, z, Pq);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.06, 0.06, 11), col('#7a5a38'), s * 0.68, 1.05, -7.5, Pq);
  for (let z = -2.5; z >= -12.5; z -= 2) for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.06, 0.5, 0.06), col('#7a5a38'), s * 0.68, 0.84, z, Pq);
  wb(1.4, 0.6, 0.5, 0, 0.3, -1.95, col('#b8925e'), Pq); // step from beach
  // distant islets
  for (const [x, z, r] of [[-120, -260, 14], [150, -300, 10]]) add(new THREE.SphereGeometry(r, 14, 8), col('#6a9a7a'), x, -r * 0.7, z, Pq);
  // yellow sound-wave rings: vertical rings facing +z
  const ringM = [0, 1, 2, 3].map(() => new THREE.MeshBasicMaterial({ color: '#ffe24a', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  const rings = ringM.map((m) => { const r = add(new THREE.RingGeometry(0.962, 1, 160), m, 0, 0, -260, Pq, { cast: false, recv: false }); r.userData.ndSkip = true; r.renderOrder = 3; return r; });
  L('pulau', Pq, '#fff4dc', 0.6, 20, 0, 4, 0);
  // ======================= KAPAL =======================
  const Sq = new THREE.Group(); Sq.position.set(...SH); scene.add(Sq);
  const sea2 = add(new THREE.PlaneGeometry(700, 700), waterMat, 0, 0, -200, Sq, { cast: false }); sea2.rotation.x = -Math.PI / 2;
  const ship = new THREE.Group(); Sq.add(ship);
  const hullM = col('#22242c'), redM = col('#a8322a'), deckM = toon({ map: K.tx(P.planks(105), 6, 1), color: '#c8a070' });
  wb(10, 1.5, 2.6, 0, 0.75, 0, hullM, ship); wb(10.05, 0.3, 2.65, 0, 0.12, 0, redM, ship);
  const bow = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 1.32, 2.4, 3, 1), hullM); bow.rotation.z = -Math.PI / 2; bow.rotation.x = Math.PI / 6; bow.scale.set(1, 1, 1.0); bow.position.set(6.15, 0.75, 0); bow.castShadow = true; ship.add(bow);
  // bow wedge as extruded triangle for a cleaner shape
  bow.visible = false;
  const tri = new THREE.Shape(); tri.moveTo(0, -1.3); tri.lineTo(2.4, 0); tri.lineTo(0, 1.3); tri.closePath();
  const bowG = new THREE.ExtrudeGeometry(tri, { depth: 1.5, bevelEnabled: false }); const bowM = new THREE.Mesh(bowG, [hullM, hullM]); bowM.rotation.x = -Math.PI / 2; bowM.position.set(5, 0, 0); bowM.castShadow = true; ship.add(bowM);
  const bowD = new THREE.Mesh(new THREE.ShapeGeometry(tri), deckM); bowD.rotation.x = -Math.PI / 2; bowD.position.set(5, 1.505, 0); ship.add(bowD);
  wb(9.9, 0.05, 2.5, 0, 1.5, 0, deckM, ship);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(10, 0.25, 0.06), col('#f0ece0'), 0, 1.68, s * 1.28, ship);
  wb(2.6, 1.0, 1.6, -0.6, 2.0, 0, col('#f0ece0'), ship); for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(0.3, 0.25, 0.02), col('#2a3a5a'), -1.6 + i * 0.65, 2.1, 0.81, ship);
  add(new THREE.CylinderGeometry(0.38, 0.42, 2.2, 16), col('#1a1a1e'), -0.4, 3.4, 0, ship); add(new THREE.CylinderGeometry(0.43, 0.43, 0.3, 16), col('#d8c8a0'), -0.4, 4.2, 0, ship);
  const mast = (x, h) => { add(new THREE.CylinderGeometry(0.08, 0.1, h, 8), col('#6a4a2e'), x, 1.5 + h / 2, 0, ship);
    for (const [y, w] of [[0.55, 3.2], [0.85, 2.4]]) { add(new THREE.CylinderGeometry(0.05, 0.05, w, 6), col('#6a4a2e'), x, 1.5 + h * y, 0, ship).rotation.x = Math.PI / 2;
      const s = add(new THREE.CylinderGeometry(0.13, 0.13, w * 0.92, 8), col('#e8dcc0'), x, 1.5 + h * y + 0.12, 0, ship); s.rotation.x = Math.PI / 2; } };
  mast(2.6, 6.5); mast(-3.2, 6.0);
  // ash column on the horizon (64 km away)
  const ashM = [col('#4a4448'), col('#5a5458'), col('#3a3438')]; const ashR = P.rng(41);
  for (let i = 0; i < 26; i++) { const y = ashR() * 90, r = 14 + y * 0.35 + ashR() * 8; add(new THREE.SphereGeometry(r, 12, 9), ashM[i % 3], -170 + (ashR() - 0.5) * 30 + y * 0.3, y, -420 + (ashR() - 0.5) * 30, Sq, { cast: false }); }
  // falling ash flakes (instanced, thin, far from lens)
  const flakeG = new THREE.PlaneGeometry(0.05, 0.05); const flakes = new THREE.InstancedMesh(flakeG, new THREE.MeshBasicMaterial({ color: '#5a5458', transparent: true, opacity: 0.7, side: THREE.DoubleSide }), 260);
  flakes.userData.ndSkip = true; Sq.add(flakes); const fl = []; const fr = P.rng(43); for (let i = 0; i < 260; i++) fl.push([(fr() - 0.5) * 30, fr() * 12, -6 - fr() * 20, fr()]);
  const dm = new THREE.Object3D();
  L('kapal', Sq, '#e8e0d0', 0.5, 25, 0, 6, 6);
  return { ...B,
    state(S, f) {
      const z = S.zone || 'markas';
      B.state(S, f);
      Pq.visible = z === 'pulau'; Sq.visible = z === 'kapal';
      for (const n of ['pulau', 'kapal']) for (const [l, i] of lights[n]) { const on = n === z; l.visible = on; l.intensity = on ? i : 0; }
      if (Pq.visible) { const w = S.wave || { r: [], a: 0 };
        rings.forEach((r, i) => { const rr = w.r[i]; const on = rr !== undefined && rr > 0.5 && (w.a ?? 1) > 0; r.visible = on; if (!on) return;
          r.position.set(0, w.y ?? 0, w.z ?? -260); r.scale.set(rr, rr, 1); ringM[i].opacity = (w.a ?? 1) * (w.fade ? w.fade[i] : 1); }); }
      if (Sq.visible) { const s = S.ship || { x: 0, bob: 0 }; ship.position.set(s.x, 0.05 + Math.sin(s.bob * Math.PI * 2) * 0.06, 0); ship.rotation.y = s.ry ?? 0; 
        const a = S.ash ?? 0; flakes.visible = a > 0; if (a > 0) { for (let i = 0; i < fl.length; i++) { const p = fl[i]; const y = ((p[1] - f * 0.012 * (0.6 + p[3])) % 12 + 12) % 12; dm.position.set(p[0] + Math.sin(f * 0.02 + i) * 0.3, y, p[2]); dm.rotation.set(f * 0.01 + i, i, 0); dm.updateMatrix(); flakes.setMatrixAt(i, dm.matrix); } flakes.instanceMatrix.needsUpdate = true; } }
    } };
}
