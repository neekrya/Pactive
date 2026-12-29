import type { Metadata } from 'next';
import { Close, PactCards, PageHead } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Pacts',
  description: 'The first four habit challenges opening on Pactive: move every day, no impulse spend, sleep by 11pm and no-scroll evenings.',
  alternates: { canonical: '/pacts' },
};

export default function Pacts() {
  return (
    <>
      <PageHead title={['Pick the one', 'you keep quitting.']}>
        <p className="lede soft">Four pacts open first. Rewards are examples until sponsors are confirmed.</p>
      </PageHead>
      <section className="sec"><PactCards /></section>
      <Close title={['Be there', 'when they open.']} />
    </>
  );
}
