import type { Metadata } from 'next';
import Image from 'next/image';
import runner from '@/images/runner.jpg';
import { Close, PageHead } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Our story',
  description: 'Fourteen attempts at a running habit in three years, and the app that came out of quitting.',
  alternates: { canonical: '/our-story' },
};

export default function OurStory() {
  return (
    <>
      <PageHead title={['14 attempts.', '3 years.', 'Zero habits.']} />
      <section className="wrap" style={{ paddingTop: 72 }}>
        <div className="frame" style={{ aspectRatio: '1690 / 1003' }} data-reveal="">
          <Image className="cover" src={runner} alt="Runner mid-stride on a track, lit from behind against black" sizes="92vw" placeholder="blur" />
        </div>
      </section>
      <section className="sec two top">
        <h2 className="h2" data-reveal="">It always ended on Day 7</h2>
        <div className="stack" data-reveal="">
          <p className="lede">I tried building a running habit 14 times in 3 years. Same story every time.</p>
          <p className="soft measure">Day 1 felt like a new life. Day 6 felt like a chore. On Day 7 I stopped, because stopping cost me nothing.</p>
          <p className="soft measure">No one was watching. Nothing was waiting at the finish line. The app logged a missed streak and moved on.</p>
          <p className="soft measure">So I built the thing that was missing: a way for finishing to mean something, paid for by brands who want people who show up.</p>
          <p className="small">Founder, Pactive</p>
        </div>
      </section>
      <section className="sec two top">
        <h2 className="h2" data-reveal="">What we hold to</h2>
        <ul className="rows" data-reveal="">
          {['You never pay for a reward.', 'No penalty fees and no shame emails.', 'Your photos and location are never sold or used for ads.', 'Nobody is added as a partner without saying yes.'].map((x) => <li key={x} className="h3" style={{ padding: '22px 0' }}>{x}</li>)}
        </ul>
      </section>
      <Close title={['Make this', 'the last Day 1.']} />
    </>
  );
}
