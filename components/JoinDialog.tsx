'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { JoinForm } from './JoinForm';

/**
 * The early access popup. Any plain click on a link to /early-access opens it.
 * New-tab clicks, direct visits and visitors without JavaScript get the page.
 */
export function JoinDialog() {
  const path = usePathname();
  const box = useRef<HTMLDialogElement>(null);
  const [ask, setAsk] = useState<{ n: number; pact: string } | null>(null);

  useEffect(() => {
    if (path === '/early-access') return;
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="/early-access"]');
      if (!link) return;
      e.preventDefault(); // next/link leaves a prevented click alone
      const pact = new URL(link.href).searchParams.get('pact') ?? '';
      setAsk((a) => ({ n: (a?.n ?? 0) + 1, pact }));
      box.current?.showModal();
    };
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, [path]);

  useEffect(() => {
    box.current?.close();
    setAsk(null);
  }, [path]);

  return (
    <dialog ref={box} className="pop" aria-labelledby="pop-title" onClick={(e) => { if (e.target === e.currentTarget) box.current?.close(); }}>
      <div className="panel">
        <button className="x" type="button" aria-label="Close" onClick={() => box.current?.close()}>×</button>
        <h2 className="h2" id="pop-title">Get in line to finish</h2>
        <p className="soft">Be first in when pacts open. Free, no card.</p>
        {ask && <JoinForm key={ask.n} pact={ask.pact} />}
      </div>
    </dialog>
  );
}
