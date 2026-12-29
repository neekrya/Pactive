'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

// closes: the day this person's spot closed; 0 means they finish
const PEOPLE = [
  { name: 'Ananya', closes: 0, missed: [] as number[] },
  { name: 'Rahul', closes: 8, missed: [5, 7, 8] },
  { name: 'Dev', closes: 0, missed: [] as number[] },
  { name: 'Meera', closes: 5, missed: [3, 4, 5] },
  { name: 'Priya', closes: 0, missed: [] as number[] },
  { name: 'Arjun', closes: 12, missed: [9, 11, 12] },
];
const DAYS = 15;
const STOPPED = 'M2 -15a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M0 -6L-1 6M0 -6L5 4M-1 6L-5 19M-1 6L4 19';
const FINISHED = 'M-3 -14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M0 -4L0 6M0 -4L-10 -7L-13 -18M0 -4L10 -7L13 -18M0 6L-6 19M0 6L6 19';

const pt = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** A running figure at one moment of its stride, facing right around 0,0. */
function stride(ph: number) {
  const limb = (x: number, y: number, a: number, b: number, len: number) => {
    const mx = x + len * Math.sin(a);
    const my = y + len * Math.cos(a);
    return `M${pt(x, y)}L${pt(mx, my)}L${pt(mx + len * Math.sin(b), my + len * Math.cos(b))}`;
  };
  const leg = (p: number) => {
    const a = 0.2 + 0.75 * Math.sin(p);
    return limb(-2, 4, a, a - 0.3 - 1.1 * Math.max(0, Math.cos(p)), 8);
  };
  const arm = (p: number) => {
    const a = -0.1 + 0.8 * Math.sin(p);
    return limb(3, -8, a, a + 1.4, 6.5);
  };
  return `M3 -17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M3 -8L-2 4${leg(ph)}${leg(ph + Math.PI)}${arm(ph + Math.PI)}${arm(ph)}`;
}

function runner(p: (typeof PEOPLE)[number], i: number, pos: number, day: number) {
  const closed = p.closes > 0 && day >= p.closes;
  const done = !p.closes && day === DAYS;
  // lane: 580 straight, a half-circle bend of radius r, 580 back to the line
  const r = 250 - i * 40;
  const bend = Math.PI * r;
  const total = 1160 + bend;
  const last = closed ? p.closes : pos;
  const dash: number[] = [];
  let on = true;
  let run = 0;
  for (let d = 1; d <= Math.ceil(last); d++) {
    const hit = !p.missed.includes(d);
    if (hit !== on) {
      dash.push(run);
      run = 0;
      on = hit;
    }
    run += (Math.min(1, last - d + 1) * total) / DAYS;
  }
  if (on) dash.push(run);
  dash.push(total * 2);
  const gone = (last / DAYS) * total;
  let x = 160 + gone;
  let y = 280 + r;
  if (gone > 580 + bend) {
    x = 740 - (gone - 580 - bend);
    y = 280 - r;
  } else if (gone > 580) {
    const a = (gone - 580) / r;
    x = 740 + r * Math.sin(a);
    y = 280 + r * Math.cos(a);
  }
  return {
    name: p.name,
    r,
    closed,
    done,
    dash: dash.map((d) => d.toFixed(1)).join(' '),
    at: `translate(${x.toFixed(1)} ${y.toFixed(1)})${y < 280 ? ' scale(-1 1)' : ''}`,
    pose: closed ? STOPPED : done ? FINISHED : stride(pos * 15 + i * 1.1),
    tag: done ? 'You pay' : closed ? `Out day ${p.closes}` : '',
    status: done ? 'Finished. You pay.' : closed ? `Out on Day ${p.closes}. No charge.` : 'In progress',
  };
}

export function Track() {
  const [pos, setPos] = useState(DAYS);
  const [playing, setPlaying] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const live = useRef({ pos: DAYS, on: false, seen: false, hold: 0, prev: 0, raf: 0, stoppedByUser: false });

  const tick = useCallback((now: number) => {
    const s = live.current;
    if (!s.on || !s.seen) {
      s.raf = 0;
      return;
    }
    s.raf = requestAnimationFrame(tick);
    const dt = now - s.prev;
    if (dt < 30) return;
    s.prev = now;
    const step = Math.min(dt, 100);
    if (s.hold > 0) {
      s.hold -= step;
      if (s.hold > 0) return;
      s.pos = 0;
    } else {
      s.pos = Math.min(DAYS, s.pos + step / 930);
      if (s.pos >= DAYS) s.hold = 4500;
    }
    setPos(s.pos);
  }, []);

  const kick = useCallback(() => {
    const s = live.current;
    if (!s.on || !s.seen || s.raf) return;
    s.prev = performance.now();
    s.raf = requestAnimationFrame(tick);
  }, [tick]);

  const play = useCallback(() => {
    const s = live.current;
    if (s.pos >= DAYS) s.pos = 0;
    s.hold = 0;
    s.on = true;
    setPlaying(true);
    setPos(s.pos);
    kick();
  }, [kick]);

  const pause = useCallback(() => {
    live.current.on = false;
    setPlaying(false);
  }, []);

  useEffect(() => {
    const s = live.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const io = new IntersectionObserver(
      ([e]) => {
        const first = !s.seen && e.isIntersecting && !s.on && !s.stoppedByUser && !still.matches;
        s.seen = e.isIntersecting;
        if (first) play();
        else kick();
      },
      { threshold: 0.25 },
    );
    if (box.current) io.observe(box.current);
    const onMotion = () => still.matches && pause();
    still.addEventListener('change', onMotion);
    return () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      s.on = false;
      io.disconnect();
      still.removeEventListener('change', onMotion);
    };
  }, [kick, pause, play]);

  const day = Math.max(1, Math.floor(pos));
  const people = PEOPLE.map((p, i) => runner(p, i, pos, day));
  const paid = people.filter((p) => p.done).length;
  const left = DAYS - day;
  const lane = (r: number) => `M160 ${280 + r}H740A${r} ${r} 0 0 0 740 ${280 - r}H160`;
  const label = `Six-lane track on day ${day}. ${people.map((p) => `${p.name}: ${p.status}`).join(' ')}`;

  return (
    <div className="track" ref={box}>
      <div className="stats" aria-live={playing ? 'off' : 'polite'}>
        <div><b>6</b>Joined</div>
        <div><b>{people.filter((p) => p.closed).length}</b>Dropped out. No charge.</div>
        <div className={paid ? 'paid' : undefined}><b>{paid}</b>Finished. You pay.</div>
      </div>
      <div className="ctl">
        <label htmlFor="day">Day {day} of {DAYS}</label>
        <input
          id="day"
          type="range"
          min={1}
          max={DAYS}
          value={day}
          onChange={(e) => {
            const s = live.current;
            s.stoppedByUser = true;
            pause();
            s.pos = Number(e.target.value);
            setPos(s.pos);
          }}
        />
        <button type="button" onClick={() => { live.current.stoppedByUser = playing; if (playing) pause(); else play(); }}>
          {playing ? 'Pause' : pos >= DAYS ? 'Run again' : 'Run'}
        </button>
      </div>
      <div className="field">
        <svg viewBox="0 0 1000 560" fill="none" role="img" aria-label={label}>
          {people.map((p) => <path key={p.name} d={lane(p.r)} strokeWidth="20" style={{ stroke: 'var(--line)' }} />)}
          {people.map((p) => (
            <path key={p.name} d={lane(p.r)} strokeWidth="20" strokeDasharray={p.dash} style={{ stroke: p.closed ? 'var(--edge)' : 'var(--ink)' }} />
          ))}
          <path d="M160 312V548" strokeWidth="3" style={{ stroke: 'var(--ink)' }} />
          <path d="M185 10V250M195 10V250" strokeWidth="10" style={{ stroke: 'var(--bg)' }} />
          <path d="M185 10V250" strokeWidth="10" strokeDasharray="10 10" style={{ stroke: 'var(--ink)' }} />
          <path d="M195 20V250" strokeWidth="10" strokeDasharray="10 10" style={{ stroke: 'var(--ink)' }} />
          {people.map((p) => (
            <g key={p.name} transform={p.at} strokeLinecap="round" strokeLinejoin="round">
              <path d={p.pose} strokeWidth="12" style={{ stroke: 'var(--bg)' }} />
              <path d={p.pose} strokeWidth="5" style={{ stroke: p.closed ? 'var(--soft)' : 'var(--ink)' }} />
            </g>
          ))}
          <g fontSize="17" aria-hidden="true">
            {/* too small to read on a phone: the list below takes over there */}
            {people.map((p) => (
              <g key={p.name} className="names">
                <text x="0" y={286 + p.r} style={{ fill: p.closed ? 'var(--soft)' : 'var(--ink)' }}>{p.name}</text>
                <text x="0" y={286 - p.r} style={{ fill: p.done ? 'var(--ink)' : 'var(--soft)' }}>{p.tag}</text>
              </g>
            ))}
            <text x="160" y="294" fontSize="42" letterSpacing="-1.2" style={{ fill: 'var(--ink)' }}>
              {left === 0 ? 'Pact complete' : left === 1 ? '1 day to go' : `${left} days to go`}
            </text>
          </g>
        </svg>
      </div>
      <ul className="lanes" aria-hidden="true">
        {[...people].reverse().map((p) => <li key={p.name} className={p.closed ? 'soft' : undefined}><span>{p.name}</span><span>{p.status}</span></li>)}
      </ul>
      <div className="key"><span>Solid: checked in. Gap: missed.</span><span>Example pact, not a forecast.</span></div>
    </div>
  );
}
