# CucumberSalt — Next.js (static export)

Built for fast first paint on weak networks. No server needed: `npm run build` produces plain files in `out/`.

## Deploy (easiest)
Upload the contents of `out/` to your web root (see `nginx.conf.example`). Done — it's static.
Any static host / CDN (Cloudflare Pages, Netlify, Vercel, nginx) works.

## Develop
```
npm install
npm run dev        # http://localhost:3000
npm run build      # -> out/
npm start          # serve out/ locally
```
If you received the source zip, copy `videos/720p` and `videos/480p` from the deploy zip into `public/videos/` first.

## Contact form — **needs one setting**
The old site's form never sent anything (it only *showed* "Message sent"). This version is honest: edit `src/config.js`:
- `contact.formEndpoint` — a form service URL (Formspree, Web3Forms, Basin…) that accepts a JSON POST; **or**
- `contact.email` — opens the visitor's email app with the message filled in.
Until one is set the form shows a "not connected" message instead of pretending to send.

## Content
- Site text: `src/app/page.jsx`. Colors/layout: `src/app/globals.css`. Links, URL: `src/config.js`.
- Print images: put originals in `assets-src/print/`, update `manifest.json`, run `npm run assets:images`
  (makes 400/800/1600px WebP, blur placeholders, and skips near-duplicates automatically).
- Videos: `node scripts/optimize-videos.mjs <folder containing videos/720p and videos/480p>`
  (faststart MP4s, poster, 4-second silent preview clip per film → `src/data/films.json`).
- Film order on the Videos page = order in `src/data/films.json`.

## What makes it fast
- Home page loads ~0.4–0.5 MB before any video (the old single file was ~8 MB of HTML alone).
- Hero poster paints first; the hero video starts only after page load + idle, and never on Data Saver / 2G / reduced-motion. 480p on phones.
- Every image: WebP, several sizes (`srcset`), blur placeholder, fixed dimensions (no layout jump), lazy-loaded.
- Videos page: posters + tiny previews; at most 2 previews play at once on phones (4 desktop); the full film loads only when tapped.
- Fonts self-hosted; no third-party requests; no backdrop-blur on the nav.
- Service worker (`public/sw.js`): repeat visits load from cache. Bump `VERSION` in it if you ever need to force-refresh caches.
