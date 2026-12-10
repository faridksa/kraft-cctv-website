import Link from 'next/link';
import Icon from '@/components/Icon';
import QuoteForm from '@/components/QuoteForm';
import Slider from '@/components/Slider';
import { Heading, ServiceGrid, WhyStrip, Process, Faq, CtaBand, JsonLd } from '@/components/Sections';
import { getContent } from '@/lib/store';
import { telHref, mapSrc, mapLink } from '@/lib/links';

export const metadata = { alternates: { canonical: '/' } };

export default async function Home() {
  const c = await getContent();
  const { business, hero } = c;
  return (
    <>
      <section className="hero">
        <div className="hero__media"><img src={hero.image} alt="CCTV cameras installed on a building" fetchPriority="high" /></div>
        <div className="container hero__in">
          <div className="hero__copy">
            <span className="hero__kicker">{hero.kicker}</span>
            <h1>{hero.line1} <em>{hero.highlight}</em> {hero.line2}</h1>
            <p>{hero.text}</p>
            <div className="hero__actions">
              <Link href="/free-site-survey" className="btn btn--accent"><Icon name="calendar" size={19} />Get Free Site Survey<Icon name="arrow" size={18} /></Link>
              <a href={telHref(business.phone)} className="btn btn--ghost"><Icon name="phone" size={19} />Call Now</a>
            </div>
            <ul className="hero__points">{hero.points.map((p) => <li key={p}><Icon name="check" size={16} />{p}</li>)}</ul>
          </div>
          <ul className="hero__badges" aria-label="Our promise">
            <li><Icon name="shield" size={30} />Safety First</li>
            <li><Icon name="camera" size={30} />Surveillance Always</li>
            <li><Icon name="handshake" size={30} />Peace of Mind</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Heading kicker="What we do" title="Our Core Services" text="One team to design, install and look after your security systems." />
          <ServiceGrid services={c.services} />
        </div>
      </section>

      <section className="section section--tight"><div className="container"><WhyStrip items={c.whyUs} /></div></section>

      <section className="section section--dark">
        <div className="container">
          <Heading kicker="How we work" title="A clear installation process" text="You know what happens at every step, before any work starts." />
          <Process steps={c.process} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Heading kicker="Technology" title="The right equipment for each site" />
          <div className="tech">
            {c.technologies.map((t, i) => (
              <div key={t.title} data-reveal style={{ '--d': `${(i % 3) * 80}ms` }}><b>{t.title}</b><p>{t.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      {c.brands.length > 0 && (
        <section className="section section--soft section--tight">
          <div className="container">
            <Heading title="Brands We Work With" />
            <ul className="brands" data-reveal>{c.brands.map((b) => <li key={b.name}><img src={b.logo} alt={b.name} loading="lazy" /></li>)}</ul>
            <p className="center brands__more">and more trusted brands…</p>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <Heading kicker="Who we protect" title="Security for homes and businesses" />
          <Slider label="Customer types">
            {c.industries.map((i) => (
              <figure className="tile" key={i.title}><img src={i.image} alt={i.title} loading="lazy" /><figcaption>{i.title}</figcaption></figure>
            ))}
          </Slider>
        </div>
      </section>

      {c.projects.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <Heading title="Completed Projects" text="A glimpse of our installations." />
            <Slider label="Completed projects">
              {c.projects.map((p) => (
                <figure className="tile" key={p.title + p.image}><img src={p.image} alt={p.title} loading="lazy" /><figcaption>{p.title}{p.location && <small>{p.location}</small>}</figcaption></figure>
              ))}
            </Slider>
            <p className="center"><Link href="/projects" className="link">See all projects <Icon name="arrow" size={16} /></Link></p>
          </div>
        </section>
      )}

      {c.testimonials.length > 0 && (
        <section className="section">
          <div className="container">
            <Heading title="What Our Clients Say" />
            <Slider label="Customer reviews">
              {c.testimonials.map((r) => (
                <blockquote className="quote" key={r.name + r.text}><p>“{r.text}”</p><footer><b>{r.name}</b>{r.role && <span>{r.role}</span>}</footer></blockquote>
              ))}
            </Slider>
          </div>
        </section>
      )}

      <section className="section section--soft">
        <div className="container narrow">
          <Heading kicker="Good to know" title="Frequently asked questions" />
          <Faq items={c.faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container quotemap">
          <div className="quotebox" data-reveal>
            <h2>Request a Free Quote</h2>
            <p>Get a security solution planned for your site.</p>
            <QuoteForm services={c.services} whatsapp={business.whatsapp} email={business.enquiryEmail} compact />
          </div>
          <div className="mapbox" data-reveal>
            <iframe title={`${business.name} service location map`} src={mapSrc(business.mapQuery)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a href={mapLink(business.mapQuery)} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={16} />Open in Google Maps</a>
          </div>
        </div>
      </section>

      <CtaBand business={business} />

      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
    </>
  );
}
