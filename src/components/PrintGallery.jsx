'use client';
import { useState } from 'react';
import Lightbox from './Lightbox';
import { srcSet, pick, blurBg } from '@/lib/img';

import { BP } from '@/lib/bp';
const base = `${BP}/print`;
export default function PrintGallery({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="portfolio-grid">
        {items.map((it, i) => (
          <button
            key={it.id}
            className="port-cell"
            style={{ ...blurBg(it), aspectRatio: `${it.w} / ${it.h}` }}
            onClick={() => setOpen(i)}
            aria-label={`Open ${it.cat} image ${i + 1}`}
          >
            <img
              className="port-img"
              src={pick(base, it, 400)}
              srcSet={srcSet(base, it)}
              sizes="(max-width:900px) 50vw, (max-width:1320px) 25vw, 330px"
              width={it.w}
              height={it.h}
              alt={`${it.cat} — CucumberSalt print work`}
              loading="lazy"
              decoding="async"
            />
            <span className="port-overlay"><span className="port-label">{it.cat}</span></span>
          </button>
        ))}
      </div>
      {open !== null && <Lightbox items={items} base={base} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
