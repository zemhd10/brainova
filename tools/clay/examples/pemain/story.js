import { build, LIGHTS } from './slib.js';
import { makeCast } from './cast.js';
export const INK = 0;
LIGHTS.studioClay = { sky: '#c8d4ff', ground: '#4a3a30', hemi: 0.9, sun: '#fff0dc', sunI: 0.6, az: 60, el: 60, fog: '#2f3d4f', fogNear: 30, fogFar: 80, skyTop: '#2f3d4f', skyHor: '#2f3d4f', sat: 1.08, vig: 0.3 };
export const LINE = [['wiryo', -2.7], ['ningsih', -1.85], ['kunti', -0.95], ['poci', 0], ['gendu', 1.1], ['ucil', 2.0], ['bimo', 2.75]];
const shots = [{ f0: 0, light: 'studioClay', dof: { focus: 7.2, cinf: 2 }, cam: [{ u: 0, pos: [0, 1.05, 7.2], look: [0, 0.82, 0], fov: 28 }] }];
const S = build(1, shots);
export const { shotAt, camAt, dofAt, lightFor, worldAt } = S;
export const actorsAt = () => []; export const TOTAL = 1;
let C = null;
export function update3d(api) {
  if (C) return; const K = makeCast(api); C = {};
  const mk = { wiryo: () => K.person('wiryo', { expr: 'smile', L: 'hang', R: 'hang' }), ningsih: () => K.person('ningsih', { arms: 'front', expr: 'smile' }),
    kunti: () => K.person('kunti', { arms: 'reach', expr: 'smile', look: [0, 0] }), poci: () => { const p = K.pocong({ expr: 'grin' }); p.scale.setScalar(0.85); return p; },
    gendu: () => K.gendu(), ucil: () => K.person('ucil', { L: 'hang', R: 'coin', expr: 'grin' }), bimo: () => K.person('bimo', { L: 'hang', R: 'phone', expr: 'smile', look: [0, -0.3] }) };
  for (const [n, x] of LINE) { const g = mk[n](); g.position.x = x; g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); api.scene.add(g); C[n] = g; }
}
