import Icon, { WhatsAppIcon } from '@/components/Icon';
import QuoteForm from '@/components/QuoteForm';
import { PageHero, Faq, Heading } from '@/components/Sections';
import { getContent } from '@/lib/store';
import { telHref, waHref, mapSrc, mapLink } from '@/lib/links';

export const metadata = {
  title: 'Contact Us',
  description: 'Call or WhatsApp KRAFT Enterprises for CCTV, biometric and access control in Mira Road, Bhayandar, Dahisar and Borivali.',
  alternates: { canonical: '/contact' },
};

export default async function Contact() {
  const c = await getContent();
  const b = c.business;
  return (
    <>
      <PageHero title="Contact Us" text="Call, WhatsApp or send the form. We will get back to you." crumbs={[['Contact']]} image="/images/society.jpg" />
      <section className="section">
        <div className="container">
          <div className="contactcards">
            <a href={telHref(b.phone)} data-reveal><Icon name="phone" size={28} /><b>Call us</b><span>{b.phone}</span></a>
            <a href={waHref(b.whatsapp, `Hello ${b.name}, I need help.`)} target="_blank" rel="noopener noreferrer" data-reveal><WhatsAppIcon size={28} /><b>WhatsApp</b><span>Chat with us</span></a>
            <a href={mapLink(b.mapQuery)} target="_blank" rel="noopener noreferrer" data-reveal><Icon name="pin" size={28} /><b>Location</b><span>{b.address}</span></a>
            <div data-reveal><Icon name="clock" size={28} /><b>Working hours</b><span>{b.hours}</span></div>
          </div>
          <div className="quotemap">
            <div className="quotebox"><h2>Send an enquiry</h2><p>Tell us what you need.</p><QuoteForm services={c.services} whatsapp={b.whatsapp} email={b.enquiryEmail} /></div>
            <div className="mapbox"><iframe title="Location map" src={mapSrc(b.mapQuery)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a href={mapLink(b.mapQuery)} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={16} />Open in Google Maps</a></div>
          </div>
        </div>
      </section>
      <section className="section section--soft"><div className="container narrow"><Heading title="Frequently asked questions" /><Faq items={c.faqs} /></div></section>
    </>
  );
}
