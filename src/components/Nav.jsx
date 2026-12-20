'use client';
import { BP } from '@/lib/bp';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/print/', label: 'Print' },
  { href: '/videos/', label: 'Videos' },
  { href: '/connect/', label: 'Connect' },
];

export default function Nav() {
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const isActive = (href) => (href === '/' ? path === '/' : path.startsWith(href));

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <nav className="nav" aria-label="Main">
        <Link href="/" className="nav-logo" aria-label="CucumberSalt — home">
          <img src={`${BP}/brand/logo.webp`} alt="CucumberSalt" width="240" height="103" className="nav-logo-icon" />
        </Link>
        <div className="nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? 'active' : ''} aria-current={isActive(l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </div>
        <button className={`nav-hamburger${open ? ' active' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
          <span /><span /><span />
        </button>
      </nav>
      <div className={`mobile-menu-overlay${open ? ' open' : ''}`} aria-hidden={!open}>
        {links.map((l, i) => (
          <Link key={l.href} href={l.href} className={`mobile-menu-link${isActive(l.href) ? ' active' : ''}`} tabIndex={open ? 0 : -1}>
            <span className="mobile-menu-num">0{i + 1}</span>{l.label}
          </Link>
        ))}
      </div>
    </>
  );
}
