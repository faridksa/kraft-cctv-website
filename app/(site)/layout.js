import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import Reveal from '@/components/Reveal';
import { JsonLd } from '@/components/Sections';
import { getContent } from '@/lib/store';

export default async function SiteLayout({ children }) {
  const { business, services, areas } = await getContent();
  const menu = services.map(({ slug, title, icon }) => ({ slug, title, icon }));
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header business={business} services={menu} />
      <main id="main">{children}</main>
      <Footer business={business} services={menu} areas={areas} />
      <FloatingActions business={business} />
      <Reveal />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: business.name,
        legalName: business.legalName,
        url: business.siteUrl,
        telephone: business.phone,
        ...(business.email ? { email: business.email } : {}),
        image: `${business.siteUrl}/images/hero.jpg`,
        logo: `${business.siteUrl}/images/logo.png`,
        address: { '@type': 'PostalAddress', streetAddress: business.address, addressRegion: 'Maharashtra', addressCountry: 'IN' },
        areaServed: areas.map((a) => a.name),
        sameAs: Object.values(business.social || {}).filter(Boolean),
      }}
      />
    </>
  );
}
