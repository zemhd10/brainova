// Oxford Electric Bell (Brainova × Arka, tayang 20 Des 2026). Membungkus world_arka.js (markas dll.) + 2 zona baru:
//  RT (780,0,0)  RUANG TAMU malam: lantai kayu x -3..3, z -2.5..3, dinding krem hangat z=-2.5, sofa hijau zaitun di z≈-1.9 (x -2.2..0.2),
//                TV layar datar generik (tanpa logo) di kabinet rendah dinding belakang kanan (x=1.45, menghadap +z), lampu lantai kanan, tanaman, karpet.
//                state tv 0..1 (layar menyala biru; 0 = mati/hitam).
//  OX (840,0,0)  LORONG LAB FISIKA TUA (ilustratif, tanpa logo universitas): lantai kayu, dinding bawah panel kayu + atas plester krem,
//                lemari pajangan kayu di dinding belakang z=-2.2 (x 0.15..1.35, kaca di y 0.95..1.85) berisi bel listrik:
//                dua tumpukan baterai kering (silinder kuning belerang) di atas, dua lonceng kuningan di bawahnya, bola logam kecil di antaranya.
//                Di dalam kaca ada sungkup kaca dua lapis. state ball = posisi bola -1..1 (lonceng kiri..kanan), lamp 0..1 (senter/lampu lemari).
//                BELL = posisi tengah perangkat (koordinat lokal zona).
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const RT = [780, 0, 0], OX = [840, 0, 0];
export const BELL = [0.75, 1.32, -2.2];
export { MK, LB, GP, RF, PT, DS };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const B = baseArka(api);
  const col = (c) => toon({ color: c });
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const lights = { ruang: [], oxford: [] };
  const L = (zone, par, c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); par.add(l); lights[zone].push([l, i]); return l; };
  // ======================= RUANG TAMU =======================
  const R = new THREE.Group(); R.position.set(...RT); scene.add(R);
  flat(6.4, 5.8, toon({ map: K.tx(P.planks(21), 3, 3) }), 0, 0, 0.3, R);
  const cream = toon({ map: K.tx(K.wall('#e8d2a8', '#dcc496', 83, 30), 3, 1) });
  wb(6.4, 3.0, 0.14, 0, 1.5, -2.57, cream, R); wb(0.14, 3.0, 5.8, -3.2, 1.5, 0.3, cream, R); wb(0.14, 3.0, 5.8, 3.2, 1.5, 0.3, cream, R);
  add(new THREE.PlaneGeometry(6.4, 5.8), col('#cbb48a'), 0, 3.0, 0.3, R, { cast: false }).rotation.x = Math.PI / 2;
  // sofa (olive), back against wall
  const sofaM = col('#7a8a4a'), sofaD = col('#66763c');
  const SX = -1.0; wb(2.4, 0.42, 0.85, SX, 0.21, -1.95, sofaD, R); wb(2.4, 0.16, 0.8, SX, 0.5, -1.9, sofaM, R); wb(2.4, 0.6, 0.22, SX, 0.78, -2.3, sofaM, R);
  for (const s of [-1, 1]) wb(0.22, 0.62, 0.9, SX + s * 1.25, 0.31, -1.95, sofaD, R);
  for (const [x, c] of [[-1.7, '#e0a040'], [-0.25, '#d86a4a']]) { const p = add(new THREE.BoxGeometry(0.42, 0.38, 0.14), col(c), x, 0.78, -2.12, R); p.rotation.z = (x < 0 ? 0.15 : -0.12); }
  // picture frames on wall (abstract)
  for (const [x, c] of [[-1.6, '#3a6ab0'], [-0.5, '#2bb3a3']]) { add(new THREE.BoxGeometry(0.6, 0.45, 0.04), col('#5a3a22'), x, 1.75, -2.48, R); add(new THREE.PlaneGeometry(0.5, 0.35), col(c), x, 1.75, -2.455, R, { cast: false }); }
  // TV cabinet + flat TV (left, facing +x)
  const wood = toon({ map: K.tx(P.planks(22), 1, 1) });
  wb(1.4, 0.5, 0.45, 1.45, 0.25, -2.25, wood, R);
  add(new THREE.BoxGeometry(1.2, 0.7, 0.06), col('#1a1c22'), 1.45, 0.95, -2.3, R); add(new THREE.BoxGeometry(0.3, 0.1, 0.2), col('#1a1c22'), 1.45, 0.55, -2.3, R);
  const scr = add(new THREE.PlaneGeometry(1.1, 0.6), new THREE.MeshBasicMaterial({ color: '#0a0b10' }), 1.45, 0.95, -2.265, R, { cast: false, recv: false });
  // floor lamp right + plant
  add(new THREE.CylinderGeometry(0.14, 0.16, 0.03, 16), col('#2a2a30'), 2.7, 0.015, -1.9, R); add(new THREE.CylinderGeometry(0.015, 0.015, 1.5, 8), col('#2a2a30'), 2.7, 0.76, -1.9, R);
  add(new THREE.CylinderGeometry(0.16, 0.24, 0.3, 16, 1, true), toon({ color: '#f4e2b0', side: THREE.DoubleSide }), 2.7, 1.6, -1.9, R);
  add(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff2c0' }), 2.7, 1.55, -1.9, R, { cast: false });
  add(new THREE.CylinderGeometry(0.18, 0.14, 0.36, 12), col('#c8643a'), -2.5, 0.18, -2.0, R); for (let i = 0; i < 6; i++) { const lf = add(new THREE.SphereGeometry(0.18, 10, 8), col('#3f8a44'), -2.5 + Math.cos(i) * 0.12, 0.55 + (i % 3) * 0.14, -2.0 + Math.sin(i) * 0.12, R); lf.scale.set(1, 1.4, 0.6); }
  const rug = flat(2.6, 1.6, col('#b8482e'), 0, 0.03, -0.4, R); rug.material.polygonOffset = true; rug.material.polygonOffsetFactor = -2;
  // low coffee table
  wb(1.0, 0.05, 0.5, -1.0, 0.38, -1.0, wood, R); for (const [x, z] of [[-1.45, -1.2], [-0.55, -1.2], [-1.45, -0.8], [-0.55, -0.8]]) add(new THREE.BoxGeometry(0.05, 0.36, 0.05), col('#5a3a22'), x, 0.18, z, R);
  L('ruang', R, '#ffe2b0', 3, 9, 0, 2.6, 1); L('ruang', R, '#ffd890', 2, 5, 2.6, 1.5, -1.7);
  // ======================= LORONG LAB OXFORD =======================
  const O = new THREE.Group(); O.position.set(...OX); scene.add(O);
  flat(7, 7, toon({ map: K.tx(P.planks(31), 4, 4), color: '#c89a6a' }), 0, 0, 0.8, O);
  const plaster = toon({ map: K.tx(K.wall('#efe4cc', '#e4d6b8', 84, 30), 3, 1) });
  const panel = toon({ map: K.tx(P.planks(32, 1), 4, 1), color: '#8a5a34' });
  wb(7, 1.9, 0.14, 0, 2.05, -2.57, plaster, O); wb(7, 1.1, 0.16, 0, 0.55, -2.56, panel, O);
  wb(0.14, 1.9, 7, -3.5, 2.05, 0.8, plaster, O); wb(0.16, 1.1, 7, -3.49, 0.55, 0.8, panel, O); wb(0.14, 3.0, 7, 3.5, 1.5, 0.8, plaster, O);
  add(new THREE.BoxGeometry(7, 0.06, 0.06), col('#5a3a22'), 0, 1.12, -2.47, O);
  add(new THREE.PlaneGeometry(7, 7), col('#d8ccb0'), 0, 3.0, 0.8, O, { cast: false }).rotation.x = Math.PI / 2;
  // ceiling pendant lamps
  for (const z of [-1.2, 1.6]) { add(new THREE.CylinderGeometry(0.01, 0.01, 0.5, 6), col('#2a2a30'), 0.3, 2.75, z, O); add(new THREE.ConeGeometry(0.22, 0.18, 16, 1, true), toon({ color: '#3a5a3a', side: THREE.DoubleSide }), 0.3, 2.45, z, O);
    add(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff2c0' }), 0.3, 2.38, z, O, { cast: false }); }
  // old framed diagrams on wall (generic) + door left
  for (const [x, c] of [[-1.6, '#e8dcc0'], [2.4, '#e8dcc0']]) { add(new THREE.BoxGeometry(0.7, 0.55, 0.04), col('#4a3020'), x, 1.85, -2.48, O); add(new THREE.PlaneGeometry(0.6, 0.45), col(c), x, 1.85, -2.455, O, { cast: false });
    const ln = add(new THREE.PlaneGeometry(0.4, 0.02), col('#7a5a34'), x, 1.9, -2.45, O, { cast: false }); add(new THREE.PlaneGeometry(0.02, 0.25), col('#7a5a34'), x - 0.1, 1.82, -2.45, O, { cast: false }); }
  add(new THREE.BoxGeometry(0.06, 2.2, 1.0), col('#6a4428'), -3.45, 1.1, -0.6, O);
  // display cabinet (center x = BELL[0])
  const cx = BELL[0], cz = -2.2; const dark = toon({ map: K.tx(P.planks(33, 1), 1, 1), color: '#7a4a2a' });
  wb(1.25, 0.9, 0.62, cx, 0.45, cz, dark, O); wb(1.33, 0.06, 0.68, cx, 0.93, cz, col('#5a3420'), O); wb(1.33, 0.08, 0.68, cx, 1.9, cz, col('#5a3420'), O);
  for (const [dx, dz] of [[-0.63, -0.3], [0.63, -0.3], [-0.63, 0.3], [0.63, 0.3]]) add(new THREE.BoxGeometry(0.05, 0.92, 0.05), col('#5a3420'), cx + dx, 1.41, cz + dz, O);
  add(new THREE.PlaneGeometry(1.2, 0.9), col('#3a2a22'), cx, 1.41, cz - 0.24, O, { cast: false }); // back panel (6 cm di depan dinding, cegah z-fighting)
  // device: wooden base, two dry piles (top) with brass bells beneath, ball between
  const brass = toon({ color: '#d8a838' }), sulfur = toon({ color: '#e8c840' });
  add(new THREE.BoxGeometry(0.5, 0.05, 0.22), col('#6a4428'), cx, 0.985, cz, O);
  for (const s of [-1, 1]) { add(new THREE.CylinderGeometry(0.012, 0.012, 0.25, 8), col('#8a8e96'), cx + s * 0.11, 1.12, cz, O);
    add(new THREE.CylinderGeometry(0.045, 0.045, 0.36, 18), sulfur, cx + s * 0.11, 1.48, cz, O); add(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 18), brass, cx + s * 0.11, 1.3, cz, O); add(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 18), brass, cx + s * 0.11, 1.67, cz, O);
    const bell = add(new THREE.SphereGeometry(0.055, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon({ color: '#e0b040', side: THREE.DoubleSide }), cx + s * 0.11, 1.2, cz, O); bell.scale.set(1, 1.1, 1); }
  const ballM = add(new THREE.SphereGeometry(0.017, 12, 10), toon({ color: '#c8ccd4' }), cx, 1.22, cz, O);
  add(new THREE.CylinderGeometry(0.002, 0.002, 0.2, 4), col('#2a2a30'), cx, 1.33, cz, O);
  // glass: outer case + inner bell jar (two layers), transparent, no ink
  const glassM = new THREE.MeshBasicMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.12, depthWrite: false });
  const g1 = add(new THREE.BoxGeometry(1.2, 0.9, 0.58), glassM, cx, 1.41, cz, O, { cast: false, recv: false }); g1.userData.ndSkip = true;
  const g2 = add(new THREE.CylinderGeometry(0.2, 0.2, 0.75, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#d8f0ff', transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide }), cx, 1.38, cz, O, { cast: false, recv: false }); g2.userData.ndSkip = true;
  const g2t = add(new THREE.SphereGeometry(0.2, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#d8f0ff', transparent: true, opacity: 0.14, depthWrite: false }), cx, 1.755, cz, O, { cast: false, recv: false }); g2t.userData.ndSkip = true;
  g1.renderOrder = 3; g2.renderOrder = 2; g2t.renderOrder = 2; // urutan transparan tetap (tanpa ini kaca berkedip saat kamera bergerak)
  // little label card in front
  const lab = (() => { const [c, g] = cv(256, 96); g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#3a2a22'; g.font = 'bold 30px serif'; g.textAlign = 'center'; g.fillText('Set up in 1840', 128, 58); return c; })();
  add(new THREE.PlaneGeometry(0.22, 0.08), new THREE.MeshBasicMaterial({ map: K.tx(lab) }), cx + 0.3, 1.0, cz + 0.2, O, { cast: false, recv: false }).rotation.x = -0.5;
  const cabL = L('oxford', O, '#fff2c8', 1.2, 2.2, cx, 1.8, cz + 0.1);
  L('oxford', O, '#ffe8c0', 3.2, 10, 0.3, 2.3, 0.5); L('oxford', O, '#ffe8c0', 2.0, 8, 0.3, 2.3, -1.2);
  return { ...B,
    state(S, f) {
      const z = S.zone || 'markas';
      B.state(S, f);
      R.visible = z === 'ruang'; O.visible = z === 'oxford';
      for (const n of ['ruang', 'oxford']) for (const [l, i] of lights[n]) { const on = n === z; l.visible = on; l.intensity = on ? i : 0; }
      if (R.visible) scr.material.color.set((S.tv ?? 0) > 0.5 ? '#4a7ad8' : '#0a0b10');
      if (O.visible) { const b = S.ball ?? 0; ballM.position.x = cx + b * 0.045; cabL.intensity = 1.2 + 1.5 * (S.lamp ?? 0); }
    } };
}
