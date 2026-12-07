import { PageHero, ServiceGrid, Heading, Process, CtaBand } from '@/components/Sections';
import { getContent } from '@/lib/store';

export const metadata = {
  title: 'Security Services',
  description: 'CCTV installation, DVR/NVR and remote monitoring, biometric attendance, access control, automatic doors, repair, AMC and commercial security solutions.',
  alternates: { canonical: '/services' },
};

export default async function Services() {
  const c = await getContent();
  return (
    <>
      <PageHero title="Our Services" text="Surveillance, access and automation, with installation and support from one local team." crumbs={[['Services']]} image="/images/cctv.jpg" />
      <section className="section"><div className="container"><ServiceGrid services={c.services} /></div></section>
      <section className="section section--navy">
        <div className="container"><Heading kicker="How we work" title="From survey to support" /><Process steps={c.process} /></div>
      </section>
      <CtaBand business={c.business} />
    </>
  );
}
