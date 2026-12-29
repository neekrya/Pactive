import { NextResponse } from 'next/server';
import { PACTS } from '@/lib/site';

const text = (x: unknown, max: number) => (typeof x === 'string' ? x.trim().slice(0, max) : '');

export async function POST(req: Request) {
  const hook = process.env.EARLY_ACCESS_WEBHOOK_URL;
  // the page falls back to the visitor's mail app when this is not set up
  if (!hook) return NextResponse.json({ error: 'not_configured' }, { status: 503 });

  const raw = await req.text();
  if (raw.length > 4000) return NextResponse.json({ error: 'too_large' }, { status: 413 });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== 'object') throw 0;
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  }
  if (text(body.company, 100)) return NextResponse.json({ ok: true }); // a bot filled the hidden field

  const email = text(body.email, 254);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return NextResponse.json({ error: 'bad_email' }, { status: 400 });
  const pact = text(body.pact, 60);
  try {
    const res = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, pact: PACTS.some((p) => p.slug === pact) ? pact : '', city: text(body.city, 80), at: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook answered ${res.status}`);
  } catch (e) {
    console.error('early access sign-up not delivered:', e instanceof Error ? e.message : 'unknown');
    return NextResponse.json({ error: 'not_delivered' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
