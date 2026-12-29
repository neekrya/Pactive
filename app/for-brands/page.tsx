import type { Metadata } from 'next';
import Image from 'next/image';
import track from '@/images/track.jpg';
import five from '@/images/five.jpg';
import { Track } from '@/components/Track';
import { Arrow, Close, Lines } from '@/components/ui';
import { BRANDS_MAILTO } from '@/lib/site';

export const metadata: Metadata = {
  title: 'For brands: pay for commitment, not attention',
  description: 'Sponsor a habit challenge and pay only per verified completion. Daily GPS or photo proof, 7 to 30 days.',
  alternates: { canonical: '/for-brands' },
};

const VERSUS = [
  ["You're billed for", 'Clicks and impressions', 'A finished streak'],
  ['They have to', 'Scroll past it', 'Show up every day'],
  ['Your proof', 'An ad dashboard', 'GPS or a photo, daily'],
  ['Your voucher goes to', 'Anyone who taps', 'Finishers only'],
];
const HOW = [
  ['Pick the habit', 'One your customer already wants: moving, sleeping, spending less.'],
  ['Fund the reward', 'A product, voucher or membership. Pacts run 7 to 30 days.'],
  ['See the result', 'You get totals for completions and redemptions. Never photos or location history.'],
];

export default function ForBrands() {
  return (
    <>
      <section className="hero">
        <div className="pic">
          <Image className="cover" src={track} alt="Dozens of people running and walking laps on a curved track at night" fill preload sizes="100vw" placeholder="blur" style={{ objectPosition: '40% 50%' }} />
        </div>
        <div className="body" style={{ paddingBottom: 32 }}>
          <h1 className="d1"><Lines lines={['Pay for commitment,', 'not attention.']} /></h1>
          <p className="lede late">Sponsor a habit challenge. Pay only when someone finishes it.</p>
          <div className="acts late">
            <a className="btn" href={BRANDS_MAILTO}>Partner With Pactive <Arrow /></a>
            <a className="btn ghost" href="#billing">See When You Pay</a>
          </div>
        </div>
      </section>

      <section className="sec" id="billing">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px 64px', marginBottom: 48 }}>
          <h2 className="h2">Six people join.<br />You pay for the finishers.</h2>
          <p className="soft" style={{ maxWidth: '38ch' }}>Six lanes, 15 days. Every solid stretch is a check-in proven by GPS or photo. Drag to see who reaches the line.</p>
        </div>
        <Track />
      </section>

      <section className="sec">
        <h2 className="h2" style={{ marginBottom: 48 }}>An ad gets a glance.<br />A pact gets up to 30 days.</h2>
        <table className="table versus" data-reveal="">
          <thead><tr><th><span className="sr">Compared on</span></th><th scope="col">Paying for attention</th><th scope="col">Paying for commitment</th></tr></thead>
          <tbody>{VERSUS.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table>
      </section>

      <section className="sec two">
        <div className="frame" style={{ aspectRatio: '4 / 5' }} data-reveal="">
          <Image className="cover" src={five} alt="Two women in workout clothes sitting on a court, sharing a high five" sizes="(max-width: 800px) 92vw, 44vw" placeholder="blur" />
        </div>
        <div className="stack" data-reveal="">
          <h2 className="h2">How to sponsor a pact</h2>
          <ol className="rows">
            {HOW.map(([t, d], i) => (
              <li key={t} style={{ display: 'flex', gap: 28, padding: '26px 0' }}>
                <span className="small soft" style={{ width: 24, paddingTop: 5 }}>0{i + 1}</span>
                <div><h3 className="h3" style={{ marginBottom: 6 }}>{t}</h3><p className="soft" style={{ maxWidth: '38ch' }}>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Close title={['Sponsor one of', 'the first pacts.']} text="We're in early access. The first group will be small and hands-on." href={BRANDS_MAILTO} cta="Partner With Pactive" />
    </>
  );
}
