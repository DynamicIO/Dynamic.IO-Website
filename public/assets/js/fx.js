/* Dynamic.IO — the extra layer: smooth scroll, page transitions, magnetic buttons,
   decoding headings, velocity skew, spotlight cards, footer draw. All off under reduce-motion. */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const G = window.gsap, ST = window.ScrollTrigger;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const whenReady = (fn) => (window.__dioReady ? fn() : addEventListener('dio:ready', fn, { once: true }));

  /* smooth scroll, driven by GSAP's clock so pinned sections stay in step */
  let lenis = null;
  /* mouse and trackpad only: phones keep their own native scrolling, with nothing listening in its way */
  if (fine && window.Lenis && G && ST) {
    lenis = new Lenis({ lerp: 0.09, anchors: { offset: -88 } });
    lenis.on('scroll', ST.update);
    if (!window.__dioReady) { lenis.stop(); whenReady(() => { lenis.scrollTo(location.hash ? lenis.scroll : 0, { immediate: true }); lenis.start(); }); }
    G.ticker.add((t) => lenis.raf(t * 1000));
    G.ticker.lagSmoothing(0);
    new MutationObserver(() => (document.body.classList.contains('menu-open') ? lenis.stop() : lenis.start()))
      .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  /* page transitions: the curtain drops before leaving, lifts on arrival (CSS) */
  const wipe = document.querySelector('.wipe');
  addEventListener('pageshow', (e) => { if (e.persisted && wipe) wipe.classList.remove('in'); });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || !wipe || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || a.target) return;
    const href = a.getAttribute('href');
    const dest = new URL(href, location.href);
    if (dest.origin !== location.origin || (/\.[a-z0-9]+$/i.test(dest.pathname) && !/\.html$/.test(dest.pathname))) return; /* pages of this site only */
    if (dest.pathname === location.pathname) return;
    e.preventDefault();
    wipe.classList.add('in');
    setTimeout(() => (location.href = href), 620);
  });

  /* magnetic buttons */
  if (fine) {
    $$('.btn, .mail').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.22}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
      });
      b.addEventListener('pointerleave', () => (b.style.translate = ''));
    });
    /* spotlight + tilt on glass cards */
    $$('.panel, .form').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', px * 100 + '%'); el.style.setProperty('--my', py * 100 + '%');
        if (el.classList.contains('panel')) { const ax = 0.5 - py, ay = px - 0.5, a = Math.hypot(ax, ay) * 16; el.style.rotate = `${ax.toFixed(3)} ${ay.toFixed(3)} 0 ${a.toFixed(2)}deg`; }
      });
      el.addEventListener('pointerleave', () => (el.style.rotate = ''));
    });
  }


  if (!G || !ST) return;
  whenReady(() => {
  /* headings decode from noise into words */
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_#';
  $$('[data-scramble]').forEach((el) => {
    /* phones: a clean rise. Scrambled letters re-wrap narrow headings and shift the page mid-scroll */
    if (!fine) { G.from(el, { y: 28, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }); return; }
    const final = el.textContent;
    el.setAttribute('aria-label', final.trim());
    const run = () => {
      const o = { p: 0 };
      G.to(o, {
        p: 1, duration: Math.min(1.6, 0.5 + final.length * 0.025), ease: 'power2.out',
        onUpdate: () => {
          const n = Math.floor(o.p * final.length);
          let out = final.slice(0, n);
          for (let i = n; i < final.length; i++) out += /\s/.test(final[i]) ? final[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
          el.textContent = out;
        },
        onComplete: () => (el.textContent = final)
      });
    };
    G.set(el, { opacity: 0 });
    ST.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => { G.to(el, { opacity: 1, duration: 0.3 }); run(); } });
  });

  /* big type leans with scroll speed (desktop only: on phones it costs more than it adds) */
  if (fine) {
  const skews = $$('h2, .big, .statement');
  const setters = skews.map((el) => G.quickTo(el, 'skewY', { duration: 0.5, ease: 'power3' }));
  ST.create({ onUpdate: (s) => { const v = G.utils.clamp(-6, 6, s.getVelocity() / -450); setters.forEach((f) => f(v)); } });
  ST.addEventListener('scrollEnd', () => setters.forEach((f) => f(0)));   /* always settle upright */
  }

  /* footer wordmark draws itself */
  const word = document.querySelector('.foot-word text');
  if (word) {
    G.fromTo(word, { strokeDasharray: 2400, strokeDashoffset: 2400 }, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', scrollTrigger: { trigger: '.foot-word', start: 'top 95%' } });
  }
  });
})();
