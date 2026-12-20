'use client';
import { useCallback, useEffect, useRef } from 'react';
import { srcSet, pick } from '@/lib/img';

export default function Lightbox({ items, base, index, onIndex, onClose }) {
  const touch = useRef(null);
  const n = items.length;
  const item = items[index];
  const nav = useCallback((d) => onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') nav(-1);
      if (e.key === 'ArrowRight') nav(1);
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [nav, onClose]);

  // warm the neighbours so next/prev feels instant
  useEffect(() => {
    [1, -1].forEach((d) => {
      const nb = items[(index + d + n) % n];
      const im = new Image();
      im.sizes = '100vw';
      im.srcset = srcSet(base, nb);
      im.src = pick(base, nb, 800);
    });
  }, [index, items, n, base]);

  return (
    <div
      className="lb-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(dx) > 50) nav(dx < 0 ? 1 : -1);
      }}
    >
      <button className="lb-close" onClick={onClose} aria-label="Close" autoFocus>✕</button>
      <button className="lb-prev" onClick={() => nav(-1)} aria-label="Previous">‹</button>
      <img
        key={item.id}
        className="lb-img"
        src={pick(base, item, 1200)}
        srcSet={srcSet(base, item)}
        sizes="100vw"
        alt={item.title || `${item.cat} — CucumberSalt`}
        width={item.w}
        height={item.h}
      />
      <button className="lb-next" onClick={() => nav(1)} aria-label="Next">›</button>
      <div className="lb-caption">{item.cat}  —  {index + 1} / {n}</div>
    </div>
  );
}
