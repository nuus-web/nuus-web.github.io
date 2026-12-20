/* NUUS · portales — réplica de la estructura de Sleep Well con 3D propio (Three.js) */
import * as THREE from '../vendor/three.module.min.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const win = (p, a, b, f = .08) => clamp((p - a) / f) * clamp((b - p) / f);   /* ventana de opacidad */
const FIG = { hug:[1600,1948], cole:[652,1136], c1:[1700,2516], c2:[1408,2496], c3:[1572,2072], c4:[1860,1888], c5:[1252,1880], c6:[1192,2136], o1:[1304,1932], o2:[1152,1912], o3:[1348,1364] };
const BASE = new URL('..', import.meta.url).href;
const TH = {
  casa:    { night:'#2E0606', day:'#FCFBF5', nInk:'#FCFBF5', dInk:'#2E0606', fig:'#2E0606' },
  oficina: { night:'#705D3C', day:'#FCFBF5', nInk:'#FCFBF5', dInk:'#705D3C', fig:'#705D3C' },
  cole:    { night:'#F4D1DA', day:'#FCFBF5', nInk:'#371718', dInk:'#371718', fig:'#371718' }
};

export function start(P, key) {
  const D = window.NUUS, U = D.ui, T = TH[key];
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.documentElement.style.setProperty('--night', T.night);
  document.documentElement.style.setProperty('--day', T.day);
  document.documentElement.style.setProperty('--nInk', T.nInk);
  document.documentElement.style.setProperty('--dInk', T.dInk);
  document.body.classList.add('swp');
  document.body.dataset.bg = 'night';
  document.title = 'Nuus · ' + P.name;

  /* ───────── utilidades de texto ───────── */
  const words = str => {
    let it = false;
    return str.split(' ').map(w => {
      const open = w.startsWith('*'), close = w.slice(open ? 1 : 0).includes('*');
      if (open) it = true;
      const clean = w.replace(/\*/g, '');
      const out = `<span class="w">${it ? '<em>' + clean + '</em>' : clean} </span>`;
      if (close) it = false;
      return out;
    }).join('');
  };
  const md = s => s.replace(/\*(.+?)\*/g, '<em>$1</em>');
  const plain = s => s.replace(/\*/g, '');
  const fig = (k, cls = '') => { const f = FIG[k]; return `<i class="fig ${cls}" style="--m:url(${BASE}img/fig/${k}.png);aspect-ratio:${f[0]}/${f[1]}"></i>`; };
  const emblem = `<svg viewBox="0 0 60 80" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2" y="2" width="56" height="76" rx="28"/><rect x="8" y="8" width="44" height="64" rx="22" stroke-width="1"/><rect x="21" y="21" width="18" height="18" rx="6" fill="currentColor" stroke="none"/><path d="M30 39v14" stroke-width="2.4" stroke-linecap="round"/><circle cx="30" cy="57" r="3.6" fill="currentColor" stroke="none"/></svg>`;
  const line = (d = 'M0 2H100', cls = '') => `<svg class="${cls}" viewBox="0 0 100 4" preserveAspectRatio="none"><path class="dl" pathLength="1" d="${d}"/></svg>`;

  /* ───────── datos por capítulo ───────── */
  const get = (ch, t) => ch.scenes.find(s => s.type === t);
  const info = ch => {
    const intro = get(ch, 'intro') || {}, duo = get(ch, 'duo'), orbit = get(ch, 'orbit'), sc = get(ch, 'scene'), balls = get(ch, 'balls'), tip = get(ch, 'tip') || { h: ch.title, b: '', fig: 'c5' };
    const items = (duo && duo.items) || (orbit && orbit.items.slice(0, 2).map(i => ({ h: i.t, b: i.b }))) || [{ h: ch.title, b: intro.text || '' }, { h: '', b: '' }];
    const cols = (orbit && orbit.items.map(i => ({ h: i.t, b: i.b }))) || items;
    return { title: ch.title, kicker: intro.kicker || '', text: intro.text || '', items, cols, tip,
      line: (sc && sc.text) || intro.text || '', words: (balls && balls.words) || items.map(i => i.h).filter(Boolean), lines: (balls && balls.lines) || [(sc && sc.text) || intro.text || ''],
      fig: intro.fig || tip.fig };
  };
  const C = P.chapters.map(info);
  const order = C.length >= 7 ? [1, 2, 3, 4, 5, 6, 7] : [1, 2, 4, 5, 7];
  const nn = i => String(i + 1).padStart(2, '0');
  const heroFig = P.pre[0].fig;

  /* ───────── HTML ───────── */
  let html = '';
  const nTips = C.length;
  const hero = P.pre[0];
  html += `<div class="spacer hero3" data-scene="land" data-mode="hero" data-bg="night" data-ch="0" data-label="${U.home}"><div class="pin">
    <p class="kick">${hero.kicker}</p><h1 aria-label="${hero.title}">${[...hero.title].map(c => c === ' ' ? '<span class="sp"></span>' : `<span class="l">${c}</span>`).join('')}</h1>
    <div class="hint"><i></i><span>${U.scroll}</span></div></div></div>`;

  const colBlock = (it, cls = 'col') => `<div class="${cls}">${line()}<h3>${it.h}</h3><p class="small">${it.b}</p></div>`;
  const interlude = c => `
    <div class="spacer cans3" data-scene="cans" data-bg="night" data-ch="CUR" style="height:300vh"><div class="pin"><div class="hd"><p class="cap">${U.tipLabel}</p><h2 class="hl"><span>${c.tip.h}</span></h2></div></div></div>
    <div class="spacer typo3" data-scene="land" data-mode="typo" data-bg="night" data-ch="CUR" style="height:${Math.max(3, plain(c.line).split(' ').length) * 70 + 120}vh"><div class="pin">${plain(c.line).split(' ').map(w => `<span class="wd">${w}</span>`).join('')}</div></div>
    <div class="spacer" data-scene="obj" data-bg="night" data-ch="CUR" style="height:420vh"><div class="pin"><div class="ov">
      <p class="t l mid" data-a=".04" data-b=".34">${md(c.lines[0] || '')}</p>
      <p class="t r mid" data-a=".38" data-b=".68">${md(c.lines[1] || c.tip.b)}</p>
      <p class="t c mid" data-a=".72" data-b=".98">${md(c.lines[2] || c.tip.b)}</p></div></div></div>`;

  order.forEach((t, i) => {
    const c = C[i], ci = i + 1, n = nn(i);
    const ch = s => s.replace(/CUR/g, ci);
    if (t === 1) {
      html += `<section class="sw intro3" data-bg="day" data-ch="${ci}"><p class="num">${n}</p><p class="cap">${plain(c.title).toUpperCase()}</p><p class="big rv">${words(P.pre[1].text)}</p></section>
      <section class="sw stats3" data-bg="night" data-ch="${ci}">
        <h2 class="hl"><span class="rv-s">${c.kicker}</span><span class="r rv-s">${c.title}.</span></h2>
        <div class="cols"><p class="mid rv">${words(c.text)}</p><div class="side"><p class="cap">${c.items[0].h}</p><p class="small">${c.items[0].b}</p><a class="pillbtn" href="#tunel">${c.tip.h}</a></div></div>
        <div class="nums">${c.items.concat(c.cols).slice(0, 3).map(it => `<div><small>${it.h}</small></div>`).join('')}</div></section>
      <div class="spacer tun3" id="tunel" data-scene="tunnel" data-bg="night" data-ch="${ci}" style="height:520vh"><div class="pin"><div class="lab"><small>${P.chapterLabel} ${n}</small><b>${c.tip.h}</b></div></div></div>`;
    }
    if (t === 2) {
      html += `<section class="sw imp3" data-bg="night" data-ch="${ci}"><div class="top"><p class="num">${n}</p><h2 class="hl"><span class="rv-s">${c.title}</span></h2><p class="cap">${c.kicker}</p></div>
        <div class="cols">${c.items.map(it => colBlock(it)).join('')}</div></section>
      <div class="spacer" data-scene="land" data-mode="woman" data-bg="night" data-ch="${ci}" style="height:420vh"><div class="pin"><div class="ov">
        <p class="t l mid" data-a=".05" data-b=".5">${md(c.line)}</p><p class="t r small" data-a=".52" data-b=".95">${c.tip.b}</p></div></div></div>`;
    }
    if (t === 3) {
      const ws = (c.words.length ? c.words : [c.title]).map(plain);
      const row = (k) => Array.from({ length: 8 }, (_, j) => `<span>${ws[(j + k) % ws.length]}</span>`).join('');
      html += `<section class="sw clock3" data-bg="night" data-ch="${ci}"><div class="top"><p class="num">${n}</p><h2 class="hl"><span class="rv-s">${c.title}</span></h2></div>
        <div class="rows"><div class="row" data-dir="-1">${row(0)}</div><div class="row" data-dir="1">${row(1)}</div><div class="row" data-dir="-1">${row(2)}</div></div>
        <div class="foot"><p class="mid rv">${words(c.text)}</p></div></section>`;
    }
    if (t === 4) {
      const L = [30, 40, 26], X = [24, 62, 82], S = ['min(13vw,170px)', 'min(10vw,130px)', 'min(10vw,130px)'];
      html += `<section class="sw enc3" data-bg="day" data-ch="${ci}"><div class="pend">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">${L.map((l, k) => `<path class="dl" pathLength="1" d="M${X[k]} 0V${(l / 60 * 100).toFixed(1)}"/>`).join('')}</svg>
        ${L.map((l, k) => `<i class="ball3 ${k === 0 ? 'f' : ''}" style="--ly:${l}vh;--x:${X[k]}%;--s:${S[k]};top:${l}vh;transform-origin:50% -${l}vh;--d:${6 + k * 1.3}s"></i>`).join('')}
        <div class="mid3"><p class="num">${n}</p><h2 class="hl" style="font-size:clamp(2.6rem,6.4vw,6.4rem)"><span class="rv-s">${c.title}</span></h2><p class="cap">${c.kicker}</p></div></div>
        <div class="cols">${c.items.map(it => colBlock(it)).join('')}</div></section>` + ch(interlude(c));
    }
    if (t === 5) {
      html += `<section class="sw imp3" data-bg="night" data-ch="${ci}"><div class="top"><p class="num">${n}</p><h2 class="hl"><span class="rv-s">${c.title}</span></h2><p class="cap">${c.kicker}</p></div>
        <div class="cols">${c.items.map(it => colBlock(it)).join('')}</div></section>
      <div class="spacer lamp3" data-scene="lamp" data-bg="night" data-ch="${ci}" style="height:460vh"><div class="pin"><div class="ov">
        <p class="t c mid" data-a=".06" data-b=".44">${md(c.line)}</p><p class="t c small" data-a=".5" data-b=".95">${c.tip.b}</p></div></div></div>`;
    }
    if (t === 6) {
      const cols = c.cols.slice(0, 4);
      html += `<section class="sw cyc3" data-bg="night" data-ch="${ci}"><div class="top"><p class="num">${n}</p><h2 class="hl"><span class="rv-s">${c.title}</span></h2></div>
        <div class="cols" style="--n:${cols.length}">${cols.map(it => colBlock(it)).join('')}</div></section>`;
    }
    if (t === 7) {
      html += `<div class="spacer fol3" data-scene="land" data-mode="follow" data-bg="night" data-ch="${ci}" style="height:${(nTips + 1) * 120}vh"><div class="pin">
        <div class="intro7"><p class="num">${n}</p><h2 class="hl"><span class="rv-s">${c.title}</span></h2><p class="mid">${md(c.text)}</p></div>
        ${C.map((k, j) => `<div class="tipc ${j % 2 ? 'l' : 'r'}" data-j="${j}"><div class="im">${fig(k.tip.fig || k.fig)}</div><div><p class="cap">${nn(j)} · ${U.tipLabel}</p><h3>${k.tip.h}</h3><p class="small">${k.tip.b}</p></div></div>`).join('')}</div></div>
      <section class="sw end3" data-bg="day" data-ch="${ci}">${fig(heroFig)}<p class="cap">${U.finKicker}</p><p class="big rv">${words(plain(U.finLead))}</p><p class="small" style="margin:0 auto">${P.end}</p>
        <div class="links"><a class="pillbtn up" href="#">${U.top}</a><a class="pillbtn" href="aprende.html">${U.other}</a></div></section>`;
    }
  });
  html += `<footer class="sw foot3" data-bg="night" data-ch="${C.length}"><h2 class="hl"><span>NUUS</span><span class="r">${P.name}</span></h2><div class="cap">${U.chapter}s · ${C.length} &nbsp;—&nbsp; ${P.tag}</div></footer>`;

  document.body.innerHTML = `
    <div class="grain"></div><canvas class="webgl"></canvas>
    <header class="hdr"><a class="logo" href="index.html" aria-label="Nuus">${emblem}</a>
      <a class="note-btn" href="aprende.html"><span>${U.portals}</span><i><s></s><s></s><s></s><s></s></i></a></header>
    <div class="chap"><div class="dots-ind">${C.map(() => '<i></i>').join('')}</div><span></span></div>
    <svg class="sqg" viewBox="0 0 76 26"><path pathLength="1" d="M2 18C10 2 18 2 24 14S38 24 46 12 62 2 74 10"/></svg>
    <main>${html}</main>
    <div class="enter" style="background:${T.night};color:${T.nInk}"><div class="enter-in"><div class="emb">${emblem}</div><small><span class="pc">0</span> % · ${U.loading}</small><button class="enter-btn">${U.enter}</button></div></div>`;
  document.body.classList.add('locked');

  /* ───────── 3D ───────── */
  const canvas = $('.webgl');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(T.night);
  const cam = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, .1, 300);
  scene.add(new THREE.AmbientLight(0xffffff, 1.0));
  const sun = new THREE.DirectionalLight(0xffffff, .55); sun.position.set(4, 7, 6); scene.add(sun);

  const mix = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
  const cv = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };

  const spotsTex = (base, spot, size = 768) => cv(size, size, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, size, size); g.fillStyle = spot;
    for (let i = 0; i < 38; i++) {
      const x = rnd() * size, y = rnd() * size, a = rnd() * 3.14, rx = 34 + rnd() * 70, ry = 18 + rnd() * 34;
      for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) {
        g.beginPath(); g.ellipse(x + dx, y + dy, rx, ry, a, 0, 7); g.fill();
        g.beginPath(); g.ellipse(x + dx + rx * .5, y + dy + ry * .3, rx * .55, ry * .8, a + .5, 0, 7); g.fill();
      }
    }
  });
  const spots = (base, spot, rep) => { const t = spotsTex(base, spot); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); return t; };
  const dotsTex = (base, dot, size = 512, step = 36) => { const t = cv(size, size, (g) => { g.fillStyle = base; g.fillRect(0, 0, size, size); g.fillStyle = dot; for (let y = 0; y < size / step; y++) for (let x = 0; x < size / step; x++) { g.beginPath(); g.arc((x + (y % 2 ? .5 : 0) + .25) * step, (y + .5) * step, step * .22, 0, 7); g.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

  /* — colinas + figura + estrellas (escena "land") — */
  const land = new THREE.Group(); scene.add(land);
  const hill = (rx, ry, rz, x, y, z, rep) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 48), new THREE.MeshLambertMaterial({ map: spots(T.day, T.night, rep) }));
    m.scale.set(rx, ry, rz); m.position.set(x, y, z); land.add(m); return m;
  };
  hill(7.5, 1.7, 4.8, 0, -1.7, 0, [3, 1.6]);
  hill(6.5, 2.4, 4.4, -10, -1.9, -1.5, [3, 1.6]);
  hill(7, 2.2, 4.4, 10.5, -2, -2.5, [3, 1.6]);
  hill(5.5, 1.2, 2.8, -4.6, -1.15, 4.8, [2.4, 1.2]);
  hill(5.5, 1.3, 2.8, 5, -1.25, 5.2, [2.4, 1.2]);
  hill(14, 3.4, 6, 0, -3.5, -10, [4, 1.6]);
  const glowTex = cv(512, 512, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); r.addColorStop(0, mix(T.night, T.day, .42) + 'ff'); r.addColorStop(.55, mix(T.night, T.day, .2) + '99'); r.addColorStop(1, T.night + '00'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(40, 22), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false }));
  glow.position.set(0, 4, -16); land.add(glow);
  const starsG = new THREE.BufferGeometry(); const sp = [];
  for (let i = 0; i < 320; i++) sp.push((rnd() - .5) * 70, 2 + rnd() * 18, -8 - rnd() * 30);
  starsG.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(starsG, new THREE.PointsMaterial({ color: T.day, size: .09, transparent: true, opacity: .75, depthWrite: false }));
  land.add(stars);
  let figMesh = null;
  const loadFig = (name, color) => new Promise(res => {
    const im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
      const g = c.getContext('2d'); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      res({ t, a: im.width / im.height });
    };
    im.src = BASE + 'img/fig/' + name + '.png';
  });
  const figReady = loadFig(heroFig, T.fig).then(({ t, a }) => {
    const h = heroFig === 'hug' ? 2.3 : 2.5;
    figMesh = new THREE.Mesh(new THREE.PlaneGeometry(h * a, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .05 }));
    figMesh.position.set(0, h / 2 - .03, .4); land.add(figMesh);
  });

  /* — túnel (una sola vez en toda la página) — */
  const tunnel = new THREE.Group(); scene.add(tunnel);
  {
    const tex = cv(1024, 256, (g, w, h) => {
      g.fillStyle = T.night; g.fillRect(0, 0, w, h); g.fillStyle = T.day;
      const wave = x => 11 * Math.sin(x / w * 6.2832 * 22) + 5 * Math.sin(x / w * 6.2832 * 9);
      g.beginPath(); g.moveTo(0, h * .22 + wave(0));
      for (let x = 0; x <= w; x += 4) g.lineTo(x, h * .22 + wave(x));
      for (let x = w; x >= 0; x -= 4) g.lineTo(x, h * .62 + wave(x));
      g.closePath(); g.fill();
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(1, 26);
    const geo = new THREE.CylinderGeometry(4.2, 4.2, 160, 128, 1, true); geo.rotateX(Math.PI / 2);
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: true }));
    mesh.position.z = -78; tunnel.add(mesh);
  }

  /* — bolas que caen (las "latas") — */
  const drops = new THREE.Group(); scene.add(drops);
  const dropBalls = [];
  for (let i = 0; i < 9; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(.95, 48, 32), new THREE.MeshLambertMaterial({ map: i % 3 === 1 ? dotsTex(T.night, T.day) : spots(T.day, T.night, [1.3, 1]) }));
    const x = (i - 4) * 2.0; m.userData = { x, rest: -2.2 + Math.pow(i - 4, 2) * .16, off: i * .075, rz: (rnd() - .5) * 2 };
    m.position.set(x, 12, 0); drops.add(m); dropBalls.push(m);
  }
  drops.position.y = -.4;

  /* — objeto Nuus (cubo de corcho, botón, cuerda y bola) — */
  const obj = new THREE.Group(); scene.add(obj);
  let rope, knob, objCube;
  {
    const cork = cv(512, 512, (g, w, h) => {
      g.fillStyle = '#C8935E'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 9000; i++) { const l = 40 + rnd() * 30; g.fillStyle = `hsl(${24 + rnd() * 8},${48 + rnd() * 20}%,${l}%)`; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 5, 2 + rnd() * 4); }
      for (let i = 0; i < 1400; i++) { g.fillStyle = 'rgba(70,35,15,.5)'; g.fillRect(rnd() * w, rnd() * h, 1.2, 1.2); }
    });
    cork.wrapS = cork.wrapT = THREE.RepeatWrapping; cork.repeat.set(.5, .5);
    const corkMat = new THREE.MeshStandardMaterial({ map: cork, roughness: .95, metalness: 0 });
    const rr = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
    objCube = new THREE.Mesh(new THREE.ExtrudeGeometry(rr(2.6, 2.6, .1), { depth: .5, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 3, curveSegments: 8 }), corkMat);
    objCube.position.z = -.25; obj.add(objCube);
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(.72, .72, .16, 64), corkMat); btn.rotation.x = Math.PI / 2; btn.position.set(0, .35, .42); obj.add(btn);
    rope = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1, 8), new THREE.MeshStandardMaterial({ color: '#EADFC8', roughness: .9 }));
    rope.position.set(0, -1.3, .1); obj.add(rope);
    knob = new THREE.Mesh(new THREE.SphereGeometry(.34, 40, 28), corkMat); obj.add(knob);
    const l1 = new THREE.PointLight(0xfff0dd, 28, 30); l1.position.set(-3, 3, 6); obj.add(l1);
  }
  const setRope = ext => { const len = 1.1 + ext * 3.2; rope.scale.y = len; rope.position.y = -1.3 - len / 2; knob.position.set(0, -1.3 - len - .3, .1); };

  /* — esferas flotantes (la "lámpara") — */
  const lamp = new THREE.Group(); scene.add(lamp);
  const floaters = [];
  {
    const dark = mix(T.night, '#000000', .55);
    for (let i = 0; i < 20; i++) {
      const r = .22 + rnd() * .75, g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), new THREE.MeshBasicMaterial({ color: dark })));
      const rim = new THREE.Mesh(new THREE.SphereGeometry(r * 1.07, 32, 24), new THREE.MeshBasicMaterial({ color: T.day, side: THREE.BackSide })); g.add(rim);
      const a = rnd() * 6.28, d = 3.2 + rnd() * 6.5;
      g.userData = { x: Math.cos(a) * d * 1.25, y: (rnd() - .5) * 9, z: -2 + rnd() * 4, sp: .4 + rnd() * .9, ph: rnd() * 6.28, ox: 0, oy: 0 };
      lamp.add(g); floaters.push(g);
    }
  }

  /* ── cámara ── */
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  addEventListener('pointermove', e => { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = -(e.clientY / innerHeight * 2 - 1); });
  const look = new THREE.Vector3();
  const setCam = (pos, tgt, fit = true) => { const f = fit ? Math.max(1, Math.pow(1.25 / cam.aspect, .6)) : 1, z = tgt[2] + (pos[2] - tgt[2]) * f; cam.position.set(pos[0] * f + ptr.sx * .35, tgt[1] + (pos[1] - tgt[1]) * f + ptr.sy * .2, z); look.set(tgt[0], tgt[1], tgt[2]); cam.lookAt(look); };
  const kf = (a, b, p) => a.map((v, i) => lerp(v, b[i], p));
  const bounce = x => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; };

  const sceneFns = {
    land(p, el, t) {
      const mode = el.dataset.mode;
      land.visible = true; land.position.set(0, 0, 0);
      stars.material.opacity = .55 + .25 * Math.sin(t * 1.4);
      if (figMesh) { figMesh.lookAt(cam.position.x, figMesh.position.y, cam.position.z); figMesh.rotation.z = Math.sin(t * .8) * .012; figMesh.visible = true; }
      if (mode === 'hero') { const q = ease(p); setCam(kf([0, 1.5, 9.2], [0, 2.4, 11.2], q), kf([0, 1.8, 0], [0, 2.3, 0], q)); }
      if (mode === 'woman') { const q = ease(p); setCam(kf([-4.5, 1.1, 6.4], [4.2, 1.7, 5.2], q), [0, 1.5, 0]); }
      if (mode === 'typo') { setCam(kf([0, 1.2, 10.5], [0, 1.6, 9.5], p), [0, 2.2, 0]); }
      if (mode === 'follow') { const a = lerp(-.7, .7, p), r = 8.5; setCam([Math.sin(a) * r, 1.5 + p * .6, Math.cos(a) * r], [0, 1.7, 0]); }
    },
    tunnel(p) {
      tunnel.visible = true; scene.fog = new THREE.Fog(T.night, 8, 46);
      const q = clamp((p - .06) / .88);
      setCam([0, 0, lerp(8, -112, q)], [0, 0, lerp(8, -112, q) - 10], false);
    },
    cans(p) {
      drops.visible = true;
      dropBalls.forEach(m => {
        const u = clamp((p * 1.5 - m.userData.off) / .55), b = bounce(u);
        m.position.y = m.userData.rest + (1 - b) * (12 - m.userData.rest);
        m.rotation.z = m.userData.rz * (1 - u) * 2; m.rotation.y += .004;
      });
      setCam([0, 0, 11], [0, -.6, 0]);
    },
    obj(p, el, t) {
      obj.visible = true; setRope(ease(clamp(p * 1.1)));
      obj.position.set(Math.sin(p * 3.14) * 0, 0, 0);
      obj.rotation.set(Math.sin(t * .5) * .05, lerp(-.5, .5, p) + Math.sin(p * 6) * .1, 0);
      setCam([0, -.6, lerp(10.5, 8, ease(p))], [0, -.9, 0]);
    },
    lamp(p, el, t) {
      lamp.visible = true; obj.visible = true; setRope(.35 + .35 * Math.sin(t * .8) ** 2);
      obj.rotation.set(0, Math.sin(t * .4) * .25, 0); obj.position.set(0, -.2, 0); obj.scale.setScalar(.85);
      floaters.forEach(g => {
        const u = g.userData;
        g.position.set(u.x + Math.sin(t * u.sp + u.ph) * .5 + u.ox, ((u.y + p * 5 * u.sp + 10) % 20) - 10 + u.oy, u.z);
        const dx = g.position.x - ptr.x * 8, dy = g.position.y - ptr.y * 4.5, d = Math.hypot(dx, dy);
        const f = d < 2.8 ? (2.8 - d) * .35 : 0; u.ox += (dx / (d || 1) * f - u.ox * .06) * .6; u.oy += (dy / (d || 1) * f - u.oy * .06) * .6;
      });
      setCam([0, 0, 11], [0, 0, 0]);
    }
  };
  const groups = { land: [land], tunnel: [tunnel], cans: [drops], obj: [obj], lamp: [lamp, obj] };
  const all = [land, tunnel, drops, obj, lamp];
  const spacers = $$('[data-scene]');
  const tick = t => {
    t /= 1000;
    ptr.sx += (ptr.x - ptr.sx) * .05; ptr.sy += (ptr.y - ptr.sy) * .05;
    const vh = innerHeight; let best = null, bestA = 0;
    spacers.forEach(el => {
      const r = el.getBoundingClientRect(), a = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      if (a > bestA) { bestA = a; best = el; }
    });
    all.forEach(g => g.visible = false);
    scene.fog = null; obj.scale.setScalar(1);
    if (best) {
      const r = best.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - vh));
      best._p = p;
      sceneFns[best.dataset.scene](p, best, t);
      /* texto superpuesto / palabras */
      $$('.ov .t', best).forEach(e => { const o = win(p, +e.dataset.a, +e.dataset.b, .05); e.style.opacity = o; e.style.transform = `translateY(${(1 - o) * 24}px)`; });
      if (best.dataset.mode === 'typo') {
        const ws = $$('.wd', best), n = ws.length;
        ws.forEach((w, i) => { const c = (i + .5) / n, o = win(p, c - .5 / n * .9, c + .5 / n * .9, .5 / n); w.style.opacity = o; w.style.left = (8 + ((i * 37) % 52)) + '%'; w.style.top = (22 + ((i * 29) % 46)) + '%'; w.style.transform = `translateY(${(.5 - (p * n - i)) * 40}px)`; });
      }
      if (best.dataset.scene === 'tunnel') { const lab = $('.lab', best); lab.style.opacity = 1 - clamp((p - .55) / .12) ; lab.style.transform = `scale(${1 + p * .15})`; }
      if (best.dataset.mode === 'follow') {
        const tips = $$('.tipc', best), n = tips.length;
        $('.intro7', best).style.opacity = 1 - clamp((p - .06) / .08);
        tips.forEach((e, i) => { const c = (i + 1) / (n + 1), o = win(p, c - .45 / (n + 1), c + .45 / (n + 1), .5 / (n + 1)); e.style.opacity = o; e.style.transform = `translateY(${(1 - o) * 30}px)`; });
      }
      if (best.dataset.mode === 'hero') { $('h1', best).style.opacity = 1 - clamp((p - .1) / .35); $('.kick', best).style.opacity = 1 - clamp((p - .05) / .3); $('.hint', best).style.opacity = 1 - clamp(p / .1); }
    }
    renderer.render(scene, cam);
  };
  const resize = () => { renderer.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
  addEventListener('resize', resize);

  /* ───────── scroll suave + animaciones DOM ───────── */
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (!reduced && window.Lenis) {
    lenis = new Lenis({ lerp: .085, wheelMultiplier: .9 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0); lenis.stop();
  }
  gsap.ticker.add(tick);

  const secs = $$('main > *');
  const label = $('.chap span'), dotsI = $$('.dots-ind i');
  const setActive = el => {
    const bg = el.dataset.bg || 'night', ci = +el.dataset.ch || 0;
    document.body.dataset.bg = bg;
    label.textContent = ci === 0 ? (el.dataset.label || U.home) : `${nn(ci - 1)} / ${nn(C.length - 1)} · ${C[ci - 1].title}`;
    dotsI.forEach((d, i) => d.className = i + 1 === ci ? 'on' : i + 1 < ci ? 'done' : '');
  };
  secs.forEach(s => ScrollTrigger.create({ trigger: s, start: 'top 50%', end: 'bottom 50%', onToggle: self => self.isActive && setActive(s) }));
  setActive(secs[0]);

  /* palabras reveladas con el scroll */
  $$('.rv').forEach(el => {
    const w = $$('.w', el);
    gsap.fromTo(w, { opacity: .12 }, { opacity: 1, stagger: .12, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: true } });
  });
  $$('.rv-s').forEach(el => gsap.from(el, { yPercent: 40, opacity: 0, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));
  /* líneas finas que se dibujan */
  $$('.dl').forEach(el => gsap.to(el, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: el.closest('section') || el, start: 'top 75%', end: 'top 25%', scrub: true } }));
  /* scroll horizontal: filas de palabras */
  $$('.row').forEach(row => {
    const dir = +row.dataset.dir;
    gsap.fromTo(row, { xPercent: dir < 0 ? 4 : -30 }, { xPercent: dir < 0 ? -34 : 6, ease: 'none', scrollTrigger: { trigger: row.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  /* línea ondulada de progreso */
  const sq = $('.sqg path');
  addEventListener('scroll', () => { const l = Math.max(1, document.documentElement.scrollHeight - innerHeight); sq.style.setProperty('--o', 1 - clamp(scrollY / l)); }, { passive: true });
  $$('.pillbtn[href="#tunel"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); lenis ? lenis.scrollTo('#tunel', { duration: 2.4 }) : $('#tunel').scrollIntoView({ behavior: 'smooth' }); }));
  $$('.up').forEach(a => a.onclick = e => { e.preventDefault(); lenis ? lenis.scrollTo(0, { duration: 3 }) : scrollTo(0, 0); });

  /* ───────── entrada ───────── */
  history.scrollRestoration = 'manual';
  let entered = false;
  const loads = [...new Set($$('.fig').map(f => f.style.getPropertyValue('--m').slice(4, -1)))];
  Promise.all([document.fonts.ready, figReady, ...loads.map(u => new Promise(r => { const im = new Image(); im.onload = im.onerror = r; im.src = u; }))]).then(() => {
    const o = { v: 0 };
    gsap.to(o, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => { $('.enter .pc').textContent = Math.round(o.v); }, onComplete: () => $('.enter').classList.add('ready') });
  });
  $('.enter-btn').onclick = () => {
    entered = true;
    const en = $('.enter');
    gsap.set(en, { clipPath: 'circle(150% at 50% 50%)' });
    gsap.to(en, { clipPath: 'circle(0% at 50% 50%)', duration: 1.3, ease: 'power3.inOut', onComplete: () => en.remove() });
    document.body.classList.remove('locked');
    scrollTo(0, 0); if (lenis) { lenis.scrollTo(0, { immediate: true, force: true }); lenis.start(); }
    gsap.from('.hero3 h1 .l', { opacity: 0, y: 40, filter: 'blur(14px)', duration: 1.5, stagger: .09, ease: 'power3.out', delay: .45 });
    gsap.from('.hero3 .kick', { opacity: 0, duration: 1.4, delay: 1.1 });
    ScrollTrigger.refresh();
  };
  addEventListener('load', () => { if (!entered) scrollTo(0, 0); ScrollTrigger.refresh(); });
  if (/skip/.test(location.search)) setTimeout(() => $('.enter-btn') && $('.enter-btn').click(), 1500);
}
