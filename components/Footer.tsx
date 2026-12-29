import Link from 'next/link';
import { BRANDS_MAILTO, HELLO, LINKEDIN } from '@/lib/site';
import { Logo } from './Logo';

const COLS = [
  { title: 'Product', links: [['How it works', '/how-it-works'], ['Pacts', '/pacts'], ['Why it works', '/why-it-works'], ['Early access', '/early-access']] },
  { title: 'Company', links: [['Our story', '/our-story'], ['FAQ', '/faq'], ['LinkedIn', LINKEDIN], ['Contact', `mailto:${HELLO}`]] },
  { title: 'Brands', links: [['Sponsor a pact', '/for-brands'], ['Talk to us', BRANDS_MAILTO]] },
  { title: 'Legal', links: [['Privacy', '/privacy'], ['Terms', '/terms']] },
];

export function Footer() {
  return (
    <footer className="foot">
      <div className="cols">
        {COLS.map((c) => (
          <div key={c.title}>
            <h2>{c.title}</h2>
            <ul>
              {c.links.map(([label, href]) => (
                <li key={href}>{href.startsWith('/') ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Logo className="big" title="" />
      <div className="end">
        <span>© 2026 Pactive</span>
        <span>Bengaluru, India</span>
      </div>
    </footer>
  );
}
