/* NUUS · portales de aprendizaje — motor (Lenis + GSAP/ScrollTrigger, sin build) */
(function () {
  'use strict';
  const D = window.NUUS, U = D.ui;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const key = (location.hash || '').replace('#', '');
  const P = D.portals[key];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t * t * (3 - 2 * t);
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  history.scrollRestoration = 'manual';
  addEventListener('hashchange', () => location.reload());

  /* figuras: [ancho, alto] de la máscara */
  const FIG = { hug:[1600,1948], cole:[652,1136], c1:[1700,2516], c2:[1408,2496], c3:[1572,2072], c4:[1860,1888], c5:[1252,1880], c6:[1192,2136], o1:[1304,1932], o2:[1152,1912], o3:[1348,1364] };
  const BASE = new URL('.', location.href).href;
  const fig = (k, cls = '') => { const f = FIG[k]; return `<i class="fig ${cls}" style="--m:url(${BASE}img/fig/${k}.png);aspect-ratio:${f[0]}/${f[1]}"></i>`; };
  const TEX = ['dots', 'dots', 'dots', 'dots'];

  let seed = 11;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const rr = (a, b) => a + rnd() * (b - a);

  /* texto → palabras (admite *cursiva*) */
  function words(str) {
    let it = false, out = [];
    str.split(' ').forEach(w => {
      const open = w.startsWith('*'), close = /\*[^\w*]*$/.test(w) && w.replace(/^\*/, '').includes('*') || (open && /\*[^\w*]*$/.test(w.slice(1)));
      if (open) it = true;
      const clean = w.replace(/\*/g, '');
      out.push(`<span class="w">${it ? '<em>' + clean + '</em>' : clean} </span>`);
      if (close) it = false;
    });
    return out.join('');
  }
  const md = s => s.replace(/\*(.+?)\*/g, '<em>$1</em>');

  const emblem = (w = 42) => `<svg viewBox="0 0 60 80" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
    <rect x="2" y="2" width="56" height="76" rx="28"/><rect x="8" y="8" width="44" height="64" rx="22" stroke-width="1"/>
    <rect x="21" y="21" width="18" height="18" rx="6" fill="currentColor" stroke="none"/>
    <path d="M30 39v14" stroke-width="2.4" stroke-linecap="round"/><circle cx="30" cy="57" r="3.6" fill="currentColor" stroke="none"/></svg>`;

  /* ───────── selector de portales ───────── */
  if (!P) return selector();
  function selector() {
    document.title = 'Nuus · Aprendizaje';
    const order = ['casa', 'oficina', 'cole'];
    const ballsHtml = order.map(k => {
      const p = D.portals[k], t = p.theme;
      const bg = k === 'cole' ? t.c1 : t.c2, fg = k === 'cole' ? t.c2 : t.c1;
      return `<a class="sel-b" href="#${k}" data-k="${k}" style="--bg:${bg};--sh:${fg}">
        <i class="half" style="background:${bg};box-shadow:0 0 0 1.5px #371718 inset, 0 0 0 12px #FCFBF5, 0 0 0 13.5px ${k === 'cole' ? '#371718' : bg}"></i>
        <i class="sel-tex" style="position:absolute;inset:0;border-radius:50%;overflow:hidden"><span style="position:absolute;inset:0;background:${fg};opacity:.16;-webkit-mask:url(img/tex/${k === 'casa' ? 'dots' : k === 'oficina' ? 'waves' : 'cells'}.svg) 0 0/${k === 'oficina' ? 34 : k === 'casa' ? 30 : 100}px repeat;mask:url(img/tex/${k === 'casa' ? 'dots' : k === 'oficina' ? 'waves' : 'cells'}.svg) 0 0/${k === 'oficina' ? 34 : k === 'casa' ? 30 : 100}px repeat"></span></i>
        ${fig(p.selFig, 'fg').replace('class="fig fg"', 'class="fig fg" ')}
        <b>${p.name}<small>${p.tag}</small></b></a>`;
    }).join('');
    document.body.innerHTML = `<div class="grain"></div><div class="sel-fade"></div>
      <section class="sel"><div class="sel-in">
        <div class="logo" style="position:relative;left:0;top:0;transform:none;width:54px;height:72px">${emblem()}</div>
        <p class="kicker">${U.selKicker}</p><h1 class="title sm">${U.selTitle}</h1><p class="lead">${U.selLead}</p>
        <div class="sel-balls">${ballsHtml}</div></div></section>`;
    $$('.sel-b .fg').forEach(f => { f.style.background = f.closest('.sel-b').style.getPropertyValue('--sh'); });
    $$('.sel-b').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const r = a.getBoundingClientRect(), f = $('.sel-fade');
      f.style.background = a.style.getPropertyValue('--bg');
      f.style.clipPath = `circle(0% at ${r.left + r.width / 2}px ${r.top + r.height / 2}px)`;
      gsap.to(f, { clipPath: `circle(150% at ${r.left + r.width / 2}px ${r.top + r.height / 2}px)`, duration: 1, ease: 'power3.in', onComplete: () => { location.hash = a.dataset.k; } });
    }));
    gsap.from('.sel-in > *', { y: 40, opacity: 0, duration: 1.1, stagger: .12, ease: 'power3.out' });
    gsap.from('.sel-b', { scale: .6, opacity: 0, duration: 1.2, stagger: .15, ease: 'back.out(1.4)', delay: .5 });
  }
  if (!P) return;
  import("./portal.js").then(m => m.start(P, key));
  return;

  /* ───────── portal ───────── */
  const T = P.theme;
  Object.entries({ c1: T.c1, c2: T.c2, ink1: T.ink1, ink2: T.ink2, sh1: T.sh1, sh2: T.sh2 }).forEach(([k, v]) => document.body.style.setProperty('--' + k, v));
  document.body.dataset.t = '1'; document.body.dataset.portal = key;
  document.title = 'Nuus · ' + P.name;
  const tcol = t => t === 1 ? T.c1 : T.c2;
  const tink = t => t === 1 ? T.ink1 : T.ink2;

  /* colinas con manchas, como en la referencia */
  function hills() {
    const path = (base, amp, bump, bw) => {
      let p1 = rr(0, 6), p2 = rr(0, 6), s = 'M0 430 L';
      for (let i = 0; i <= 120; i++) {
        const x = i / 120;
        const y = base + amp * Math.sin(x * 2.4 * 6.283 + p1) + amp * .5 * Math.sin(x * 5.1 * 6.283 + p2) - bump * Math.exp(-Math.pow((x - .5) / bw, 2));
        s += (i ? ' L' : '') + (x * 1440).toFixed(0) + ' ' + y.toFixed(1);
      }
      return s + ' L1440 430Z';
    };
    const sp = [];
    for (let i = 0; i < 9; i++) { const x = rr(0, 180), y = rr(0, 150), rx = rr(12, 30), ry = rr(8, 18), a = rr(0, 180); sp.push(`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" transform="rotate(${a.toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`); }
    return `<svg viewBox="0 0 1440 430" preserveAspectRatio="none" aria-hidden="true">
      <defs><pattern id="spots" width="180" height="150" patternUnits="userSpaceOnUse"><rect width="180" height="150" style="fill:var(--sh)"/><g style="fill:var(--bg)">${sp.join('')}</g></pattern></defs>
      <path class="h1" d="${path(190, 14, 20, .3)}" style="fill:var(--sh);opacity:.2"/>
      <path class="h2" d="${path(235, 18, 70, .17)}" fill="url(#spots)"/>
      <path class="h3" d="${path(345, 12, 30, .3)}" style="fill:var(--sh)"/></svg>`;
  }

  /* bolas */
  function ball(cx, cy, r, o = {}) {
    const tex = o.tex || TEX[Math.floor(rnd() * 4)];
    const cls = ['bl', o.solid ? 'solid' : o.word ? 'word' : 't-' + tex, o.cls || ''].join(' ');
    return `<b class="${cls}" data-s="${(o.s || rr(.3, 1.2)).toFixed(2)}" data-ph="${rr(0, 6.28).toFixed(2)}" style="left:${((cx - r) / 178 * 100).toFixed(2)}%;top:${(cy - r)}%;width:${(r * 2).toFixed(1)}vmin;height:${(r * 2).toFixed(1)}vmin;--d:${rr(5, 9).toFixed(1)}s;--dl:-${rr(0, 8).toFixed(1)}s${o.style ? ';' + o.style : ''}"><i class="bl-in">${o.word ? `<span class="tx">${o.word}</span>` : ''}</i></b>`;
  }
  /* reparto sin solaparse alrededor de un centro libre */
  function scatter(list, free) {
    const placed = [], out = [];
    list.forEach(item => {
      for (let n = 0; n < 400; n++) {
        const r = item.r, x = rr(r + 3, 178 - r - 3), y = rr(r + 4, 100 - r - 4);
        const dx = (x - 89) / free[0], dy = (y - 50) / free[1];
        if (dx * dx + dy * dy < 1) continue;
        if (placed.every(p => Math.hypot(p.x - x, p.y - y) > p.r + r + 1.5)) { placed.push({ x, y, r }); out.push(ball(x, y, r, item.o)); return; }
      }
    });
    return out.join('');
  }
  const deco = () => '';

  /* ───────── escenas ───────── */
  const S = {};
  S.hero = (s) => `<section class="sec hero" data-t="1" data-ch="0" data-label="${U.home}">
    <div class="hero-stage"><p class="kicker hero-k">${s.kicker}</p>
    <h1 class="hero-title" aria-label="${s.title}">${[...s.title].map(c => c === ' ' ? '<span class="sp"></span>' : `<span class="l">${c}</span>`).join('')}</h1>
    <div class="hero-ground">${hills()}${fig(s.fig, 'hero-fig')}</div>
    <div class="hint"><i></i><span>${U.scroll}</span></div></div></section>`;

  S.reveal = (s, c) => `<section class="sec reveal" data-t="${c.t}" data-ch="${c.ci}"><div class="reveal-in">
    ${s.kicker ? `<p class="kicker">${s.kicker}</p>` : ''}<p class="lead rv">${words(s.text)}</p></div>${deco(4)}</section>`;

  S.tunnel = (s, c) => `<section class="sec tunnel" data-t="${c.from}" data-to="${c.t}" data-ch="${c.ci}" style="--from:${tcol(c.from)};--to:${tcol(c.t)}">
    <div class="tun-pin" style="background:${tcol(c.from)}"><svg class="tun-svg" viewBox="-50 -50 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>
    <div class="tun-fill"></div>
    <div class="tun-pill" style="--pill:${tcol(c.from)};--pillfg:${tink(c.from)}"><small>${P.chapterLabel} ${String(c.ci).padStart(2, '0')}</small><b>${s.title}</b></div></div></section>`;

  S.intro = (s, c) => `<section class="sec intro" data-t="${c.t}" data-ch="${c.ci}">
    <div class="intro-num">${String(c.ci).padStart(2, '0')}</div>
    <div class="intro-body"><p class="kicker">${s.kicker}</p><h2 class="title">${c.title}</h2><p class="lead rv">${words(s.text)}</p></div>
    <div class="figwrap"><b class="bl t-${s.tex || 'dots'} ball" style="position:absolute;--d:9s"><i class="bl-in"></i></b>${fig(s.fig)}</div>${deco(3)}</section>`;

  S.balls = (s, c) => {
    const items = s.words.map(w => ({ r: rr(8.2, 10.2), o: { word: w, s: rr(.5, 1.1) } }));
    for (let i = 0; i < 11; i++) items.push({ r: rr(2.6, 8), o: { s: rr(.3, 1.3), solid: i % 4 === 0 } });
    return `<section class="sec balls" data-t="${c.t}" data-ch="${c.ci}"><div class="balls-pin">
      <div class="balls-field">${scatter(items, [36, 26])}</div>
      <div class="balls-mid"><div class="balls-lines">${s.lines.map(l => `<p>${md(l)}</p>`).join('')}</div>${fig(s.fig)}</div></div></section>`;
  };

  S.orbit = (s, c) => {
    const n = s.items.length;
    const its = s.items.map((it, k) => {
      const a = -90 + k * 360 / n, x = 50 + Math.cos(a * Math.PI / 180) * 50, y = 50 + Math.sin(a * Math.PI / 180) * 50;
      return `<div class="orb-it" style="left:${x}%;top:${y}%"><div class="cnt"><b class="bl t-${TEX[k % 4]}"><i class="bl-in"></i></b><span class="lb">${it.t}</span></div></div>`;
    }).join('');
    const arrows = Array.from({ length: n }, (_, k) => { const a = -90 + (k + .5) * 360 / n; return `<path d="M-1.8 -1.5L0 0L-1.8 1.5" transform="translate(${(50 + 50 * Math.cos(a * Math.PI / 180)).toFixed(2)} ${(50 + 50 * Math.sin(a * Math.PI / 180)).toFixed(2)}) rotate(${a + 90})" vector-effect="non-scaling-stroke"/>`; }).join('');
    return `<section class="sec orbit" data-t="${c.t}" data-ch="${c.ci}"><div class="orb-pin" style="--R:min(72vw,62vh);--B:min(15vmin,130px);--MID:min(40vw,40vh)">
      <div class="orb-ring"><svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="50" cy="50" r="50" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".45"/><g stroke-width="1.4" vector-effect="non-scaling-stroke">${arrows}</g></svg>${its}</div>
      <div class="orb-mid"><h2 class="title">${s.title}</h2><div class="orb-txt">${s.items.map(it => `<div><h3>${it.t}</h3><p>${it.b}</p></div>`).join('')}</div></div></div></section>`;
  };

  S.tips = (s, c) => `<section class="sec tips" data-t="${c.t}" data-ch="${c.ci}">${s.items.map((it, i) => `
    <article class="tip"><div class="tip-card" >${fig(it.fig)}</div>
    <div class="tip-txt"><p class="kicker">${String(i + 1).padStart(2, '0')} · ${s.label}</p><h3>${it.h}</h3><div class="tip-rule"></div><p class="body">${it.b}</p></div></article>`).join('')}${deco(3)}</section>`;

  S.duo = (s, c) => `<section class="sec duo" data-t="${c.t}" data-ch="${c.ci}"><div class="duo-in">
    <h2 class="title sm">${md(s.title)}</h2>
    <div class="duo-g">${s.items.map((it, i) => `<div class="duo-c"><p class="kicker">${String(i + 1).padStart(2, '0')}</p><h3>${it.h}</h3><p class="body">${it.b}</p></div>`).join('')}</div></div></section>`;

  S.scene = (s, c) => `<section class="sec scene" data-t="${c.t}" data-ch="${c.ci}"><div class="scene-in">
    <div class="scene-fig"><b class="bl t-dots ball" style="--d:10s"><i class="bl-in"></i></b>${fig(s.fig)}</div>
    <p class="lead rv">${words(s.text)}</p></div></section>`;

  S.tip = (s, c) => `<section class="sec tips" data-t="${c.t}" data-ch="${c.ci}"><article class="tip">
    <div class="tip-card">${fig(s.fig)}</div>
    <div class="tip-txt"><p class="kicker">${U.tipLabel}</p><h3>${s.h}</h3><div class="tip-rule"></div><p class="body">${s.b}</p></div></article></section>`;

  S.finale = (s, c) => `<section class="sec finale" data-t="${c.t}" data-ch="${c.ci}"><div class="fin-pin">
    <div class="fin-rope" style="--fh:30vh"></div>
    <div class="fin-in"><p class="kicker">${U.finKicker}</p><p class="lead">${md(U.finLead)}</p><p class="body">${P.end}</p>
      <div class="fin-links"><a class="btn up" href="#">${U.top}</a><a class="btn" href="./">${U.other}</a></div></div></div></section>`;

    /* ───────── montaje ───────── */
  const total = P.chapters.length;
  let cur = 1, html = '';
  P.pre.forEach(s => { const t = s.alt ? 2 : 1; html += S[s.type](s, { t, ci: 0 }); cur = t; });
  P.chapters.forEach((ch, i) => {
    const ci = i + 1, base = cur === 1 ? 2 : 1;
    html += S.tunnel({ title: ch.title }, { from: cur, t: base, ci });
    cur = base;
    ch.scenes.forEach((s, j) => {
      const t = s.alt ? (base === 1 ? 2 : 1) : base;
      html += S[s.type](s, { t, ci, title: ch.title, id: `c${ci}-${j}` });
      cur = t;
    });
  });

  document.body.insertAdjacentHTML('afterbegin', `
    <div class="grain"></div><div class="stars"></div>
    <header class="hdr"><a class="hdr-l" href="./"><span>${U.portals} ·&nbsp;</span>${P.name}</a>
      <a class="logo" href="./" aria-label="Nuus">${emblem()}</a>
      <a class="note-btn" href="./" aria-label="${U.portals}"><span>${U.portals}</span><i><s></s><s></s><s></s><s></s></i></a></header>
    <div class="rope"></div>
    <div class="chap"><div class="dots-ind">${P.chapters.map(() => '<i></i>').join('')}</div><span></span></div>
    <main>${html}</main>
    <div class="enter" style="background:${T.c1};color:${T.ink1}"><div class="enter-in"><div class="emb">${emblem()}</div><small><span class="pc">0</span> % · ${U.loading}</small><button class="enter-btn">${U.enter}</button></div></div>`);
  document.body.classList.add('locked');

  /* estrellas (puntos con parallax) */
  const stars = $('.stars');
  const starEls = Array.from({ length: 34 }, () => {
    const i = document.createElement('i'), s = rr(2, 5);
    i.style.width = i.style.height = s + 'px';
    i._x = rnd() * 100; i._y = rnd() * 100; i._s = rr(.04, .22);
    stars.appendChild(i); return i;
  });

  /* precarga + pantalla de entrada */
  const loads = [...new Set($$('.fig').map(f => f.style.getPropertyValue('--m').slice(4, -1)))];
  let lenis = null;
  Promise.all([document.fonts.ready, ...loads.map(u => new Promise(r => { const im = new Image(); im.onload = im.onerror = r; im.src = u; }))]).then(() => {
    const o = { v: 0 };
    gsap.to(o, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => { $('.enter .pc').textContent = Math.round(o.v); }, onComplete: () => $('.enter').classList.add('ready') });
  });
  let entered = false;
  $('.enter-btn').onclick = () => {
    entered = true;
    const en = $('.enter');
    gsap.to(en, { clipPath: 'circle(0% at 50% 50%)', duration: 1.3, ease: 'power3.inOut', onComplete: () => en.remove() });
    gsap.set(en, { clipPath: 'circle(150% at 50% 50%)' });
    document.body.classList.remove('locked');
    scrollTo(0, 0); if (lenis) { lenis.scrollTo(0, { immediate: true, force: true }); lenis.start(); }
    gsap.from('.hero-title .l', { opacity: 0, y: 40, filter: 'blur(14px)', duration: 1.5, stagger: .09, ease: 'power3.out', delay: .45 });
    gsap.from('.hero-k', { opacity: 0, duration: 1.4, delay: 1.1 });
    gsap.from('.hero-ground svg', { yPercent: 40, duration: 1.8, ease: 'power3.out', delay: .2 });
    gsap.from('.hero-fig', { yPercent: 60, opacity: 0, duration: 1.8, ease: 'power3.out', delay: .5 });
    gsap.from('.hint', { opacity: 0, duration: 1, delay: 2 });
    ScrollTrigger.refresh();
  };

  /* ───────── scroll suave + animaciones ───────── */
  gsap.registerPlugin(ScrollTrigger);
  if (!reduced && window.Lenis) {
    lenis = new Lenis({ lerp: .085, wheelMultiplier: .9 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  scrollTo(0, 0);

  const vh = () => innerHeight, vw = () => innerWidth;
  const secs = $$('main .sec');
  const label = $('.chap span'), dotsI = $$('.dots-ind i');
  const rope = $('.rope');
  let ropeMax = 0;
  function onScroll() {
    const y = scrollY, lim = Math.max(1, document.documentElement.scrollHeight - vh());
    const pr = clamp(y / lim);
    ropeMax = vh() * .62;
    const len = ropeMax * (1 - ease(clamp((pr - .02) / .96)));
    rope.style.height = Math.max(0, len) + 'px';
    rope.style.opacity = len < 6 ? 0 : 1;
    const H = vh() + 40;
    starEls.forEach(s => { const yy = ((s._y / 100 * H - y * s._s) % H + H) % H - 20; s.style.transform = `translate(${s._x / 100 * vw()}px,${yy}px)`; });
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  function setActive(sec) {
    const t = +(sec.dataset.t), ci = +sec.dataset.ch;
    document.body.dataset.t = t;
    if (ci === 0) { label.textContent = sec.dataset.label || U.home; }
    else label.textContent = `${String(ci).padStart(2, '0')} / ${String(total).padStart(2, '0')} · ${P.chapters[ci - 1].title}`;
    dotsI.forEach((d, i) => { d.className = i + 1 === ci ? 'on' : i + 1 < ci ? 'done' : ''; });
  }
  secs.forEach(sec => ScrollTrigger.create({ trigger: sec, start: 'top 55%', end: 'bottom 55%', onToggle: s => { if (s.isActive) setActive(sec); } }));
  setActive(secs[0]);

  const prog = (trigger, fn, start = 'top top', end = 'bottom bottom') => {
    ScrollTrigger.create({ trigger, start, end, onUpdate: s => fn(s.progress), onRefresh: s => fn(s.progress) });
    fn(0);
  };
  const scrub = (trigger, tween, start = 'top bottom', end = 'bottom top') =>
    gsap.fromTo(tween.t, tween.from, { ...tween.to, ease: 'none', scrollTrigger: { trigger, start, end, scrub: true } });

  /* hero */
  const hero = $('.hero');
  gsap.to('.hero-title', { yPercent: -60, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: '60% top', scrub: true } });
  gsap.to('.hero-k', { opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: '40% top', scrub: true } });
  gsap.to('.hero-ground', { yPercent: 14, scale: 1.12, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-fig', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hint', { opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: '5% top', end: '25% top', scrub: true } });

  /* texto palabra a palabra */
  $$('.lead.rv').forEach(el => {
    const w = $$('.w', el), host = el.closest('.sec'), isRev = host.classList.contains('reveal');
    gsap.fromTo(w, { opacity: .12, filter: 'blur(3px)' }, { opacity: 1, filter: 'blur(0px)', stagger: .12, ease: 'none',
      scrollTrigger: isRev ? { trigger: host, start: 'top 10%', end: 'bottom 85%', scrub: true } : { trigger: el, start: 'top 85%', end: 'bottom 45%', scrub: true } });
  });

  /* intro */
  $$('.intro').forEach(sec => {
    gsap.fromTo($('.intro-num', sec), { yPercent: 20 }, { yPercent: -25, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from($$('.intro-body > :not(.lead)', sec), { y: 60, opacity: 0, duration: 1.1, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 60%' } });
    gsap.fromTo($('.figwrap .fig', sec), { yPercent: 14, opacity: .0 }, { yPercent: -6, opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 85%', end: 'bottom top', scrub: true } });
    gsap.fromTo($('.figwrap .ball', sec), { scale: .4, rotate: -30 }, { scale: 1, rotate: 40, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* decoración flotante con parallax */
  $$('.deco').forEach(el => {
    const s = +el.dataset.s || .6;
    gsap.fromTo(el, { y: 120 * s }, { y: -260 * s, ease: 'none', scrollTrigger: { trigger: el.closest('.sec'), start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* túnel */
  $$('.tunnel').forEach(sec => {
    const svg = $('.tun-svg', sec), N = 14, K = 9, R0 = 1.1, g = Math.log(160 / R0) / N;
    const X = getComputedStyle(sec).getPropertyValue('--from').trim(), Y = getComputedStyle(sec).getPropertyValue('--to').trim();
    const rings = [];
    for (let i = N - 1; i >= 0; i--) {
      let d = 'M', ph = rr(0, 6.28);
      for (let a = 0; a <= 180; a++) { const th = a / 180 * 6.2832, r = 1 + .028 * Math.sin(20 * th + ph) * (1 + .5 * Math.sin(3 * th)); d += (a ? 'L' : '') + (Math.cos(th) * r).toFixed(4) + ' ' + (Math.sin(th) * r).toFixed(4); }
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', d + 'Z'); p.setAttribute('fill', i % 2 ? X : Y); svg.appendChild(p);
      rings.push({ p, i, prev: i });
    }
    const fill = $('.tun-fill', sec), pill = $('.tun-pill', sec);
    prog(sec, pr => {
      rings.forEach(r => {
        const t = (r.i + pr * K) % N;
        if (t < r.prev - .5) svg.appendChild(r.p);
        r.prev = t;
        r.p.setAttribute('transform', 'scale(' + (R0 * Math.exp(g * t)).toFixed(3) + ')');
      });
      const f = ease(clamp((pr - .66) / .24));
      fill.style.transform = `scale(${f})`;
      pill.style.opacity = 1 - clamp((pr - .58) / .12);
      pill.style.transform = `translate(-50%,-50%) scale(${1 + pr * .18})`;
      if (pr > .8) document.body.dataset.t = sec.dataset.to;
    });
  });

  /* bolas */
  $$('.balls').forEach(sec => {
    const bl = $$('.bl', sec), lines = $$('.balls-lines p', sec), figEl = $('.balls-mid .fig', sec), n = lines.length;
    const inner = bl.map(b => $('.bl-in', b));
    const qx = inner.map(el => gsap.quickTo(el, 'x', { duration: .8, ease: 'power3.out' }));
    const qy = inner.map(el => gsap.quickTo(el, 'y', { duration: .8, ease: 'power3.out' }));
    prog(sec, pr => {
      const H = vh();
      bl.forEach(b => {
        const s = +b.dataset.s, ph = +b.dataset.ph;
        gsap.set(b, { y: (.5 - pr) * s * 1.5 * H, x: Math.sin(pr * 6.28 * 1.5 + ph) * vw() * .02 });
      });
      lines.forEach((l, i) => { const o = clamp(1 - Math.abs(pr * n - (i + .5)) * 1.7); l.style.opacity = ease(o); l.style.transform = `translateY(${(i + .5 - pr * n) * 24}px)`; });
      gsap.set(figEl, { y: (1 - ease(clamp(pr / .28))) * H * .5 });
    });
    sec.addEventListener('pointermove', e => {
      bl.forEach((b, i) => {
        const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = cx - e.clientX, dy = cy - e.clientY, d = Math.hypot(dx, dy), R = r.width * .9 + 80;
        if (d < R) { const f = (1 - d / R) * 50; qx[i](dx / d * f); qy[i](dy / d * f); } else { qx[i](0); qy[i](0); }
      });
    });
  });

  /* órbita */
  $$('.orbit').forEach(sec => {
    const ring = $('.orb-ring', sec), its = $$('.orb-it', sec), cnts = $$('.cnt', sec), txt = $$('.orb-txt > div', sec), n = its.length;
    let last = -1;
    prog(sec, pr => {
      const p = clamp((pr - .08) / .84), rot = -p * (n - 1) * 360 / n;
      gsap.set(ring, { rotation: rot });
      gsap.set(cnts, { rotation: -rot });
      const a = Math.round(p * (n - 1));
      if (a !== last) { last = a; its.forEach((it, i) => it.classList.toggle('on', i === a)); txt.forEach((t, i) => t.classList.toggle('on', i === a)); }
    });
  });

  /* gestos */
  $$('.tip').forEach(tip => {
    const card = $('.tip-card', tip), side = tip.matches(':nth-child(even)') ? 1 : -1;
    gsap.fromTo(card, { y: 140, rotate: 5 * side, scale: .86, opacity: 0 }, { y: 0, rotate: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: tip, start: 'top 85%', end: 'top 25%', scrub: true } });
    gsap.fromTo($('.fig', card), { yPercent: 30 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: tip, start: 'top 80%', end: 'top 20%', scrub: true } });
    gsap.from($$('.tip-txt > *', tip), { y: 50, opacity: 0, stagger: .1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: tip, start: 'top 55%' } });
    gsap.from($('.tip-rule', tip), { scaleX: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: tip, start: 'top 50%' } });
  });

  /* escena con figura */
  $$('.scene').forEach(sec => {
    gsap.fromTo($('.scene-fig .fig', sec), { yPercent: 16 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo($('.scene-fig .ball', sec), { scale: .5, rotate: -30 }, { scale: 1.05, rotate: 40, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.duo').forEach(sec => {
    gsap.from($$('.duo-in > h2, .duo-c', sec), { y: 60, opacity: 0, stagger: .14, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 60%' } });
  });

  /* final */
  $$('.finale').forEach(sec => {
    gsap.fromTo($('.fin-rope', sec), { height: 0 }, { height: '30vh', ease: 'none', scrollTrigger: { trigger: sec, start: 'top 70%', end: 'top 20%', scrub: true } });
    gsap.from($$('.fin-in > *', sec), { y: 40, opacity: 0, stagger: .12, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 40%' } });
    $('.up', sec).onclick = e => { e.preventDefault(); lenis ? lenis.scrollTo(0, { duration: 3 }) : scrollTo(0, 0); };
  });

  if (/skip/.test(location.search)) setTimeout(() => $('.enter-btn') && $('.enter-btn').click(), 1500); /* atajo de desarrollo: ?skip */
  addEventListener('load', () => { if (!entered) scrollTo(0, 0); ScrollTrigger.refresh(); });
})();
