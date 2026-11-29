// Pre-render framing check for director episodes.  node check.mjs <project_dir>
// Copies the project's web/*.js to a temp dir (as ES modules) and, for every frame, verifies:
//  - the camera is not inside a wall/solid; the shot subject (cam.on) is in frame and not occluded;
//  - every text sign is either fully inside or fully outside the frame (never cut by the frame edge);
//  - every cast member's head is not cut by the top/side edge when it is partly visible.
// Prints problems grouped by shot and writes <project>/work/check.json with frames worth a still.
import fs from 'fs'; import path from 'path'; import os from 'os';
const proj = path.resolve(process.argv[2] || '.'); const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kgchk-'));
for (const f of fs.readdirSync(path.join(proj, 'web'))) if (f.endsWith('.js')) fs.copyFileSync(fs.realpathSync(path.join(proj, 'web', f)), path.join(tmp, f));
fs.writeFileSync(path.join(tmp, 'package.json'), '{"type":"module"}');
const S = await import(path.join(tmp, 'story.js')); const { OBJECTS, SOLIDS } = await import(path.join(tmp, 'marks.js'));
const { camBlocked, sightBlocked } = await import(path.join(tmp, 'director.js'));
const ASP = 1080 / 1920;
function project(c, p) {   // -> [x, y] in -1..1 (y up) or null when behind
  const f = c.look.map((v, i) => v - c.pos[i]), L = Math.hypot(...f), F = f.map((v) => v / L);
  let r = [F[1] * 0 - F[2] * 1, F[2] * 0 - F[0] * 0, F[0] * 1 - F[1] * 0]; const rl = Math.hypot(...r); r = r.map((v) => v / rl);   // forward x up(0,1,0)
  const u = [r[1] * F[2] - r[2] * F[1], r[2] * F[0] - r[0] * F[2], r[0] * F[1] - r[1] * F[0]];
  const d = p.map((v, i) => v - c.pos[i]), z = d[0] * F[0] + d[1] * F[1] + d[2] * F[2]; if (z < 0.05) return null;
  const t = Math.tan(c.fov * Math.PI / 360); return [(d[0] * r[0] + d[1] * r[1] + d[2] * r[2]) / z / (t * ASP), (d[0] * u[0] + d[1] * u[1] + d[2] * u[2]) / z / t, z];
}
const probs = {}, stills = new Set(); for (const s of S.debug.shots) { stills.add(s.f0 + 2); stills.add(s.f0 + Math.floor((s.f1 - s.f0) / 2)); } const add = (s, f, msg) => { const k = `shot ${s.i} (${s.at}, ${s.loc}, ${(s.cam || {}).type || 'wide'}${(s.cam || {}).on ? ' ' + (s.cam || {}).on : ''})`; (probs[k] ||= new Map()); if (!probs[k].has(msg)) { probs[k].set(msg, f); stills.add(f); } };
for (let f = 0; f < S.TOTAL; f += 2) {
  const s = S.debug.shotIdx(f), c = S.camAt(f), cast = S.debug.castAt(s, f), hide = S.debug.camOf(s, f).hide;

  if (S.debug.camOf(s, f).bad) add(s, f, 'kamera tidak menemukan posisi bebas (pakai cam.side lain / loose / ganti tipe shot)');
  if (camBlocked(c.pos)) add(s, f, 'kamera di dalam tembok/benda');
  for (const [name, o] of Object.entries(OBJECTS)) { if (!o.t) continue;
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const side = [o.n[2], 0, -o.n[0]]; return [o.p[0] + side[0] * o.half[0] * a, o.p[1] + o.half[1] * b, o.p[2] + side[2] * o.half[0] * a]; });
    const pr = corners.map((p) => project(c, p)); if (pr.some((x) => !x)) continue; const inside = pr.map(([x, y]) => Math.abs(x) <= 1 && Math.abs(y) <= 1);
    if (inside.some(Boolean) && !inside.every(Boolean) && pr[0][2] < 9) add(s, f, `tulisan "${name}" terpotong tepi frame`); }
  for (const a of cast) { if (a.name === hide) continue; const h = project(c, a.head); if (!h) continue; const rr = a.r / h[2] / Math.tan(c.fov * Math.PI / 360);
    const vis = Math.abs(h[0]) < 1 + rr / ASP && Math.abs(h[1]) < 1 + rr; const cut = vis && (Math.abs(h[0]) + rr / ASP > 1.02 || h[1] + rr > 1.02);
    const A0 = s.castFull[a.name] || {}; const moving = (A0.enter && f < (typeof A0.enter.until === 'string' ? 0 : 0) + S.debug.enterEnd(s, a.name)) || (A0.exit && f >= S.debug.exitStart(s, a.name));
    const isSub = !moving && ((s.cam || {}).on === a.name || ((s.cam || {}).type === 'two' && (s.cam.on || []).includes(a.name)));
    if (isSub && (!vis || cut)) add(s, f, `${a.name} (subjek) ${vis ? 'terpotong' : 'di luar frame'}`);
    if (isSub && sightBlocked(c.pos, a.head, cast.filter((b) => b !== a && b.name !== hide && !((s.cam || {}).type === 'two' && (s.cam.on || []).includes(b.name))).map((b) => ({ p: b.p, r: Math.max(0.2, b.r * 1.1), top: b.head[1] + b.r })))) add(s, f, `${a.name} (subjek) tertutup benda/tokoh lain`); }
}
let n = 0; for (const [k, m] of Object.entries(probs)) { console.log(k); for (const [msg, f] of m) { console.log(`   f${f}: ${msg}`); n++; } }
console.log(n ? `${n} masalah — perbaiki episode.js lalu jalankan lagi` : 'OK: tidak ada masalah framing');
fs.mkdirSync(path.join(proj, 'work'), { recursive: true });
fs.writeFileSync(path.join(proj, 'work', 'check.json'), JSON.stringify({ problems: n, stills: [...stills].sort((a, b) => a - b) }));
