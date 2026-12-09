#!/usr/bin/env node
/**
 * Static site generator (no dependencies).
 *   node build.mjs          → builds ./dist
 * Reads src/content.js, renders semantic HTML (readable without JavaScript),
 * copies /public, writes sitemap.xml and robots.txt.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const C = await import(pathToFileURL(path.join(root, 'src/content.js')).href + `?t=${Date.now()}`);
const { site, hero, nav, videoCategories, showreel, videos, projectCategories, artDirection, gaming, capabilities, experience, education, highlights, about } = C;

const SITE_URL = (process.env.SITE_URL || site.url).replace(/\/$/, '');
const THREE_VERSION = '0.170.0';
const GSAP_VERSION = '3.12.5';

/* ── helpers ─────────────────────────────────────────── */
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const when = (cond, html) => (cond ? html : '');
const pad = (n) => String(n).padStart(2, '0');

const icon = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  arrowL: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>',
  download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5v.01M10 19v-6a3 3 0 0 1 6 0v6M10 9v10" /></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
};

const visibleProjects = C.projects.filter((p) => site.showPlaceholders || p.status !== 'placeholder');
const usedCats = Object.keys(projectCategories).filter((k) => visibleProjects.some((p) => p.category === k));
const usedVideoCats = Object.keys(videoCategories).filter((k) => videos.some((v) => v.category === k));

const sectionHead = (num, kicker, title, lede = '') => `
  <header class="section__head" data-reveal>
    <p class="section__kicker"><span class="section__num">${num}</span>${esc(kicker)}</p>
    <h2 class="section__title">${title}</h2>
    ${when(lede, `<p class="section__lede">${esc(lede)}</p>`)}
  </header>`;

const picture = (base, alt, { sizes = '100vw', cls = '', loading = 'lazy', w, h } = {}) => `
  <picture class="${cls}">
    <source type="image/webp" srcset="${base}.webp">
    <img src="${base}.jpg" alt="${esc(alt)}" loading="${loading}" decoding="async"${w ? ` width="${w}" height="${h}"` : ''}>
  </picture>`;

const slot = (label, hint = 'Add image') =>
  `<div class="slot" role="img" aria-label="${esc(label)} placeholder"><span class="slot__label">${esc(label)}</span><span class="slot__hint">${esc(hint)}</span></div>`;

/* ── sections ────────────────────────────────────────── */
const header = `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="site-header__inner">
    <a class="brand" href="#home" aria-label="${esc(site.name)}, home">
      <span class="brand__mark" aria-hidden="true">ES</span>
      <span class="brand__name">${esc(site.name)}</span>
    </a>
    <nav class="nav" aria-label="Primary">
      <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-list" data-nav-toggle>
        <span class="nav__toggle-bars" aria-hidden="true"></span><span class="sr-only">Menu</span>
      </button>
      <ul class="nav__list" id="nav-list" data-nav-list>
        ${nav.map((n, i) => `<li><a class="nav__link" href="#${n.id}" data-nav-link="${n.id}"><span class="nav__idx" aria-hidden="true">${pad(i)}</span>${esc(n.label)}</a></li>`).join('')}
      </ul>
    </nav>
    <a class="btn btn--ghost btn--sm site-header__cta" href="/">${icon.arrowL}<span>Main portfolio</span></a>
  </div>
  <div class="scroll-progress" aria-hidden="true"><span data-progress></span></div>
</header>`;

const heroSection = `
<section id="home" class="hero" aria-labelledby="hero-title">
  <div class="hero__stage" aria-hidden="true">
    <div class="hero__fallback"><span></span><span></span><span></span></div>
    <canvas class="hero__canvas" data-hero-canvas></canvas>
    <div class="hero__vignette"></div>
  </div>
  <div class="hero__content container">
    <p class="eyebrow" data-hero-in>${esc(hero.eyebrow)}</p>
    <h1 class="hero__name" id="hero-title">
      <span class="hero__name-line" data-hero-in><span>Elamaran</span></span>
      <span class="hero__name-line" data-hero-in><span>Sugumar</span></span>
    </h1>
    <p class="hero__headline" data-hero-in>${hero.headline.map((l, i) => `<span class="${i === 1 ? 'accent-cyan' : i === 2 ? 'accent-amber' : ''}">${esc(l)}</span>`).join(' ')}</p>
    <p class="hero__lede" data-hero-in>${esc(hero.supporting)}</p>
    <div class="hero__ctas" data-hero-in>
      <a class="btn btn--primary" href="#work">Explore my work ${icon.arrow}</a>
      <a class="btn btn--ghost" href="#capabilities">Discover my expertise</a>
      <a class="btn btn--link" href="#contact">Let’s connect ${icon.arrow}</a>
    </div>
  </div>
  <ul class="hero__stats container" data-hero-in>
    ${hero.stats.map((s) => `<li><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`).join('')}
  </ul>
  <a class="hero__scroll" href="#work" aria-label="Scroll to work"><span>Scroll</span><i aria-hidden="true"></i></a>
  <p class="hero__hint" aria-hidden="true" data-hero-hint>Move · click the sculpture</p>
</section>`;

const coverHtml = (p) => {
  if (p.cover?.image) return picture(p.cover.image.replace(/\.(jpe?g|png|webp)$/i, ''), p.title, { cls: 'pcard__img' });
  if (p.cover?.vimeoId) return `<img class="pcard__img" data-vimeo-thumb="${esc(p.cover.vimeoId)}" alt="" loading="lazy" decoding="async">`;
  return `<div class="pcard__gen pcard__gen--${esc(p.category)}" aria-hidden="true"><span>${esc(projectCategories[p.category] || '')}</span></div>`;
};

const statusBadge = (p) =>
  p.status === 'placeholder' ? '<span class="badge badge--dash">Placeholder · add project</span>'
  : p.status === 'media-pending' ? '<span class="badge">Visuals coming soon</span>'
  : p.media?.some((m) => m.type === 'vimeo' || m.type === 'video') ? `<span class="badge badge--live">${icon.play} Video</span>` : '';

const workSection = `
<section id="work" class="section work" aria-labelledby="work-title">
  <div class="container">
    ${sectionHead('01', 'Selected work', '<span id="work-title">Work that spans <em>art, motion</em> and <em>technology</em></span>', 'Drag, swipe or use the arrows. Open any project for the case study.')}
    <div class="filters" role="toolbar" aria-label="Filter projects by category" data-work-filters>
      <button class="chip is-active" type="button" data-filter="all" aria-pressed="true">All <sup>${visibleProjects.length}</sup></button>
      ${usedCats.map((k) => `<button class="chip" type="button" data-filter="${k}" aria-pressed="false">${esc(projectCategories[k])} <sup>${visibleProjects.filter((p) => p.category === k).length}</sup></button>`).join('')}
    </div>
  </div>
  <div class="work__viewport" data-work-viewport>
    <ul class="work__rail" data-work-rail>
      ${visibleProjects.map((p, i) => `
      <li class="pcard${p.status === 'placeholder' ? ' pcard--placeholder' : ''}" data-cat="${esc(p.category)}" data-slug="${esc(p.slug)}">
        <a class="pcard__inner" href="#project/${esc(p.slug)}" data-open-project="${esc(p.slug)}">
          <div class="pcard__media">${coverHtml(p)}<span class="pcard__num" aria-hidden="true">${pad(i + 1)}</span></div>
          <div class="pcard__body">
            <p class="pcard__meta"><span>${esc(projectCategories[p.category])}</span><span class="pcard__kind">${esc(p.kind)}</span></p>
            <h3 class="pcard__title">${esc(p.title)}</h3>
            <p class="pcard__summary">${esc(p.summary)}</p>
            <p class="pcard__foot">${statusBadge(p)}<span class="pcard__cta">Case study ${icon.arrow}</span></p>
          </div>
        </a>
      </li>`).join('')}
    </ul>
  </div>
  <div class="container work__controls">
    <div class="work__progress" aria-hidden="true"><span data-work-progress></span></div>
    <div class="work__arrows">
      <button class="icon-btn" type="button" data-work-prev aria-label="Previous project">${icon.arrowL}</button>
      <button class="icon-btn" type="button" data-work-next aria-label="Next project">${icon.arrow}</button>
    </div>
  </div>
  <noscript>
    <div class="container noscript-list">
      ${visibleProjects.map((p) => `<article><h3>${esc(p.title)}</h3><p><strong>${esc(projectCategories[p.category])}</strong> · ${esc(p.kind)}${p.role ? ` · ${esc(p.role)}` : ''}</p><p>${esc(p.description || p.summary)}</p>${p.media.filter((m) => m.type === 'vimeo').map((m) => `<p><a href="https://vimeo.com/${m.id}">Watch on Vimeo</a></p>`).join('')}</article>`).join('')}
    </div>
  </noscript>
</section>`;

const artSection = `
<section id="art-direction" class="section art" aria-labelledby="art-title">
  <div class="container">
    ${sectionHead('02', 'Art direction', '<span id="art-title">Defining the vision. <em>Leading it</em> to production.</span>', artDirection.intro)}
    <ol class="pipeline" data-pipeline>
      ${artDirection.pipeline.map((s, i) => `
      <li class="pipeline__step" data-pipeline-step>
        <span class="pipeline__dot" aria-hidden="true"></span>
        <span class="pipeline__n">${pad(i + 1)}</span>
        <h3>${esc(s.step)}</h3>
        <p>${esc(s.text)}</p>
      </li>`).join('')}
    </ol>
    ${(() => {
      const boards = artDirection.boards.filter((b) => b.src || site.showPlaceholders);
      if (!boards.length) return '';
      return `<div class="boards" data-reveal>
        ${boards.map((b, i) => `<figure class="board board--${i}">${b.src ? picture(b.src.replace(/\.(jpe?g|png|webp)$/i, ''), b.alt || b.label) : slot(b.label, 'Add moodboard / style frame')}<figcaption>${esc(b.label)}</figcaption></figure>`).join('')}
      </div>`;
    })()}
    <ul class="principles">
      ${artDirection.principles.map((p, i) => `<li data-reveal style="--d:${i * 80}ms"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join('')}
    </ul>
  </div>
</section>`;

const gamingSection = `
<section id="gaming" class="section gaming" aria-labelledby="gaming-title">
  <div class="container">
    ${sectionHead('03', '3D & gaming', '<span id="gaming-title">From <em>polygons</em> to <em>international slot games</em></span>', gaming.intro)}
    <div class="viewer" data-viewer>
      <div class="viewer__stage">
        <canvas class="viewer__canvas" data-viewer-canvas aria-label="Interactive 3D model viewer. Drag to rotate, scroll or pinch to zoom."></canvas>
        <div class="viewer__status" data-viewer-status>Interactive 3D viewer loads when you reach it.</div>
        <p class="viewer__help" aria-hidden="true">Drag to rotate · Scroll / pinch to zoom</p>
      </div>
      <div class="viewer__panel">
        <p class="viewer__label">Asset</p>
        <div class="viewer__list" role="radiogroup" aria-label="Choose asset" data-viewer-list>
          <button type="button" role="radio" aria-checked="true" class="viewer__item is-active" data-model="procedural">Procedural material study <small>Built in code · demo</small></button>
          ${gaming.models.map((m, i) => `<button type="button" role="radio" aria-checked="false" class="viewer__item" data-model="${i}">${esc(m.title)} <small>${esc(m.credit || 'GLB')}</small></button>`).join('')}
          ${when(!gaming.models.length && site.showPlaceholders, '<div class="viewer__item viewer__item--slot">Your GLB / GLTF assets <small>Add to content.js → gaming.models</small></div>')}
        </div>
        <p class="viewer__label">Material</p>
        <div class="viewer__mats" data-viewer-mats>
          <button type="button" class="chip is-active" data-mat="chrome" aria-pressed="true">Chrome</button>
          <button type="button" class="chip" data-mat="gold" aria-pressed="false">Casino gold</button>
          <button type="button" class="chip" data-mat="ceramic" aria-pressed="false">Ceramic</button>
          <button type="button" class="chip" data-mat="glass" aria-pressed="false">Glass</button>
        </div>
        <div class="viewer__tools">
          <button type="button" class="chip" data-viewer-wire aria-pressed="false">Wireframe</button>
          <button type="button" class="chip is-active" data-viewer-spin aria-pressed="true">Auto-rotate</button>
          <button type="button" class="chip" data-viewer-reset>Reset view</button>
        </div>
      </div>
    </div>
    <ul class="disciplines">
      ${gaming.disciplines.map((d, i) => `
      <li class="discipline" data-reveal style="--d:${(i % 4) * 70}ms">
        ${d.src ? picture(d.src.replace(/\.(jpe?g|png|webp)$/i, ''), d.title, { cls: 'discipline__img' }) : when(site.showPlaceholders, slot(d.title, 'Add render'))}
        <h3>${esc(d.title)}</h3><p>${esc(d.tools)}</p>
      </li>`).join('')}
    </ul>
  </div>
</section>`;

const videoCard = (v) => {
  const label = videoCategories[v.category] || '';
  return `
  <li class="vcard" data-vcat="${esc(v.category)}" data-reveal>
    <button class="vcard__btn" type="button" data-play-video="${esc(v.id)}" aria-label="Play video: ${esc(v.title || v.note || label)}">
      <span class="vcard__media">
        ${v.provider === 'vimeo' ? `<img data-vimeo-thumb="${esc(v.vimeoId)}" alt="" loading="lazy" decoding="async">` : v.poster ? `<img src="${esc(v.poster)}" alt="" loading="lazy">` : ''}
        <span class="vcard__play" aria-hidden="true">${icon.play}</span>
        <span class="vcard__dur" data-vimeo-dur="${esc(v.vimeoId || '')}"></span>
      </span>
      <span class="vcard__meta"><span class="vcard__cat">${esc(label)}</span><span class="vcard__title" ${!v.title && v.provider === 'vimeo' ? `data-vimeo-title="${esc(v.vimeoId)}"` : ''}>${esc(v.title || v.note || label)}</span></span>
    </button>
    <noscript>${v.provider === 'vimeo' ? `<a href="https://vimeo.com/${v.vimeoId}">Watch on Vimeo</a>` : ''}</noscript>
  </li>`;
};

const motionSection = `
<section id="motion" class="section motion" aria-labelledby="motion-title">
  <div class="container">
    ${sectionHead('04', 'AI filmmaking & motion', '<span id="motion-title">A studio reel of <em>AI films</em>, <em>motion</em> and <em>campaigns</em></span>', 'AI advertisements, product animation, VR and casino-game marketing. Click any frame to play in full screen.')}
    <figure class="reel" data-reveal>
      <button class="reel__btn" type="button" data-play-showreel aria-label="Play showreel">
        <img data-vimeo-thumb="${esc(showreel.vimeoId || '')}" alt="" loading="lazy">
        <span class="reel__shade" aria-hidden="true"></span>
        <span class="reel__label"><span class="reel__play" aria-hidden="true">${icon.play}</span><span><strong>${esc(showreel.title)}</strong><small>${esc(showreel.caption)}</small></span></span>
      </button>
    </figure>
    <div class="filters" role="toolbar" aria-label="Filter videos" data-video-filters>
      <button class="chip is-active" type="button" data-filter="all" aria-pressed="true">All <sup>${videos.filter((v) => !v.hideInGrid).length}</sup></button>
      ${usedVideoCats.map((k) => `<button class="chip" type="button" data-filter="${k}" aria-pressed="false">${esc(videoCategories[k])} <sup>${videos.filter((v) => v.category === k && !v.hideInGrid).length}</sup></button>`).join('')}
    </div>
    <ul class="vgrid" data-video-grid>
      ${videos.filter((v) => !v.hideInGrid).map(videoCard).join('')}
      ${when(site.showPlaceholders, `<li class="vcard vcard--slot"><div class="slot"><span class="slot__label">Your next film</span><span class="slot__hint">Add to content.js → videos</span></div></li>`)}
    </ul>
  </div>
</section>`;

const capSection = `
<section id="capabilities" class="section caps" aria-labelledby="caps-title">
  <div class="container">
    ${sectionHead('05', 'Creative technology', '<span id="caps-title">Capabilities, <em>organised by discipline</em></span>')}
    <div class="caps__wrap" data-tabs>
      <div class="caps__tabs" role="tablist" aria-label="Disciplines">
        ${capabilities.map((c, i) => `<button class="caps__tab${i === 0 ? ' is-active' : ''}" role="tab" type="button" id="cap-tab-${i}" aria-controls="cap-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span>${pad(i + 1)}</span>${esc(c.discipline)}</button>`).join('')}
      </div>
      <div class="caps__panels">
        ${capabilities.map((c, i) => `
        <div class="caps__panel" role="tabpanel" id="cap-panel-${i}" aria-labelledby="cap-tab-${i}" data-tab-panel>
          <h3>${esc(c.discipline)}</h3>
          <p class="caps__summary">${esc(c.summary)}</p>
          <ul class="caps__items">${c.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          ${when(c.tools?.length, `<p class="caps__tools-label">Tools</p><ul class="caps__tools">${(c.tools || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`)}
        </div>`).join('')}
      </div>
    </div>
  </div>
</section>`;

const expSection = `
<section id="experience" class="section exp" aria-labelledby="exp-title">
  <div class="container exp__grid">
    <div class="exp__intro">
      ${sectionHead('06', 'Experience', '<span id="exp-title">15+ years, <em>one direction</em>: up</span>', 'From 3D generalist to game art supervisor to art director. Gaming, 3D, multimedia production and creative leadership.')}
      <div class="exp__actions" data-reveal>
        <a class="btn btn--primary" href="${esc(site.resume)}" download>${icon.download} Download resume</a>
        <a class="btn btn--ghost" href="${esc(site.linkedin)}" target="_blank" rel="noopener">${icon.linkedin} LinkedIn</a>
      </div>
      <div class="edu" data-reveal>
        <h3 class="mini-title">Education</h3>
        <ul>${education.map((e) => `<li><span>${esc(e.year)}</span><div><strong>${esc(e.title)}</strong>${when(e.note, `<p>${esc(e.note)}</p>`)}</div></li>`).join('')}</ul>
        <h3 class="mini-title">Highlights</h3>
        <ul class="hl">${highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      </div>
    </div>
    <ol class="timeline" data-timeline>
      <span class="timeline__line" aria-hidden="true"><i data-timeline-fill></i></span>
      ${experience.map((e) => `
      <li class="tl" data-reveal>
        <span class="tl__dot" aria-hidden="true"></span>
        <p class="tl__period">${esc(e.period)} <span class="tl__track">${esc(e.track)}</span></p>
        <h3 class="tl__role">${esc(e.role)}</h3>
        <p class="tl__org">${esc(e.org)}</p>
        <ul class="tl__points">${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </li>`).join('')}
    </ol>
  </div>
</section>`;

const aboutSection = `
<section id="about" class="section about" aria-labelledby="about-title">
  <div class="container about__grid">
    <figure class="about__portrait" data-portrait>
      ${picture(site.portrait, `${site.name}, creative director, in a production studio`, { w: 934, h: 1100 })}
      <figcaption><span>${esc(site.name)}</span><span>Creative Director · Chennai</span></figcaption>
    </figure>
    <div class="about__text">
      <p class="section__kicker" data-reveal><span class="section__num">07</span>About · creative philosophy</p>
      <h2 class="about__headline" id="about-title" data-reveal>${esc(about.headline)}</h2>
      ${about.story.map((s) => `<p class="about__p" data-reveal>${esc(s)}</p>`).join('')}
      <ul class="pillars">
        ${about.pillars.map((p, i) => `<li data-reveal style="--d:${(i % 3) * 70}ms"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join('')}
      </ul>
    </div>
  </div>
</section>`;

const extraLinks = Object.entries(site.links).filter(([, v]) => v);
const contactSection = `
<section id="contact" class="section contact" aria-labelledby="contact-title">
  <div class="contact__glow" aria-hidden="true"></div>
  <div class="container contact__grid">
    <div>
      <p class="section__kicker" data-reveal><span class="section__num">08</span>Contact</p>
      <h2 class="contact__title" id="contact-title" data-reveal>Have an idea? <em>Let’s create something extraordinary.</em></h2>
      <p class="contact__lede" data-reveal>Open to Creative Director, Art Director, Head of Art and Creative Technology roles, plus AI film and art-direction projects. ${esc(site.location)}.</p>
      <div class="contact__email" data-reveal>
        <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>
        <button class="icon-btn" type="button" data-copy="${esc(site.email)}" aria-label="Copy email address">${icon.copy}</button>
        <span class="copy-toast" role="status" aria-live="polite" data-copy-status></span>
      </div>
      <ul class="contact__links" data-reveal>
        <li><a href="${esc(site.linkedin)}" target="_blank" rel="noopener">${icon.linkedin} LinkedIn</a></li>
        <li><a href="${esc(site.resume)}" download>${icon.download} Resume (PDF)</a></li>
        ${when(site.phone, `<li><a href="tel:${esc(site.phone.replace(/\s/g, ''))}">${esc(site.phone)}</a></li>`)}
        ${extraLinks.map(([k, v]) => `<li><a href="${esc(v)}" target="_blank" rel="noopener">${icon.ext} ${esc(k[0].toUpperCase() + k.slice(1))}</a></li>`).join('')}
      </ul>
    </div>
    <form class="form" data-contact-form action="${esc(site.contactEndpoint || `mailto:${site.email}`)}" method="${site.contactEndpoint ? 'POST' : 'GET'}" novalidate data-reveal>
      <div class="form__row">
        <label class="field"><span>Name</span><input name="name" autocomplete="name" required maxlength="120"></label>
        <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required maxlength="160"></label>
      </div>
      <div class="form__row">
        <label class="field"><span>Company <i>(optional)</i></span><input name="company" autocomplete="organization" maxlength="160"></label>
        <label class="field"><span>Enquiry</span>
          <select name="type">
            <option>Full-time role</option><option>Contract / freelance project</option><option>AI film or video</option><option>Speaking / workshop</option><option>Something else</option>
          </select>
        </label>
      </div>
      <label class="field"><span>Message</span><textarea name="message" rows="5" required minlength="10" maxlength="4000"></textarea></label>
      <label class="hp" aria-hidden="true">Leave empty<input name="_gotcha" tabindex="-1" autocomplete="off"></label>
      <div class="form__foot">
        <button class="btn btn--primary" type="submit" data-submit>Send message ${icon.arrow}</button>
        <p class="form__status" role="status" aria-live="polite" data-form-status>${site.contactEndpoint ? '' : 'Sends through your email app.'}</p>
      </div>
    </form>
  </div>
  <footer class="footer container">
    <p>© ${new Date().getFullYear()} ${esc(site.name)}. Creative Director · Art Director · Creative Technologist.</p>
    <a href="#home">Back to top ↑</a>
  </footer>
</section>`;

const dialogs = `
<dialog class="cs" data-case-study aria-labelledby="cs-title">
  <div class="cs__inner" data-cs-body></div>
  <button class="icon-btn cs__close" type="button" data-cs-close aria-label="Close case study">${icon.close}</button>
</dialog>
<dialog class="player" data-player aria-label="Video player">
  <div class="player__frame" data-player-frame></div>
  <p class="player__title" data-player-title></p>
  <button class="icon-btn player__close" type="button" data-player-close aria-label="Close video">${icon.close}</button>
</dialog>`;

/* ── data for the client ─────────────────────────────── */
const clientData = {
  site: { email: site.email, contactEndpoint: site.contactEndpoint, name: site.name },
  projectCategories,
  videoCategories,
  projects: visibleProjects,
  videos,
  showreel,
  models: gaming.models,
};

/* ── SEO ─────────────────────────────────────────────── */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: site.title,
      mainEntity: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: site.name,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}${site.portrait}.jpg`,
      jobTitle: 'Creative Director · Art Director · Creative Technologist',
      email: `mailto:${site.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressCountry: 'IN' },
      sameAs: [site.linkedin, ...extraLinks.map(([, v]) => v)],
      knowsAbout: ['Art Direction', 'Creative Direction', 'Game Art', 'Casino Game Art', '3D Art', 'Technical Art', 'Motion Graphics', 'AI Filmmaking', 'UI/UX', 'Unity', 'Unreal Engine'],
      alumniOf: [{ '@type': 'EducationalOrganization', name: 'ICAT, Image Infotainment' }],
      worksFor: { '@type': 'Organization', name: 'Pugoo Games' },
    },
    {
      '@type': 'ItemList',
      name: 'Videos',
      itemListElement: videos.filter((v) => v.provider === 'vimeo').map((v, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://vimeo.com/${v.vimeoId}` })),
    },
  ],
};

const html = `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(site.title)}</title>
<meta name="description" content="${esc(site.description)}">
<link rel="canonical" href="${SITE_URL}/immersive.html">
<meta name="theme-color" content="#0a0a0b">
<meta name="color-scheme" content="dark">
<meta property="og:type" content="profile">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(site.title)}">
<meta property="og:description" content="${esc(site.description)}">
<meta property="og:url" content="${SITE_URL}/immersive.html">
<meta property="og:image" content="${SITE_URL}${site.ogImage}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="profile:first_name" content="Elamaran"><meta property="profile:last_name" content="Sugumar">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(site.title)}">
<meta name="twitter:description" content="${esc(site.description)}">
<meta name="twitter:image" content="${SITE_URL}${site.ogImage}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="preconnect" href="https://i.vimeocdn.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/css/main.css?v=${Date.now().toString(36)}">
<script>document.documentElement.classList.replace('no-js','js')</script>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@${THREE_VERSION}/build/three.module.min.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@${THREE_VERSION}/examples/jsm/"}}</script>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
${header}
<main id="main">
${heroSection}
${workSection}
${artSection}
${gamingSection}
${motionSection}
${capSection}
${expSection}
${aboutSection}
${contactSection}
</main>
${dialogs}
<script id="site-data" type="application/json">${JSON.stringify(clientData).replace(/</g, '\\u003c')}</script>
<script src="https://cdn.jsdelivr.net/npm/gsap@${GSAP_VERSION}/dist/gsap.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@${GSAP_VERSION}/dist/ScrollTrigger.min.js" defer></script>
<script type="module" src="/assets/js/main.js?v=${Date.now().toString(36)}"></script>
</body>
</html>
`;


/* Bake Vimeo thumbnails + durations into the HTML so they show instantly (and without JS). */
const THUMBS = Object.fromEntries([...videos, showreel].filter((v) => v.vimeoId && v.thumb).map((v) => [v.vimeoId, v.thumb]));
const DURS = Object.fromEntries(videos.filter((v) => v.vimeoId && v.duration).map((v) => [v.vimeoId, v.duration]));
const fmtDur = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const bake = (h) => h
  .replace(/<img ([^>]*?)data-vimeo-thumb="(\d+)"/g, (m, pre, id) => (THUMBS[id] ? `<img ${pre}src="${THUMBS[id]}" data-vimeo-thumb="${id}"` : m))
  .replace(/data-vimeo-dur="(\d+)"><\/span>/g, (m, id) => (DURS[id] ? `data-vimeo-dur="${id}">${fmtDur(DURS[id])}</span>` : m));

/* ── write ───────────────────────────────────────────── */
async function copyDir(src, dst) {
  await fs.mkdir(dst, { recursive: true });
  for (const e of await fs.readdir(src, { withFileTypes: true })) {
    if (e.name === '.DS_Store' || e.name === '.gitkeep') continue;
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) await copyDir(s, d);
    else await fs.copyFile(s, d);
  }
}

await fs.rm(dist, { recursive: true, force: true }).catch(() => { /* cannot delete: overwrite in place */ });
await copyDir(path.join(root, 'public'), dist);
const version = Date.now().toString(36);
await fs.writeFile(path.join(dist, 'immersive.html'), bake(html));
const { render: renderFolio, renderLab, renderCases, setHidden } = await import(pathToFileURL(path.join(root, 'src/folio-page.mjs')).href + `?t=${Date.now()}`);
setHidden(C.site.hiddenSections);
await fs.writeFile(path.join(dist, 'index.html'), bake(renderFolio(C, { SITE_URL, THREE_VERSION, GSAP_VERSION, version })));
await fs.writeFile(path.join(dist, 'ai-lab.html'), renderLab(C, { SITE_URL, version }));
await fs.writeFile(path.join(dist, 'case-studies.html'), bake(renderCases(C, { SITE_URL, version })));
// Cache-bust module imports so returning visitors always get the current scripts.
for (const f of await fs.readdir(path.join(dist, 'assets/js'))) {
  if (!f.endsWith('.js')) continue;
  const fp = path.join(dist, 'assets/js', f);
  const src = await fs.readFile(fp, 'utf8');
  const out = src.replace(/from '\.\/([\w-]+\.js)'/g, `from './$1?v=${version}'`);
  if (out !== src) await fs.writeFile(fp, out);
}
await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE_URL}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><priority>1.0</priority></url>\n  <url><loc>${SITE_URL}/case-studies.html</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><priority>0.9</priority></url>\n  <url><loc>${SITE_URL}/ai-lab.html</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><priority>0.9</priority></url>\n  <url><loc>${SITE_URL}/immersive.html</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><priority>0.6</priority></url>\n</urlset>\n`
);
console.log(`✓ Built index.html (sidebar portfolio) + ai-lab.html + immersive.html (3D) · ${visibleProjects.length} projects, ${videos.length} videos → dist/ (${SITE_URL})`);
