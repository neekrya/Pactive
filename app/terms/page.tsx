import type { Metadata } from 'next';
import { PageHead } from '@/components/ui';
import { HELLO } from '@/lib/site';

export const metadata: Metadata = { title: 'Terms of Service', alternates: { canonical: '/terms' } };

export default function Terms() {
  return (
    <>
      <PageHead title={['Terms of service']}><p className="note">Draft, to be reviewed before launch</p></PageHead>
      <article className="wrap prose" style={{ paddingTop: 24, boxSizing: 'content-box' }}>
        <h2 className="h3">Who can join</h2>
        <p>Pactive is for people aged 18 and over. One account per person. Early access places are limited and allocated by us.</p>
        <h2 className="h3">Pacts and check-ins</h2>
        <p>A pact is a fixed-length challenge of 7 to 30 days. Each pact states its length, its check-in method, and its reward before you commit. The daily check-in window closes at midnight local time, with no extensions.</p>
        <h2 className="h3">Rewards</h2>
        <p>Rewards are funded by the sponsoring brand and are released on completion of the full streak. Rewards have no cash value and are not transferable. If a brand withdraws mid-pact, we will substitute a reward of comparable value or cancel the pact and tell you why.</p>
        <h2 className="h3">Fair use</h2>
        <p>Faked check-ins, shared accounts, and manipulated location or photo proof void the reward and may close the account. Verification decisions rest with Pactive.</p>
        <h2 className="h3">Missed days</h2>
        <p>Too many missed days closes your spot in that pact. There are no penalty fees. You keep your progress; you do not receive the reward for that round.</p>
        <h2 className="h3">Changes</h2>
        <p>We may update these terms as the product ships. Material changes will be sent to the email on your account.</p>
        <h2 className="h3">Contact</h2>
        <p>Questions about these terms: <a href={`mailto:${HELLO}`}>{HELLO}</a>.</p>
      </article>
    </>
  );
}
