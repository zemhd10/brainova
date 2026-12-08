// Educatips maket library — low-poly "architectural model" look, gold numbers, per-word caption box.
// Loaded by index.html as an ES module; episode.js receives { THREE, L, stage, W, OV } from it.
import * as THREE from 'three';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const eo = x => 1 - Math.pow(1 - clamp(x), 3);
export const eio = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const eback = x => { x = clamp(x); const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
export const V = (a, b, c) => new THREE.Vector3(a, b, c);
export const lerp = (a, b, t) => a + (b - a) * t;
export const lerpV = (a, b, t) => a.clone().lerp(b, t);
export const fmt = n => Math.round(n).toLocaleString('en-US');
export function rnd(s) { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
export const span = (t, t0, t1) => clamp((t - t0) / Math.max(1e-3, t1 - t0));

// ---------- stage ----------
const SKIES = {
  desert: { top: '#f3c79a', mid: '#f9dfbf', bot: '#fbe9d2', fog: 0xf6dcbc, ground: 0xe6c793, hemi: [0xffeedd, 0xb88a55, .55], sun: [0xffd29a, 3.4] },
  day: { top: '#9cc7ea', mid: '#d6e8f5', bot: '#f4efe6', fog: 0xe3ecf2, ground: 0xe9e4da, hemi: [0xf2f6ff, 0xb9ad97, .7], sun: [0xfff1dc, 3.0] },
  dusk: { top: '#3d4a7a', mid: '#e8a37a', bot: '#f6d2a8', fog: 0xe9b995, ground: 0xd8c3a5, hemi: [0xffe0c8, 0x6d5a72, .55], sun: [0xffb070, 3.2] },
  studio: { top: '#efe7da', mid: '#f6f1e7', bot: '#faf7f0', fog: 0xf3ede2, ground: 0xefe8db, hemi: [0xffffff, 0xcbbfa8, .8], sun: [0xfff4e2, 2.6] },
};

export function createStage(canvas, W, H, preset = 'desert') {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(window.devicePixelRatio || 1); renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(38, W / H, 0.1, 3000);
  const hemi = new THREE.HemisphereLight(); scene.add(hemi);
  const sun = new THREE.DirectionalLight(); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; scene.add(sun); scene.add(sun.target);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ roughness: 1 }));
  ground.receiveShadow = true; scene.add(ground);
  const st = { renderer, scene, cam, hemi, sun, ground, W, H };
  st.setSky = (name) => {
    const p = SKIES[name] || SKIES.desert;
    const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, p.top); gr.addColorStop(.55, p.mid); gr.addColorStop(1, p.bot);
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    scene.background = tex; scene.fog = new THREE.Fog(p.fog, 120, 900);
    ground.material.color.set(p.ground); hemi.color.set(p.hemi[0]); hemi.groundColor.set(p.hemi[1]); hemi.intensity = p.hemi[2];
    sun.color.set(p.sun[0]); sun.intensity = p.sun[1];
  };
  // shadow box follows a focus point; size = half extent in world units
  st.setSun = (dir = V(-1, 0.8, 0.55), focus = V(0, 0, 0), size = 60) => {
    const d = dir.clone().normalize();
    sun.position.copy(focus).addScaledVector(d, size * 3); sun.target.position.copy(focus);
    Object.assign(sun.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 1, far: size * 7 });
    sun.shadow.camera.updateProjectionMatrix();
  };
  st.setFog = (near, far) => { scene.fog.near = near; scene.fog.far = far; };
  st.setSky(preset); st.setSun();
  return st;
}

// ---------- materials & primitives ----------
const matCache = {};
export function mat(color, o = {}) {
  if (o.map) return new THREE.MeshStandardMaterial({ color, roughness: o.roughness ?? .9, metalness: o.metalness ?? 0, map: o.map });
  const k = color + JSON.stringify(o);
  if (!matCache[k]) matCache[k] = new THREE.MeshStandardMaterial({ color, roughness: o.roughness ?? .9, metalness: o.metalness ?? 0, emissive: o.emissive ?? 0x000000, emissiveIntensity: o.emissiveIntensity ?? 1, map: o.map || null, transparent: !!o.opacity, opacity: o.opacity ?? 1 });
  return matCache[k];
}
export const GOLD = () => mat(0xf2b233, { emissive: 0xd98c10, emissiveIntensity: .55, roughness: .35, metalness: .3 });
export function mesh(geo, material, x = 0, y = 0, z = 0, shadow = true) {
  const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = m.receiveShadow = shadow; return m;
}
export function box(w, h, d, color, x = 0, y = 0, z = 0, o) { return mesh(new THREE.BoxGeometry(w, h, d), typeof color === 'object' ? color : mat(color, o), x, y + h / 2, z); }
export function cyl(rt, rb, h, color, x = 0, y = 0, z = 0, seg = 24) { return mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof color === 'object' ? color : mat(color), x, y + h / 2, z); }
export function group(...ch) { const g = new THREE.Group(); ch.forEach(c => c && g.add(c)); return g; }

// window-grid texture for glass facades (horizontal bands like a maket)
export function facadeTex(base = '#d4e0ea', line = '#98aec0', rows = 24, cols = 6, hi = '#f4f8fb') {
  const c = document.createElement('canvas'); c.width = 128; c.height = 512; const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, 128, 512);
  const rh = 512 / rows, cw = 128 / cols;
  for (let r = 0; r < rows; r++) { g.fillStyle = line; g.fillRect(0, r * rh, 128, Math.max(2, rh * .22)); g.fillStyle = hi; g.globalAlpha = .35; g.fillRect(0, r * rh + rh * .3, 128, rh * .12); g.globalAlpha = 1; }
  g.fillStyle = line; for (let k = 1; k < cols; k++) g.fillRect(k * cw - 1, 0, 2, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// ---------- builders ----------
export const B = {
  // stepped pyramid made of courses (detailed=true adds individual blocks on the outer ring)
  pyramid({ half = 11.5, height = 14.6, layers = 34, color = 0xcfa96c, detailed = false } = {}) {
    const g = new THREE.Group(); const LH = height / layers; const layersArr = [];
    for (let i = 0; i < layers; i++) {
      const h = half * (1 - (i + .5) / layers) + .25;
      const m = box(2 * h, LH, 2 * h, color, 0, i * LH, 0); g.add(m); layersArr.push(m);
    }
    g.userData.layers = layersArr; return g;
  },
  // Y-plan setback skyscraper (Burj Khalifa-like). wings: tier list of [topHeight, wingLength]
  setbackTower({ height = 41.4, core = 1.6, wingW = 2.2, tiers, spire = 6, tex } = {}) {
    const g = new THREE.Group(); const ft = tex || facadeTex(); ft.repeat.set(1, 10); const facade = mat(0xffffff, { map: ft, roughness: .55, metalness: 0 });
    const T = tiers || [[8, 6], [14, 5.2], [20, 4.4], [25, 3.6], [29, 2.8], [32, 2.0], [34.5, 1.3]];
    for (let w = 0; w < 3; w++) {
      const ang = w * Math.PI * 2 / 3; const off = w * 1.2; let y0 = 0;
      T.forEach(([top, len], i) => {
        const tt = Math.max(y0 + 1, top + (i ? off : 0)); const h = tt - y0;
        const m = new THREE.Mesh(new THREE.BoxGeometry(len, h, wingW), facade); m.castShadow = m.receiveShadow = true;
        m.position.set(Math.cos(ang) * len / 2, y0 + h / 2, -Math.sin(ang) * len / 2); m.rotation.y = ang;
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(wingW / 2, wingW / 2, h, 16, 1, false, 0, Math.PI), facade);
        cap.castShadow = true; cap.position.set(Math.cos(ang) * len, y0 + h / 2, -Math.sin(ang) * len); cap.rotation.y = ang - Math.PI / 2;
        g.add(m, cap); y0 = tt;
      });
    }
    const coreH = height - spire;
    g.add(mesh(new THREE.CylinderGeometry(core * .8, core * 1.3, coreH, 6), facade, 0, coreH / 2, 0));
    g.add(mesh(new THREE.CylinderGeometry(.08, core * .8, spire, 8), mat(0xdfe6ec, { metalness: .5, roughness: .3 }), 0, coreH + spire / 2, 0));
    g.userData.height = height; return g;
  },
  // simple glass/concrete tower
  tower({ w = 3, d = 3, h = 10, color = 0xdcd6cc, tex } = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), tex ? mat(0xffffff, { map: tex, roughness: .6 }) : mat(color));
    m.position.y = h / 2; m.castShadow = m.receiveShadow = true; return m;
  },
  // ring of low maket buildings around a centre, leaving a clear radius
  city({ inner = 14, outer = 90, count = 160, seed = 3, colors = [0xe9e3d8, 0xdcd5c8, 0xcfd6dc, 0xe2dccf], maxH = 6 } = {}) {
    const g = new THREE.Group();
    for (let i = 0; i < count; i++) {
      const a = rnd(seed + i * 3) * Math.PI * 2, r = inner + Math.pow(rnd(seed + i * 7), .7) * (outer - inner);
      const w = 1.5 + rnd(i * 11 + seed) * 3, d = 1.5 + rnd(i * 13 + seed) * 3, h = .6 + Math.pow(rnd(i * 17 + seed), 2) * maxH * (r < inner * 2 ? 1.6 : 1);
      g.add(box(w, h, d, colors[i % colors.length], Math.cos(a) * r, 0, Math.sin(a) * r));
    }
    return g;
  },
  plaza(w = 30, d = 30, color = 0xeadfc9) { return box(w, .2, d, color, 0, 0, 0); },
  water(w = 200, d = 200, color = 0x8fb8c9, y = .05) { const m = mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), mat(color, { roughness: .2, metalness: .1 }), 0, y, 0, false); m.receiveShadow = true; return m; },
  palm(h = 3, color = 0x4f7a4a) {
    const g = group(cyl(.08, .12, h, 0x9a7b55));
    for (let i = 0; i < 6; i++) { const l = box(1.6, .05, .35, color, 0, 0, 0); l.position.set(Math.cos(i) * .7, h, Math.sin(i) * .7); l.rotation.y = -i; l.rotation.z = -.35; g.add(l); }
    return g;
  },
  // little maket person (capsule body + head)
  person(color = 0xf2f2f2, s = 1) {
    const g = new THREE.Group();
    const body = mesh(new THREE.CapsuleGeometry(.16 * s, .34 * s, 4, 10), mat(color), 0, .33 * s, 0);
    const head = mesh(new THREE.SphereGeometry(.13 * s, 14, 10), mat(0xe7c9a6), 0, .78 * s, 0);
    g.add(body, head); return g;
  },
  // window-cleaning gondola / BMU cradle
  gondola(w = 2.2, color = 0xf3f3f0, s = 1) {
    const g = new THREE.Group(); g.scale.setScalar(s);
    g.add(box(w, .12, .7, color, 0, 0, 0));
    g.add(box(w, .5, .06, color, 0, .12, .33)); g.add(box(.06, .5, .7, color, -w / 2, .12, 0)); g.add(box(.06, .5, .7, color, w / 2, .12, 0));
    const arm = box(.08, 1.6, .08, 0x9aa3ab, 0, .6, -.2); g.add(arm); g.add(box(w, .1, .07, 0x2f6db3, 0, .5, .34));
    return g;
  },
  // football pitch tile
  pitch(w = 3.4, l = 5.2) {
    const c = document.createElement('canvas'); c.width = 136; c.height = 208; const x = c.getContext('2d');
    x.fillStyle = '#5fae55'; x.fillRect(0, 0, 136, 208); x.fillStyle = '#69bb5f'; for (let i = 0; i < 8; i++) if (i % 2) x.fillRect(0, i * 26, 136, 26);
    x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.strokeRect(6, 6, 124, 196); x.beginPath(); x.moveTo(6, 104); x.lineTo(130, 104); x.stroke();
    x.beginPath(); x.arc(68, 104, 18, 0, 7); x.stroke(); x.strokeRect(38, 6, 60, 26); x.strokeRect(38, 176, 60, 26);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return box(w, .12, l, mat(0xffffff, { map: t }), 0, 0, 0);
  },
  // vertical gold measuring line with ticks; call .set(p) with p 0..1
  measure(height, guideLen = 8) {
    const g = new THREE.Group(); const G = GOLD();
    const bar = mesh(new THREE.BoxGeometry(.28, 1, .28), G); const tb = mesh(new THREE.BoxGeometry(2, .2, .2), G); const tt = tb.clone();
    const guide = mesh(new THREE.BoxGeometry(guideLen, .1, .1), G);
    g.add(bar, tb, tt, guide); tb.position.y = .2;
    g.userData.set = (p, q = 1) => { const h = .2 + height * eo(p); bar.scale.y = h; bar.position.y = h / 2; tt.position.y = h; tt.visible = p > .02; guide.scale.x = Math.max(.001, eo(q)); guide.position.set(guideLen / 2 * guide.scale.x, height + .2, 0); guide.visible = q > .01; };
    g.userData.set(0, 0); return g;
  },
  // flat gold band (e.g. "cleaned" area marker) — scale.y animates
  band(w, d, color = 0xffd46e) { return mesh(new THREE.BoxGeometry(w, 1, d), mat(color, { emissive: 0xffb020, emissiveIntensity: .6, opacity: .55 }), 0, 0, 0, false); },
};

// ---------- words / anchors ----------
export function makeWords(words) {
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const W = { list: words, end: words.length ? words[words.length - 1].e : 0 };
  // start time of the n-th (0-based) word matching `w` at or after time `after`
  W.at = (w, n = 0, after = 0) => { const k = norm(w); let c = 0; for (const x of words) if (x.s >= after - 1e-3 && norm(x.w) === k) { if (c === n) return x.s; c++; } console.log('ANCHOR_MISSING ' + w); return 0; };
  W.endOf = (w, n = 0, after = 0) => { const k = norm(w); let c = 0; for (const x of words) if (x.s >= after - 1e-3 && norm(x.w) === k) { if (c === n) return x.e; c++; } console.log('ANCHOR_MISSING ' + w); return 0; };
  return W;
}

// ---------- overlay (DOM) ----------
export function makeOverlay(root, words, keywords = []) {
  const $ = s => root.querySelector(s);
  const numEl = $('#num'), numV = numEl.querySelector('.v'), numL = numEl.querySelector('.l'), tag = $('#tag'), tagS = tag.querySelector('span'), cap = $('#cap'), end = $('#end');
  const kw = new Set(keywords.map(k => k.toLowerCase().replace(/[^a-z0-9]/g, '')));
  const isKey = w => /\d/.test(w) || kw.has(w.toLowerCase().replace(/[^a-z0-9]/g, ''));
  // chunk words: break after punctuation, max 3 words, and on gaps > 0.35 s
  const chunks = []; let cur = [];
  words.forEach((w, i) => {
    if (!/[a-z0-9]/i.test(w.w)) return;
    cur.push(w); const nx = words[i + 1];
    if (/[,.;:!?…]$/.test(w.w) || cur.length >= 3 || (nx && nx.s - w.e > .35) || !nx) { chunks.push(cur); cur = []; }
  });
  if (cur.length) chunks.push(cur);
  let built = -1; let capOff = Infinity;
  const OV = {
    chunks,
    hideCaptionsFrom(t) { capOff = t; },
    reset() { numEl.style.opacity = 0; tag.style.opacity = 0; end.style.display = 'none'; },
    // big gold number: text string or {to, from, fmt}
    num(t, t0, t1, value, label, opt = {}) {
      if (t < t0 - .01 || t > t1) return;
      const a = Math.min(eo((t - t0) / .3), 1 - eo((t - (t1 - .25)) / .25));
      let text = value;
      if (typeof value === 'object') { const p = eo((t - t0 - (value.delay ?? .1)) / (value.dur ?? 1.2)); const n = lerp(value.from ?? 0, value.to, p); text = (value.prefix || '') + (value.fmt ? value.fmt(n) : fmt(n)) + (value.suffix || ''); }
      numV.textContent = text; numV.style.fontSize = (opt.size || (text.length > 9 ? 92 : text.length > 7 ? 104 : text.length > 5 ? 124 : 142)) + 'px';
      numL.textContent = label || ''; numEl.style.top = (opt.top ?? 200) + 'px';
      numEl.style.opacity = a; numEl.style.transform = `scale(${.7 + .3 * eback((t - t0) / .45)})`;
    },
    tag(t, t0, t1, text, top = 505) {
      if (t < t0 || t > t1) return; const a = Math.min(eo((t - t0) / .3), 1 - eo((t - (t1 - .2)) / .2));
      tag.style.opacity = a; tag.style.top = top + 'px'; tag.style.transform = `translateY(${(1 - a) * 10}px)`; tagS.textContent = text;
    },
    endcard(t, t0) { if (t >= t0) { end.style.display = 'flex'; end.style.opacity = eo((t - t0) / .35); } },
    caption(t) {
      let ci = -1; for (let i = 0; i < chunks.length; i++) if (t >= chunks[i][0].s - .02) ci = i;
      if (ci < 0 || t >= capOff) { cap.innerHTML = ''; built = -1; return; }
      const ch = chunks[ci]; const nextS = ci + 1 < chunks.length ? chunks[ci + 1][0].s : ch[ch.length - 1].e + .6;
      if (t > nextS) { cap.innerHTML = ''; built = -1; return; }
      if (built !== ci) { cap.innerHTML = '<div class="box"></div>' + ch.map(w => `<span class="w">${w.w.replace(/\.\.\.$/, '…')}</span>`).join(''); built = ci; }
      const spans = [...cap.querySelectorAll('.w')], bx = cap.querySelector('.box');
      let act = -1; ch.forEach((w, j) => { if (t >= w.s) act = j; });
      cap.style.opacity = 1 - clamp((t - (nextS - .1)) / .1);
      const cr = cap.getBoundingClientRect(); const R = j => { const r = spans[j].getBoundingClientRect(); return { x: r.left - cr.left, y: r.top - cr.top, w: r.width, h: r.height }; };
      spans.forEach((sp, j) => { const vis = j <= act; sp.style.opacity = vis ? eo((t - ch[j].s) / .08) : 0; sp.style.transform = `scale(${vis ? .9 + .1 * eo((t - ch[j].s) / .12) : .9})`; sp.className = 'w' + (j === act ? ' on' : (vis && isKey(ch[j].w) ? ' g' : '')); });
      if (act < 0) { bx.style.opacity = 0; return; }
      const p = eo((t - ch[act].s) / .12); const Bb = R(act); let r = Bb;
      if (act > 0) { const A = R(act - 1); r = { x: A.x + (Bb.x - A.x) * p, y: Bb.y, w: A.w + (Bb.w - A.w) * p, h: Bb.h }; }
      bx.style.opacity = act > 0 ? 1 : p; Object.assign(bx.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px', transform: `scale(${act > 0 ? 1 : .85 + .15 * eback(p)})` });
    },
  };
  return OV;
}
