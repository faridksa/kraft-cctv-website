import { getContent } from '@/lib/store';
import { LEGAL_LINKS } from '@/lib/legal';

export default async function sitemap() {
  const c = await getContent();
  const base = c.business.siteUrl.replace(/\/$/, '');
  const paths = [
    '', '/services', '/projects', '/about', '/contact', '/free-site-survey',
    ...c.services.map((s) => `/services/${s.slug}`),
    ...c.areas.map((a) => `/areas/${a.slug}`),
    ...LEGAL_LINKS.map(([s]) => `/legal/${s}`),
  ];
  return paths.map((p) => ({ url: `${base}${p}`, changeFrequency: 'monthly', priority: p === '' ? 1 : p.startsWith('/services') ? 0.8 : 0.5 }));
}
