'use client';

import { useEffect, useRef, useState } from 'react';

const POOL = [
  ['R', 'Rahul missed today. Day 6 of 15.'],
  ['A', 'Ananya checked in. Day 14 of 21.'],
  ['D', 'Dev finished. Reward unlocked.'],
  ['P', 'Priya checked in. Day 19 of 21.'],
  ['M', 'Meera is two days behind you.'],
];

/** An example of the partner view. New rows drop in only while it is on screen. */
export function Feed() {
  const [n, setN] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: ReturnType<typeof setInterval> | undefined;
    let seen = false;
    const sync = () => {
      clearInterval(timer);
      if (seen && !still.matches) timer = setInterval(() => setN((x) => x + 1), 3400);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    });
    if (box.current) io.observe(box.current);
    still.addEventListener('change', sync);
    return () => {
      clearInterval(timer);
      io.disconnect();
      still.removeEventListener('change', sync);
    };
  }, []);

  const rows = [0, 1, 2].map((i) => {
    const key = n - i;
    const [who, text] = POOL[(((key % POOL.length) + POOL.length) % POOL.length)];
    return { key, who, text };
  });
  return (
    <div className="feed" ref={box}>
      <div className="bar"><span>Partner view, example</span><span>Both sides opted in</span></div>
      <ul>
        {rows.map((r) => (
          <li key={r.key} className={r.key === n && n > 0 ? 'new' : undefined}>
            <b aria-hidden="true">{r.who}</b>
            <span>{r.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
