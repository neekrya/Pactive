import type { Metadata } from 'next';
import { JoinForm } from '@/components/JoinForm';
import { Lines } from '@/components/ui';

export const metadata: Metadata = { title: 'Early access', description: 'Join the list for the first brand-funded habit pacts. Free, no card.', alternates: { canonical: '/early-access' } };

export default function EarlyAccess() {
  return (
    <section className="page-head two top" style={{ display: 'grid' }}>
      <div className="stack">
        <h1 className="d1"><Lines lines={['Get in line', 'to finish.']} /></h1>
        <p className="lede soft">Be first in when pacts open. Free, no card.</p>
      </div>
      <JoinForm />
    </section>
  );
}
