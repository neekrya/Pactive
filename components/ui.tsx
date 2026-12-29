import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { PACTS, STEPS, type Pact } from '@/lib/site';

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

export function Arrow() {
  return <span className="arr" aria-hidden="true">→</span>;
}

/** A headline whose lines rise into place one after another. */
export function Lines({ lines }: { lines: string[] }) {
  return lines.map((l, i) => (
    <span className="mask" key={l}>
      <span style={v({ '--d': `${i * 110}ms` })}>{l}{i < lines.length - 1 ? ' ' : ''}</span>
    </span>
  ));
}

export function PageHead({ title, children }: { title: string[]; children?: ReactNode }) {
  return (
    <div className="page-head">
      <h1 className="d1"><Lines lines={title} /></h1>
      {children}
    </div>
  );
}

export function Steps() {
  return (
    <ol className="steps" data-reveal="">
      {STEPS.map((s, i) => (
        <li key={s.name} className={i === 3 ? 'step flip' : 'step'} style={v({ '--i': i })}>
          <span className="no">0{i + 1}</span>
          <h3>{s.name}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Ticks({ days, full }: { days: number; full?: boolean }) {
  return (
    <span className={full ? 'ticks full' : 'ticks'} aria-hidden="true">
      {Array.from({ length: days }, (_, i) => <i key={i} style={v({ '--i': i })} />)}
    </span>
  );
}

export function PactCards({ items = PACTS }: { items?: Pact[] }) {
  return (
    <ul className="cards">
      {items.map((p, i) => (
        <li key={p.slug} data-reveal="" style={v({ '--d': `${i * 90}ms` })}>
          <Link className="card" href={`/pacts/${p.slug}`}>
            <span className="frame">
              <Image className="cover" src={p.image} alt={p.alt} sizes="(max-width: 600px) 92vw, (max-width: 1100px) 46vw, 24vw" placeholder="blur" />
            </span>
            <span className="top">{p.name}<span className="small soft">{p.days} days</span></span>
            <Ticks days={p.days} />
            <span className="small soft">Earn: {p.reward.charAt(0).toLowerCase() + p.reward.slice(1)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items, openFirst }: { items: { q: string; a: string }[]; openFirst?: boolean }) {
  return (
    <div className="faq">
      {items.map((f, i) => (
        <details key={f.q} name="faq" open={openFirst && i === 0}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Close({ title, text, href = '/early-access', cta = 'Get Early Access' }: { title: string[]; text?: string; href?: string; cta?: string }) {
  const inner = <>{cta} <Arrow /></>;
  return (
    <section className="close flip">
      <h2 className="d1" data-reveal="">{title.map((t, i) => <span key={t}>{i > 0 && <br />}{t}</span>)}</h2>
      {text && <p className="lede soft" data-reveal="">{text}</p>}
      {href.startsWith('/') ? <Link className="btn" href={href}>{inner}</Link> : <a className="btn" href={href}>{inner}</a>}
    </section>
  );
}
