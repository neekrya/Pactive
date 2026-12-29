import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow, Close, PactCards, Ticks } from '@/components/ui';
import { PACTS } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PACTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PACTS.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.name}, a ${p.days}-day pact`, description: `${p.line} ${p.days} days. Proof: ${p.proof.toLowerCase()}.`, alternates: { canonical: `/pacts/${slug}` } };
}

export default async function PactPage({ params }: Props) {
  const { slug } = await params;
  const p = PACTS.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <section className="page-head two" style={{ display: 'grid' }}>
        <div className="stack">
          <Link className="link sm" href="/pacts">All pacts</Link>
          <h1 className="d1" style={{ fontSize: 'clamp(40px,5.4vw,84px)' }}>{p.name}</h1>
          <p className="lede soft">{p.line}</p>
          <Ticks days={p.days} full />
          <table className="table">
            <tbody>
              <tr><th scope="row">Length</th><td>{p.days} days</td></tr>
              <tr><th scope="row">Proof</th><td>{p.proof}</td></tr>
              <tr><th scope="row">Reward</th><td>{p.reward}</td></tr>
            </tbody>
          </table>
          <Link className="btn" href={`/early-access?pact=${p.slug}`}>Save My Spot <Arrow /></Link>
          <p className="small soft">Example reward. The final one is shown before you commit.</p>
        </div>
        <div className="frame" style={{ aspectRatio: '4 / 5' }}>
          <Image className="cover" src={p.image} alt={p.alt} preload sizes="(max-width: 800px) 92vw, 44vw" placeholder="blur" />
        </div>
      </section>
      <section className="sec two top">
        <div data-reveal="">
          <h2 className="h2" style={{ marginBottom: 28 }}>What counts</h2>
          <ul className="rows">{p.counts.map((c) => <li key={c} style={{ padding: '18px 0' }}>{c}</li>)}</ul>
        </div>
        <div data-reveal="">
          <h2 className="h2" style={{ marginBottom: 28 }}>What doesn&apos;t</h2>
          <ul className="rows soft">{p.misses.map((c) => <li key={c} style={{ padding: '18px 0' }}>{c}</li>)}</ul>
        </div>
      </section>
      <section className="sec">
        <h2 className="h2" style={{ marginBottom: 48 }}>Other pacts</h2>
        <PactCards items={PACTS.filter((x) => x.slug !== p.slug)} />
      </section>
      <Close title={[`${p.days} days.`, 'One finish line.']} href={`/early-access?pact=${p.slug}`} cta="Save My Spot" />
    </>
  );
}
