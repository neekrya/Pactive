'use client';

import { useEffect, useRef, useState } from 'react';

const HOLD = 900;
const SAY = [
  'Hold the button to check in for Day 1.',
  'Day 1 done. Easy so far.',
  'Day 2 done.',
  'Day 3 done. The novelty is wearing off.',
  'Day 4 done.',
  'Day 5 done.',
  'Day 6 done. This is where it starts to feel like a chore.',
  'Day 7 done. You finished. On a real pact, this is where the reward unlocks.',
];

/** A toy seven-day pact: press and hold to check in. Nothing is stored or sent. */
export function CheckIn() {
  const [days, setDays] = useState(0);
  const [down, setDown] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const done = days === 7;

  const stop = () => {
    clearTimeout(timer.current);
    setDown(false);
  };
  const start = () => {
    if (down || done) return;
    setDown(true);
    timer.current = setTimeout(() => {
      setDown(false);
      setDays((d) => Math.min(7, d + 1));
    }, HOLD);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div className="demo">
      <ol className="streak" aria-label={`${days} of 7 days checked in`}>
        {[1, 2, 3, 4, 5, 6, 7].map((d) => <li key={d} className={d <= days ? 'on' : undefined}>{d}</li>)}
      </ol>
      <p aria-live="polite" style={{ minHeight: '3.2em' }}>{SAY[days]}</p>
      {done ? (
        <button key="again" className="btn" type="button" style={{ justifyContent: 'center', minHeight: 72 }} onClick={() => setDays(0)}>Start again</button>
      ) : (
        <button
          key="hold" // a separate element, so letting go on Day 7 does not press "Start again"
          className={down ? 'hold down' : 'hold'}
          type="button"
          onPointerDown={(e) => { if (e.button === 0) start(); }}
          onPointerUp={stop}
          onPointerLeave={stop}
          onPointerCancel={stop}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(); } }}
          onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); stop(); } }}
          onBlur={stop}
          // screen readers send a click with no pointer behind it: count that as a full hold
          onClick={(e) => { const p = e.nativeEvent as PointerEvent; if (e.detail === 0 && !p.pointerType) setDays((d) => Math.min(7, d + 1)); }}
        >
          <span className="fill" />
          <span className="txt">{down ? 'Keep holding' : `Hold to check in, Day ${days + 1}`}</span>
        </button>
      )}
    </div>
  );
}
