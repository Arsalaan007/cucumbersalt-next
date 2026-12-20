'use client';
import { useState } from 'react';
import Lightbox from './Lightbox';
import { srcSet, pick, blurBg } from '@/lib/img';

import { BP } from '@/lib/bp';
const base = `${BP}/home`;
export default function WorkList({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="work-full-grid">
        {items.map((it, i) => (
          <button key={it.id} className="work-full-item fade-up" style={{ ...blurBg(it), aspectRatio: `${it.w} / ${it.h}` }} onClick={() => setOpen(i)}>
            <img
              src={pick(base, it, 1280)}
              srcSet={srcSet(base, it)}
              sizes="(max-width:1320px) 100vw, 1240px"
              width={it.w}
              height={it.h}
              alt={it.title}
              loading="lazy"
              decoding="async"
            />
            <span className="work-full-caption">
              <span>
                <span className="work-full-title" style={{ display: 'block' }}>{it.title}</span>
                <span className="work-cat" style={{ display: 'block' }}>{it.cat}</span>
              </span>
            </span>
          </button>
        ))}
      </div>
      {open !== null && <Lightbox items={items} base={base} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
