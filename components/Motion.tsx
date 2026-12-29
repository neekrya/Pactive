'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Marks [data-reveal] elements as they scroll into view. The CSS does the rest. */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('in');
          seen.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    document.querySelectorAll('[data-reveal]:not(.in)').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [path]);
  return null;
}
