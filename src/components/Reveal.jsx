'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Adds .visible to .fade-up elements as they scroll into view (re-runs on every route change).
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll('.fade-up:not(.visible)');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    const id = requestAnimationFrame(() => els.forEach((e) => io.observe(e)));
    return () => { cancelAnimationFrame(id); io.disconnect(); };
  }, [path]);
  return null;
}
