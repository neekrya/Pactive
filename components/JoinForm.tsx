'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { HELLO, PACTS } from '@/lib/site';

type State = 'idle' | 'busy' | 'saved' | 'mail';

export function JoinForm({ pact: chosen = '' }: { pact?: string }) {
  const [state, setState] = useState<State>('idle');
  const [error, setError] = useState('');
  const [pact, setPact] = useState(chosen);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('pact');
    if (wanted && PACTS.some((p) => p.slug === wanted)) setPact(wanted);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
      setError("That email doesn't look right. Check it once more?");
      return;
    }
    setError('');
    setState('busy');
    let saved = false;
    try {
      const res = await fetch('/api/early-access', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      saved = res.ok;
    } catch {}
    if (saved) return setState('saved');
    // no list connected yet: hand over to the visitor's own mail app
    const name = PACTS.find((p) => p.slug === data.pact)?.name ?? 'Any';
    const body = `Please add me to the Pactive early access list.\n\nEmail: ${data.email}\nFirst pact: ${name}\nCity: ${data.city || 'Not given'}\n`;
    window.location.href = `mailto:${HELLO}?subject=${encodeURIComponent('Pactive early access')}&body=${encodeURIComponent(body)}`;
    setState('mail');
  }

  if (state === 'saved' || state === 'mail') {
    return (
      <div className="stack" role="status">
        <h2 className="h2">{state === 'saved' ? "You're on the list." : 'One more step: press send.'}</h2>
        <p className="lede soft">
          {state === 'saved' ? (
            "We'll write to you when the first pacts open."
          ) : (
            <>Your mail app should have opened with the details filled in. If it didn&apos;t, write to <a className="link sm" href={`mailto:${HELLO}`}>{HELLO}</a>.</>
          )}
        </p>
      </div>
    );
  }
  return (
    <form className="form" onSubmit={submit} noValidate>
      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" required aria-invalid={!!error} aria-describedby={error ? 'email-error' : undefined} />
        {error && <p className="err" id="email-error" role="alert" style={{ marginTop: 10 }}>{error}</p>}
      </div>
      <div>
        <label htmlFor="pact">First pact (optional)</label>
        <select id="pact" name="pact" value={pact} onChange={(e) => setPact(e.target.value)}>
          <option value="">Not sure yet</option>
          {PACTS.map((p) => <option key={p.slug} value={p.slug}>{p.name}, {p.days} days</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="city">City (optional)</label>
        <input id="city" name="city" type="text" autoComplete="address-level2" maxLength={80} />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Leave this empty</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn" type="submit" disabled={state === 'busy'}>
        {state === 'busy' ? 'One moment' : 'Get Early Access'} <span className="arr" aria-hidden="true">→</span>
      </button>
      <p className="small soft">18+. By joining you agree to be contacted about early access. See our <a href="/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</a> and <a href="/terms" style={{ textDecoration: 'underline' }}>Terms</a>.</p>
    </form>
  );
}
