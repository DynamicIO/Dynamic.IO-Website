/* Dynamic.IO — interface + scroll motion (GSAP 3 + ScrollTrigger) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* header */
  const head = $('.head');
  const onScroll = () => head && head.classList.toggle('solid', scrollY > 24 || document.body.classList.contains('menu-open'));
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* mobile menu */
  const btn = $('.menu-btn');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    head.toggleAttribute('data-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    $('.sheet').toggleAttribute('inert', !open);
    onScroll();
  };
  if (btn) {
    $('.sheet').setAttribute('inert', '');
    btn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); btn.focus(); } });
    $$('.sheet a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  }

  /* footer: current year */
  $$('[data-year]').forEach((e) => (e.textContent = new Date().getFullYear()));

  /* pointer tilt (3D) */
  if (fine && !reduce) {
    $$('[data-tilt]').forEach((el) => {
      el.classList.add('tilt');
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg)`;
        el.style.setProperty('--mx', (x + 0.5) * 100 + '%'); el.style.setProperty('--my', (y + 0.5) * 100 + '%');
      });
      el.addEventListener('pointerleave', () => (el.style.transform = ''));
    });
  }

  /* contact forms (brief and call request): sent through EmailJS, same service and template as the previous site */
  const EMAILJS = { service: 'service_bz8vowa', template: 'template_vtn5itn', publicKey: 'Yi_O8FPWGHKl6gt8a' };
  const zone = $('#call-zone');
  if (zone && !zone.value) { try { zone.value = Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' '); } catch (e) { /* left for the visitor */ } }
  const compose = {
    brief: (d) => ({
      subject: `Project inquiry — ${d.get('company') || d.get('name')}`,
      message: `Company: ${d.get('company') || '-'}\nInterested in: ${d.getAll('service').join(', ') || 'Not sure yet'}\nTimeline: ${d.get('timeline')}\n\n${d.get('message')}`
    }),
    call: (d) => ({
      subject: `Call request — ${d.get('name')}`,
      message: `20-minute call requested.\nDays: ${d.getAll('day').join(', ') || 'Any'}\nTime of day: ${d.get('time')}\nTime zone: ${d.get('zone') || '-'}\nAbout: ${d.get('topic') || '-'}`
    })
  };
  $$('form[data-kind]').forEach((form) => {
    const note = $('.note', form), send = $('button[type=submit]', form);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const d = new FormData(form);
      if (d.get('hp_check')) { location.href = '/thanks'; return; } /* bot filled the hidden field: nothing is sent */
      send.disabled = true; send.setAttribute('aria-busy', 'true'); note.hidden = true;
      try {
        if (!window.emailjs) throw new Error('EmailJS not loaded');
        await window.emailjs.send(EMAILJS.service, EMAILJS.template, { name: d.get('name'), email: d.get('email'), ...compose[form.dataset.kind](d) }, { publicKey: EMAILJS.publicKey });
        form.reset(); location.href = '/thanks';
      } catch (err) {
        note.hidden = false; note.classList.add('bad');
        note.textContent = 'Sorry, that didn’t send. Please email info@dynamicio.net directly. What you wrote is still in the form, so you can copy it.';
      } finally { send.disabled = false; send.removeAttribute('aria-busy'); }
    });
  });

  /* ---------- scroll motion ---------- */
  const G = window.gsap, ST = window.ScrollTrigger;
  if (!G || !ST || reduce) return;
  G.registerPlugin(ST);
  ST.config({ ignoreMobileResize: true });
  document.documentElement.classList.add('motion');
  const whenReady = (fn) => (window.__dioReady ? fn() : addEventListener('dio:ready', fn, { once: true }));

  /* everything is set up the moment the loading screen starts to lift, so nothing plays hidden behind it */
  whenReady(() => {
    /* headlines: split into words that rise in */
    $$('[data-split]').forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.setAttribute('aria-label', el.textContent.trim());
      el.innerHTML = words.map((w) => `<span class="line" aria-hidden="true"><span>${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></span>`).join(' ');
      const hero = el.closest('.hero');
      G.from($$('.line>span', el), {
        yPercent: 110, rotate: 4, duration: 1.15, ease: 'power4.out', stagger: 0.06, delay: hero ? 0.35 : 0,
        scrollTrigger: hero ? undefined : { trigger: el, start: 'top 85%' }
      });
    });

    /* simple reveals */
    $$('[data-reveal]').forEach((el) => {
      const hero = el.closest('.hero');
      G.from(el, { y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', delay: hero ? 0.75 : 0, scrollTrigger: hero ? undefined : { trigger: el, start: 'top 88%' } });
    });
    $$('[data-stagger]').forEach((el) => {
      G.from(el.children, { y: 36, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 85%' } });
    });

    /* statement: words light up as you scroll through it */
    $$('.statement').forEach((el) => {
      el.setAttribute('aria-label', el.textContent.trim());
      el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
      G.fromTo($$('.w', el), { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.5 } });
    });

    /* count-up */
    $$('[data-count]').forEach((el) => {
      const end = parseInt(el.dataset.count, 10), o = { v: 0 }, suffix = el.dataset.suffix || '';
      G.to(o, { v: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 80%' }, onUpdate: () => (el.textContent = Math.round(o.v) + suffix) });
    });

    /* horizontal process (desktop) with 3D panel swing */
    const mm = G.matchMedia();
    mm.add('(min-width: 861px)', () => {
      $$('.hscroll').forEach((sec) => {
        const track = $('.track', sec);
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        const tw = G.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true } });
        $$('.panel', track).forEach((p) => {
          G.fromTo(p, { rotateY: -28, z: -120, opacity: 0.35 }, { rotateY: 0, z: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tw, start: 'left 100%', end: 'left 55%', scrub: true } });
        });
      });
    });
    mm.add('(max-width: 860px)', () => {
      $$('.panel').forEach((p) => G.from(p, { y: 50, autoAlpha: 0, rotateX: -12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 88%' } }));
    });

    /* re-measure once fonts and images have settled, so pins and triggers sit in the right place */
    ST.refresh();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ST.refresh());
    addEventListener('load', () => ST.refresh());
    dispatchEvent(new Event('dio:motion'));
  });
})();
