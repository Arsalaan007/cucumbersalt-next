'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { srcSet, blurBg } from '@/lib/img';

import { BP } from '@/lib/bp';
const base = `${BP}/home`;
export default function Hero({ poster }) {
  const vref = useRef(null);
  const [playing, setPlaying] = useState(false);

  // The poster paints immediately. The video is only fetched AFTER the page has loaded and the browser is idle,
  // and never on Data Saver / 2G / reduced-motion. It pauses whenever the hero is off-screen.
  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    const c = navigator.connection;
    const slow = c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (slow || reduce) return;

    let cancelled = false, started = false, io;
    const start = () => {
      if (cancelled || started) return;
      started = true;
      const small = window.innerWidth <= 900 || (c && c.effectiveType === '3g');
      v.src = `${BP}/videos/${small ? 'hero-480' : 'hero-720'}.mp4`;
      v.play().catch(() => {});
      io = new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: 0.05 });
      io.observe(v);
    };
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 600));
    const go = () => idle(start);
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
    return () => { cancelled = true; window.removeEventListener('load', go); io && io.disconnect(); };
  }, []);

  return (
    <section className="hero" style={blurBg(poster)}>
      <img
        className="hero-poster"
        src={`${base}/hero-poster-1280.webp`}
        srcSet={srcSet(base, { id: 'hero-poster', widths: poster.widths })}
        sizes="100vw"
        width={poster.w}
        height={poster.h}
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <video ref={vref} className={playing ? 'on' : ''} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={() => setPlaying(true)} />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-eyebrow">Production House · Mumbai</p>
        <h1 className="hero-title">We Make<br /><em>Things</em> Move.</h1>
        <div className="hero-btns">
          <Link className="btn-primary" href="/print/">View Work</Link>
          <Link className="btn-ghost" href="/connect/">Connect</Link>
        </div>
      </div>
      <div className="scroll-hint" aria-hidden="true"><div className="scroll-line" /><p className="scroll-label">Scroll</p></div>
    </section>
  );
}
