import Link from 'next/link';
import { PageHero, Heading, CtaBand } from '@/components/Sections';
import { getContent } from '@/lib/store';

export const metadata = {
  title: 'Projects & Work Gallery',
  description: 'Security installations by KRAFT Enterprises for societies, offices, shops, schools and warehouses.',
  alternates: { canonical: '/projects' },
};

export default async function Projects() {
  const c = await getContent();
  const done = c.projects.length > 0;
  return (
    <>
      <PageHero title={done ? 'Completed Projects' : 'Where We Work'} text={done ? 'Photographs from our installations.' : 'The kinds of premises we plan and install security for.'} crumbs={[['Projects']]} image="/images/warehouse.jpg" />
      <section className="section">
        <div className="container">
          {!done && <Heading title="Project photographs are being added" text="Ask us for references of work similar to your site. Meanwhile, these are the places we serve." />}
          <div className="gallery">
            {(done ? c.projects : c.industries).map((p) => (
              <figure className="tile" key={p.title + p.image} data-reveal><img src={p.image} alt={p.title} loading="lazy" /><figcaption>{p.title}{p.location && <small>{p.location}</small>}</figcaption></figure>
            ))}
          </div>
          <p className="center"><Link href="/free-site-survey" className="btn btn--accent">Plan your project</Link></p>
        </div>
      </section>
      <CtaBand business={c.business} />
    </>
  );
}
