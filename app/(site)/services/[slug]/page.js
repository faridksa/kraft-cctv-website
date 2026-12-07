import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import QuoteForm from '@/components/QuoteForm';
import { PageHero, Heading, Process, CtaBand, JsonLd } from '@/components/Sections';
import { getContent } from '@/lib/store';

export async function generateStaticParams() {
  return (await getContent()).services.map((s) => ({ slug: s.slug }));
}

async function find(params) {
  const { slug } = await params;
  const content = await getContent();
  return { content, service: content.services.find((s) => s.slug === slug) };
}

export async function generateMetadata({ params }) {
  const { service } = await find(params);
  if (!service) return {};
  return {
    title: `${service.title} in Mira Road & North Mumbai`,
    description: `${service.short} ${service.intro}`.slice(0, 158),
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { images: [service.image] },
  };
}

export default async function ServicePage({ params }) {
  const { content: c, service } = await find(params);
  if (!service) notFound();
  const others = c.services.filter((s) => s.slug !== service.slug);
  return (
    <>
      <PageHero title={service.title} text={service.short} crumbs={[['Services', '/services'], [service.title]]} image={service.image} />
      <section className="section">
        <div className="container detail">
          <div>
            <img className="detail__img" src={service.image} alt={service.title} data-reveal />
            <p className="detail__intro" data-reveal>{service.intro}</p>
            <h2>What is included</h2>
            <ul className="checks">{service.features.map((f) => <li key={f} data-reveal><Icon name="check" size={18} />{f}</li>)}</ul>
            {service.idealFor?.length > 0 && (
              <>
                <h2>Ideal for</h2>
                <ul className="chips">{service.idealFor.map((f) => <li key={f}>{f}</li>)}</ul>
              </>
            )}
          </div>
          <aside>
            <div className="quotebox">
              <h2>Get a Free Quote</h2>
              <p>For {service.title.toLowerCase()}.</p>
              <QuoteForm services={c.services} whatsapp={c.business.whatsapp} email={c.business.enquiryEmail} compact selected={service.title} />
            </div>
            <nav className="sidelinks" aria-label="Other services">
              <h3>Other services</h3>
              {others.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}><Icon name={s.icon} size={18} />{s.title}</Link>)}
            </nav>
          </aside>
        </div>
      </section>
      <section className="section section--navy">
        <div className="container"><Heading title="How the work happens" /><Process steps={c.process} /></div>
      </section>
      <CtaBand business={c.business} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service', name: service.title, description: service.intro,
        provider: { '@type': 'LocalBusiness', name: c.business.name, telephone: c.business.phone },
        areaServed: c.areas.map((a) => a.name),
      }}
      />
    </>
  );
}
