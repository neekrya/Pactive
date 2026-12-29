import type { Metadata } from 'next';
import { PageHead } from '@/components/ui';
import { HELLO } from '@/lib/site';

export const metadata: Metadata = { title: 'Privacy Policy', alternates: { canonical: '/privacy' } };

export default function Privacy() {
  return (
    <>
      <PageHead title={['Privacy policy']}><p className="note">Draft, to be reviewed before launch</p></PageHead>
      <article className="wrap prose" style={{ paddingTop: 24, boxSizing: 'content-box' }}>
        <h2 className="h3">What we collect</h2>
        <p>Your email address when you join the early access list, plus your city and preferred pact if you choose to give them. Once the app is live: your account details, the pacts you join, your daily check-ins, and the location or photo proof attached to those check-ins.</p>
        <h2 className="h3">Location and photos</h2>
        <p>GPS is used only at the moment you check in, to confirm a check-in against the pact you chose. Photo proof is used only to verify a check-in. Neither is used for advertising, and neither is sold.</p>
        <h2 className="h3">Your accountability partner</h2>
        <p>We never read or upload your contacts. A partner joins only by accepting your invitation. Once both sides accept, each of you can see the other&apos;s check-ins for that pact. Either of you can leave.</p>
        <h2 className="h3">Brands</h2>
        <p>Sponsoring brands receive aggregate completion and redemption data, plus the details you choose to share when you claim a reward. They do not receive your check-in photos or your location history.</p>
        <h2 className="h3">Your rights</h2>
        <ul>
          <li>Ask for a copy of your data, or ask us to correct it.</li>
          <li>Ask us to delete your account and its data.</li>
          <li>Withdraw consent for location or photo verification at any time, which ends participation in pacts that require it.</li>
        </ul>
        <h2 className="h3">Contact</h2>
        <p>Write to <a href={`mailto:${HELLO}`}>{HELLO}</a> for any privacy request.</p>
      </article>
    </>
  );
}
