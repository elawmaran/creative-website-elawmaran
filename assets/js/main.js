/* Elamaran Sugumar — 3D immersive page interactions (no build step, ES module) */
import { $, $$, DATA, reduced, finePointer, safe, hydrateVimeo, createPlayer, setupVideoClicks, setupFilter, setupCaseStudy, setupCopy, setupContact, setupReveal } from './shared.js?v=mxkjarxi';

const player = createPlayer();
safe('reveal', setupReveal);
safe('vimeo', () => hydrateVimeo());
safe('copy', setupCopy);
safe('contact', setupContact);
safe('videos', () => {
  setupVideoClicks(player);
  setupFilter($('[data-video-filters]'), $$('[data-video-grid] > .vcard:not(.vcard--slot)'), 'vcat');
});

/* ── Hero intro ───────────────────────────────── */
safe('intro', () => {
  $$('[data-hero-in]').forEach((el, i) => el.style.setProperty('--i', i));
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('is-loaded')));
});

/* ── Header, nav, progress ───────────────────── */
safe('nav', () => {
  const header = $('[data-header]');
  const bar = $('[data-progress]');
  const toggle = $('[data-nav-toggle]');
  const list = $('[data-nav-list]');
  let lastY = scrollY;
  let ticking = false;

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    list.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  list?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && list.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });

  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 20);
    header.classList.toggle('is-hidden', y > 400 && y > lastY + 4 && !list.classList.contains('is-open'));
    if (y < lastY - 4 || y < 400) header.classList.remove('is-hidden');
    lastY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // active section
  const links = new Map($$('[data-nav-link]').map((a) => [a.dataset.navLink, a]));
  const idFor = (sec) => (sec.id === 'capabilities' ? 'motion' : sec.id);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
      const a = links.get(idFor(en.target));
      if (a) { a.classList.add('is-active'); a.setAttribute('aria-current', 'true'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach((s) => io.observe(s));
});

/* ── Scroll-driven storytelling (GSAP when available, fallback otherwise) ── */
safe('scrollstory', () => {
  const pipe = $('[data-pipeline]');
  const steps = $$('[data-pipeline-step]');
  const fill = $('[data-timeline-fill]');
  const timeline = $('[data-timeline]');
  const portrait = $('[data-portrait]');

  const setPipe = (p) => {
    pipe?.style.setProperty('--pp', p.toFixed(3));
    steps.forEach((s, i) => s.classList.toggle('is-on', p >= i / Math.max(1, steps.length - 1) - 0.001 || p >= 0.999));
  };
  if (reduced()) { setPipe(1); fill && (fill.style.transform = 'scaleY(1)'); return; }

  const g = window.gsap, ST = window.ScrollTrigger;
  if (g && ST) {
    g.registerPlugin(ST);
    if (pipe) ST.create({ trigger: pipe, start: 'top 80%', end: 'bottom 40%', scrub: 0.6, onUpdate: (s) => setPipe(s.progress) });
    if (timeline && fill) g.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: timeline, start: 'top 70%', end: 'bottom 60%', scrub: 0.4 } });
    if (portrait) g.fromTo(portrait, { '--clip': '18%', '--ps': 1.14 }, { '--clip': '0%', '--ps': 1, ease: 'none', scrollTrigger: { trigger: portrait, start: 'top 95%', end: 'top 35%', scrub: 0.5 } });
    // hero content parallax-out
    g.to('.hero__content, .hero__stats', { yPercent: -14, opacity: 0.0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: true } });
    // section titles drift
    $$('.section__title, .about__headline, .contact__title').forEach((t) =>
      g.fromTo(t, { yPercent: 12 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom', end: 'bottom top', scrub: true } })
    );
    addEventListener('load', () => ST.refresh());
    return;
  }
  // Fallback: manual progress
  const prog = (el, a = 0.8, b = 0.4) => {
    const r = el.getBoundingClientRect();
    const start = innerHeight * a, end = innerHeight * b - r.height;
    return Math.min(1, Math.max(0, (start - r.top) / (start - end)));
  };
  let tick = false;
  const run = () => {
    if (pipe) setPipe(prog(pipe));
    if (timeline && fill) fill.style.transform = `scaleY(${prog(timeline, 0.7, 0.6)})`;
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  run();
});

/* ── Work carousel ───────────────────────────── */
const work = { visibleSlugs: () => $$('[data-work-rail] > .pcard:not([hidden])').map((c) => c.dataset.slug) };
safe('casestudy', () => setupCaseStudy({ visibleSlugs: work.visibleSlugs, returnHash: '#work' }));
safe('work', () => {
  const rail = $('[data-work-rail]');
  if (!rail) return;
  const cards = $$('.pcard', rail);
  const prog = $('[data-work-progress]');
  const fx = finePointer && !reduced();

  const update = () => {
    const max = rail.scrollWidth - rail.clientWidth;
    const p = max > 0 ? rail.scrollLeft / max : 1;
    prog.style.transform = `scaleX(${Math.max(0.06, p)})`;
    if (!fx) return;
    const cx = innerWidth / 2;
    cards.forEach((c) => {
      if (c.hidden) return;
      const r = c.getBoundingClientRect();
      if (r.right < -200 || r.left > innerWidth + 200) return;
      const d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - cx) / (innerWidth * 0.6)));
      const inner = c.firstElementChild;
      const hx = +c.dataset.hx || 0, hy = +c.dataset.hy || 0;
      inner.style.setProperty('--ry', `${(-d * 12 + hx).toFixed(2)}deg`);
      inner.style.setProperty('--rx', `${hy.toFixed(2)}deg`);
      inner.style.setProperty('--tz', `${((1 - Math.abs(d)) * 24).toFixed(1)}px`);
    });
  };
  let raf = 0;
  const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
  rail.addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  update();

  // hover depth
  if (fx) {
    cards.forEach((c) => {
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect();
        c.dataset.hx = (((e.clientX - r.left) / r.width - 0.5) * 10).toFixed(2);
        c.dataset.hy = (-((e.clientY - r.top) / r.height - 0.5) * 8).toFixed(2);
        schedule();
      });
      c.addEventListener('pointerleave', () => { c.dataset.hx = 0; c.dataset.hy = 0; schedule(); });
    });
  }

  // drag to scroll (mouse)
  let down = null, moved = false;
  rail.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = { x: e.clientX, left: rail.scrollLeft }; moved = false;
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - down.x;
    if (!moved && Math.abs(dx) > 6) { moved = true; rail.classList.add('is-dragging'); }
    if (moved) rail.scrollLeft = down.left - dx;
  });
  addEventListener('pointerup', () => {
    if (!down) return;
    down = null;
    if (moved) {
      rail.classList.remove('is-dragging');
      const card = cards.find((c) => !c.hidden && c.getBoundingClientRect().left > -40) || cards[0];
      rail.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft), behavior: reduced() ? 'auto' : 'smooth' });
      setTimeout(() => (moved = false), 0);
    }
  });
  rail.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);

  const step = (dir) => {
    const card = cards.find((c) => !c.hidden);
    const w = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 20) : 400;
    rail.scrollBy({ left: dir * w, behavior: reduced() ? 'auto' : 'smooth' });
  };
  $('[data-work-prev]')?.addEventListener('click', () => step(-1));
  $('[data-work-next]')?.addEventListener('click', () => step(1));

  setupFilter($('[data-work-filters]'), cards, 'cat', () => { rail.scrollLeft = 0; requestAnimationFrame(update); });
});

/* ── Capabilities tabs ───────────────────────── */
safe('tabs', () => {
  const root = $('[data-tabs]');
  if (!root) return;
  const tabs = $$('[role="tab"]', root);
  const panels = $$('[data-tab-panel]', root);
  const select = (i, focus) => {
    tabs.forEach((t, j) => { const on = i === j; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    panels.forEach((p, j) => { p.hidden = i !== j; if (i === j) { p.classList.remove('is-entering'); void p.offsetWidth; p.classList.add('is-entering'); } });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    if (finePointer) t.addEventListener('mouseenter', () => select(i));
    t.addEventListener('keydown', (e) => {
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); select((i + k + tabs.length) % tabs.length, true); }
      if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
    });
  });
  select(0);
});

/* ── WebGL capability & device tier ───────────── */
const gl = (() => {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
})();
const saveData = navigator.connection?.saveData === true;
const lite = !finePointer || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || innerWidth < 760;

/* ── Hero 3D (lazy) ──────────────────────────── */
safe('hero3d', () => {
  const canvas = $('[data-hero-canvas]');
  const hero = $('.hero');
  if (!canvas || !gl || saveData) return;
  const start = () => import('./hero3d.js')
    .then((m) => m.initHero(canvas, { lite, reduced: reduced(), onReady: () => hero.classList.add('is-3d') }))
    .catch((e) => console.warn('3D hero unavailable, showing static version.', e));
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1200 }); else setTimeout(start, 300);
});

/* ── 3D model viewer (lazy, when near viewport) ── */
safe('viewer', () => {
  const root = $('[data-viewer]');
  if (!root) return;
  const status = $('[data-viewer-status]', root);
  if (!gl) { status.textContent = 'WebGL is not available on this device. Asset renders appear below.'; return; }
  const io = new IntersectionObserver((ens) => {
    if (!ens.some((e) => e.isIntersecting)) return;
    io.disconnect();
    status.textContent = 'Loading 3D viewer…';
    import('./viewer.js')
      .then((m) => m.initViewer(root, { models: DATA.models || [], lite, reduced: reduced() }))
      .catch((e) => { console.warn(e); status.textContent = 'The 3D viewer could not load. Please check your connection.'; });
  }, { rootMargin: '300px' });
  io.observe(root);
});

