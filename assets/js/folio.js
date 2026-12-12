/* Sidebar portfolio interactions */
import { $, $$, DATA, reduced, finePointer, safe, hydrateVimeo, createPlayer, setupVideoClicks, setupFilter, setupCaseStudy, setupCopy, setupContact, setupReveal } from './shared.js?v=mxkj4xyn';

const player = createPlayer();
safe('reveal', setupReveal);
safe('vimeo', () => hydrateVimeo());
safe('videos', () => {
  setupVideoClicks(player);
  setupFilter($('[data-video-filters]'), $$('[data-video-grid] > .film:not(.film--slot)'), 'vcat');
});
safe('projects', () => setupFilter($('[data-project-filters]'), $$('[data-project-grid] > .proj'), 'cat'));
safe('casestudy', () => setupCaseStudy({ visibleSlugs: () => $$('[data-project-grid] > .proj:not([hidden])').map((p) => p.dataset.slug), returnHash: '#projects' }));
safe('copy', setupCopy);
safe('contact', setupContact);

/* ── Intro ── */
safe('intro', () => {
  $$('[data-in]').forEach((el, i) => el.style.setProperty('--i', i));
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('is-loaded')));
});

/* ── Sidebar: active section, sliding marker, mobile menu, rail ── */
safe('nav', () => {
  const nav = $('[data-side-nav]');
  const marker = $('[data-marker]');
  const toggle = $('[data-menu]');
  const links = $$('[data-nav]');
  const rail = $$('[data-rail]');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });

  const moveMarker = (a) => {
    if (!a || !marker) return;
    const ul = a.closest('ul');
    marker.style.height = `${a.offsetHeight}px`;
    marker.style.transform = `translateY(${a.offsetTop + ul.offsetTop}px)`;
  };
  const activate = (id) => {
    links.forEach((a) => { const on = a.dataset.nav === id; a.classList.toggle('is-active', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (on) moveMarker(a); });
    rail.forEach((a) => a.classList.toggle('is-active', a.dataset.rail === id));
  };
  const current = $('[data-side-nav] a[data-current]');
  if (current) {
    marker?.classList.add('no-anim');
    moveMarker(current);
    requestAnimationFrame(() => { moveMarker(current); requestAnimationFrame(() => marker?.classList.remove('no-anim')); });
    addEventListener('resize', () => moveMarker(current));
    document.fonts?.ready.then(() => moveMarker(current));
    return;
  }
  const io = new IntersectionObserver((ens) => ens.forEach((en) => en.isIntersecting && activate(en.target.id)), { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach((s) => io.observe(s));
  marker?.classList.add('no-anim');
  activate('home');
  requestAnimationFrame(() => requestAnimationFrame(() => marker?.classList.remove('no-anim')));
  addEventListener('resize', () => moveMarker($('[data-nav].is-active')));
  document.fonts?.ready.then(() => moveMarker($('[data-nav].is-active')));
});

/* ── Rotating "now directing" line (typewriter) ── */
safe('rotate', () => {
  const el = $('[data-rotate]');
  if (!el) return;
  const words = JSON.parse(el.dataset.rotate);
  if (reduced() || words.length < 2) return;
  let w = 0, i = words[0].length, deleting = true, wait = 1800;
  const tick = () => {
    const word = words[w];
    if (wait > 0) { wait -= 60; return setTimeout(tick, 60); }
    if (deleting) {
      i--; el.textContent = word.slice(0, i);
      if (i <= 0) { deleting = false; w = (w + 1) % words.length; }
      setTimeout(tick, 34);
    } else {
      const next = words[w];
      i++; el.textContent = next.slice(0, i);
      if (i >= next.length) { deleting = true; wait = 1900; }
      setTimeout(tick, 62);
    }
  };
  setTimeout(tick, 1200);
});

/* ── Viewfinder hero: colour focus lens, AF box, timecode, click to shoot ── */
safe('viewfinder', () => {
  const vf = $('[data-viewfinder]');
  if (!vf) return;
  const color = $('.vf__img--color', vf);
  const af = $('[data-af]', vf);
  const tc = $('[data-tc]', vf);
  const shotEl = $('[data-shot]', vf);
  let shots = 1, tx = 0.5, ty = 0.33, x = tx, y = ty, r = 0, tr = 0, raf = 0, idle = true, t0 = performance.now();
  const lensR = () => Math.max(90, vf.clientWidth * 0.2);

  const frame = (now) => {
    raf = 0;
    if (idle && !reduced()) { // gentle auto-search when nobody is pointing
      const s = (now - t0) / 1000;
      tx = 0.5 + Math.sin(s * 0.55) * 0.14; ty = 0.32 + Math.sin(s * 0.8) * 0.08; tr = lensR() * 0.75;
    }
    x += (tx - x) * 0.12; y += (ty - y) * 0.12; r += (tr - r) * 0.1;
    const w = vf.clientWidth, h = vf.clientHeight;
    color.style.setProperty('--x', `${(x * 100).toFixed(2)}%`);
    color.style.setProperty('--y', `${(y * 100).toFixed(2)}%`);
    color.style.setProperty('--r', `${r.toFixed(1)}px`);
    af.style.setProperty('--ax', `${(x * w).toFixed(1)}px`);
    af.style.setProperty('--ay', `${(y * h).toFixed(1)}px`);
    vf.classList.toggle('is-locked', Math.abs(tx - x) + Math.abs(ty - y) < 0.004);
    // timecode HH:MM:SS:FF at 24fps
    const el = (now - t0) / 1000, f = Math.floor((el % 1) * 24);
    const p2 = (n) => String(n).padStart(2, '0');
    tc.textContent = `${p2(Math.floor(el / 3600))}:${p2(Math.floor(el / 60) % 60)}:${p2(Math.floor(el) % 60)}:${p2(f)}`;
    if (visible) raf = requestAnimationFrame(frame);
  };
  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); }).observe(vf);

  vf.addEventListener('pointermove', (e) => {
    const b = vf.getBoundingClientRect();
    tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; tr = lensR(); idle = false;
  });
  vf.addEventListener('pointerleave', () => { idle = true; t0 = performance.now() - (performance.now() - t0); });
  vf.addEventListener('click', () => {
    shots++;
    shotEl.textContent = `SHOT ${String(shots).padStart(3, '0')}`;
    vf.classList.remove('is-flash'); void vf.offsetWidth; vf.classList.add('is-flash', 'is-shot');
    setTimeout(() => vf.classList.remove('is-shot'), 900);
  });
  if (reduced()) { tr = lensR() * 0.8; r = tr; idle = false; }
  if (!finePointer) idle = true;
  raf = requestAnimationFrame(frame);
});

/* ── Count-up stats ── */
safe('count', () => {
  const nums = $$('[data-count]');
  if (reduced()) return;
  const io = new IntersectionObserver((ens) => ens.forEach((en) => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const el = en.target, end = +el.dataset.count, start = performance.now(), dur = 1400;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e);
      if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  nums.forEach((n) => io.observe(n));
});

/* ── Process: NLE timeline with draggable playhead ── */
safe('nle', () => {
  const root = $('[data-nle]');
  if (!root) return;
  const steps = DATA.process || [];
  const n = steps.length;
  const area = $('[data-nle-area]', root);
  const head = $('[data-nle-head]', root);
  const clips = $$('[data-nle-clip]', root);
  const tcEl = $('[data-nle-tc]', root);
  const num = $('[data-nle-num]', root), title = $('[data-nle-title]', root), text = $('[data-nle-text]', root);
  const monitor = $('.nle__monitor', root);
  const playBtn = $('[data-nle-play]', root);
  $('.nle__ruler', root).style.setProperty('--steps', n);
  let p = 0, current = -1, playing = false, last = 0, userTouched = false;
  const DURATION = 48; // seconds of "timeline"

  const set = (np) => {
    p = Math.max(0, Math.min(0.9999, np));
    root.style.setProperty('--p', p.toFixed(4));
    head.style.setProperty('--p', p.toFixed(4));
    const s = p * DURATION, f = Math.floor((s % 1) * 24);
    tcEl.textContent = `00:00:${String(Math.floor(s)).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
    const idx = Math.min(n - 1, Math.floor(p * n));
    if (idx !== current) {
      current = idx;
      clips.forEach((c) => c.classList.toggle('is-active', +c.dataset.nleClip === idx));
      num.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
      title.textContent = steps[idx].step;
      text.textContent = steps[idx].text;
      head.setAttribute('aria-valuenow', idx + 1);
      head.setAttribute('aria-valuetext', steps[idx].step);
      monitor.classList.remove('is-swap'); void monitor.offsetWidth; monitor.classList.add('is-swap');
    }
  };
  const PLAY = playBtn.innerHTML;
  const PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>';
  const loop = (now) => {
    if (!playing) return;
    const dt = last ? (now - last) / 1000 : 0; last = now;
    let np = p + dt / 14; // whole process in 14 s
    if (np >= 1) np = 0;
    set(np);
    requestAnimationFrame(loop);
  };
  const play = (on) => {
    playing = on; last = 0;
    playBtn.innerHTML = on ? PAUSE : PLAY;
    playBtn.classList.toggle('is-playing', on);
    playBtn.setAttribute('aria-label', on ? 'Pause process timeline' : 'Play process timeline');
    if (on) requestAnimationFrame(loop);
  };
  playBtn.addEventListener('click', () => { userTouched = true; play(!playing); });

  // drag / click on the track area
  const fromEvent = (e) => {
    const lane = $('.nle__lane', root).getBoundingClientRect();
    return (e.clientX - lane.left) / lane.width;
  };
  let dragging = false;
  area.addEventListener('pointerdown', (e) => {
    userTouched = true; play(false); dragging = true;
    area.setPointerCapture(e.pointerId);
    const clip = e.target.closest('[data-nle-clip]');
    if (clip) set((+clip.dataset.nleClip + 0.5) / n); else set(fromEvent(e));
  });
  area.addEventListener('pointermove', (e) => { if (dragging) set(fromEvent(e)); });
  area.addEventListener('pointerup', () => (dragging = false));
  area.addEventListener('pointercancel', () => (dragging = false));
  head.addEventListener('keydown', (e) => {
    const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (k) { e.preventDefault(); userTouched = true; play(false); set((Math.min(n - 1, Math.max(0, current + k)) + 0.5) / n); }
    if (e.key === 'Home') { e.preventDefault(); set(0.5 / n); }
    if (e.key === 'End') { e.preventDefault(); set((n - 0.5) / n); }
  });
  clips.forEach((c) => c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(false); set((+c.dataset.nleClip + 0.5) / n); } }));

  set(0);
  // auto-play once when it scrolls into view (unless the visitor already took control)
  if (!reduced()) {
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !userTouched && !playing) play(true);
      if (!en.isIntersecting && playing) play(false);
    }, { threshold: 0.5 }).observe(root);
  }
});

/* ── AI Lab: browser-frame screenshot tabs ── */
safe('shots', () => {
  $$('[data-shots]').forEach((fig) => {
    const tabs = $$('[data-shot]', fig), panels = $$('[data-shot-panel]', fig);
    const show = (i) => {
      tabs.forEach((t, j) => { t.classList.toggle('is-active', i === j); t.setAttribute('aria-selected', String(i === j)); });
      panels.forEach((p, j) => { p.classList.toggle('is-active', i === j); p.toggleAttribute('aria-hidden', i !== j); });
    };
    tabs.forEach((t, i) => t.addEventListener('click', () => show(i)));
  });
});

safe('lightbox', () => {
  const dlg = document.querySelector('[data-lightbox-dialog]'); if (!dlg) return;
  const img = dlg.querySelector('[data-lightbox-img]');
  document.querySelectorAll('[data-lightbox]').forEach((b) => b.addEventListener('click', () => { img.src = b.dataset.lightbox; img.alt = b.dataset.lightboxAlt || ''; dlg.showModal(); }));
  dlg.querySelector('[data-lightbox-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
});
