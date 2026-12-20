import * as THREE from '../vendor/three.module.min.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const BASE = new URL('..', import.meta.url).href;
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* figuras recoloreables */
$$('[data-fig]').forEach(el => el.style.setProperty('--m', `url(${BASE}img/fig/${el.dataset.fig}.png)`));

/* ───────── scroll suave ───────── */
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 1.2 });
let lenis = null;
if (!reduced && window.Lenis) {
  lenis = new Lenis({ lerp: .09, wheelMultiplier: .95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href');
  const t = id === '#top' ? 0 : $(id);
  if (t === null) return;
  e.preventDefault();
  lenis ? lenis.scrollTo(t, { duration: 2 }) : (t === 0 ? scrollTo(0, 0) : t.scrollIntoView({ behavior: 'smooth' }));
}));

/* cabecera según sección */
const hd = $('.hd');
$$('[data-hd]').forEach(s => ScrollTrigger.create({ trigger: s, start: 'top 60px', end: 'bottom 60px', onToggle: self => self.isActive && (hd.dataset.t = s.dataset.hd) }));

/* palabras reveladas con el scroll */
$$('.rv').forEach(el => {
  el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w">${w} </span>`).join('');
  gsap.fromTo($$('.w', el), { opacity: .14 }, { opacity: 1, stagger: .12, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 50%', scrub: true } });
});

/* ───────── portada: el mismo Bobby, de los estímulos a la calma, y entrar dentro ───────── */
{
  const bob = $('#bob0'), grid = $('#imgs'), hq = $('#hq'), calm = $('#vCalm'), hd = $('.hd');
  const POOL = ['h9', 'h11', 'h13', 'c2', 'c6', 'c10', 'w2', 'h5', 'w5', 'h1', 'w8', 'h3', 'w11'].map(n => `img/photo/${n}.jpg`);
  const imgs = POOL.map((u, i) => { const im = new Image(); im.alt = ''; im.src = u; if (!i) im.className = 'on'; grid.appendChild(im); return im; });
  const AR = 1408 / 2496, mob = () => innerWidth < 820;
  const S = { h: 70, ax: innerWidth * (mob() ? .5 : .67) };
  const place = () => {
    const ih = S.h / 100 * innerHeight, iw = ih * AR, ay = innerHeight * .5 - .06 * .7 * innerHeight, x = S.ax - .5 * iw, y = ay - .44 * ih;
    const pos = `${x}px ${y}px`, sz = `auto ${ih}px`;
    bob.style.webkitMaskPosition = pos; bob.style.maskPosition = pos; bob.style.webkitMaskSize = sz; bob.style.maskSize = sz;
    Object.assign(grid.style, { left: x + 'px', top: y + 'px', width: iw + 'px', height: ih + 'px' });
  };
  place(); addEventListener('resize', () => { S.ax = innerWidth * (S.ax < innerWidth * .6 ? .5 : (mob() ? .5 : .67)); place(); });
  calm.muted = true; calm.play().catch(() => {});
  gsap.from(hq, { opacity: 0, y: 24, duration: 1.4, delay: .5 });
  let cur = 0;
  setInterval(() => { if (document.hidden) return; imgs[cur].classList.remove('on'); cur = (cur + 1) % imgs.length; imgs[cur].classList.add('on'); }, 100);
  gsap.set('#hl2', { y: 30 });
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: .6,
    onUpdate: s => { const p = s.progress; hd.dataset.t = p > .55 && p < .94 ? 'light' : 'dark'; bob.classList.toggle('sway', p < .3); } } });
  tl.fromTo(S, { ax: () => innerWidth * (mob() ? .5 : .67) }, { ax: () => innerWidth * .5, duration: .14, ease: 'power2.inOut', onUpdate: place }, 0)
    .to(hq, { opacity: 0, x: -50, duration: .08 }, .01)
    .to(grid, { opacity: 0, duration: .12 }, .14)
    .to(calm, { opacity: 1, duration: .12 }, .14)
    .fromTo(S, { h: 70 }, { h: 1000, duration: .42, ease: 'power3.in', onUpdate: place, immediateRender: false }, .26)
    .fromTo('#hl2', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .1, ease: 'power2.out' }, .66)
    .to({}, { duration: .12 }, .76)
    .to(bob, { scale: 1.7, opacity: 0, duration: .12, ease: 'power2.in' }, .88)
    .to('#hl2', { scale: 1.8, opacity: 0, duration: .1, ease: 'power2.in', immediateRender: false }, .88);
}

/* foto grande con cuadrado: paralaje suave */
gsap.fromTo('.big .bg', { yPercent: -6, scale: 1 }, { yPercent: 6, scale: 1.3, ease: 'none', scrollTrigger: { trigger: '.big', start: 'top bottom', end: 'bottom top', scrub: true } });
gsap.from('.big .sq', { y: 50, opacity: 0, scrollTrigger: { trigger: '.big', start: 'top 40%' } });

/* ───────── datos: miles de partículas que se juntan y forman Bobbys ───────── */
{
  const sec = $('.dat'), cv = $('#dcv'), ctx = cv.getContext('2d'), tabs = $$('.dtab'), nums = $$('.dtab .num');
  const DATA = [{ p: 47, fig: 'c6', col: '#2E0606' }, { p: 45, fig: 'c4', col: '#5A1F24' }, { p: 43, fig: 'c5', col: '#4E3F22' }];
  const FAINT = 'rgba(112,93,60,.2)', N = 2600;
  let W = 0, H = 0, dpr = 1, cur = -1, ready = false, vis = false, dots = [], shapes = [], pointer = null;
  const imgs = ['c6', 'c4', 'c5'].map(n => { const i = new Image(); i.src = `img/fig/${n}.png`; return i; });
  /* puntos dentro de una silueta, en rejilla hexagonal */
  const sample = img => {
    const ar = img.naturalWidth / img.naturalHeight, ph = 420, pw = Math.round(ph * ar), c = document.createElement('canvas'); c.width = pw; c.height = ph;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, pw, ph); const a = x.getImageData(0, 0, pw, ph).data;
    const at = (px, py) => px >= 0 && py >= 0 && px < pw && py < ph && a[((py | 0) * pw + (px | 0)) * 4 + 3] > 128;
    const grid = sp => { const out = []; let row = 0; for (let y = sp / 2; y < ph; y += sp * .866, row++) for (let xx = (row % 2 ? sp / 2 : 0) + sp / 2; xx < pw; xx += sp) if (at(xx, y)) out.push([xx / pw + (Math.random() - .5) * .004, y / ph + (Math.random() - .5) * .004]); return out; };
    let lo = 1, hi = 30, pts;
    for (let k = 0; k < 14; k++) { const m = (lo + hi) / 2; pts = grid(m); if (pts.length > N) lo = m; else hi = m; }
    pts = grid(hi); while (pts.length > N) pts.splice(Math.random() * pts.length | 0, 1);
    while (pts.length < N) { const q = pts[Math.random() * pts.length | 0]; pts.push([q[0] + (Math.random() - .5) * .006, q[1] + (Math.random() - .5) * .006]); }
    return { ar, pts };
  };
  const cam = { z: .16, a: 0 }, dl = $('.dat .dl');
  let shown = false, exit = 0, depth = 0, cx = 0, cy = 0;
  const measure = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth * dpr; H = cv.clientHeight * dpr; cv.width = W; cv.height = H;
    const m = innerWidth <= 820; cx = W * (m ? .5 : .68); cy = H * (m ? .7 : .53); };
  const layout = k => {
    const sh0 = shapes[k], fh = Math.min(H * (innerWidth <= 820 ? .46 : .82), W * (innerWidth <= 820 ? .9 : .56) / sh0.ar), fw = fh * sh0.ar, ox = cx - fw / 2, oy = cy - fh / 2;
    const t = sh0.pts.map(p => ({ x: ox + p[0] * fw, y: oy + p[1] * fh, ny: p[1] }));
    const byY = t.map((_, i) => i).sort((a, b) => t[b].ny - t[a].ny), n = Math.round(DATA[k].p / 100 * N);
    byY.forEach((i, r) => { t[i].hl = r < n; });
    return t;
  };
  const retarget = (k, snap) => {
    const t = layout(k), now = performance.now();
    const si = dots.map((_, i) => i).sort((a, b) => (dots[a].x + dots[a].y * .35) - (dots[b].x + dots[b].y * .35));
    const ti = t.map((_, i) => i).sort((a, b) => (t[a].x + t[a].y * .35) - (t[b].x + t[b].y * .35));
    si.forEach((s, r) => { const p = dots[s], g = t[ti[r]]; p.nx = g.x; p.ny = g.y; p.nhl = g.hl; p.t0 = snap ? 0 : now + Math.random() * 900;
      if (snap) { p.tx = g.x; p.ty = g.y; p.hl = g.hl; p.x = g.x; p.y = g.y; p.vx = p.vy = 0; } });
  };
  const go = k => {
    if (k === cur) return; cur = k;
    tabs.forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-pressed', i === k); });
    const o = { v: 0 }; gsap.to(o, { v: DATA[k].p, duration: 1.6, ease: 'power2.out', onUpdate: () => { nums[k].textContent = Math.round(o.v); } });
    if (!ready) return;
    gsap.killTweensOf(cam);
    if (!shown) { retarget(k, true); return; }
    gsap.timeline()
      .to(cam, { z: 3.6, a: 0, duration: .5, ease: 'power2.in' })
      .add(() => { retarget(k, true); cam.z = .16; })
      .to(cam, { z: 1, a: 1, duration: 1.1, ease: 'power3.out' });
  };
  const frame = now => {
    requestAnimationFrame(frame);
    if (!vis || !ready) return;
    ctx.clearRect(0, 0, W, H);
    const tt = now / 1000, r = 2.2 * dpr, R = 120 * dpr, two = Math.PI * 2;
    ctx.beginPath(); const hl = new Path2D(), fa = new Path2D();
    for (const p of dots) {
      if (p.t0 && now >= p.t0) { p.tx = p.nx; p.ty = p.ny; p.hl = p.nhl; p.t0 = 0; }
      const kx = .012 + p.seed * .014;
      p.vx += (p.tx - p.x) * kx; p.vy += (p.ty - p.y) * kx; p.vx *= .87; p.vy *= .87;
      if (pointer) { const dx = p.x - pointer.x, dy = p.y - pointer.y, d = Math.hypot(dx, dy); if (d < R && d > .1) { const f = (1 - d / R) * 2.6 * dpr; p.vx += dx / d * f; p.vy += dy / d * f; } }
      p.x += p.vx; p.y += p.vy;
      /* zoom: cada punto tiene su propia profundidad */
      const Z = cam.z * (1 + depth * .14) * (1 + exit * exit * 9), zz = Math.pow(Z, .75 + p.seed * .5);
      const ox = cx + (W / 2 - cx) * exit, oy = cy + (H / 2 - cy) * exit;
      const x = ox + (p.x + Math.sin(tt * 1.3 + p.seed * 20) * 1.3 * dpr - cx) * zz, y = oy + (p.y + Math.cos(tt * 1.1 + p.seed * 17) * 1.3 * dpr - cy) * zz, path = p.hl ? hl : fa;
      const rz = r * Math.min(3.4, Math.sqrt(zz));
      path.moveTo(x + rz, y); path.arc(x, y, rz, 0, two);
    }
    ctx.globalAlpha = Math.max(0, cam.a * (1 - Math.max(0, exit - .35) / .65));
    ctx.fillStyle = FAINT; ctx.fill(fa); ctx.fillStyle = DATA[Math.max(cur, 0)].col; ctx.fill(hl);
    ctx.globalAlpha = 1;
  };
  Promise.all(imgs.map(i => i.decode ? i.decode().catch(() => {}) : Promise.resolve())).then(() => {
    measure(); shapes = imgs.map(sample);
    dots = Array.from({ length: N }, () => ({ x: cx, y: cy, vx: 0, vy: 0, tx: 0, ty: 0, nx: 0, ny: 0, hl: false, nhl: false, t0: 0, seed: Math.random() }));
    ready = true; cur = -1; go(0); if (shown) gsap.to(cam, { z: 1, a: 1, duration: 1.4 });
    new ResizeObserver(() => { measure(); retarget(cur, true); }).observe(cv); requestAnimationFrame(frame);
  });
  new IntersectionObserver(e => { vis = e[0].isIntersecting; }, { threshold: 0 }).observe(sec);
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); pointer = { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr }; });
  cv.addEventListener('pointerleave', () => { pointer = null; });
  /* entrar y salir de los datos */
  const enter = on => {
    if (on === shown) return; shown = on; sec.classList.toggle('live', on);
    gsap.killTweensOf(cam);
    gsap.to(cam, { z: on ? 1 : .16, a: on ? 1 : 0, duration: on ? 1.4 : .4, ease: 'power3.out' });
    gsap.to(dl, { autoAlpha: on ? 1 : 0, scale: on ? 1 : .8, duration: on ? 1 : .3, overwrite: true });
  };
  const END = .84;
  const onScroll = s => {
    const p = s.progress, top = sec.getBoundingClientRect().top;
    enter(top <= 2 && p < .995);
    exit = clamp((p - END) / (1 - END));
    if (shown) { dl.style.opacity = 1 - clamp(exit * 2.2); dl.style.transform = `scale(${1 + exit * .9})`; }
    const f = clamp(p / END) * 3, k = Math.min(2, Math.floor(f));
    depth = f - k;
    if (shown && exit === 0) go(k);
  };
  ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: onScroll, onToggle: onScroll });
  tabs.forEach((b, i) => b.addEventListener('click', () => {
    const top = sec.getBoundingClientRect().top + scrollY, y = top + (sec.offsetHeight - innerHeight) * ((i + .4) / 3) * .84;
    lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: 'smooth' });
  }));
}

/* historia: una bruma con los colores de la foto le nubla la cabeza, lo inunda todo y se va enfocando hasta ser la foto */
{
  const hd = $('.hd'), cvs = $('#scl'), bob = $('.story .bob');
  const gs = { inn: 0, n: 0, z: 0, full: 0, focus: 0 };
  const gl = cvs.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;
    uniform sampler2D uImg;uniform vec2 uRes,uHead;uniform float uR,uT,uFull,uFocus,uImgAsp;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
    float fbm(vec2 p){float v=0.,a=.5;for(int k=0;k<4;k++){v+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
    void main(){
      vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
      vec2 q=px/uRes.y*2.4;
      vec2 w=vec2(fbm(q+vec2(0.,uT*.07)),fbm(q+vec2(5.2,-uT*.06)))-.47;
      float n=fbm(q*1.25+w*2.6+uT*.03);
      float d=length((px-uHead)/vec2(1.3,1.))/max(uR,1.);
      float a=(1.-smoothstep(.45,1.3,d+(n-.47)*2.1))*step(1.,uR);
      a*=.62+.38*smoothstep(.25,.65,fbm(q*2.1-w*2.+7.));
      a=mix(a,1.,smoothstep(0.,1.,uFull*1.7-n*.7));
      float soft=1.-uFocus;
      float asp=uRes.x/uRes.y;
      vec2 uv=px/uRes-.5;
      if(asp>uImgAsp)uv.y*=uImgAsp/asp;else uv.x*=asp/uImgAsp;
      uv=uv/(1.+.22*soft)+.5+w*.55*soft*soft;
      float bias=soft*4.6,o=.05*soft;
      vec3 c=texture2D(uImg,uv,bias).rgb*.36
        +texture2D(uImg,uv+vec2(o,o*.4),bias).rgb*.16+texture2D(uImg,uv-vec2(o,o*.4),bias).rgb*.16
        +texture2D(uImg,uv+vec2(-o*.4,o),bias).rgb*.16+texture2D(uImg,uv-vec2(-o*.4,o),bias).rgb*.16;
      c=(c-.62)*(1.+.55*soft)+.62;
      c+=(n-.47)*.28*soft;
      c=mix(c,vec3(.08,.12,.04),.18*uFocus);
      c+=(h(px)-.5)*.018;
      gl_FragColor=vec4(c*a,a);
    }`;
  const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['uRes', 'uHead', 'uR', 'uT', 'uFull', 'uFocus', 'uImgAsp'].map(k => [k, gl.getUniformLocation(pr, k)]));
  let ready = false;
  const photo = new Image();
  photo.onload = () => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 1024; cv.getContext('2d').drawImage(photo, 0, 0, 1024, 1024);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, cv);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
    gl.uniform1f(U.uImgAsp, photo.naturalWidth / photo.naturalHeight); ready = true;
  };
  photo.src = $('.story .sp>img').getAttribute('src');
  let k = 1, active = false;
  const size = () => { k = Math.min(devicePixelRatio, 1.25); cvs.width = Math.round(cvs.clientWidth * k); cvs.height = Math.round(cvs.clientHeight * k); gl.viewport(0, 0, cvs.width, cvs.height); };
  size(); new ResizeObserver(size).observe(cvs);
  const draw = now => {
    requestAnimationFrame(draw);
    if (!active || !ready) return;
    const bh = bob.offsetHeight, vw = cvs.clientWidth, vh = cvs.clientHeight;
    const hx = bob.offsetLeft + bob.offsetWidth * .46, hy = bob.offsetTop + bh * .128;
    const s = 1 + 2.4 * gs.z, cx = hx + (vw / 2 - hx) * gs.z, cy = hy + (vh / 2 - hy) * gs.z;
    bob.style.transform = `translate(${cx - hx}px,${cy - hy + (1 - gs.inn) * bh * .3}px) scale(${s * (.2 + .8 * gs.inn)})`;
    bob.style.opacity = gs.inn * Math.max(0, 1 - gs.full * 1.5);
    gl.uniform2f(U.uRes, cvs.width, cvs.height);
    gl.uniform2f(U.uHead, cx * k, cy * k);
    gl.uniform1f(U.uR, bh * .36 * gs.n * s * k);
    gl.uniform1f(U.uT, now / 1000);
    gl.uniform1f(U.uFull, gs.full);
    gl.uniform1f(U.uFocus, gs.focus);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  requestAnimationFrame(draw);
  ScrollTrigger.create({ trigger: '.story', start: 'top bottom', end: 'bottom top', onToggle: s => { active = s.isActive; } });
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.story', start: 'top top', end: 'bottom bottom', scrub: .5,
    onUpdate: s => { hd.dataset.t = s.progress > .58 ? 'light' : 'dark'; } } });
  tl.to(gs, { inn: 1, duration: .07, ease: 'power2.out' }, 0)
    .from('.story .s1', { scale: .55, opacity: 0, duration: .09, ease: 'power2.out' }, 0)
    .to(gs, { n: .45, duration: .14 }, .06)
    .to('.story .s1', { opacity: 0, scale: 1.35, duration: .05 }, .19)
    .fromTo('.story .s2', { opacity: 0, scale: .7 }, { opacity: 1, scale: 1, duration: .06, ease: 'power2.out' }, .23)
    .to(gs, { n: 1, duration: .22 }, .22)
    .to('.story .s2', { opacity: 0, scale: 1.45, duration: .05 }, .41)
    .to(gs, { z: 1, duration: .28, ease: 'power2.inOut' }, .40)
    .to(gs, { full: 1, duration: .2, ease: 'power1.in' }, .46)
    .to(gs, { focus: 1, duration: .32, ease: 'sine.inOut' }, .60)
    .from('.story .hugw', { y: 40, opacity: 0, duration: .1, ease: 'power2.out' }, .76)
    .from('.story .sp h2', { y: 24, opacity: 0, duration: .1, ease: 'power2.out' }, .82)
    .from('.story .sp .logo', { opacity: 0, duration: .08 }, .86)
    .to({}, { duration: .06 }, .94);
}

/* ───────── escenas del día: imágenes que entran y se abren ───────── */
$$('.sc .im').forEach(el => {
  const img = $('img', el);
  gsap.fromTo(el, { clipPath: 'inset(18% 18% 18% 18%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 30%', scrub: true } });
  gsap.fromTo(img, { scale: 1.35 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'bottom 20%', scrub: true } });
});
$$('.sc [data-sp]').forEach(el => gsap.to(el, { yPercent: +el.dataset.sp, ease: 'none', scrollTrigger: { trigger: el.closest('.sc'), start: 'top bottom', end: 'bottom top', scrub: true } }));
$$('.sc .cap2').forEach(el => gsap.from(el, { y: 30, opacity: 0, scrollTrigger: { trigger: el, start: 'top 88%' } }));
/* material: la imagen se abre y los motivos entran */
{
  $$('.mat .why3 > div').forEach((d, i) => gsap.from(d, { y: 40, opacity: 0, delay: i * .08, scrollTrigger: { trigger: d, start: 'top 88%' } }));

}

/* portales: la figura entra desde abajo */
$$('.card').forEach(c => {
  gsap.from($('.fig', c), { yPercent: 14, opacity: 0, scrollTrigger: { trigger: c, start: 'top 80%' } });
  gsap.from($$('.meta, .p', c), { y: 30, opacity: 0, stagger: .1, scrollTrigger: { trigger: c, start: 'top 80%' } });
});

/* ───────── compra: fotos reales de tu módulo, uno al lado del otro ───────── */
{
  const PRICE = 19.9;
  const CORDS = [46, 72, 30, 58, 40, 66, 34, 54, 48, 76, 38, 62];
  let q = 1;
  const t = window.NT;
  const LOC = { es: 'es-ES', ca: 'ca-ES', en: 'en-GB' }[window.NUUS_LANG] || 'es-ES';
  const stage = $('#stage'), eur = n => n.toLocaleString(LOC, { style: 'currency', currency: 'EUR' });
  stage.innerHTML = CORDS.map((c, i) => `<div class="mi" data-i="${i}" style="--cord:${c}"><img class="bd" src="img/cut/body.png" alt="Nuus"><i class="cd"></i><img class="bl" src="img/cut/ball.png" alt=""></div>`).join('');
  const mi = $$('.mi', stage), pills = $$('#sets button[data-q]');
  const TIERS = [[20, .20], [10, .15], [5, .10]];
  const off = n => (TIERS.find(t => n >= t[0]) || [0, 0])[1];
  const render = () => {
    const n = Math.min(q, 6);
    stage.style.setProperty('--b', (n <= 4 ? [0, 30, 28, 24, 21][n] : 100 / (n + 1)) + '%');
    mi.forEach((m, i) => m.classList.toggle('on', i < n));
    pills.forEach(b => b.classList.toggle('on', +b.dataset.q === q));
    const d = off(q), unit = PRICE * (1 - d), total = unit * q;
    $('#setName').textContent = q === 1 ? 'Nuus' : `Nuus ×${q}`;
    $('#price').innerHTML = d ? `<s style="opacity:.45;font-size:.6em;margin-right:.6em">${eur(PRICE * q)}</s>${eur(total)}` : eur(total);
    $('#cnt').textContent = q;
    $('#unit').textContent = t('each', { p: eur(unit) });
    $('#disc').textContent = d ? t('disc_on', { d: Math.round(d * 100) }) : t('disc_off');
    $$('#tiers span').forEach(sp => sp.classList.toggle('on', d > 0 && off(q) === TIERS.find(t => t[0] === +sp.dataset.n)[1]));
  };
  $('#sets').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'cust') { $('#custom').classList.toggle('open'); b.classList.toggle('on'); return; }
    q = +b.dataset.q; render();
  });
  $('#plus').onclick = () => { q = Math.min(50, q + 1); render(); };
  $('#minus').onclick = () => { q = Math.max(1, q - 1); render(); };
  render();
  /* compra de demostración: elegir método (sin tarjeta) → pedido → se abren los portales */
  const co = $('#co'), fmt = () => eur(PRICE * (1 - off(q)) * q);
  const step = n => { $('#coS1').classList.toggle('on', n === 1); $('#coS2').classList.toggle('on', n === 2); };
  const openCo = () => {
    $('#coSum').textContent = t('co_sum', { n: q === 1 ? 'Nuus' : `Nuus ×${q}`, t: fmt() });
    $('#coPayT').textContent = t('co_pay', { t: fmt() });
    $('#coPay').disabled = false; step(1);
    co.hidden = false; requestAnimationFrame(() => co.classList.add('open'));
    lenis && lenis.stop();
  };
  const closeCo = () => { co.classList.remove('open'); setTimeout(() => { co.hidden = true; }, 500); lenis && lenis.start(); };
  const unlock = go => {
    document.body.classList.add('bought');
    $('#aprender').hidden = false; $('.hd .apr').hidden = false;
    ScrollTrigger.refresh();
    if (go) setTimeout(() => (lenis ? lenis.scrollTo('#aprender', { duration: 2.2 }) : $('#aprender').scrollIntoView({ behavior: 'smooth' })), 150);
  };
  try { if (sessionStorage.getItem('nuus-bought')) unlock(false); } catch (e) {}
  $('#buy').onclick = openCo;
  $('#coX').onclick = $('#coBg').onclick = closeCo;
  addEventListener('keydown', e => { if (e.key === 'Escape' && !co.hidden) closeCo(); });
  $('#coM').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#coM button').forEach(x => x.classList.toggle('on', x === b)); });
  $('#coPay').onclick = e => {
    e.currentTarget.disabled = true; $('#coPayT').textContent = t('co_wait');
    setTimeout(() => { step(2); try { sessionStorage.setItem('nuus-bought', '1'); } catch (er) {} }, 1500);
  };
  $('#coGo').onclick = () => { closeCo(); unlock(true); };
  gsap.from('.shop .view, .shop .row2, .shop .sets, .shop .go', { y: 40, opacity: 0, stagger: .1, scrollTrigger: { trigger: '.shop', start: 'top 65%' } });
}

/* ───────── objeto 3D ───────── */
const cv = $('#cv');
const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 10, 3000);
const TARGET = new THREE.Vector3(0, -44, 0), DIST = 450;
camera.position.set(0, -44, DIST);
camera.lookAt(TARGET);

/* entorno de estudio: cielo suave + dos softbox, para reflejos y luz creíbles */
{
  const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene();
  const g = document.createElement('canvas'); g.width = 4; g.height = 256;
  const x = g.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#ffffff'); gr.addColorStop(.55, '#efe6d8'); gr.addColorStop(1, '#b9a58d');
  x.fillStyle = gr; x.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(g); t.colorSpace = THREE.SRGBColorSpace;
  es.add(new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide })));
  const box = (w, h, p, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(i), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); es.add(m); };
  box(60, 40, [50, 55, 50], 9); box(40, 60, [-70, 10, 30], 4); box(80, 20, [0, -40, 70], 1.5);
  scene.environment = pm.fromScene(es, .03).texture;
  pm.dispose();
}
const key = new THREE.DirectionalLight(0xfff1de, 1.4); key.position.set(160, 220, 300); scene.add(key);
scene.add(new THREE.HemisphereLight(0xffffff, 0xc9b49a, .5));

/* corcho: la foto real del material */
const corkTex = (() => {
  const S = 1024, mk = col => { const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.fillStyle = col; x.fillRect(0, 0, S, S); return c; };
  const a = mk('#cf9460'), b = mk('#808080');
  const map = new THREE.CanvasTexture(a), bump = new THREE.CanvasTexture(b);
  map.colorSpace = THREE.SRGBColorSpace;
  for (const t of [map, bump]) { t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); }
  const img = new Image();
  img.onload = () => {
    a.getContext('2d').drawImage(img, 0, 0, S, S);
    const x = b.getContext('2d'); x.filter = 'grayscale(1) contrast(1.25)'; x.drawImage(img, 0, 0, S, S);
    map.source.needsUpdate = true; bump.source.needsUpdate = true;
  };
  img.src = 'img/photo/cork_sq.jpg';
  return { map, bump };
})();
const corkMat = (rep, bs = 1.4) => {
  const m = corkTex.map.clone(), b = corkTex.bump.clone();
  for (const t of [m, b]) { t.repeat.set(rep, rep); t.offset.set(.5, .5); t.needsUpdate = true; }
  return new THREE.MeshStandardMaterial({ color: 0xe3d0bc, map: m, bumpMap: b, bumpScale: bs, roughness: .95, metalness: 0, envMapIntensity: .55 });
};

const rig = new THREE.Group(); scene.add(rig);
const SZ = 80, DEP = 36, BEV = 3.4;
const rr = (w, r) => { const s = new THREE.Shape(), h = w / 2; s.moveTo(-h + r, -h); s.lineTo(h - r, -h); s.absarc(h - r, -h + r, r, -Math.PI / 2, 0); s.lineTo(h, h - r); s.absarc(h - r, h - r, r, 0, Math.PI / 2); s.lineTo(-h + r, h); s.absarc(-h + r, h - r, r, Math.PI / 2, Math.PI); s.lineTo(-h, -h + r); s.absarc(-h + r, -h + r, r, Math.PI, Math.PI * 1.5); return s; };
const body = new THREE.Mesh(new THREE.ExtrudeGeometry(rr(SZ - BEV * 2, 9), { depth: DEP - BEV * 2, bevelEnabled: true, bevelSize: BEV, bevelThickness: BEV, bevelSegments: 6, curveSegments: 20 }), corkMat(1 / 90));
body.position.z = -DEP / 2 + BEV; rig.add(body);

/* botón: perfil torneado con borde redondeado */
const BR = 15.5, BH = 8.5, BB = 1.9;
const bShape = new THREE.Shape(); bShape.absarc(0, 0, BR - BB, 0, Math.PI * 2, false);
const button = new THREE.Mesh(new THREE.ExtrudeGeometry(bShape, { depth: BH - BB * 2, bevelEnabled: true, bevelSize: BB, bevelThickness: BB, bevelSegments: 6, curveSegments: 96 }), corkMat(1 / 90, 1.2));
button.material.color.set(0xfff0dc);
const BTN_Z = DEP / 2 - BB - .2; button.position.set(0, 8, BTN_Z); rig.add(button);
/* anillo en sombra alrededor del botón */
{ const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(60,32,12,0)'); g.addColorStop(.62, 'rgba(60,32,12,0)'); g.addColorStop(.7, 'rgba(60,32,12,.55)'); g.addColorStop(1, 'rgba(60,32,12,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(52, 52), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); ring.position.set(0, 8, DEP / 2 + .06); rig.add(ring); }

/* cuerda de algodón trenzado */
const cottonTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#ece5d3'; x.fillRect(0, 0, 64, 128); for (let y = -32; y < 160; y += 16) for (let xx = 0; xx < 64; xx += 16) { x.strokeStyle = '#c4baa4'; x.lineWidth = 3; x.beginPath(); x.moveTo(xx, y); x.lineTo(xx + 16, y + 16); x.stroke(); x.strokeStyle = '#fbf8ee'; x.lineWidth = 4; x.beginPath(); x.moveTo(xx + 3, y); x.lineTo(xx + 19, y + 16); x.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; })();
const cord = new THREE.Group(); cord.position.set(0, -SZ / 2 + 2, 0); rig.add(cord);
const ropeMat = new THREE.MeshStandardMaterial({ map: cottonTex, bumpMap: cottonTex, bumpScale: 1.2, roughness: 1, envMapIntensity: .5 });
const rope = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 1, 20), ropeMat); cord.add(rope);
const R_BALL = 11;
const ball = new THREE.Mesh(new THREE.SphereGeometry(R_BALL, 64, 48), corkMat(.5, 1.3)); ball.rotation.z = Math.PI / 2; cord.add(ball);
/* sombra suave de contacto bajo el objeto */
const sh = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(55,23,24,.34)'); g.addColorStop(1, 'rgba(55,23,24,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const m = new THREE.Mesh(new THREE.PlaneGeometry(260, 60), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, -232, 0); scene.add(m); return m; })();

let len = 46, wantLen = 46, dragging = false, retract = false, press = 0, spin = { y: -.5, p: .12, vy: 0, vp: 0 }, swing = 0, swingV = 0, sceneP = 0;
const MAXL = 150;
const upd = () => {
  rope.scale.y = Math.max(len, .01); rope.position.y = -len / 2;
  ball.position.y = -len - R_BALL + 1;
  cottonTex.repeat.set(2, Math.max(len / 7, 1));
};
upd();

/* ───── la foto del corcho se encoge hasta ser la cara del módulo; luego sale el botón, gira y cae la cuerda ───── */
const card = $('#corkCard'), ring = rig.children.find(o => o.geometry && o.geometry.type === 'PlaneGeometry');
ring.material.transparent = true;
const corner = new THREE.Vector3();
let asm = 0, shown = 0;
const ez = t => t * t * (3 - 2 * t);
const setAsm = a => {
  const shrink = ez(clamp((a - .04) / .52)), swap = clamp((a - .56) / .12), live = ez(clamp((a - .66) / .34));
  cv.style.opacity = swap;
  card.style.opacity = 1 - clamp((a - .64) / .06);
  card.style.visibility = a < .7 ? 'visible' : 'hidden';
  button.position.z = BTN_Z - (1 - ez(clamp((a - .66) / .16))) * (BH + .5);
  ring.material.opacity = clamp((a - .72) / .14);
  cord.visible = a > .68; sh.material.opacity = live;
  if (a < 1) { len = 46 * ez(clamp((a - .72) / .28)); upd(); }
  rig.rotation.y *= live; rig.rotation.x *= live;
  if (a < .7) {
    /* tamaño de la cara frontal en pantalla */
    const keepY = rig.rotation.y, keepX = rig.rotation.x; rig.rotation.set(0, 0, 0); rig.updateMatrixWorld(); camera.updateMatrixWorld();
    const W = cv.clientWidth, H = cv.clientHeight;
    const px = (x, y) => { corner.set(x, y, DEP / 2).applyMatrix4(rig.matrixWorld).project(camera); return [cv.offsetLeft + (corner.x + 1) / 2 * W, cv.offsetTop + (1 - corner.y) / 2 * H]; };
    const tlc = px(-SZ / 2, SZ / 2), brc = px(SZ / 2, -SZ / 2);
    rig.rotation.set(keepX, keepY, 0);
    const pin = card.parentElement, S0 = Math.min(pin.clientHeight * .68, pin.clientWidth * .82);
    const w1 = brc[0] - tlc[0], size = S0 + (w1 - S0) * shrink;
    const cx = pin.clientWidth / 2 + ((tlc[0] + brc[0]) / 2 - pin.clientWidth / 2) * shrink;
    const cy = pin.clientHeight / 2 + ((tlc[1] + brc[1]) / 2 - pin.clientHeight / 2) * shrink;
    card.style.width = card.style.height = size + 'px';
    card.style.transform = `translate(${cx - size / 2}px,${cy - size / 2}px)`;
    card.style.borderRadius = (size * (.025 + .09 * shrink)) + 'px';
  }
};

const resize = () => {
  const r = cv.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height);
  renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.position.z = DIST * (w / h < .6 ? .8 / (w / h) * .85 : w / h < 1.1 ? 1.4 : 1);
  camera.updateProjectionMatrix(); camera.lookAt(TARGET);
};
addEventListener('resize', resize); resize();

/* interacción */
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
const setPtr = e => { const r = cv.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, camera); };
const pick = e => { setPtr(e); const h = ray.intersectObjects([button, ball, rope, body], false)[0]; return h && h.object; };
let mode = null, lx = 0, ly = 0, ppu = 1;
cv.addEventListener('pointerdown', e => {
  const o = pick(e); lx = e.clientX; ly = e.clientY;
  const r = cv.getBoundingClientRect();
  ppu = r.height / (2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  if (o === ball || o === rope) { mode = 'rope'; dragging = true; retract = false; }
  else if (o === button) { mode = 'btn'; press = 1; retract = true; wantLen = 0; }
  else mode = 'spin';
  cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing';
  if (mode !== 'spin') e.preventDefault();
});
cv.addEventListener('pointermove', e => {
  if (!mode) { const o = pick(e); cv.style.cursor = o === button ? 'pointer' : (o === ball || o === rope) ? 'grab' : 'grab'; return; }
  const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
  if (mode === 'rope') { len = clamp(len + dy / ppu, 0, MAXL); wantLen = len; swingV += dx * .0016; upd(); }
  if (mode === 'spin') { spin.vy = dx * .006; spin.vp = dy * .003; }
});
const up = () => { mode = null; dragging = false; cv.style.cursor = 'grab'; };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.style.touchAction = 'pan-y';

/* ───────── pines: se clavan sobre el módulo 3D ───────── */
let pinsOn = false, pinK = 0;
const pinGroup = new THREE.Group(); rig.add(pinGroup);
const tray = $('#pnTray');
const pinTex = Array.from({ length: 6 }, (_, i) => { const t = new THREE.TextureLoader().load(`img/pin/p${i + 1}.png?v=2`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; });
const pinGeo = new THREE.PlaneGeometry(19, 19);
const mkPin = i => {
  const g = new THREE.Group(); g.userData.i = i;
  const layer = (color, z, opacity = 1, dx = 0, dy = 0) => {
    const m = new THREE.Mesh(pinGeo, new THREE.MeshBasicMaterial({ map: pinTex[i], color, transparent: true, opacity, alphaTest: opacity < 1 ? .02 : .35, depthWrite: opacity === 1, toneMapped: false }));
    m.position.set(dx, dy, z); g.add(m); return m;
  };
  layer(0x000000, .15, .28, 1.1, -1.6);                                   /* sombra */
  for (let k = 0; k < 6; k++) layer(0x9a8f8a, .4 + k * .38);              /* grosor */
  layer(0xffffff, 2.75);
  return g;
};
const pinHit = (x, y) => {
  const r = cv.getBoundingClientRect(); ptr.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, camera);
  const h = ray.intersectObjects([button, body], false)[0];
  return h && h.face && h.face.normal.z > .6 ? h : null;
};
const ghost = (i, e) => {
  const el = document.createElement('div'); el.className = 'pnp drag'; el.innerHTML = `<img src="img/pin/p${+i + 1}.png?v=2" alt="" draggable="false">`; document.body.appendChild(el);
  const mv = ev => { el.style.left = ev.clientX + 'px'; el.style.top = ev.clientY + 'px'; };
  mv(e);
  const end = ev => {
    removeEventListener('pointermove', mv); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); el.remove();
    const h = ev.type === 'pointerup' && pinHit(ev.clientX, ev.clientY);
    if (!h) return;
    const p = rig.worldToLocal(h.point.clone()), g = mkPin(+i);
    g.position.set(p.x, p.y, h.object === button ? DEP / 2 - .2 + BH : DEP / 2);
    g.position.z += pinGroup.children.length * .04;
    pinGroup.add(g);
    gsap.fromTo(g.scale, { x: 1.6, y: 1.6, z: 1.6 }, { x: 1, y: 1, z: 1, duration: .7, ease: 'back.out(2.4)' });
  };
  addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end);
};
for (let i = 0; i < 6; i++) { const d = document.createElement('div'); d.className = 'pnp'; d.innerHTML = `<img src="img/pin/p${i + 1}.png?v=2" alt="" draggable="false">`; d.addEventListener('pointerdown', e => { e.preventDefault(); ghost(i, e); }); tray.appendChild(d); }
/* coger un pin ya clavado */
cv.addEventListener('pointerdown', e => {
  if (!pinGroup.children.length || asm < 1) return;
  setPtr(e);
  const h = ray.intersectObjects(pinGroup.children, true)[0];
  if (!h) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const g = h.object.parent; pinGroup.remove(g); ghost(g.userData.i, e);
}, true);
$('#pnClear').onclick = () => pinGroup.clear();

/* textos del objeto que aparecen con el scroll */
{
  const notes = $$('.prod .note');
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.prod', start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: s => { pinsOn = s.progress > .62; } } });
  tl.fromTo('.prod .top:not(.top2)', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .07 }, .1);
  notes.forEach((n, i) => {
    tl.to(n, { opacity: 1, duration: .05 }, .28 + i * .12).to($('i', n), { scaleX: 1, duration: .08, ease: 'none' }, .28 + i * .12);
  });
  tl.to(['.prod .top:not(.top2)', '.prod .note', '.prod .spec', '.prod .hint'], { opacity: 0, duration: .05 }, .62)
    .fromTo('.prod .top2', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .07, immediateRender: false }, .66)
    .fromTo('.prod .tray3', { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: .08, immediateRender: false }, .68)
    .to({}, { duration: .24 }, .76);
  ScrollTrigger.create({ trigger: '.prod', start: 'top bottom', end: 'bottom top', onUpdate: s => { sceneP = s.progress; } });
  ScrollTrigger.create({ trigger: '.prod', start: 'top top', end: 'top -130%', onUpdate: s => { asm = s.progress; } });
}

let vis = false;
new IntersectionObserver(en => { vis = en[0].isIntersecting; }, { rootMargin: '100px' }).observe(cv);
let last = performance.now();
const loop = now => {
  requestAnimationFrame(loop);
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!vis) return;
  if (retract && !dragging) { len += (wantLen - len) * (1 - Math.exp(-7 * dt)); if (len < .2) { len = 0; retract = false; } upd(); }
  press *= Math.exp(-11 * dt); button.position.z = BTN_Z - press * 2.2;
  spin.y += spin.vy; spin.p = clamp(spin.p + spin.vp, -.3, .35); spin.vy *= .93; spin.vp *= .9;
  if (mode !== 'spin' && Math.abs(spin.vy) < .0008) spin.y += .0016 * (reduced ? 0 : 1);
  pinK += ((pinsOn ? 1 : 0) - pinK) * (1 - Math.exp(-4 * dt));
  if (pinsOn && mode !== 'spin') spin.y += (Math.round(spin.y / (Math.PI * 2)) * Math.PI * 2 - .16 - spin.y) * (1 - Math.exp(-5 * dt));
  rig.rotation.y = spin.y + (Math.sin(sceneP * 6.2) * .35 + (sceneP - .5) * .6) * (1 - pinK);
  pinGroup.visible = asm >= 1;
  rig.rotation.x = spin.p * .6 - .05;
  shown += (asm - shown) * (1 - Math.exp(-10 * dt)); if (Math.abs(asm - shown) < .001) shown = asm;
  if (asm < 1) spin.y = -.5;
  setAsm(shown);
  swingV += -swing * 14 * dt; swingV *= Math.exp(-1.6 * dt); swing += swingV * dt * 60 * .06;
  cord.rotation.z = clamp(swing, -.5, .5);
  renderer.render(scene, camera);
};
requestAnimationFrame(loop);

$('#nlf').addEventListener('submit', e => { e.preventDefault(); const tt = $('#toast'); tt.textContent = window.NT('nl_toast'); tt.classList.add('on'); setTimeout(() => tt.classList.remove('on'), 2800); });
addEventListener('load', () => ScrollTrigger.refresh());
window.__nuus = { renderer, scene, camera, rig, cord, upd, sh, setAsm, TARGET, DIST, setLen(v) { len = v; upd(); } };
