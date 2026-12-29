import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import dawn from '@/images/dawn.jpg';
import quit from '@/images/quit.jpg';
import { Feed } from '@/components/Feed';
import { Arrow, Close, Faq, Lines, PactCards, Steps } from '@/components/ui';
import { FAQS } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="pic">
          <Image className="cover" src={dawn} alt="Runner passing a bare tree, outlined by a low golden sun" fill preload sizes="100vw" placeholder="blur" style={{ objectPosition: '72% 50%' }} />
        </div>
        <div className="body">
          <h1 className="d1"><Lines lines={['Where consistency', 'gets rewarded']} /></h1>
          <p className="lede late">Pick a habit. Check in daily. Finish the streak and a brand sends you a real reward.</p>
          <div className="acts late">
            <Link className="btn" href="/early-access">Get Early Access <Arrow /></Link>
            <Link className="btn ghost" href="/how-it-works">See How It Works</Link>
          </div>
          <div className="bar late"><span>Free To Join</span><span>GPS + Photo Check-ins</span><span>Real Brand Rewards</span><span>No Subscriptions, Ever</span></div>
        </div>
      </section>

      <section className="sec two">
        <div className="stack" data-reveal="">
          <h2 className="h2">You lacked a reason to show up on Day 7</h2>
          <p className="soft measure">Not discipline. Quitting just costs nothing: no one sees, and nothing is lost.</p>
          <ol className="rows">
            <li className="day-row"><span>Day 1</span>This is it. New chapter.</li>
            <li className="day-row"><span>Day 3</span>Still going. Barely.</li>
            <li className="day-row"><span>Day 7</span>&ldquo;I&apos;ll restart Monday.&rdquo;</li>
          </ol>
          <Link className="link sm" href="/why-it-works">Why it works <Arrow /></Link>
        </div>
        <div className="frame" style={{ aspectRatio: '1' }} data-reveal="">
          <Image className="cover" src={quit} alt="Man in gym clothes sitting head down on a locker room bench" sizes="(max-width: 800px) 92vw, 44vw" placeholder="blur" />
        </div>
      </section>

      <section className="sec">
        <h2 className="h2">Four steps,<br />one finish line</h2>
        <Steps />
      </section>

      <section className="sec">
        <h2 className="h2" style={{ marginBottom: 48 }}>These pacts open first</h2>
        <PactCards />
      </section>

      <section className="sec two">
        <div className="stack" data-reveal="">
          <h2 className="h2">Your partner knows before you make excuses</h2>
          <p className="soft measure">Invite someone to run a pact with you. Miss a check-in and they see the gap. Prefer to go solo? You can.</p>
        </div>
        <div data-reveal=""><Feed /></div>
      </section>

      <section className="sec two">
        <div className="stack" data-reveal="">
          <h2 className="h2">Brands pay only for people who finish</h2>
          <p className="soft measure">Not clicks. Not impressions. The reward goes to people who did the habit.</p>
          <Link className="link" href="/for-brands">For Brands <Arrow /></Link>
        </div>
        <table className="table" data-reveal="">
          <tbody>
            <tr><th scope="row">You pay</th><td>Per verified completion</td></tr>
            <tr><th scope="row">Proof</th><td>GPS or photo, daily</td></tr>
            <tr><th scope="row">Pact length</th><td>7 to 30 days</td></tr>
          </tbody>
        </table>
      </section>

      <section className="sec two top">
        <div className="stack">
          <h2 className="h2">Honest Answers</h2>
          <Link className="link sm" href="/faq">All questions <Arrow /></Link>
        </div>
        <Faq items={FAQS.filter((f) => f.home)} openFirst />
      </section>

      <Close title={['Done starting over?', 'Start finishing.']} />
    </>
  );
}
