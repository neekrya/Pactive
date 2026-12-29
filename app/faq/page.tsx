import type { Metadata } from 'next';
import { Close, Faq, PageHead } from '@/components/ui';
import { FAQS, HELLO } from '@/lib/site';

export const metadata: Metadata = { title: 'FAQ', description: 'Missed days, rewards, verification, privacy and who can join Pactive.', alternates: { canonical: '/faq' } };

export default function FaqPage() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHead title={['Honest answers']}>
        <p className="lede soft">Something missing? Write to <a style={{ textDecoration: 'underline', textUnderlineOffset: 5 }} href={`mailto:${HELLO}`}>{HELLO}</a>.</p>
      </PageHead>
      <section className="sec" style={{ paddingTop: 72 }}><Faq items={FAQS} openFirst /></section>
      <Close title={['Done starting over?', 'Start finishing.']} />
    </>
  );
}
