import type { Metadata } from 'next';
import { Close, PageHead } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Why it works',
  description: 'What research says about habits, witnesses and stakes, and what Pactive has not proven yet.',
  alternates: { canonical: '/why-it-works' },
};

const SOURCES = [
  ['Lally and colleagues, UCL: how long a habit takes', 'https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit'],
  ["Strava's Quitter's Day, from 822 million activities", 'https://endurance.biz/2020/industry-news/january-19th-2020-dubbed-quitters-day-by-strava/'],
  ['Bryan, Karlan and Nelson, Yale: a review of commitment devices', 'https://elischolar.library.yale.edu/egcenter-discussion-paper-series/988'],
  ['Innovations for Poverty Action: when commitments fail', 'https://poverty-action.org/do-you-know-your-future-self'],
];

export default function WhyItWorks() {
  return (
    <>
      <PageHead title={['Willpower isn’t', 'the missing part.']}>
        <p className="lede soft">Most habits die because quitting is free. A pact changes the price.</p>
      </PageHead>
      <section className="sec two top">
        <div className="fact" data-reveal=""><b>66 days</b><p className="soft measure">The average time a daily habit took to feel automatic in a University College London study. The range was 18 to 254 days, so &ldquo;21 days&rdquo; is a myth.</p></div>
        <div className="fact" data-reveal=""><b>19 Jan</b><p className="soft measure">Quitter&apos;s Day: when Strava said people were most likely to drop their New Year fitness goals in 2020.</p></div>
      </section>
      <section className="sec two top">
        <h2 className="h2" data-reveal="">What a pact adds</h2>
        <div className="rows" data-reveal="">
          <div className="fact"><h3 className="h3">Something to lose</h3><p className="soft measure">The reward is set aside when you join. Quit, and it goes to someone else.</p></div>
          <div className="fact"><h3 className="h3">Someone watching</h3><p className="soft measure">A partner you chose sees the gap when you skip. That&apos;s harder to swipe away than a reminder.</p></div>
          <div className="fact"><h3 className="h3">An end date</h3><p className="soft measure">&ldquo;Forever&rdquo; is easy to put off. Fifteen days isn&apos;t.</p></div>
        </div>
      </section>
      <section className="sec two top">
        <h2 className="h2" data-reveal="">What we haven&apos;t proven</h2>
        <div className="stack" data-reveal="">
          <p className="measure">Commitment tools help some people and not others. In many studies, more than half of those who signed up still didn&apos;t follow through.</p>
          <p className="soft measure">A pact is also shorter than most habits take to stick. It gets you past the part where people quit. The rest is still yours.</p>
          <p className="soft measure">Pactive is new, so we don&apos;t have our own results yet.</p>
        </div>
      </section>
      <section className="sec">
        <h2 className="h3" style={{ marginBottom: 20 }}>Sources</h2>
        <ul className="rows">{SOURCES.map(([t, u]) => <li key={u}><a href={u} className="small" style={{ display: 'block', padding: '16px 0' }}>{t} ↗</a></li>)}</ul>
      </section>
      <Close title={['Make quitting', 'cost something.']} />
    </>
  );
}
