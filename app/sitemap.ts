import type { MetadataRoute } from 'next';
import { PACTS, SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/how-it-works', '/pacts', ...PACTS.map((p) => `/pacts/${p.slug}`), '/for-brands', '/why-it-works', '/our-story', '/faq', '/early-access', '/privacy', '/terms'];
  return paths.map((p) => ({ url: SITE_URL + p }));
}
