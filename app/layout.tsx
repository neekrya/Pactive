import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/inter-tight/wght.css';
import './globals.css';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JoinDialog } from '@/components/JoinDialog';
import { Motion } from '@/components/Motion';
import { HELLO, LINKEDIN, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Pactive | Habit challenges with real brand rewards', template: '%s | Pactive' },
  description: 'Pick a habit. Check in daily with GPS or a photo. Finish the streak and a brand sends you a real reward. Free to join.',
  openGraph: { siteName: 'Pactive', type: 'website', locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#f2f1ec' };

// runs before paint: restores the saved theme and tells the CSS that JS is here
const BOOT = `(function(d){d.classList.add('js');try{if(localStorage.getItem('pactive-theme')==='dark')d.dataset.theme='dark'}catch(e){}})(document.documentElement)`;
const ORG = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Pactive', url: SITE_URL, email: HELLO, sameAs: [LINKEDIN], address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' } };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG) }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JoinDialog />
        <Motion />
      </body>
    </html>
  );
}
