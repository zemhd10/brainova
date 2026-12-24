// Danau Kakaban (Brainova × Arka, tayang 25 Des 2026). Membungkus world_arka.js (markas dll.) + 1 zona baru (ilustratif, bukan replika):
//  DN (1800,0,0)  DANAU UBUR-UBUR: permukaan air hijau-toska transparan y=0 (renderOrder 3, digambar setelah kartu supaya bagian tubuh
//                 di bawah air ikut tertutup air), dasar danau y=-3.4, tepi danau dikelilingi bakau (akar melengkung di garis air) + hutan di atas
//                 dinding batu kapur (pulau atol terangkat), jembatan papan kayu (dek y=0.5, x 2.3..3.5, z -9..1.6, ujung lebar di z -0.6..1.6).
//                 Ubur-ubur 3D (lonceng setengah bola keemasan berbintik + lengan mulut) melayang di bawah permukaan, berdenyut pelan (periode ≥1,3 dtk).
//                 Arka mengapung di (0,0,0) (kartu y=-0.74 → air setinggi dada) atau berdiri di ujung jembatan (2.9, 0.5, 0.4).
//                 state: touch 0..1 (satu ubur-ubur naik menyentuh tangan kiri Arka), calm (dipakai story), ripple (gelang riak di sekitar Arka).
// Hanya zona aktif yang visible (state.zone).
import { buildWorld as baseArka, MK, LB, GP, RF, PT, DS } from './world_arka.js';
import { makeKit } from './wkit.js';
export const DN = [1800, 0, 0];
export const JETTY = [2.9, 0.5, 0.4];
export { MK, LB, GP, RF, PT, DS };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B = baseArka(api);
  const col = (c) => toon({ color: c });
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const lights = [];
  const Dg = new THREE.Group(); Dg.position.set(...DN); scene.add(Dg);
  // lake bottom + shelf
  const bottomT = (() => { const [c, g] = cv(256, 256), r = P.rng(51); g.fillStyle = '#4a6a3a'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '30,50,30' : '120,140,80'},${0.2 + r() * 0.3})`; g.beginPath(); g.ellipse(r() * 256, r() * 256, 4 + r() * 16, 3 + r() * 10, r() * 3, 0, 7); g.fill(); } return c; })();
  const bot = add(new THREE.CircleGeometry(40, 48), toon({ map: K.tx(bottomT, 10, 10) }), 0, -3.4, 0, Dg, { cast: false }); bot.rotation.x = -Math.PI / 2;
  // water surface (transparent, rippled), drawn after cards
  const wT = (() => { const [c, g] = cv(512, 512), r = P.rng(52); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(255,255,255,${0.3 + r() * 0.4})`; g.fillStyle = `rgba(200,240,230,${0.15 + r() * 0.2})`; const x = r() * 512, y = r() * 512, w = 20 + r() * 60;
      g.beginPath(); g.ellipse(x, y, w, w * 0.18, 0, 0, 7); g.fill(); }
    for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(120,170,160,${0.25 + r() * 0.2})`; g.lineWidth = 2; const x = r() * 512, y = r() * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 15, y - 5, x + 34, y); g.stroke(); } return c; })();
  const wTex = K.tx(wT, 14, 14);
  const waterM = new THREE.MeshBasicMaterial({ map: wTex, color: '#2f9a88', transparent: true, opacity: 0.6, depthWrite: true, fog: true });
  const water = add(new THREE.CircleGeometry(42, 64), waterM, 0, 0, 0, Dg, { cast: false, recv: false }); water.rotation.x = -Math.PI / 2; water.renderOrder = 3;
  // ripple rings around a point (billboard-flat discs), ndSkip
  const ringT = (() => { const [c, g] = cv(256, 256); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 6; g.beginPath(); g.arc(128, 128, 110, 0, 7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(128, 128, 92, 0, 7); g.stroke(); return c; })();
  const rings = []; for (let i = 0; i < 3; i++) { const m = new THREE.MeshBasicMaterial({ map: K.tx(ringT), transparent: true, depthWrite: false, opacity: 0 }); const me = add(new THREE.PlaneGeometry(1, 1), m, 0, 0.012, 0, Dg, { cast: false, recv: false }); me.rotation.x = -Math.PI / 2; me.userData.ndSkip = true; me.renderOrder = 4; rings.push(me); }
  // limestone rim + forest + mangroves around the lake (radius ~26..40), with a gap-free ring
  const lime = toon({ map: K.tx(K.wall('#bdb49a', '#a89e84', 53, 10), 2, 1) });
  const rr = P.rng(54);
  for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2, R = 31 + rr() * 3; const h = 3 + rr() * 4; const m = wb(8, h, 4, Math.cos(a) * R, h / 2 - 0.5, Math.sin(a) * R, lime, Dg); m.rotation.y = -a + Math.PI / 2; }
  const leafC = ['#3f7a33', '#4a8a3a', '#2f6a2e', '#56963f', '#376e30'];
  for (let i = 0; i < 120; i++) { const a = rr() * Math.PI * 2, R = 28 + rr() * 10, r = 1.6 + rr() * 2.2; add(new THREE.SphereGeometry(r, 12, 10), col(leafC[i % 5]), Math.cos(a) * R, 4 + rr() * 4, Math.sin(a) * R, Dg); }
  // mangroves at the waterline: trunks + arched roots + low canopy
  const rootM = col('#6a5038');
  for (let i = 0; i < 70; i++) { const a = i / 70 * Math.PI * 2 + rr() * 0.05, R = 25 + rr() * 1.5; const x = Math.cos(a) * R, z = Math.sin(a) * R;
    add(new THREE.CylinderGeometry(0.12, 0.16, 2.4, 8), rootM, x, 1.1, z, Dg);
    for (let k = 0; k < 4; k++) { const t = new THREE.TorusGeometry(0.55 + rr() * 0.3, 0.05, 6, 12, Math.PI); const m = add(t, rootM, x + (rr() - 0.5) * 0.6, -0.1, z + (rr() - 0.5) * 0.6, Dg); m.rotation.y = rr() * Math.PI; }
    add(new THREE.SphereGeometry(1.5 + rr() * 0.8, 12, 10), col(leafC[(i + 2) % 5]), x * 0.99, 2.6 + rr() * 0.8, z * 0.99, Dg); }
  // wooden boardwalk (jetty) on the right, coming from the forest (+x, -z) out over the water
  const plank = toon({ map: K.tx(P.planks(55), 1, 4) });
  wb(1.2, 0.08, 10.0, 2.9, 0.46, -4.0, plank, Dg); wb(2.4, 0.08, 2.2, 2.9, 0.46, 0.5, plank, Dg);
  for (const [x, z] of [[2.35, -8.5], [3.45, -8.5], [2.35, -6], [3.45, -6], [2.35, -3.5], [3.45, -3.5], [2.35, -1], [3.45, -1], [1.75, 1.5], [4.05, 1.5], [1.75, -0.5], [4.05, -0.5]]) add(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 8), col('#5a4030'), x, -0.38, z, Dg);
  // railing only on the far (+x) side so it never crosses the lens
  for (const z of [-8.5, -6, -3.5, -1, 1.5]) add(new THREE.BoxGeometry(0.06, 0.9, 0.06), col('#6a4a34'), 4.05 - (z < -0.6 ? 0.6 : 0), 0.95, z, Dg);
  wb(0.06, 0.06, 10, 3.45, 1.38, -4.5, col('#7a5a40'), Dg);
  // jellyfish: golden spotted bells + oral arms, under the surface
  const spotT = (() => { const [c, g] = cv(128, 64), r = P.rng(56); g.fillStyle = '#f2c890'; g.fillRect(0, 0, 128, 64); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,250,235,0.9)'; g.beginPath(); g.arc(r() * 128, r() * 50, 2 + r() * 3, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(160,110,60,0.35)'; g.fillRect(0, 54, 128, 10); return c; })();
  const bellM = toon({ map: K.tx(spotT, 3, 1), emissive: '#5a3a18', emissiveIntensity: 0.25 });
  const armM = toon({ color: '#e8b070', emissive: '#4a2a10', emissiveIntensity: 0.2 });
  const bellG = new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2); const armG = new THREE.SphereGeometry(1, 8, 6);
  const jellies = []; const rj = P.rng(57);
  const mkJelly = (x, y, z, s) => { const g = new THREE.Group(); g.position.set(x, y, z); Dg.add(g);
    const bell = add(bellG, bellM, 0, 0, 0, g, { cast: false }); bell.scale.set(1, 0.7, 1);
    const arms = []; for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; const m = add(armG, armM, Math.cos(a) * 0.32, -0.42, Math.sin(a) * 0.32, g, { cast: false }); m.scale.set(0.16, 0.42, 0.16); arms.push(m); }
    const m = add(armG, armM, 0, -0.35, 0, g, { cast: false }); m.scale.set(0.24, 0.3, 0.24);
    g.scale.setScalar(s); const j = { g, bell, x, y, z, s, ph: rj() * 10, sp: 0.6 + rj() * 0.4 }; jellies.push(j); return j; };
  // around the floating spot (keep 0.7 m clear of Arka's body and away from the camera side z>1.4)
  for (let i = 0; i < 46; i++) { let x, z; do { x = (rj() - 0.5) * 9; z = -6 + rj() * 7.2; } while (Math.hypot(x, z) < 0.75 || (z > 0.4 && Math.abs(x) < 0.9));
    mkJelly(x, -0.22 - rj() * 1.6, z, 0.12 + rj() * 0.08); }
  for (let i = 0; i < 18; i++) mkJelly(0.8 + rj() * 1.4, -0.25 - rj() * 1.2, -2.5 + rj() * 4.5, 0.11 + rj() * 0.07); // by the jetty
  const toucher = mkJelly(-0.42, -0.5, 0.26, 0.14);
  const fill = new THREE.PointLight('#fff6e0', 0.8, 12, 1.4); fill.position.set(0, 3, 3); Dg.add(fill); lights.push([fill, 0.8]);
  return { ...B,
    state(S, f, Lt) { B.state(S, f, Lt);
      const z = S.zone || 'markas'; Dg.visible = z === 'danau';
      for (const [l, i] of lights) { l.visible = Dg.visible; l.intensity = Dg.visible ? i : 0; }
      if (!Dg.visible) return;
      wTex.offset.set((f * 0.0006) % 1, (f * 0.0003) % 1);
      const t = f / 30;
      for (const j of jellies) { const p = Math.sin(t * Math.PI * 2 / (1.4 / j.sp) + j.ph);
        j.bell.scale.set(1 - 0.08 * p, 0.7 * (1 + 0.12 * p), 1 - 0.08 * p);
        j.g.position.set(j.x + 0.15 * Math.sin(t * 0.25 + j.ph), j.y + 0.06 * Math.sin(t * 0.7 + j.ph * 2), j.z + 0.12 * Math.cos(t * 0.2 + j.ph)); }
      const tc = S.touch ?? 0; toucher.g.visible = true; toucher.g.position.set(-0.42 + 0.05 * Math.sin(t * 0.5), -0.5 + 0.34 * tc, 0.26);
      const rp = S.ripple ?? 0.6; const cx = S.rippleAt ? S.rippleAt[0] : 0, cz = S.rippleAt ? S.rippleAt[1] : 0;
      rings.forEach((m, i) => { const u = ((t / 2.4) + i / 3) % 1; m.position.set(cx, 0.012, cz); const s = 0.8 + u * 2.2; m.scale.set(s, s, 1); m.material.opacity = rp * 0.45 * (1 - u) * Math.min(1, u * 6); });
    } };
}
