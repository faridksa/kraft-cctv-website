import { getContent } from '@/lib/store';

export default async function robots() {
  const { business } = await getContent();
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${business.siteUrl.replace(/\/$/, '')}/sitemap.xml`,
  };
}
