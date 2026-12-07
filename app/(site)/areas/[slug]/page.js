import { notFound } from 'next/navigation';
import { PageHero, Heading, ServiceGrid, CtaBand } from '@/components/Sections';
import { getContent } from '@/lib/store';

export async function generateStaticParams() {
  return (await getContent()).areas.map((a) => ({ slug: a.slug }));
}

async function find(params) {
  const { slug } = await params;
  const content = await getContent();
  return { content, area: content.areas.find((a) => a.slug === slug) };
}

export async function generateMetadata({ params }) {
  const { area } = await find(params);
  if (!area) return {};
  return {
    title: `CCTV Installation in ${area.name}`,
    description: `CCTV cameras, biometric attendance, access control, repair and AMC in ${area.name}. ${area.text}`.slice(0, 158),
    alternates: { canonical: `/areas/${area.slug}` },
  };
}

export default async function Area({ params }) {
  const { content: c, area } = await find(params);
  if (!area) notFound();
  return (
    <>
      <PageHero title={`CCTV & Security Solutions in ${area.name}`} text={area.text} crumbs={[[area.name]]} image="/images/society.jpg" />
      <section className="section">
        <div className="container"><Heading title={`Services in ${area.name}`} /><ServiceGrid services={c.services} /></div>
      </section>
      <CtaBand business={c.business} title={`Book a free site survey in ${area.name}`} />
    </>
  );
}
