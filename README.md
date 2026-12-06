# Elamaran Sugumar — Creative Portfolio

Live at **https://creative.elawmaran.tech** (GitHub Pages, custom domain via Hostinger DNS CNAME → `elawmaran.github.io`).

- `/` — main sidebar portfolio (Senior Creative · AI Video & Multimedia Production)
- `/immersive.html` — 3D immersive version

The files at the root of this repo are the **built site**. The editable project lives in `_source/`:

```bash
cd _source
# edit src/content.js (projects, videos, text), then:
node build.mjs                    # builds _source/dist
cp -r dist/. ..                   # copy the built site to the repo root
git add -A && git commit -m "Update portfolio" && git push
```

No npm packages are needed (Node 18+ only).
