import Icon from '@/components/Icon';
import QuoteForm from '@/components/QuoteForm';
import { PageHero, Heading, Process } from '@/components/Sections';
import { getContent } from '@/lib/store';
import { telHref } from '@/lib/links';

export const metadata = {
  title: 'Free Site Survey / Request a Quote',
  description: 'Book a free security site survey in Mira Road, Bhayandar, Dahisar, Borivali and North Mumbai and get a written quotation.',
  alternates: { canonical: '/free-site-survey' },
};

export default async function Survey() {
  const c = await getContent();
  return (
    <>
      <PageHero title="Free Site Survey" text="No cost, no obligation. A written quotation after we understand your site." crumbs={[['Free Site Survey']]} image="/images/repair.jpg" />
      <section className="section">
        <div className="container detail">
          <div className="quotebox"><h2>Request a Free Quote</h2><p>Fill in a few details and we will call you.</p><QuoteForm services={c.services} whatsapp={c.business.whatsapp} email={c.business.enquiryEmail} /></div>
          <aside>
            <div className="sidelinks">
              <h3>What happens at the survey</h3>
              <ul className="checks">
                {['We walk the site with you', 'Note entry points and blind spots', 'Check power, cabling and internet', 'Discuss your budget and priorities', 'Send a written quotation'].map((t) => <li key={t}><Icon name="check" size={18} />{t}</li>)}
              </ul>
              <a href={telHref(c.business.phone)} className="btn btn--dark"><Icon name="phone" size={18} />{c.business.phone}</a>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--dark"><div className="container"><Heading title="After the survey" /><Process steps={c.process} /></div></section>
    </>
  );
}
