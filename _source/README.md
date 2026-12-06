# Elamaran Sugumar — Portfolio

Two pages built from one content file (`src/content.js`):

| Page | What it is |
|---|---|
| `/` (index.html) | **Main portfolio.** Clean sidebar layout for recruiters (e.g. BCG Senior Creative): viewfinder hero with a colour focus lens, About + stats, Films & showreel, Projects + case studies, an interactive edit-timeline Process, Resume, Testimonials and Contact. |
| `/immersive.html` | **3D experience.** Dark, cinematic Three.js version with the liquid-chrome sculpture, 3D project carousel and GLB model viewer. Linked from the sidebar and contact section. |

Main-page text (hero, about, stats, services, process steps, testimonials) lives in the `folio` block at the bottom of `content.js`.

---

## 1. Quick start (on your Mac)

You only need Node.js 18+. There are no npm packages to install.

```bash
cd website
node build.mjs        # builds ./dist
node serve.mjs        # http://localhost:3000
```

Every time you edit content, run `node build.mjs` again and refresh the page.

## 2. Adding your work: edit ONE file → `src/content.js`

| What | Where in `content.js` | How |
|---|---|---|
| A new video (AI film, motion, VR) | `videos` | Add `{ id, provider: 'vimeo', vimeoId: '123', title: '', category: 'ai' }`. Leave `title` empty and the real Vimeo title and thumbnail are fetched automatically. |
| Local MP4 / WebM | `videos` | Put the files in `public/assets/video/`, then add `{ provider: 'file', src: '/assets/video/x.mp4', webm: '/assets/video/x.webm', poster: '/assets/video/x.jpg' }` |
| Showreel | `showreel` | Change `vimeoId` to your dedicated reel. |
| A project / case study | `projects` | Copy an existing block. Set `status: 'live'` and add `media` (vimeo, image, video or link). |
| Images | `public/assets/img/` | Reference them as `/assets/img/name.jpg`. Export as JPG + WebP with the same name. |
| Art direction boards | `artDirection.boards` | Set `src` for the moodboard, style frame, concept → final and style guide slots. |
| 3D model (GLB/GLTF) | `gaming.models` | Put the file in `public/assets/models/` and add `{ title, src: '/assets/models/x.glb', credit: 'Personal study' }`. Models load only when selected. Keep each under ~10 MB (compress with gltf-transform / Draco). |
| Discipline renders | `gaming.disciplines[].src` | One image per tile. |
| Extra links (ArtStation, Behance, Vimeo…) | `site.links` | Empty links are hidden. |
| **Hide placeholders before sharing** | `site.showPlaceholders` | Set to `false`. All dashed "add project" slots disappear. |

Every line marked `// TODO` is a detail for you to confirm (year, role or tools per project). I didn't invent any of them.

## 3. Contact form (real delivery)

1. Create a free form at https://formspree.io (or Web3Forms / Getform) using `elawmaran@gmail.com`.
2. Paste the endpoint into `site.contactEndpoint` in `content.js`, e.g. `'https://formspree.io/f/abcdwxyz'`.
3. Rebuild. The form now posts for real, shows a genuine success or failure message, and has validation plus a honeypot field against bots.

Until then, the form opens the visitor's email app with the message pre-filled. It never fakes a "sent" message.

## 4. Deploy to Hostinger VPS (Docker)

This runs as its own isolated container (`elamaran-portfolio`), bound only to `127.0.0.1:8090`. It does not touch your other apps (ELAW AI, CRM, etc.).

```bash
# on the VPS
scp -r website user@your-vps:/opt/elamaran-portfolio      # or git clone
cd /opt/elamaran-portfolio
cp .env.example .env                                      # set SITE_URL / HOST_PORT if needed
docker compose up -d --build
curl -I http://127.0.0.1:8090                             # should be 200
```

Then point your existing reverse proxy at it:

- **nginx on the host:** use `deploy/host-nginx-site.conf.example`, then `sudo certbot --nginx -d elawmaran.com -d www.elawmaran.com`
- **Caddy:** use `deploy/Caddyfile.example`
- **Traefik / Nginx Proxy Manager:** forward `elawmaran.com` → `127.0.0.1:8090`

Check that port 8090 is free first (`ss -ltnp | grep 8090`). If it isn't, change `HOST_PORT` in `.env`.

**Without Docker:** run `node build.mjs`, then either upload `dist/` to any web root, or run `PORT=8090 HOST=127.0.0.1 node serve.mjs` under pm2/systemd.

**Update after edits:** `docker compose up -d --build`.

**No VPS? Use GitHub Pages (free).** The site is fully static: run `node build.mjs`, push the contents of `dist/` to a GitHub repo, enable Pages, and add a CNAME such as `creative.elawmaran.tech`. The contact form works there too once `contactEndpoint` is set.

**Domain:** set `site.url` in `content.js` to wherever you host it (currently `https://creative.elawmaran.tech`). It's used for SEO, the sitemap and link previews.

## 5. Architecture

```
website/
├── src/content.js          ← ALL text, projects, videos, experience (edit this)
├── src/folio-page.mjs      ← main page template
├── build.mjs               ← static generator: content → semantic HTML, sitemap, robots
├── serve.mjs               ← zero-dependency static server (local + production)
├── public/
│   ├── assets/css/folio.css← main sidebar page styles
│   ├── assets/css/main.css ← 3D page styles
│   ├── assets/js/shared.js ← video player, Vimeo metadata, filters, case studies, contact form
│   ├── assets/js/folio.js  ← main page: viewfinder, typewriter, counters, scroll-spy, NLE timeline
│   ├── assets/js/main.js   ← 3D page: nav, GSAP ScrollTrigger story, carousel, tabs
│   ├── assets/js/hero3d.js ← "Creative Universe": liquid-chrome core (custom GLSL noise
│   │                         displacement), glass/chrome rings, orbiting sculptures, particles
│   ├── assets/js/viewer.js ← GLB/GLTF inspector (OrbitControls, materials, wireframe)
│   ├── assets/img/         ← portrait (watermark removed), OG image
│   ├── assets/docs/        ← resume PDF
│   ├── assets/video/       ← local MP4/WebM (optional)
│   └── assets/models/      ← GLB/GLTF (optional)
├── Dockerfile · docker-compose.yml · deploy/   ← Hostinger VPS deployment
└── dist/                   ← build output (generated)
```

**Why static and not Next.js?** The brief preferred Next.js, but package installs were blocked in the build environment. This site also needs no server logic. Pre-rendered HTML gives the best SEO and no-JS accessibility, needs no npm dependencies to maintain, and deploys as a tiny nginx container. Three.js r170 and GSAP 3.12.5 load from the jsDelivr CDN, pinned to exact versions. If they fail, the site falls back to a CSS sculpture and plain scroll reveals.

**Performance:** the 3D hero loads in idle time, caps device pixel ratio, runs a lighter scene on phones and low-power devices, pauses when off-screen or when the tab is hidden, and disposes GPU resources on exit. With reduced motion turned on, it renders a single still frame. With Save-Data turned on, it is skipped entirely. The model viewer loads only near the viewport and renders only while you interact with it or auto-rotate is on. Videos are click-to-load Vimeo embeds with lazy thumbnails.

**SEO / a11y:** semantic sections, skip link, keyboard-navigable tabs, dialogs and carousel, focus management, `aria-live` statuses, alt text, canonical, Open Graph and Twitter cards, `ProfilePage` + `Person` JSON-LD, sitemap.xml and robots.txt. All content is readable without JavaScript.
