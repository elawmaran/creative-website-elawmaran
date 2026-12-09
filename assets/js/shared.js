/* Shared behaviour for both pages: video player, Vimeo metadata, filters,
   case-study dialog, copy-email and contact form. */
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const DATA = JSON.parse(document.getElementById('site-data')?.textContent || '{}');
const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
export const reduced = () => mqReduce.matches;
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const safe = (name, fn) => { try { return fn(); } catch (e) { console.error(`[${name}]`, e); } };
export const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  arrowL: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
};
const storage = {
  get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* unavailable */ } },
};

/* ── Vimeo metadata (thumbnails, titles, durations) ── */
const vmCache = new Map();
export function vimeoMeta(id) {
  if (!id) return Promise.resolve(null);
  if (vmCache.has(id)) return vmCache.get(id);
  const stored = storage.get(`vm:${id}`);
  if (stored) { const p = Promise.resolve(stored); vmCache.set(id, p); return p; }
  const p = fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(`https://vimeo.com/${id}`)}&width=1280`)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (!d) return null;
      const m = { title: d.title, duration: d.duration, thumb: (d.thumbnail_url || '').replace(/-d_\d+x\d+/, '-d_1280') || d.thumbnail_url };
      storage.set(`vm:${id}`, m);
      return m;
    })
    .catch(() => null);
  vmCache.set(id, p);
  return p;
}
const fmtDur = (s) => (s ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}` : '');

export function hydrateVimeo(root = document) {
  const imgs = $$('img[data-vimeo-thumb]:not([data-done]):not([src])', root);
  const load = (img) => {
    img.dataset.done = '1';
    const id = img.dataset.vimeoThumb;
    vimeoMeta(id).then((m) => {
      if (m?.thumb) { img.onload = () => (img.style.opacity = ''); img.src = m.thumb; }
      if (!m) return;
      $$(`[data-vimeo-title="${id}"]`).forEach((t) => { if (m.title) t.textContent = m.title; });
      $$(`[data-vimeo-dur="${id}"]`).forEach((t) => (t.textContent = fmtDur(m.duration)));
    });
  };
  if (!('IntersectionObserver' in window)) return imgs.forEach(load);
  const io = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { load(en.target); io.unobserve(en.target); } }), { rootMargin: '400px' });
  imgs.forEach((i) => io.observe(i));
}

/* ── Video player dialog ── */
export function embedHtml(v, autoplay = true) {
  if (v.provider === 'vimeo') return `<iframe src="https://player.vimeo.com/video/${encodeURIComponent(v.vimeoId)}?autoplay=${autoplay ? 1 : 0}&title=0&byline=0&portrait=0&dnt=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(v.title || 'Video')}"></iframe>`;
  if (v.provider === 'youtube') return `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtubeId)}?autoplay=${autoplay ? 1 : 0}&rel=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(v.title || 'Video')}"></iframe>`;
  return `<video controls playsinline ${autoplay ? 'autoplay' : ''} preload="metadata" ${v.poster ? `poster="${esc(v.poster)}"` : ''}>${v.webm ? `<source src="${esc(v.webm)}" type="video/webm">` : ''}<source src="${esc(v.src)}" type="video/mp4">Your browser cannot play this video.</video>`;
}
export function createPlayer() {
  const dlg = $('[data-player]');
  const frame = $('[data-player-frame]');
  const title = $('[data-player-title]');
  const close = () => { frame.innerHTML = ''; if (dlg.open) dlg.close(); };
  $('[data-player-close]')?.addEventListener('click', close);
  dlg?.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg?.addEventListener('close', () => (frame.innerHTML = ''));
  const open = (v, label) => {
    frame.innerHTML = embedHtml(v);
    title.textContent = label || v.title || '';
    const role = $('[data-player-role]'), about = $('[data-player-about]');
    if (role) role.textContent = v.role || '';
    if (about) about.textContent = v.about || '';
    if (!label && !v.title && v.provider === 'vimeo') vimeoMeta(v.vimeoId).then((m) => { if (m?.title) title.textContent = m.title; });
    dlg.showModal();
    $('[data-player-close]').focus();
  };
  return { open, close };
}

export function setupVideoClicks(player) {
  const byId = new Map((DATA.videos || []).map((v) => [v.id, v]));
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-play-video]');
    if (b) { const v = byId.get(b.dataset.playVideo); if (v) player.open(v); }
    if (e.target.closest('[data-play-showreel]')) player.open(DATA.showreel, DATA.showreel?.title);
  });
}

/* ── Filter chips ── */
export function setupFilter(bar, items, key, onChange) {
  if (!bar) return;
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    $$('[data-filter]', bar).forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
    const f = btn.dataset.filter;
    // FLIP: remember positions, toggle, animate from old to new
    const first = new Map(items.filter((i) => !i.hidden).map((i) => [i, i.getBoundingClientRect()]));
    items.forEach((it) => {
      const show = f === 'all' || it.dataset[key] === f;
      it.hidden = !show;
      if (show) it.classList.add('is-in');
    });
    if (!reduced()) {
      items.filter((i) => !i.hidden).forEach((i) => {
        const a = first.get(i), b = i.getBoundingClientRect();
        if (a) i.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' });
        else i.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'ease-out' });
      });
    }
    onChange?.(f);
  });
}

/* ── Case-study dialog (#project/slug) ── */
export function setupCaseStudy({ visibleSlugs, returnHash = '#work' }) {
  const dlg = $('[data-case-study]');
  const body = $('[data-cs-body]');
  if (!dlg) return;
  const bySlug = new Map((DATA.projects || []).map((p) => [p.slug, p]));
  const cats = DATA.projectCategories || {};
  const thumbs = Object.fromEntries([...(DATA.videos || []), DATA.showreel || {}].filter((v) => v.vimeoId && v.thumb).map((v) => [v.vimeoId, v.thumb]));
  let current = null;

  const mediaHtml = (p) => {
    const items = p.media || [];
    if (!items.length) {
      const msg = p.status === 'placeholder' ? 'Placeholder: add this project in content.js' : 'Visuals coming soon';
      return `<div class="slot"><span class="slot__label">${esc(msg)}</span><span class="slot__hint">Images · videos · process</span></div>`;
    }
    return items.map((m, i) => {
      if (m.type === 'vimeo') return `<div class="embed"><button type="button" data-cs-play="${i}" aria-label="Play video ${i + 1}"><img ${thumbs[m.id] ? `src="${esc(thumbs[m.id])}" ` : ''}data-vimeo-thumb="${esc(m.id)}" alt="" loading="lazy"><span class="cs__play">${ICON.play}</span></button></div>`;
      if (m.type === 'youtube') return `<div class="embed">${embedHtml({ provider: 'youtube', youtubeId: m.id }, false)}</div>`;
      if (m.type === 'video') return `<div class="embed">${embedHtml({ provider: 'file', src: m.src, webm: m.webm, poster: m.poster }, false)}</div>`;
      if (m.type === 'image') return `<img src="${esc(m.src)}" alt="${esc(m.alt || p.title)}" loading="lazy">`;
      if (m.type === 'link') return `<p><a class="btn btn--ghost" href="${esc(m.href)}" target="_blank" rel="noopener">${esc(m.label || 'Open')} ${ICON.ext}</a></p>`;
      return '';
    }).join('');
  };

  const render = (p) => {
    const list = visibleSlugs();
    const idx = Math.max(0, list.indexOf(p.slug));
    const prev = bySlug.get(list[(idx - 1 + list.length) % list.length]);
    const next = bySlug.get(list[(idx + 1) % list.length]);
    const facts = [['Category', cats[p.category]], ['Role', p.role], ['Organisation', p.org], ['Year', p.year], ['Type', p.kind]].filter(([, v]) => v);
    body.innerHTML = `
      <p class="cs__kicker"><span class="badge">${esc(cats[p.category] || '')}</span><span class="badge${p.status === 'placeholder' ? ' badge--dash' : ''}">${esc(p.status === 'placeholder' ? 'Placeholder' : p.kind)}</span></p>
      <h2 class="cs__title" id="cs-title">${esc(p.title)}</h2>
      <p class="cs__summary">${esc(p.summary)}</p>
      <dl class="cs__facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <div class="cs__body">
        <div><h3>Overview</h3><p>${esc(p.description || p.summary)}</p></div>
        <div>
          ${p.contribution?.length ? `<h3>Creative contribution</h3><ul class="cs__list">${p.contribution.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
          ${p.tools?.length ? `<h3>Tools & technology</h3><ul class="cs__list">${p.tools.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
        </div>
      </div>
      <div class="cs__media">${mediaHtml(p)}</div>
      ${list.length > 1 && prev && next ? `<nav class="cs__nav" aria-label="More projects"><button type="button" data-cs-go="${esc(prev.slug)}">${ICON.arrowL} ${esc(prev.title)}</button><button type="button" data-cs-go="${esc(next.slug)}">${esc(next.title)} ${ICON.arrow}</button></nav>` : ''}`;
    body.scrollTop = 0;
    hydrateVimeo(body);
  };

  const open = (slug) => {
    const p = bySlug.get(slug);
    if (!p) return;
    current = p;
    render(p);
    if (!dlg.open) dlg.showModal();
    $('[data-cs-close]').focus({ preventScroll: true });
  };
  dlg.addEventListener('close', () => {
    current = null;
    body.querySelectorAll('iframe').forEach((f) => f.remove());
    if (location.hash.startsWith('#project/')) history.replaceState(null, '', returnHash);
  });
  $('[data-cs-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
    const go = e.target.closest('[data-cs-go]');
    if (go) { history.replaceState(null, '', `#project/${go.dataset.csGo}`); open(go.dataset.csGo); }
    const play = e.target.closest('[data-cs-play]');
    if (play && current) {
      const m = current.media[+play.dataset.csPlay];
      play.parentElement.innerHTML = embedHtml({ provider: 'vimeo', vimeoId: m.id, title: current.title });
    }
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-open-project]');
    if (!a || e.defaultPrevented) return;
    e.preventDefault();
    history.pushState(null, '', `#project/${a.dataset.openProject}`);
    open(a.dataset.openProject);
  });
  const fromHash = () => {
    const m = location.hash.match(/^#project\/(.+)$/);
    if (m) open(decodeURIComponent(m[1]));
    else if (dlg.open) dlg.close();
  };
  addEventListener('popstate', fromHash);
  addEventListener('hashchange', fromHash);
  fromHash();
}

/* ── Copy email ── */
export function setupCopy() {
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const out = $('[data-copy-status]');
    const text = b.dataset.copy;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      const t = Object.assign(document.createElement('textarea'), { value: text });
      t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      t.remove();
    }
    if (out) { out.textContent = ok ? 'Copied ✓' : 'Press Ctrl/Cmd + C to copy'; setTimeout(() => (out.textContent = ''), 2400); }
  }));
}

/* ── Contact form: real delivery (endpoint) or the visitor's mail app ── */
export function setupContact() {
  const form = $('[data-contact-form]');
  if (!form) return;
  const status = $('[data-form-status]');
  const submit = $('[data-submit]');
  const endpoint = DATA.site?.contactEndpoint;
  const email = DATA.site?.email;
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const setErr = (field, msg) => {
    const wrap = field.closest('.field');
    wrap.classList.toggle('is-invalid', !!msg);
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    let e = wrap.querySelector('.err');
    if (msg) {
      if (!e) { e = document.createElement('span'); e.className = 'err'; e.id = `err-${field.name}`; wrap.append(e); field.setAttribute('aria-describedby', e.id); }
      e.textContent = msg;
    } else e?.remove();
  };
  const validate = () => {
    const f = form.elements;
    const checks = [
      [f.name, f.name.value.trim().length >= 2 ? '' : 'Please enter your name.'],
      [f.email, emailRe.test(f.email.value.trim()) ? '' : 'Please enter a valid email address.'],
      [f.message, f.message.value.trim().length >= 10 ? '' : 'Please write a little more (10+ characters).'],
    ];
    checks.forEach(([el, msg]) => setErr(el, msg));
    const bad = checks.find(([, m]) => m);
    bad?.[0].focus();
    return !bad;
  };
  form.addEventListener('input', (e) => { if (e.target.closest('.is-invalid')) setErr(e.target, ''); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'form__status';
    if (form.elements._gotcha.value) return;
    if (!validate()) return;
    const f = form.elements;
    if (!endpoint) {
      const subject = `${f.type.value} enquiry from ${f.name.value.trim()}`;
      const bodyText = `${f.message.value.trim()}\n\n— ${f.name.value.trim()}${f.company.value ? `, ${f.company.value.trim()}` : ''}\n${f.email.value.trim()}`;
      location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      status.textContent = `Your email app should now open with the message ready to send. If it didn’t, write to ${email}.`;
      return;
    }
    submit.disabled = true;
    status.textContent = 'Sending…';
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      status.textContent = 'Thank you. Your message was delivered and I’ll reply soon.';
      status.classList.add('is-ok');
    } catch (err) {
      console.error(err);
      status.innerHTML = `Sorry, the message couldn’t be sent. Please email <a href="mailto:${esc(email)}">${esc(email)}</a> directly.`;
      status.classList.add('is-err');
    } finally {
      submit.disabled = false;
    }
  });
}

/* ── Reveal on scroll ── */
export function setupReveal() {
  const els = $$('[data-reveal]');
  if (reduced() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach((e) => io.observe(e));
}
