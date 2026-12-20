'use client';
import { useEffect, useRef } from 'react';

// Custom cursor — only for devices with a real mouse; nothing is mounted/animated on touch.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = 0, y = 0, rx = 0, ry = 0, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; if (dot.current) { dot.current.style.left = x + 'px'; dot.current.style.top = y + 'px'; } };
    const loop = () => {
      rx += (x - rx) * 0.14; ry += (y - ry) * 0.14;
      if (ring.current) { ring.current.style.left = rx + 'px'; ring.current.style.top = ry + 'px'; }
      raf = requestAnimationFrame(loop);
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(loop); };
    document.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(loop);
    return () => { document.removeEventListener('mousemove', move); document.removeEventListener('visibilitychange', onVis); cancelAnimationFrame(raf); };
  }, []);
  return (<><div className="cursor-dot" ref={dot} aria-hidden="true" /><div className="cursor-ring" ref={ring} aria-hidden="true" /></>);
}
