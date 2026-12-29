import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckIn } from '@/components/CheckIn';
import { Feed } from '@/components/Feed';
import { Arrow, Close, PageHead, Steps } from '@/components/ui';

export const metadata: Metadata = {
  title: 'How it works',
  description: 'Pick a pact, check in daily with GPS or a photo, finish the streak and earn a brand-funded reward. Try a check-in.',
  alternates: { canonical: '/how-it-works' },
};

export default function HowItWorks() {
  return (
    <>
      <PageHead title={['Show up daily.', 'Finish with a reward.']}>
        <p className="lede soft">A pact is a habit with a finish line, and something waiting on the other side.</p>
      </PageHead>
      <section className="sec">
        <h2 className="h2">Four steps,<br />one finish line</h2>
        <Steps />
      </section>
      <section className="sec two">
        <div className="stack" data-reveal="">
          <h2 className="h2">Try a check-in</h2>
          <p className="soft measure">This is roughly how small a day is. Hold the button and get to Day 7.</p>
        </div>
        <div data-reveal=""><CheckIn /></div>
      </section>
      <section className="sec two top">
        <h2 className="h2" data-reveal="">Two ways to prove it</h2>
        <div className="rows" data-reveal="">
          <div className="fact"><h3 className="h3">GPS</h3><p className="soft measure">For habits tied to a place, like a run or the gym. Used only at the moment you check in.</p></div>
          <div className="fact"><h3 className="h3">Photo</h3><p className="soft measure">For habits GPS can&apos;t see, like a home workout or a spending log. Used only to verify that check-in.</p></div>
          <div className="fact"><h3 className="h3">The clock</h3><p className="soft measure">The window closes at midnight. No extensions.</p></div>
        </div>
      </section>
      <section className="sec two">
        <div className="stack" data-reveal="">
          <h2 className="h2">Better with a witness</h2>
          <p className="soft measure">Nobody is added without agreeing. Once your partner accepts, you see each other&apos;s check-ins. Either of you can leave.</p>
          <Link className="link sm" href="/why-it-works">Why that helps <Arrow /></Link>
        </div>
        <div data-reveal=""><Feed /></div>
      </section>
      <Close title={['Pick your first pact.']} href="/pacts" cta="See The Pacts" />
    </>
  );
}
