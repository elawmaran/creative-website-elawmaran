/**
 * Main page (index.html): clean sidebar portfolio with film-studio interactions.
 * render(C, ctx) → full HTML string. All content comes from src/content.js.
 */
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const when = (c, h) => (c ? h : '');
const pad = (n) => String(n).padStart(2, '0');
const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true"${extra}>${d}</svg>`;

const I = {
  home: svg('<path d="M3 11 12 4l9 7M5 10v10h14V10"/>'),
  user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
  film: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/>'),
  grid: svg('<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>'),
  timeline: svg('<path d="M3 7h10M7 12h14M3 17h8"/><path d="M15 4v6M17 9v6M13 14v6"/>'),
  doc: svg('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  quote: svg('<path d="M9 7H5v6h4v4H5M19 7h-4v6h4v4h-4"/>'),
  motion: svg('<circle cx="15" cy="12" r="5"/><path d="M3 9h6M2 12h5M3 15h6"/>'),
  eye: svg('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  cube: svg('<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>'),
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></svg>',
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  download: svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  linkedin: svg('<path d="M5 9v10M5 5v.01M10 19v-6a3 3 0 0 1 6 0v6M10 9v10"/>'),
  copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  menu: svg('<path d="M4 7h16M4 12h16M4 17h10"/>'),
  chip: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>'),
  sparkle: svg('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'),
  ext: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
};

const pic = (base, alt, { cls = '', loading = 'lazy', w, h, extra = '' } = {}) =>
  `<picture class="${cls}"><source type="image/webp" srcset="${base}.webp"><img src="${base}.jpg" alt="${esc(alt)}" loading="${loading}" decoding="async"${w ? ` width="${w}" height="${h}"` : ''}${extra}></picture>`;


/* Sections switched off in content.js → site.hiddenSections */
let HIDDEN = new Set();
export const setHidden = (list) => { HIDDEN = new Set(list || []); };
const navItems = (showTestimonials) => [
  { id: 'home', label: 'Home', icon: I.home },
  { id: 'about', label: 'About me', icon: I.user },
  { id: 'cases', label: 'Case studies', icon: I.doc },
  { id: 'films', label: 'Films & reel', icon: I.film },
  { id: 'casino', label: 'Demos & 3D art', icon: I.chip },
  { id: 'ai-lab', label: 'AI Lab', icon: I.sparkle, page: '/ai-lab.html', badge: 'New' },
  ...(HIDDEN.has('projects') ? [] : [{ id: 'projects', label: 'Projects', icon: I.grid }]),
  ...(HIDDEN.has('process') ? [] : [{ id: 'process', label: 'Process', icon: I.timeline }]),
  { id: 'resume', label: 'Resume', icon: I.doc },
  { id: 'beyond', label: 'Beyond work', icon: I.sparkle },
  ...(showTestimonials ? [{ id: 'testimonials', label: 'Testimonials', icon: I.quote }] : []),
  { id: 'contact', label: 'Contact', icon: I.mail },
];

function renderSidebar(C, nav, { page }) {
  const { site, folio } = C;
  const href = (n) => (n.page ? n.page : page === 'home' ? `#${n.id}` : page === 'case-studies' && n.id === 'cases' ? '/case-studies.html' : `/#${n.id}`);
  const isCurrentPage = (n) => (n.page && page === n.id) || (page === 'case-studies' && n.id === 'cases');
  return `
<aside class="side" aria-label="Profile and navigation">
  <a class="side__id" href="${page === 'home' ? '#home' : '/'}" aria-label="${esc(site.name)}, home">
    <span class="side__photo">${pic('/assets/img/avatar', site.name, { loading: 'eager', w: 480, h: 480 })}</span>
    <span class="side__name"><strong>${esc(folio.firstName)}</strong> ${esc(folio.lastName)}</span>
    <span class="side__role">Creative Director · Games · AI Video</span>
  </a>
  <button class="side__toggle" type="button" aria-expanded="false" aria-controls="side-nav" data-menu>${I.menu}<span class="sr-only">Menu</span></button>
  <nav class="side__nav" id="side-nav" aria-label="Sections" data-side-nav>
    <span class="side__marker" aria-hidden="true" data-marker></span>
    <ul>
      ${nav.map((n) => `<li><a href="${href(n)}"${n.page || isCurrentPage(n) ? '' : ` data-nav="${n.id}"`}${isCurrentPage(n) ? ' class="is-active" aria-current="page" data-current' : ''}><span class="side__dot" aria-hidden="true"></span>${esc(n.label)}${n.badge ? `<em class="side__badge">${esc(n.badge)}</em>` : ''}</a></li>`).join('')}
    </ul>
  </nav>
  <div class="side__foot">
    <a class="btn btn--accent btn--sm" href="${esc(site.resume)}" download>${I.download} Resume</a>
    <div class="side__social">
      <a href="${esc(site.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${I.linkedin}</a>
      <a href="mailto:${esc(site.email)}" aria-label="Email ${esc(site.email)}">${I.mail}</a>
      <a href="/immersive.html" aria-label="3D immersive version" title="3D immersive version">${I.cube}</a>
    </div>
  </div>
</aside>
<nav class="rail" aria-label="Quick section links">
  ${nav.map((n) => `<a href="${href(n)}"${n.page ? '' : ` data-rail="${n.id}"`}${isCurrentPage(n) ? ' class="is-active"' : ''} aria-label="${esc(n.label)}" title="${esc(n.label)}">${n.icon}</a>`).join('')}
</nav>`;
}

const hbox = (title, id, sub = '') => `
  <header class="hbox" data-reveal>
    <h2 id="${id}">${esc(title)}</h2>
    ${when(sub, `<p>${esc(sub)}</p>`)}
  </header>`;

export function render(C, { SITE_URL, THREE_VERSION, GSAP_VERSION, version }) {
  const { site, folio, videoCategories, showreel, projects, projectCategories, experience, education, highlights, capabilities } = C;
  const allVideos = C.videos;
  const videos = allVideos.filter((v) => !v.hideInGrid && v.section !== 'casino');
  const casinoVideos = allVideos.filter((v) => v.section === 'casino');
  const visibleProjects = projects.filter((p) => site.showPlaceholders || p.status !== 'placeholder');
  const usedCats = Object.keys(projectCategories).filter((k) => visibleProjects.some((p) => p.category === k));
  const usedVideoCats = Object.keys(videoCategories).filter((k) => videos.some((v) => v.category === k));
  const testimonials = folio.testimonials || [];
  const showTestimonials = testimonials.length > 0 || site.showPlaceholders;

  const nav = navItems(showTestimonials);
  const sidebar = renderSidebar(C, nav, { page: 'home' });

  const heroSection = `
<section id="home" class="hero" aria-labelledby="hero-name">
  <div class="hero__text">
    <p class="hero__hi" data-in>${esc(folio.greeting)}</p>
    <h1 class="hero__name" id="hero-name" data-in><span class="hero__first">${esc(folio.firstName)}</span> <span class="hero__last">${esc(folio.lastName)}</span></h1>
    <p class="hero__role" data-in><span>${esc(folio.role)}</span></p>
    <p class="hero__intro" data-in>${esc(folio.intro)}</p>
    <p class="hero__now" data-in aria-live="off"><span class="hero__now-label">Now directing</span> <span class="hero__rot" data-rotate='${esc(JSON.stringify(folio.rotating))}'>${esc(folio.rotating[0])}</span><span class="hero__caret" aria-hidden="true"></span></p>
    <div class="hero__ctas" data-in>
      <a class="btn btn--accent" href="#films">${I.play} Watch the films</a>
      <a class="btn btn--dark" href="/ai-lab.html">${I.sparkle} AI Lab</a>
      <a class="btn btn--ghost" href="#about">More about me ${I.arrow}</a>
    </div>
  </div>
  <figure class="vf" data-viewfinder aria-label="Portrait of ${esc(site.name)}. Move to focus, click to shoot.">
    <div class="vf__img vf__img--bw">${pic(site.portrait, `${site.name}, portrait`, { loading: 'eager', w: 934, h: 1100 })}</div>
    <div class="vf__img vf__img--color" aria-hidden="true">${pic(site.portrait, '', { loading: 'eager' })}</div>
    <div class="vf__hud" aria-hidden="true">
      <span class="vf__c vf__c--tl"></span><span class="vf__c vf__c--tr"></span><span class="vf__c vf__c--bl"></span><span class="vf__c vf__c--br"></span>
      <span class="vf__rec"><i></i>REC <b data-tc>00:00:00:00</b></span>
      <span class="vf__spec">4K · 24FPS · ISO 800 · <b data-shot>SHOT 001</b></span>
      <span class="vf__af" data-af></span>
      <span class="vf__hint">Move to focus · click to shoot</span>
    </div>
    <span class="vf__flash" aria-hidden="true" data-flash></span>
  </figure>
</section>`;

  const aboutSection = `
<section id="about" class="sec" aria-labelledby="about-title">
  ${hbox('About me', 'about-title')}
  <div class="about">
    <div class="about__text" data-reveal>
      <p class="about__lead">${esc(folio.aboutLead)}</p>
      ${folio.aboutBody.map((p) => `<p>${esc(p)}</p>`).join('')}
    </div>
    <ul class="stats" data-reveal aria-label="Career in numbers">
      ${folio.stats.map((s) => `<li><strong><span data-count="${s.value}">${s.value}</span>${esc(s.suffix)}</strong><span>${esc(s.label)}</span></li>`).join('')}
    </ul>
  </div>
  <h3 class="sub" data-reveal>What I do</h3>
  <ul class="services">
    ${folio.services.map((s, i) => `<li data-reveal style="--d:${i * 70}ms"><span class="services__icon">${I[s.icon] || I.sparkle}</span><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></li>`).join('')}
  </ul>
</section>`;

  const filters = (attr, all, cats, count) => `
  <div class="tabs" role="toolbar" aria-label="Filter" ${attr}>
    <button type="button" class="tab is-active" data-filter="all" aria-pressed="true">All <sup>${all}</sup></button>
    ${cats.map(([k, label]) => `<button type="button" class="tab" data-filter="${k}" aria-pressed="false">${esc(label)} <sup>${count(k)}</sup></button>`).join('')}
  </div>`;

  const filmCard = (v) => `
    <li class="film" data-vcat="${esc(v.category)}">
      <button type="button" data-play-video="${esc(v.id)}" aria-label="Play: ${esc(v.title || v.note)}">
        <span class="film__media">
          ${v.provider === 'vimeo' ? `<img data-vimeo-thumb="${esc(v.vimeoId)}" alt="" loading="lazy">` : v.poster ? `<img src="${esc(v.poster)}" alt="" loading="lazy">` : ''}
          <span class="film__play">${I.play}</span>
          <span class="film__dur" data-vimeo-dur="${esc(v.vimeoId || '')}"></span>
        </span>
        <span class="film__cat">${esc(videoCategories[v.category] || '')}</span>
        <span class="film__title"${!v.title && v.provider === 'vimeo' ? ` data-vimeo-title="${esc(v.vimeoId)}"` : ''}>${esc(v.title || v.note)}</span>
        ${v.role ? `<span class="film__role">${esc(v.role)}</span>` : ''}
      </button>
      <noscript>${v.provider === 'vimeo' ? `<a href="https://vimeo.com/${v.vimeoId}">Watch on Vimeo</a>` : ''}</noscript>
    </li>`;

  const filmsSection = `
<section id="films" class="sec" aria-labelledby="films-title">
  ${hbox('Films & showreel', 'films-title', 'AI-generated commercials and product animation, from concept to final cut. Click any frame to play.')}
  <button class="reel" type="button" data-play-showreel data-reveal aria-label="Play showreel">
    <img data-vimeo-thumb="${esc(showreel.vimeoId || '')}" alt="" loading="lazy">
    <span class="reel__shade"></span>
    <span class="reel__tc" aria-hidden="true">● PLAY · ${esc(showreel.title).toUpperCase()}</span>
    <span class="reel__label"><span class="reel__play">${I.play}</span><span><strong>${esc(showreel.title)}</strong><small>${esc(showreel.caption)}</small></span></span>
  </button>
  ${filters('data-video-filters', videos.length, usedVideoCats.map((k) => [k, videoCategories[k]]), (k) => videos.filter((v) => v.category === k).length)}
  <ul class="films" data-video-grid>
    ${videos.map(filmCard).join('')}
    ${when(site.showPlaceholders, '<li class="film film--slot"><div class="slot"><span class="slot__label">Your next film</span><span class="slot__hint">content.js → videos</span></div></li>')}
  </ul>
</section>`;

  const cover = (p) => {
    if (p.cover?.image) return pic(p.cover.image.replace(/\.(jpe?g|png|webp)$/i, ''), p.title);
    if (p.cover?.vimeoId) return `<img data-vimeo-thumb="${esc(p.cover.vimeoId)}" alt="" loading="lazy">`;
    return `<span class="proj__gen proj__gen--${esc(p.category)}" aria-hidden="true"><b>${esc((projectCategories[p.category] || '').split(' ')[0])}</b></span>`;
  };
  const badge = (p) => p.status === 'placeholder' ? '<span class="pill pill--dash">Placeholder</span>'
    : p.status === 'media-pending' ? '<span class="pill">Visuals soon</span>'
    : p.media?.some((m) => m.type === 'vimeo') ? `<span class="pill pill--play">${I.play} Video</span>` : '';

  const projectsSection = `
<section id="projects" class="sec" aria-labelledby="projects-title">
  ${hbox('Projects', 'projects-title', 'Case studies across art direction, gaming, AI film, motion and creative technology.')}
  ${filters('data-project-filters', visibleProjects.length, usedCats.map((k) => [k, projectCategories[k]]), (k) => visibleProjects.filter((p) => p.category === k).length)}
  <ul class="projs" data-project-grid>
    ${visibleProjects.map((p) => `
    <li class="proj${p.status === 'placeholder' ? ' proj--slot' : ''}" data-cat="${esc(p.category)}" data-slug="${esc(p.slug)}">
      <a href="#project/${esc(p.slug)}" data-open-project="${esc(p.slug)}">
        <span class="proj__media">${cover(p)}</span>
        <span class="proj__body">
          <span class="proj__meta">${esc(projectCategories[p.category])} · <em>${esc(p.kind)}</em></span>
          <span class="proj__title">${esc(p.title)}</span>
          <span class="proj__sum">${esc(p.summary)}</span>
          <span class="proj__foot">${badge(p)}<span class="proj__cta">Case study ${I.arrow}</span></span>
        </span>
      </a>
    </li>`).join('')}
  </ul>
  <noscript><div class="noscript">${visibleProjects.map((p) => `<h3>${esc(p.title)}</h3><p>${esc(p.description || p.summary)}</p>`).join('')}</div></noscript>
</section>`;



  const cd = C.casinoDemos;
  const casinoSection = !casinoVideos.length ? '' : `
<section id="casino" class="sec sec--dark" aria-labelledby="casino-title">
  <header class="hbox hbox--dark" data-reveal>
    <h2 id="casino-title">${esc(cd?.title || 'Casino Product Demos')}</h2>
    ${cd?.intro ? `<p>${esc(cd.intro)}</p>` : ''}
  </header>
  ${cd?.tags?.length ? `<ul class="casino__tags" data-reveal>${cd.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
  <ul class="films films--dark">
    ${casinoVideos.map(filmCard).join('')}
  </ul>
</section>`;

  const lab = C.aiLab;
  const labBand = !lab ? '' : `
<section class="labband" aria-labelledby="labband-title" data-reveal>
  <div class="labband__text">
    <p class="labband__kicker">${I.sparkle} AI Lab · ${lab.products.length} live products</p>
    <h2 id="labband-title">${esc(lab.headline)}</h2>
    <p>${esc(lab.products.map((p) => p.name).join(' and '))}: working AI products on open-source models, self-hosted and human-in-the-loop.</p>
    <a class="btn btn--accent" href="/ai-lab.html">Explore the AI Lab ${I.arrow}</a>
  </div>
  <a class="labband__shots" href="/ai-lab.html" aria-label="Open AI Lab">
    ${lab.products.slice(0, 2).map((p, i) => `<span class="labband__shot labband__shot--${i}">${pic(p.shots[0].src, `${p.name}: ${p.shots[0].label}`, { w: 1389, h: 868 })}</span>`).join('')}
  </a>
</section>`;

  const steps = folio.process;
  const tracks = ['V2', 'V1', 'A1'];
  const processSection = `
<section id="process" class="sec" aria-labelledby="process-title">
  ${hbox('Process', 'process-title', 'From brief to final master. Drag the playhead, or use the arrow keys.')}
  <div class="nle" data-nle data-reveal>
    <div class="nle__top">
      <span class="nle__name">ELAW_PROCESS_v3.prproj</span>
      <span class="nle__tc" data-nle-tc>00:00:00:00</span>
      <button type="button" class="nle__btn" data-nle-play aria-label="Play process timeline">${I.play}</button>
    </div>
    <div class="nle__ruler" aria-hidden="true">${steps.map((s) => `<span>${esc(s.tc)}</span>`).join('')}</div>
    <div class="nle__tracks" data-nle-area>
      ${tracks.map((t) => `
      <div class="nle__track"><span class="nle__tlabel">${t}</span>
        <div class="nle__lane">${steps.map((s, i) => s.track === t ? `<button type="button" class="nle__clip nle__clip--${t.toLowerCase()}" style="--i:${i};--n:${steps.length}" data-nle-clip="${i}">${esc(s.step)}</button>` : '').join('')}</div>
      </div>`).join('')}
      <div class="nle__head" role="slider" tabindex="0" aria-label="Process playhead" aria-valuemin="1" aria-valuemax="${steps.length}" aria-valuenow="1" aria-valuetext="${esc(steps[0].step)}" data-nle-head><i></i></div>
    </div>
    <div class="nle__monitor" aria-live="polite">
      <span class="nle__step" data-nle-num>01 / ${pad(steps.length)}</span>
      <h3 data-nle-title>${esc(steps[0].step)}</h3>
      <p data-nle-text>${esc(steps[0].text)}</p>
    </div>
    <noscript><ol class="noscript">${steps.map((s) => `<li><strong>${esc(s.step)}</strong> ${esc(s.text)}</li>`).join('')}</ol></noscript>
  </div>
</section>`;

  const skills = capabilities.map((c) => ({ title: c.discipline, items: [...c.items, ...(c.tools || [])] }));
  const resumeSection = `
<section id="resume" class="sec" aria-labelledby="resume-title">
  ${hbox('Resume', 'resume-title')}
  <div class="resume">
    <div>
      <h3 class="sub" data-reveal>Experience</h3>
      <ol class="xp">
        ${experience.map((e) => `
        <li data-reveal>
          <span class="xp__when">${esc(e.period)}</span>
          <h4>${esc(e.role)}</h4>
          <p class="xp__org">${esc(e.org)}</p>
          <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </li>`).join('')}
      </ol>
    </div>
    <div>
      <h3 class="sub" data-reveal>Education</h3>
      <ol class="xp xp--edu">
        ${education.map((e) => `<li data-reveal><span class="xp__when">${esc(e.year)}</span><h4>${esc(e.title)}</h4>${when(e.note, `<p class="xp__org">${esc(e.note)}</p>`)}</li>`).join('')}
      </ol>
      <h3 class="sub" data-reveal>Highlights</h3>
      <ul class="hl" data-reveal>${highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      <div class="resume__btns" data-reveal>
        <a class="btn btn--accent" href="${esc(site.resume)}" download>${I.download} Download resume</a>
        <a class="btn btn--ghost" href="${esc(site.linkedin)}" target="_blank" rel="noopener">${I.linkedin} LinkedIn</a>
      </div>
    </div>
  </div>
  <h3 class="sub" data-reveal>Skills & tools</h3>
  <div class="skills">
    ${skills.map((s, i) => `<div class="skills__group" data-reveal style="--d:${(i % 3) * 70}ms"><h4>${esc(s.title)}</h4><ul>${s.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}
  </div>
</section>`;

  const testimonialsSection = !showTestimonials ? '' : `
<section id="testimonials" class="sec" aria-labelledby="testimonials-title">
  ${hbox('Testimonials', 'testimonials-title')}
  <ul class="quotes">
    ${testimonials.length ? testimonials.map((t) => `<li data-reveal><blockquote>“${esc(t.quote)}”</blockquote><p><strong>${esc(t.name)}</strong><span>${esc(t.role)}</span></p></li>`).join('')
      : `<li class="quotes__slot" data-reveal><div class="slot"><span class="slot__label">Add real recommendations from LinkedIn</span><span class="slot__hint">content.js → folio.testimonials (hidden until added)</span></div></li>`}
  </ul>
</section>`;

  const contactSection = `
<section id="contact" class="sec" aria-labelledby="contact-title">
  ${hbox('Contact', 'contact-title')}
  <div class="contact">
    <div data-reveal>
      <p class="contact__big">Have an idea? <span>Let’s create something extraordinary.</span></p>
      <p class="contact__p">Open to Senior Creative, Creative Director, Art Director and Head of Art roles, plus AI film projects. ${esc(site.location)}.</p>
      <div class="contact__email">
        <a href="mailto:${esc(site.email)}">${I.mail}<span>${esc(site.email)}</span></a>
        <button class="icon-btn" type="button" data-copy="${esc(site.email)}" aria-label="Copy email address">${I.copy}</button>
        <span class="copy-toast" role="status" aria-live="polite" data-copy-status></span>
      </div>
      <a class="contact__line" href="${esc(site.linkedin)}" target="_blank" rel="noopener">${I.linkedin}<span>linkedin.com/in/elawmaran</span></a>
      ${when(site.phone, `<a class="contact__line" href="tel:${esc(site.phone.replace(/\s/g, ''))}">☎<span>${esc(site.phone)}</span></a>`)}
      <a class="contact__line" href="/immersive.html">${I.cube}<span>Explore the 3D immersive portfolio</span></a>
    </div>
    <form class="form" data-contact-form action="${esc(site.contactEndpoint || `mailto:${site.email}`)}" method="${site.contactEndpoint ? 'POST' : 'GET'}" novalidate data-reveal>
      <div class="form__row">
        <label class="field"><span>Name</span><input name="name" autocomplete="name" required maxlength="120"></label>
        <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required maxlength="160"></label>
      </div>
      <div class="form__row">
        <label class="field"><span>Company <i>(optional)</i></span><input name="company" autocomplete="organization" maxlength="160"></label>
        <label class="field"><span>Enquiry</span><select name="type"><option>Full-time role</option><option>Contract / freelance project</option><option>AI film or video</option><option>Speaking / workshop</option><option>Something else</option></select></label>
      </div>
      <label class="field"><span>Message</span><textarea name="message" rows="5" required minlength="10" maxlength="4000"></textarea></label>
      <label class="hp" aria-hidden="true">Leave empty<input name="_gotcha" tabindex="-1" autocomplete="off"></label>
      <div class="form__foot">
        <button class="btn btn--dark" type="submit" data-submit>Send message ${I.arrow}</button>
        <p class="form__status" role="status" aria-live="polite" data-form-status>${site.contactEndpoint ? '' : 'Sends through your email app.'}</p>
      </div>
    </form>
  </div>
  <footer class="foot"><p>© ${new Date().getFullYear()} ${esc(site.name)} · Thanks for watching.</p><a href="#home">Back to top ↑</a></footer>
</section>`;

  const dialogs = `
<dialog class="cs" data-case-study aria-labelledby="cs-title">
  <div class="cs__inner" data-cs-body></div>
  <button class="icon-btn cs__close" type="button" data-cs-close aria-label="Close case study">${I.close}</button>
</dialog>
<dialog class="player" data-player aria-label="Video player">
  <div class="player__wrap"><div class="player__frame" data-player-frame></div><div class="player__info"><p class="player__title" data-player-title></p><p class="player__role" data-player-role></p><p class="player__about" data-player-about></p></div></div>
  <button class="icon-btn player__close" type="button" data-player-close aria-label="Close video">${I.close}</button>
</dialog>`;

  const clientData = {
    site: { email: site.email, contactEndpoint: site.contactEndpoint, name: site.name },
    projectCategories, videoCategories, projects: visibleProjects, videos: allVideos, showreel,
    process: folio.process,
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ProfilePage', '@id': `${SITE_URL}/#profile`, url: `${SITE_URL}/`, name: folio.title, mainEntity: { '@id': `${SITE_URL}/#person` } },
      {
        '@type': 'Person', '@id': `${SITE_URL}/#person`, name: site.name, url: `${SITE_URL}/`, image: `${SITE_URL}${site.portrait}.jpg`,
        jobTitle: 'Creative Director · Games · AI Video & Multimedia Production', email: `mailto:${site.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressCountry: 'IN' },
        sameAs: [site.linkedin, ...Object.values(site.links).filter(Boolean)],
        knowsAbout: ['AI Filmmaking', 'Generative Video', 'Motion Graphics', 'Art Direction', 'Creative Direction', 'Game Art', '3D Art', 'Video Production', 'UI/UX'],
        alumniOf: [{ '@type': 'EducationalOrganization', name: 'ICAT, Image Infotainment' }],
      },
      { '@type': 'ItemList', name: 'Films', itemListElement: videos.filter((v) => v.provider === 'vimeo').map((v, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://vimeo.com/${v.vimeoId}` })) },
    ],
  };

  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(folio.title)}</title>
<meta name="description" content="${esc(site.description)}">
<link rel="canonical" href="${SITE_URL}/">
<meta name="theme-color" content="#f3f1ec">
<meta property="og:type" content="profile">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(folio.title)}">
<meta property="og:description" content="${esc(site.description)}">
<meta property="og:url" content="${SITE_URL}/">
<meta property="og:image" content="${SITE_URL}${site.ogImage}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(folio.title)}">
<meta name="twitter:description" content="${esc(site.description)}">
<meta name="twitter:image" content="${SITE_URL}${site.ogImage}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://i.vimeocdn.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/css/folio.css?v=${version}">
<script>document.documentElement.classList.replace('no-js','js')</script>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${sidebar}
<main id="main" class="main">
${heroSection}
${aboutSection}
${casesTeaser(C)}
${filmsSection}
${casinoSection}
${labBand}
${HIDDEN.has('projects') ? '' : projectsSection}
${HIDDEN.has('process') ? '' : processSection}
${resumeSection}
${beyondSection(C)}
${testimonialsSection}
${contactSection}
</main>
${dialogs}
<script id="site-data" type="application/json">${JSON.stringify(clientData).replace(/</g, '\\u003c')}</script>
<script type="module" src="/assets/js/folio.js?v=${version}"></script>
</body>
</html>
`;
}

/* ───────────────────────── AI Lab page (ai-lab.html) ───────────────────────── */
export function renderLab(C, { SITE_URL, version }) {
  const { site, aiLab: L } = C;
  const nav = navItems(false).filter((n) => n.id !== 'testimonials');
  const sidebar = renderSidebar(C, nav, { page: 'ai-lab' });

  const product = (p, i) => `
<section id="${esc(p.id)}" class="sec lab" aria-labelledby="${esc(p.id)}-title" style="--brand:${esc(p.accent)}">
  <div class="lab__head" data-reveal>
    <span class="lab__num">${pad(i + 1)}</span>
    <div>
      <p class="lab__status"><i></i>${esc(p.status)}</p>
      <h2 id="${esc(p.id)}-title">${esc(p.name)}</h2>
      <p class="lab__tagline">${esc(p.tagline)}</p>
    </div>
    <a class="btn btn--accent lab__cta" href="${esc(p.url)}" target="_blank" rel="noopener">Try live demo ${I.ext}</a>
  </div>
  <figure class="browser" data-shots data-reveal>
    <div class="browser__bar">
      <span class="browser__dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <a class="browser__url" href="${esc(p.url)}" target="_blank" rel="noopener">🔒 ${esc(p.urlLabel)}</a>
      ${p.shots.length > 1 ? `<span class="browser__tabs" role="tablist" aria-label="${esc(p.name)} screens">${p.shots.map((s, j) => `<button type="button" role="tab" aria-selected="${j === 0}" class="${j === 0 ? 'is-active' : ''}" data-shot="${j}">${esc(s.label)}</button>`).join('')}</span>` : ''}
    </div>
    <div class="browser__view">
      ${p.shots.map((s, j) => `<div class="browser__shot${j === 0 ? ' is-active' : ''}" data-shot-panel="${j}"${j === 0 ? '' : ' aria-hidden="true"'}>${pic(s.src, `${p.name}: ${s.label} screen`, { w: 1389, h: 868, loading: i === 0 && j === 0 ? 'eager' : 'lazy' })}</div>`).join('')}
    </div>
    <figcaption>Real screens from the live product${p.demoNote ? ` · ${esc(p.demoNote)}` : ''}</figcaption>
  </figure>
  <div class="lab__body">
    <div data-reveal>
      <h3 class="sub">Introduction</h3>
      <p class="lab__intro">${esc(p.intro)}</p>
      <dl class="lab__facts">
        <div><dt>My role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Built with</dt><dd>${p.stack.map(esc).join(' · ')}</dd></div>
        ${p.roadmap.length ? `<div><dt>Coming next</dt><dd>${p.roadmap.map(esc).join(' · ')}</dd></div>` : ''}
      </dl>
    </div>
    <div>
      <h3 class="sub" data-reveal>Key features</h3>
      <ol class="feats">
        ${p.features.map((f, j) => `<li data-reveal style="--d:${j * 60}ms"><span>${pad(j + 1)}</span><div><h4>${esc(f.title)}</h4><p>${esc(f.text)}</p></div></li>`).join('')}
      </ol>
    </div>
  </div>
</section>`;

  const body = `
<section id="lab-top" class="sec labhero" aria-labelledby="lab-title">
  <header class="hbox" data-reveal>
    <h1 id="lab-title" class="labhero__h">${esc(L.kicker)}</h1>
    <p>${esc(L.headline)}</p>
  </header>
  <p class="labhero__intro" data-reveal>${esc(L.intro)}</p>
  <ul class="stats stats--row" data-reveal>${L.stats.map((s) => `<li><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`).join('')}</ul>
  <nav class="labjump" aria-label="Products" data-reveal>
    ${L.products.map((p, i) => `<a href="#${esc(p.id)}"><span>${pad(i + 1)}</span><strong>${esc(p.name)}</strong><em>${esc(p.tagline)}</em>${I.arrow}</a>`).join('')}
    <a href="#lab-next"><span>${pad(L.products.length + 1)}</span><strong>In development</strong><em>Pipelines being built now</em>${I.arrow}</a>
  </nav>
</section>
${L.products.map(product).join('')}
<section id="lab-next" class="sec" aria-labelledby="next-title">
  ${hbox('In development', 'next-title', 'Pipelines I am building now. No public demo yet.')}
  <ul class="devs">${L.inDevelopment.map((d) => `<li data-reveal><p class="lab__status lab__status--dev"><i></i>In development</p><h3>${esc(d.name)}</h3><p>${esc(d.text)}</p><ul>${d.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></li>`).join('')}</ul>
  <h3 class="sub" data-reveal>How I build with AI</h3>
  <ul class="services">${L.principles.map((p, i) => `<li data-reveal style="--d:${i * 70}ms"><span class="services__icon">${[I.cube, I.user, I.eye, I.sparkle][i % 4]}</span><h4>${esc(p.title)}</h4><p>${esc(p.text)}</p></li>`).join('')}</ul>
  <div class="labcta" data-reveal>
    <p>Want a walkthrough of either product, or to talk about AI in your creative pipeline?</p>
    <div><a class="btn btn--dark" href="/#contact">${I.mail} Get in touch</a><a class="btn btn--ghost" href="/">Back to portfolio ${I.arrow}</a></div>
  </div>
  <footer class="foot"><p>© ${new Date().getFullYear()} ${esc(site.name)} · AI Lab</p><a href="#lab-top">Back to top ↑</a></footer>
</section>`;

  const desc = `AI Lab by ${site.name}: ${L.products.map((p) => p.name).join(' and ')}. Live AI products on open-source models, self-hosted, human-in-the-loop.`;
  const jsonLd = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: L.title, url: `${SITE_URL}/ai-lab.html`, author: { '@type': 'Person', name: site.name, url: `${SITE_URL}/` },
    hasPart: L.products.map((p) => ({ '@type': 'SoftwareApplication', name: p.name, url: p.url, applicationCategory: 'BusinessApplication', description: p.intro, operatingSystem: 'Web' })) };

  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(L.title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE_URL}/ai-lab.html">
<meta name="theme-color" content="#f3f1ec">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(L.title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE_URL}/ai-lab.html"><meta property="og:image" content="${SITE_URL}/assets/img/lab/crm-command-center.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/css/folio.css?v=${version}">
<script>document.documentElement.classList.replace('no-js','js')</script>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body class="page-lab">
<a class="skip" href="#main">Skip to content</a>
${sidebar}
<main id="main" class="main">
${body}
</main>
<script id="site-data" type="application/json">${JSON.stringify({ site: { email: site.email } })}</script>
<script type="module" src="/assets/js/folio.js?v=${version}"></script>
</body>
</html>
`;
}

/* ───────────────────────── shared blocks for case studies & beyond ───────────────────────── */
const lifePic = (p, cls = '') => `<figure class="ph ${cls}">${pic(p.src, p.alt, { extra: ` style="object-position:${p.pos || '50% 50%'}"` })}${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`;

export function casesTeaser(C) {
  const S = C.caseStudies; if (!S) return '';
  return `
<section id="cases" class="sec" aria-labelledby="cases-title">
  ${hbox('Case studies', 'cases-title', S.intro)}
  <p class="roleline" data-reveal>${esc(S.roleLine)}</p>
  <ul class="cteaser">
    ${S.studies.map((s, i) => `
    <li class="cteaser__item${s.flagship ? ' cteaser__item--flag' : ''}" data-reveal style="--d:${i * 70}ms">
      <a href="/case-studies.html#${esc(s.id)}">
        <span class="cteaser__n">${pad(i + 1)}</span>
        <span class="cteaser__kicker">${s.flagship ? '★ ' : ''}${esc(s.kicker)}</span>
        <span class="cteaser__title">${esc(s.title)}</span>
        <span class="cteaser__line">${esc(s.oneLiner)}</span>
        <span class="cteaser__cta">Read case study ${I.arrow}</span>
      </a>
    </li>`).join('')}
  </ul>
  <div class="journey" data-reveal>
    <p class="journey__label">14 years · one company group · international projects</p>
    <ol>${C.companies.map((c) => `<li><strong>${esc(c.name)}</strong><span>${esc(c.years)}</span></li>`).join('')}</ol>
    <a class="btn btn--ghost btn--sm" href="/case-studies.html#journey">See the full story ${I.arrow}</a>
  </div>
</section>`;
}

export function beyondSection(C) {
  const B = C.beyond; if (!B) return '';
  const sp = B.speaking, mu = B.music;
  return `
<section id="beyond" class="sec" aria-labelledby="beyond-title">
  ${hbox('Beyond the brief', 'beyond-title', 'Speaking, learning and music: what I give back and what keeps me sharp.')}
  <div class="speak">
    <div class="speak__text" data-reveal>
      <p class="badge-line">${I.sparkle} ${esc(sp.event)}</p>
      <h3>${esc(sp.title)}</h3>
      <p>${esc(sp.text)}</p>
      <ul class="speak__topics">${sp.topics.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    </div>
    <div class="bento" data-reveal>
      ${sp.photos.map((p, i) => lifePic(p, `bento__${i}`)).join('')}
    </div>
  </div>
  <h3 class="sub" data-reveal>Always learning</h3>
  <ul class="learn">
    ${B.learning.map((l) => `
    <li class="learn__card" data-reveal>
      <button type="button" class="learn__frame" data-lightbox="${esc(l.img)}.jpg" data-lightbox-alt="${esc(l.alt)}" aria-label="View certificate full size: ${esc(l.title)}">
        <span class="learn__mat">${pic(l.img, l.alt, { w: l.w || 1600, h: l.h || 1119 })}</span>
        <span class="learn__seal" aria-hidden="true"><b>✓</b>Certificate</span>
        <span class="learn__zoom" aria-hidden="true">${I.ext} View full size</span>
      </button>
      <div class="learn__body">
        <p class="learn__kind">${esc(l.kind || 'Certificate')}</p>
        <h4>${esc(l.title)}</h4>
        <p class="learn__org">${esc(l.org)}</p>
        <p class="learn__date">${esc(l.date)}</p>
        ${l.photos.length ? `<div class="learn__photos">${l.photos.map((p) => lifePic(p)).join('')}</div>` : ''}
      </div>
    </li>`).join('')}
  </ul>
  <dialog class="lightbox" data-lightbox-dialog aria-label="Certificate"><img alt="" data-lightbox-img><button class="icon-btn lightbox__close" type="button" data-lightbox-close aria-label="Close">${I.close}</button></dialog>
  <div class="music" data-reveal>
    <div class="music__text">
      <p class="badge-line">♪ Music</p>
      <h3>${esc(mu.title)}</h3>
      <p>${esc(mu.text)}</p>
    </div>
    <div class="music__collage">${mu.photos.map((p, i) => lifePic(p, `music__${i}`)).join('')}</div>
  </div>
</section>`;
}

/* ───────────────────────── Case Studies page ───────────────────────── */
export function renderCases(C, { SITE_URL, version }) {
  const { site, caseStudies: S, companies, clients } = C;
  const nav = navItems(false).filter((n) => n.id !== 'testimonials');
  const sidebar = renderSidebar(C, nav, { page: 'case-studies' });
  const vids = new Map(C.videos.map((v) => [v.vimeoId, v]));

  const study = (s, i) => `
<article id="${esc(s.id)}" class="sec cs2${s.flagship ? ' cs2--flag' : ''}" aria-labelledby="${esc(s.id)}-t">
  <header class="cs2__head" data-reveal>
    <span class="cs2__num">${pad(i + 1)}</span>
    <div>
      <p class="cs2__kicker">${s.flagship ? '<b>★ Flagship</b> ' : ''}${esc(s.kicker)} · ${esc(s.period)}</p>
      <h2 id="${esc(s.id)}-t">${esc(s.title)}</h2>
      <p class="cs2__one">${esc(s.oneLiner)}</p>
    </div>
  </header>
  ${s.what ? `
  <div class="ebsflow" data-reveal>
    <p class="ebsflow__what">${esc(s.what)}</p>
    <ol class="ebsflow__chain" aria-label="How EBS works">
      <li><b>SDS</b><span>Slot data</span></li><li><b>CMP</b><span>Player loyalty data</span></li>
      <li class="is-core"><b>EBS</b><span>Bonus engine</span></li><li><b>iVIEW</b><span>On-machine screen</span></li><li><b>Player</b><span>Bonus, free play, reward</span></li>
    </ol>
  </div>` : ''}
  <div class="cs2__impact" data-reveal>
    <p class="cs2__label">Impact</p>
    <ul>${s.impact.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  </div>
  <div class="cs2__grid">
    <div data-reveal><p class="cs2__label">The challenge</p><p>${esc(s.challenge)}</p></div>
    <div data-reveal><p class="cs2__label">What I owned</p><ul class="ticks">${s.owned.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div data-reveal><p class="cs2__label">How I solved it</p><ol class="steps">${s.approach.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>
    <div data-reveal><p class="cs2__label">Team & people</p><p>${esc(s.people)}</p>
      <p class="cs2__label" style="margin-top:22px">Tools</p>${s.toolGroups ? `<dl class="toolgroups">${s.toolGroups.map((g) => `<dt>${esc(g.label)}</dt><dd><ul class="chips">${g.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></dd>`).join('')}</dl>` : `<ul class="chips">${s.tools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`}</div>
  </div>
  ${s.media.length ? `<ul class="films cs2__media" data-reveal>${s.media.map((m) => { const v = vids.get(m.id) || {}; return `<li class="film"><button type="button" data-play-video="${esc(v.id || '')}" aria-label="Play: ${esc(v.title || 'video')}"><span class="film__media">${v.thumb ? `<img src="${esc(v.thumb)}" alt="" loading="lazy">` : ''}<span class="film__play">${I.play}</span>${v.duration ? `<span class="film__dur">${Math.floor(v.duration / 60)}:${String(v.duration % 60).padStart(2, '0')}</span>` : ''}</span><span class="film__title">${esc(v.title || '')}</span></button></li>`; }).join('')}</ul>` : ''}
  ${s.link ? `<p data-reveal><a class="btn btn--ghost" href="${esc(s.link.href)}" target="_blank" rel="noopener">${esc(s.link.label)} ${I.ext}</a></p>` : ''}
</article>`;

  const body = `
<section id="cases-top" class="sec labhero" aria-labelledby="cases-h">
  <header class="hbox" data-reveal>
    <h1 id="cases-h" class="labhero__h">Case studies</h1>
    <p>${esc(S.headline)}</p>
  </header>
  <p class="labhero__intro" data-reveal>${esc(S.intro)}</p>
  <p class="roleline" data-reveal>${esc(S.roleLine)}</p>
  <nav class="labjump labjump--4" aria-label="Case studies" data-reveal>
    ${S.studies.map((s, i) => `<a href="#${esc(s.id)}"><span>${pad(i + 1)}</span><strong>${esc(s.title)}</strong><em>${esc(s.kicker)}</em>${I.arrow}</a>`).join('')}
  </nav>
</section>
<section id="journey" class="sec sec--dark" aria-labelledby="journey-t">
  <header class="hbox hbox--dark" data-reveal><h2 id="journey-t">14 years, one company group</h2><p>Bally Technologies became Scientific Games, which became Light & Wonder. I grew with it from artist to art and QA leader, on international projects the whole way.</p></header>
  <ol class="cos">
    ${companies.map((c, i) => `
    <li class="co" data-reveal style="--d:${i * 90}ms">
      <div class="co__mark">${c.logo ? `<img src="${esc(c.logo)}" alt="${esc(c.name)} logo" width="260" height="120" loading="lazy">` : `<span>${esc(c.name)}</span>`}</div>
      <p class="co__years">${esc(c.years)}</p>
      <p class="co__roles">${esc(c.roles)}</p>
      <p class="co__lbl">Visuals</p><p>${esc(c.visuals)}</p>
      <p class="co__lbl">People</p><p>${esc(c.people)}</p>
    </li>`).join('')}
  </ol>
</section>
${S.studies.map(study).join('')}
<section id="clients" class="sec" aria-labelledby="clients-t">
  ${hbox('International clients', 'clients-t', clients.note)}
  <ul class="clients">${clients.list.map((c) => `<li data-reveal><strong>${esc(c.name)}</strong><span>${esc(c.region)}</span></li>`).join('')}</ul>
  <div class="labcta" data-reveal>
    <p>Looking for someone who directs the art and owns the quality?</p>
    <div><a class="btn btn--dark" href="/#contact">${I.mail} Get in touch</a><a class="btn btn--ghost" href="${esc(site.resume)}" download>${I.download} Resume</a></div>
  </div>
  <footer class="foot"><p>© ${new Date().getFullYear()} ${esc(site.name)} · Case studies</p><a href="#cases-top">Back to top ↑</a></footer>
</section>`;

  const desc = `Case studies by ${site.name}: EBS (Elite Bonusing Suite) art & QA, slot-game art direction, marketing demo films and AI production pipelines. 14 years at Bally, Scientific Games and Light & Wonder.`;
  const dialogs = `<dialog class="player" data-player aria-label="Video player"><div class="player__wrap"><div class="player__frame" data-player-frame></div><div class="player__info"><p class="player__title" data-player-title></p><p class="player__role" data-player-role></p><p class="player__about" data-player-about></p></div></div><button class="icon-btn player__close" type="button" data-player-close aria-label="Close video">${I.close}</button></dialog>`;
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(S.title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE_URL}/case-studies.html">
<meta name="theme-color" content="#f3f1ec">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(S.title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE_URL}/case-studies.html"><meta property="og:image" content="${SITE_URL}${site.ogImage}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/css/folio.css?v=${version}">
<script>document.documentElement.classList.replace('no-js','js')</script>
</head>
<body class="page-cases">
<a class="skip" href="#main">Skip to content</a>
${sidebar}
<main id="main" class="main">
${body}
</main>
${dialogs}
<script id="site-data" type="application/json">${JSON.stringify({ site: { email: site.email }, videos: C.videos }).replace(/</g, '\\u003c')}</script>
<script type="module" src="/assets/js/folio.js?v=${version}"></script>
</body>
</html>
`;
}
