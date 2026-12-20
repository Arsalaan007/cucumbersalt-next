'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BP } from '@/lib/bp';
import { registerPreview, setPreviewsPaused } from '@/lib/previewManager';

function VideoCard({ film, canPreview, onOpen }) {
  const card = useRef(null);
  const vid = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!canPreview) return;
    const v = vid.current;
    return registerPreview(card.current, {
      play() {
        if (!v.src) v.src = `${BP}/videos/preview/${film.id}.mp4`;
        if (v.paused) v.play().catch(() => {});
      },
      stop() { if (!v.paused) v.pause(); },
    });
  }, [canPreview, film.id]);

  return (
    <button ref={card} className="vid-card" onClick={() => onOpen(film)} aria-label={`Play ${film.title}`}>
      <span className="vid-card-thumb" style={{ display: 'block' }}>
        <img className="vid-poster" src={`${BP}/videos/poster/${film.id}.webp`} width="800" height={Math.round((800 * film.h) / film.w)} alt="" loading="lazy" decoding="async" />
        {canPreview && <video ref={vid} className={`vid-preview${on ? ' on' : ''}`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={() => setOn(true)} />}
        <span className="vid-card-overlay" />
        <span className="vid-play-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#0a0a0a"><path d="M8 5v14l11-7z" /></svg>
        </span>
      </span>
      <span className="vid-card-info">
        <span className="vid-cat">{film.cat}</span>
        <span className="vid-title">{film.title}</span>
      </span>
    </button>
  );
}

function VideoModal({ film, quality, onClose }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div className="vid-modal" role="dialog" aria-modal="true" aria-label={film.title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button className="vid-close" onClick={onClose} aria-label="Close" autoFocus>✕</button>
      <video key={quality} src={`${BP}/videos/${quality}p/${film.id}.mp4`} poster={`${BP}/videos/poster/${film.id}.webp`} controls autoPlay playsInline preload="auto" />
    </div>
  );
}

export default function VideoGrid({ films, children }) {
  const [quality, setQuality] = useState('720');
  const [canPreview, setCanPreview] = useState(false);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const c = navigator.connection;
    const slow = c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanPreview(!slow && !reduce);
    let q = null;
    try { q = localStorage.getItem('cs-quality'); } catch {}
    setQuality(q || (slow || window.innerWidth <= 900 || (c && c.effectiveType === '3g') ? '480' : '720'));
  }, []);

  const changeQuality = (q) => { setQuality(q); try { localStorage.setItem('cs-quality', q); } catch {} };
  const close = useCallback(() => { setOpen(null); setPreviewsPaused(false); }, []);
  const openFilm = useCallback((f) => { setPreviewsPaused(true); setOpen(f); }, []);

  return (
    <>
      <div className="page-header">
      {children}
      <label className="quality-select-wrap" htmlFor="qualitySelect">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h10M4 18h6" /></svg>
        <span>Video quality</span>
        <select id="qualitySelect" value={quality} onChange={(e) => changeQuality(e.target.value)}>
          <option value="720">720p — HD</option>
          <option value="480">480p — Data Saver</option>
        </select>
      </label>
      </div>
      <div className="vid-section-title" style={{ borderTop: 'none', paddingTop: 0, marginTop: 0 }}>Films &amp; Campaigns</div>
      <div className={`videos-grid${canPreview ? '' : ' no-preview'}`}>
        {films.map((f) => <VideoCard key={f.id} film={f} canPreview={canPreview} onOpen={openFilm} />)}
      </div>
      {open && <VideoModal film={open} quality={quality} onClose={close} />}
    </>
  );
}
