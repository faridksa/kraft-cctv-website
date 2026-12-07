import Icon from '@/components/Icon';
import { PageHero, Heading, WhyStrip, Process, CtaBand } from '@/components/Sections';
import { getContent } from '@/lib/store';

export const metadata = {
  title: 'About Us',
  description: 'KRAFT Enterprises is a surveillance and security solutions company serving Mira Road, Bhayandar, Dahisar, Borivali and North Mumbai.',
  alternates: { canonical: '/about' },
};

export default async function About() {
  const c = await getContent();
  return (
    <>
      <PageHero title="About KRAFT" text={c.about.heading} crumbs={[['About']]} image={c.about.image} />
      <section className="section">
        <div className="container split">
          <div data-reveal>
            <h2>{c.about.heading}</h2>
            {c.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <ul className="checks checks--two">{c.about.values.map((v) => <li key={v}><Icon name="check" size={18} />{v}</li>)}</ul>
          </div>
          <img src={c.about.image} alt="Office premises secured with surveillance" data-reveal loading="lazy" />
        </div>
      </section>
      <section className="section section--tight"><div className="container"><WhyStrip items={c.whyUs} /></div></section>
      <section className="section section--navy">
        <div className="container"><Heading title="How we work" /><Process steps={c.process} /></div>
      </section>
      <CtaBand business={c.business} />
    </>
  );
}
