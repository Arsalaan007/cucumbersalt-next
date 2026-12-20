// Plays at most N small preview clips at once — the ones nearest the top of the screen — and pauses the rest.
// This is what keeps scrolling smooth on phones: never more than 2 tiny silent clips decoding on mobile (4 on desktop).
const cards = new Map(); // el -> {play, stop}
const visible = new Set();
let io = null, scheduled = false, paused = false;

const limit = () => (window.innerWidth <= 900 ? 2 : 4);

function reconcile() {
  scheduled = false;
  const vis = [...visible].sort((a, b) => {
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    return ra.top - rb.top || ra.left - rb.left;
  });
  const want = new Set(paused || document.hidden ? [] : vis.slice(0, limit()));
  cards.forEach((api, el) => (want.has(el) ? api.play() : api.stop()));
}
const schedule = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(reconcile); } };

function ensureObserver() {
  if (io) return;
  io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    schedule();
  }, { threshold: 0.6 });
  document.addEventListener('visibilitychange', schedule);
  window.addEventListener('scroll', schedule, { passive: true });
}

export function registerPreview(el, api) {
  ensureObserver();
  cards.set(el, api);
  io.observe(el);
  return () => { cards.delete(el); visible.delete(el); io.unobserve(el); api.stop(); };
}
export function setPreviewsPaused(p) { paused = p; schedule(); }
