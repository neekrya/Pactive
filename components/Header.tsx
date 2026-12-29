'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV } from '@/lib/site';
import { Logo } from './Logo';

const OVER_PHOTO = ['/', '/for-brands'];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [away, setAway] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 40);
      if (Math.abs(y - last) > 6) {
        setAway(y > last && y > 400);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      burger.current?.focus();
    };
    const wide = window.matchMedia('(min-width: 1081px)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      document.body.style.overflow = '';
    };
  }, [open]);

  const flipTheme = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('pactive-theme', next);
    } catch {}
  };

  const cls = ['head', OVER_PHOTO.includes(path) && !stuck && !open && 'over', stuck && !open && 'stuck', away && !open && 'away'];
  return (
    <>
      <header className={cls.filter(Boolean).join(' ')} onFocus={() => setAway(false)}>
        <Link className="home" href="/" aria-label="Pactive, home">
          <Logo className="mark" title="" />
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href || path.startsWith(n.href + '/') ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="tools">
          <button className="switch" type="button" onClick={flipTheme} aria-label="Switch between light and dark">
            <i />
          </button>
          <Link className="join" href="/early-access">
            Get Early Access
          </Link>
          <button ref={burger} className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            <span />
          </button>
        </div>
      </header>
      <nav id="menu" className={open ? 'menu open' : 'menu'} aria-label="Menu">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </Link>
        ))}
        <Link className="btn" href="/early-access" onClick={() => setOpen(false)}>
          Get Early Access <span className="arr" aria-hidden="true">→</span>
        </Link>
      </nav>
    </>
  );
}
