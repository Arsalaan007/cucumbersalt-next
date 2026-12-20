// Small runtime cache: repeat visits (and flaky networks) load from the phone instead of the network.
// Bump VERSION to invalidate everything after a content update.
const VERSION = 'cs-v1';
const STATIC_EXT = /\.(?:webp|png|jpg|jpeg|woff2|svg|ico)$/i;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
  await self.clients.claim();
})()));

async function cacheFirst(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}
async function staleWhileRevalidate(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req);
  const net = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => hit);
  return hit || net;
}
async function networkFirst(req) {
  const cache = await caches.open(VERSION);
  try {
    const res = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 4000))]);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    return (await cache.match(req)) || (await cache.match('/')) || Response.error();
  }
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const p = url.pathname;
  if (p.startsWith('/_next/static/')) return e.respondWith(cacheFirst(req));
  if (req.mode === 'navigate') return e.respondWith(networkFirst(req));
  if (p.startsWith('/videos/') && !p.startsWith('/videos/poster/')) return; // big video files: browser HTTP cache only
  if (STATIC_EXT.test(p)) return e.respondWith(staleWhileRevalidate(req));
});
