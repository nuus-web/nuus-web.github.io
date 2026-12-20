/* NUUS · motor de portales de aprendizaje (lectura contemplativa, sin ejercicios) */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const BASE = new URL('..', import.meta.url).href;
const FIG = { hug: 1600 / 1948, c1: 1700 / 2516, c2: 1408 / 2496, c3: 1572 / 2072, c4: 1860 / 1888, c5: 1252 / 1880, c6: 1192 / 2136, o1: 1304 / 1932, o2: 1152 / 1912, o3: 1348 / 1364, cole: 652 / 1136 };
const fig = (k, c) => `<i class="fig" style="--m:url(${BASE}img/fig/${k}.png)${c ? ';--c:' + c : ''}"></i>`;
const md = s => s.replace(/\*(.+?)\*/g, '<em>$1</em>');
const nn = i => String(i + 1).padStart(2, '0');

const loadCss = href => new Promise(r => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = BASE + href; l.onload = l.onerror = r; document.head.appendChild(l); });

export async function start(P, key) {
  $$('link[rel=stylesheet][href*="style.css"],link[rel=stylesheet][href*="sw.css"]').forEach(l => l.remove());
  await Promise.all([loadCss('css/landing.css'), loadCss('css/portal.css')]);
  document.body.className = 'pt';
  document.body.removeAttribute('style');
  let C;
  try { C = (await import(`./${key}.js`)).default; } catch (e) { C = null; }
  const T = C ? C.theme : { night: '#2E0606', day: '#FCFBF5', ink: '#2E0606', acc: '#F5EF9C', soft: '#F4D1DA' };
  const st = document.body.style;
  st.setProperty('--night', T.night); st.setProperty('--day', T.day); st.setProperty('--ink', T.ink); st.setProperty('--acc', T.acc); st.setProperty('--soft', T.soft);
  document.title = 'Nuus · ' + P.name;

  const head = `<div class="grain"></div><header class="hd" data-t="light"><a class="logo" href="index.html">Nuus</a><span class="mid" id="mid"></span><nav><a href="aprende.html">Portales</a></nav></header>`;
  if (!C) {
    document.body.innerHTML = head + `<main><section class="pt-soon" data-hd="light"><p class="br">Portal ${P.name}</p><h1 class="d1">En preparación</h1><p class="p" style="margin:0 auto">Estamos escribiendo este recorrido con su propio tono. Vuelve pronto.</p><a class="pill" style="justify-self:center;border:1px solid currentColor;border-radius:99px;padding:14px 26px;font:500 .72rem var(--sans);letter-spacing:.14em;text-transform:uppercase" href="aprende.html">Volver a los portales</a></section></main>`;
    return;
  }

  /* ───────── HTML ───────── */
  const chapHtml = (c, i) => {
    const n = nn(i), last = i === C.chapters.length - 1;
    return `<div class="chap" data-i="${i}">
      <section class="pt-open ptn" data-hd="light"><p class="num">${n}</p><div class="ti"><p class="br">Capítulo ${n}</p><h2 aria-label="${c.title}"><i>${c.title}</i></h2><p class="d3 q">${c.q}</p></div></section>
      <section class="pt-read" data-hd="dark"><div class="lab"><p class="br">${n} · ${c.title}</p></div><div class="body">${c.p.map(t => `<p class="rv">${md(t)}</p>`).join('')}</div></section>
      ${figSection(c, i)}
      ${last ? '' : `<section class="pt-idea" data-hd="dark"><div class="box"><p class="br">Una idea</p><p class="t">${c.idea.t}</p>${c.idea.s ? `<p class="br" style="opacity:.6">${c.idea.s}</p>` : ''}</div></section>
      <section class="pt-take" data-hd="dark"><p class="br">Para llevarte</p><p class="d1 rv">${c.take}</p></section>`}
    </div>`;
  };
  const figSection = (c, i) => {
    const soft = i % 2 ? ' soft' : '';
    const inner = DIAG[c.fig](c);
    return `<section class="pt-fig${soft} d-${inner.cls}" data-hd="dark" data-d="${c.fig}"><div class="pin"><p class="cap br">${nn(i)} · ${c.title}</p><div class="stage">${inner.html}</div></div></section>`;
  };

  const DIAG = {
    cord: () => ({ cls: 'cord', html: `<i class="cl" style="position:absolute;left:50%;top:0;width:1px;height:0;background:var(--ink)"></i><div class="ball" style="top:0;opacity:0"></div>
      <div class="cap2 a" style="opacity:0"><p class="br">Al principio</p><p class="d3">apenas se nota</p></div>
      <div class="cap2 b" style="opacity:0"><p class="br">Después</p><p class="d3">lo condiciona todo</p></div>` }),
    body: () => {
      const pts = [['l', 17, 'Mandíbula', 'Se aprieta', 12], ['r', 27, 'Hombros', 'Suben', 40], ['l', 40, 'Pecho', 'Se encoge', 44], ['r', 55, 'Estómago', 'Se cierra', 30]];
      return { cls: 'body', html: `<div class="fgb">${fig('c1', 'var(--ink)')}${pts.map(([s, y, a, b, o]) => `<div class="pn ${s}" style="top:${y}%;${s === 'l' ? 'right' : 'left'}:calc(50% + ${o}%)">${s === 'l' ? `<span style="text-align:right"><strong>${a}</strong>${b}</span><i style="transform-origin:right"></i><b></b>` : `<b></b><i style="transform-origin:left"></i><span><strong>${a}</strong>${b}</span>`}</div>`).join('')}</div>` };
    },
    pend: c => ({ cls: 'pend', html: `<svg viewBox="0 0 1000 580">${[380, 500, 620].map((x, k) => `<g class="pv" data-x="${x}"><line x1="${x}" y1="0" x2="${x}" y2="390" stroke="var(--ink)" stroke-width="1.2"/><circle class="circ ${k === 1 ? 'fill' : ''}" cx="${x}" cy="450" r="60"/></g>`).join('')}${c.labels.map((t, k) => `<text x="${[260, 500, 740][k]}" y="570" text-anchor="middle" font-family="General Sans" font-weight="500" font-size="15" letter-spacing="2" fill="var(--ink)">[ ${t.toUpperCase()} ]</text>`).join('')}</svg>` }),
    silence: c => ({ cls: 'sil', html: `<p class="big">El mismo<br>silencio.</p><i class="ln"></i>${c.labels.map((t, k) => `<div class="it" style="left:${14 + k * (72 / (c.labels.length - 1))}%"><span class="d3">${t}</span></div>`).join('')}` }),
    window: c => ({ cls: 'win', html: `<div class="wb"><svg viewBox="0 0 1000 560"><rect class="band" x="0" y="190" width="1000" height="170"/><line class="th" x1="0" y1="190" x2="1000" y2="190"/><line class="th" x1="0" y1="360" x2="1000" y2="360"/><path class="dl" id="wpath" pathLength="1" d="M0 480C90 460 130 490 230 450S380 420 470 380 590 340 690 280 830 160 1000 80"/></svg>
      <p class="br zone" style="top:${(275 / 560 * 100)}%;translate:0 -50%;left:1%">Ventana de tolerancia</p>
      ${c.labels.map((t, k) => `<div class="ev" data-t="${[.2, .45, .68, .93][k]}"><i></i><span>${t}</span></div>`).join('')}</div>` }),
    words: c => {
      const pos = [[24, 26], [72, 22], [16, 68], [78, 70], [47, 12], [50, 88]];
      return { cls: 'words', html: `<p class="c">mal</p>${c.words.map((w, k) => `<span class="w" style="left:${pos[k][0]}%;top:${pos[k][1]}%">${w}</span>`).join('')}` };
    },
    end: () => ({ cls: 'end', html: `<div class="fgb">${fig('hug', 'var(--ink)')}</div>` })
  };

  const takes = C.chapters.filter(c => c.take);
  document.body.innerHTML = head + `<main>
    <section class="pt-cover" data-hd="light"><div class="fg" style="--ar:${FIG[C.theme.cover]}">${fig(C.theme.cover, 'var(--day)')}</div>
      <div class="tx"><p class="br">${C.cover.kicker}</p><h1><span><i>${C.cover.title}</i></span></h1><p class="p">${C.cover.lead}</p></div><p class="scr br">Scroll</p></section>
    ${C.chapters.map(chapHtml).join('')}
    <section class="pt-end" data-hd="light"><p class="br">Lo que te llevas</p><p class="d1 rv">${C.end.lead}</p>
      <div class="list">${takes.map((c, i) => `<div><b>${nn(i)}</b><span>${c.take}</span></div>`).join('')}</div>
      <div class="links"><a class="pill" href="#top" id="up">Volver arriba</a><a class="pill" href="aprende.html">Otros portales</a></div></section></main>`;
  $$('.fig').forEach(f => { f.style.display = 'block'; });
  $$('.fgb, .fg').forEach(f => { if (!f.style.getPropertyValue('--ar')) f.style.aspectRatio = f.className.includes('fgb') ? String(FIG.c1) : ''; });
  $('.d-end .fgb').style.aspectRatio = String(FIG.hug);

  /* ───────── motor ───────── */
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (!reduced && window.Lenis) { lenis = new Lenis({ lerp: .09 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  $('#up').onclick = e => { e.preventDefault(); lenis ? lenis.scrollTo(0, { duration: 3 }) : scrollTo(0, 0); };

  const hd = $('.hd'), mid = $('#mid');
  $$('[data-hd]').forEach(s => ScrollTrigger.create({ trigger: s, start: 'top 60px', end: 'bottom 60px', onToggle: self => self.isActive && (hd.dataset.t = s.dataset.hd) }));
  $$('.chap').forEach(ch => ScrollTrigger.create({ trigger: ch, start: 'top 55%', end: 'bottom 55%', onToggle: self => { if (self.isActive) mid.textContent = `${nn(+ch.dataset.i)} / ${nn(C.chapters.length - 1)} · ${C.chapters[+ch.dataset.i].title}`; } }));
  ScrollTrigger.create({ trigger: '.pt-cover', start: 'top top', end: 'bottom 55%', onToggle: self => self.isActive && (mid.textContent = '') });

  /* palabras reveladas con el scroll */
  $$('.rv').forEach(el => {
    const html = el.innerHTML.replace(/<em>(.*?)<\/em>/g, (m, t) => t.split(' ').map(w => `<em class="wt">${w}</em>`).join(' '));
    const tmp = document.createElement('div'); tmp.innerHTML = html;
    const out = [];
    tmp.childNodes.forEach(n => { if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach(t => t.trim() ? out.push(`<span class="w">${t}</span>`) : out.push(t)); else out.push(n.outerHTML.replace('class="wt"', 'class="w"')); });
    el.innerHTML = out.join('');
    gsap.fromTo($$('.w', el), { opacity: .14 }, { opacity: 1, stagger: .12, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 52%', scrub: true } });
  });

  /* portada */
  gsap.from('.pt-cover h1 i', { yPercent: 110, duration: 1.6, ease: 'power4.out', delay: .2 });
  gsap.from('.pt-cover .fg', { opacity: 0, y: 40, duration: 1.8, ease: 'power3.out', delay: .5 });
  gsap.from('.pt-cover .p, .pt-cover .tx > .br', { opacity: 0, y: 20, duration: 1.2, delay: 1, stagger: .15 });
  gsap.to('.pt-cover .fg', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.pt-cover', start: 'top top', end: 'bottom top', scrub: true } });

  /* aperturas de capítulo */
  $$('.pt-open').forEach(s => {
    gsap.from($('h2 i', s), { yPercent: 110, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: s, start: 'top 55%' } });
    gsap.from($$('.br, .q', s), { opacity: 0, y: 24, duration: 1.1, stagger: .15, delay: .3, scrollTrigger: { trigger: s, start: 'top 55%' } });
    gsap.fromTo($('.num', s), { yPercent: 14 }, { yPercent: -14, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.pt-take .d1').forEach(() => 0);
  $$('.pt-idea .box').forEach(b => gsap.from(b, { opacity: 0, y: 40, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 85%' } }));

  /* diagramas: máscara que se abre + línea de tiempo con scroll */
  $$('.pt-fig').forEach(sec => {
    const pin = $('.pin', sec);
    gsap.fromTo(pin, { clipPath: 'inset(14% 14% 14% 14%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: sec, start: 'top 95%', end: 'top 20%', scrub: true } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true } });
    const d = sec.dataset.d;
    if (d === 'cord') {
      tl.to($('.cl', sec), { height: '58%', duration: 1, ease: 'none' }, 0)
        .to($('.ball', sec), { opacity: 1, top: '58%', duration: 1, ease: 'none' }, 0)
        .to($('.cap2.a', sec), { opacity: 1, duration: .15 }, .25)
        .to($('.cap2.a', sec), { opacity: 0, duration: .1 }, .55)
        .to($('.cl', sec), { height: '78%', duration: 1, ease: 'none' }, 1.1)
        .to($('.ball', sec), { top: '78%', duration: 1, ease: 'none' }, 1.1)
        .to($('.cap2.b', sec), { opacity: 1, duration: .15 }, 1.5);
      $('.cap2.b', sec).style.top = '66%';
    }
    if (d === 'body') {
      $$('.pn', sec).forEach((p, k) => tl.to(p, { opacity: 1, duration: .1 }, k * .5).to($('i', p), { scaleX: 1, duration: .35, ease: 'none' }, k * .5));
      tl.to({}, { duration: .4 });
    }
    if (d === 'pend') {
      const gs = $$('.pv', sec); let p = 0, t0 = performance.now();
      ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: s => { p = s.progress; } });
      gsap.ticker.add(() => {
        const r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
        const t = (performance.now() - t0) / 1000, amp = 30 * clamp(1 - (p - .15) / .6), a = Math.sin(t * 2.2) * amp;
        gsap.set(gs[0], { rotation: Math.max(0, a), svgOrigin: '380 0' });
        gsap.set(gs[2], { rotation: Math.min(0, a), svgOrigin: '620 0' });
      });
      tl.to({}, { duration: 1 });
    }
    if (d === 'silence') {
      tl.to($('.ln', sec), { scaleX: 1, duration: .8, ease: 'none' }, 0);
      $$('.it', sec).forEach((it, k) => tl.to(it, { opacity: 1, duration: .15 }, .25 + k * .4));
      tl.to({}, { duration: .3 });
    }
    if (d === 'window') {
      const path = $('#wpath', sec), L = path.getTotalLength();
      tl.to(path, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 0);
      $$('.ev', sec).forEach(ev => {
        const t = +ev.dataset.t, pt = path.getPointAtLength(L * t);
        ev.style.left = (pt.x / 10) + '%'; ev.style.top = (pt.y / 560 * 100) + '%';
        tl.to(ev, { opacity: 1, duration: .06 }, t * .95);
      });
    }
    if (d === 'words') {
      tl.to($('.c', sec), { opacity: .1, scale: .86, duration: .8, ease: 'none' }, 0.1);
      $$('.w', sec).forEach((w, k) => tl.fromTo(w, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .25 }, .15 + k * .12));
      tl.to({}, { duration: .3 });
    }
    if (d === 'end') {
      tl.from($('.fgb', sec), { yPercent: 30, duration: 1, ease: 'none' }, 0);
    }
  });

  gsap.from('.pt-end .list div', { opacity: 0, y: 24, stagger: .1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.pt-end .list', start: 'top 85%' } });
  addEventListener('load', () => ScrollTrigger.refresh());
}
