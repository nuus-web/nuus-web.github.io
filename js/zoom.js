/* Opción «hacia adentro»: cada escena vive dentro de un Bobby; con el scroll se entra en él. */
(() => {
  /* punto macizo de cada figura (x, y) y radio libre alrededor, en fracción de su alto; ar = ancho/alto */
  const FIG = { c2: [.491, .402, .139, .564], c6: [.529, .299, .162, .558], cole: [.474, .46, .18, .574], c3: [.554, .301, .164, .759], c1: [.504, .285, .147, .676] };
  const tun = document.getElementById('tun'), hd = document.getElementById('zhd'), cue = document.querySelector('.cue');
  const sc = [...document.querySelectorAll('.sce')], tx = sc.map(s => s.querySelector('.tx')), vid = document.querySelector('.sce video');
  const N = sc.length, HOLD = .46;   /* parte de cada tramo en la que la escena está quieta para leer */
  const clamp = v => Math.min(1, Math.max(0, v)), lerp = (a, b, t) => a + (b - a) * t;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (!reduced && window.Lenis) { const l = new Lenis({ lerp: .08, wheelMultiplier: .85 }); const r = t => { l.raf(t); requestAnimationFrame(r); }; requestAnimationFrame(r); }
  vid.muted = true; vid.play().catch(() => {});
  let shown = -1;
  const setMask = (el, v) => { el.style.webkitMaskImage = el.style.maskImage = v; };
  const draw = now => {
    requestAnimationFrame(draw);
    const W = innerWidth, H = sc[0].parentElement.clientHeight;
    const p = clamp(-tun.getBoundingClientRect().top / (tun.offsetHeight - H));
    const target = p * (N - 1 + HOLD);
    shown = shown < 0 ? target : shown + (target - shown) * .12;
    const k = Math.min(N - 1, Math.floor(shown)), u = shown - k;
    const raw = k < N - 1 ? clamp((u - HOLD) / (1 - HOLD)) : 0, z = raw * raw * (3 - 2 * raw);
    const sy = H * .7, ax = W / 2, ay = lerp(sy, H * .5, z);       /* centro del Bobby por el que se entra */
    sc.forEach((s, i) => {
      const cur = i === k, next = i === k + 1;
      s.style.visibility = cur || next ? 'visible' : 'hidden';
      if (!cur && !next) return;
      s.style.zIndex = cur ? 1 : 2;
      if (cur) {
        setMask(s, 'none');
        s.style.transform = '';
        tx[i].style.opacity = 1 - clamp(z * 2.2);
        tx[i].style.transformOrigin = `50% ${sy}px`;
        tx[i].style.transform = `scale(${1 + z * 1.1})`;
        return;
      }
      const [fx, fy, r, ar] = FIG[s.dataset.fig];
      const h0 = H * .36, h1 = Math.hypot(W, H) / 2 / r * 1.12;
      const intro = clamp(u / .18);
      const breathe = 1 + Math.sin(now / 700) * .018 * (1 - z);
      const h = h0 * Math.pow(h1 / h0, z) * breathe * lerp(.82, 1, intro), w = h * ar;
      /* pequeño: la figura entera centrada; al crecer, el zoom se va a su punto macizo */
      const mx = lerp(.5, fx, clamp(z * 2.5)), my = lerp(.5, fy, clamp(z * 2.5));
      const url = `url(img/fig/${s.dataset.fig}.png)`;
      if (z < .995) {
        setMask(s, url);
        s.style.webkitMaskRepeat = s.style.maskRepeat = 'no-repeat';
        s.style.webkitMaskSize = s.style.maskSize = `${w}px ${h}px`;
        s.style.webkitMaskPosition = s.style.maskPosition = `${ax - mx * w}px ${ay - my * h}px`;
      } else setMask(s, 'none');
      tx[i].style.opacity = clamp((z - .62) / .38);
      tx[i].style.transformOrigin = '50% 50%';
      tx[i].style.transform = `scale(${lerp(.78, 1, z)})`;
    });
    hd.style.color = sc[z > .8 ? k + 1 : k].dataset.hd;
    cue.style.opacity = p > .93 ? 0 : .7;
  };
  requestAnimationFrame(draw);
})();
