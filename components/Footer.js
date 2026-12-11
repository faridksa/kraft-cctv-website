import Link from 'next/link';
import Icon, { WhatsAppIcon } from './Icon';
import Logo from './Logo';
import { telHref, waHref } from '@/lib/links';
import { LEGAL_LINKS } from '@/lib/legal';

export default function Footer({ business, services, areas }) {
  const social = Object.entries(business.social || {}).filter(([, url]) => url);
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>{business.legalName}: CCTV, biometric, access control and automatic door solutions, installed and supported by a local team.</p>
          {social.length > 0 && (
            <div className="footer__social">
              {social.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon name={name} size={18} /></a>)}
            </div>
          )}
        </div>

        <div>
          <h3>Services</h3>
          <ul>
            {services.slice(0, 8).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}
            <li><Link href="/services">All {services.length} services →</Link></li>
          </ul>
        </div>

        <div>
          <h3>Company</h3>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/free-site-survey">Free Site Survey</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3>Service Areas</h3>
          <ul>{areas.map((a) => <li key={a.slug}><Link href={`/areas/${a.slug}`}>CCTV in {a.name}</Link></li>)}</ul>
        </div>

        <div className="footer__contact">
          <h3>Contact Us</h3>
          <a href={telHref(business.phone)}><Icon name="phone" size={17} />{business.phone}</a>
          {business.email && <a href={`mailto:${business.email}`}><Icon name="mail" size={17} />{business.email}</a>}
          <span><Icon name="pin" size={17} />{business.address}</span>
          <span><Icon name="clock" size={17} />{business.hours}</span>
          <div className="footer__actions">
            <a href={telHref(business.phone)} className="btn btn--accent"><Icon name="phone" size={17} />Call Now</a>
            <a href={waHref(business.whatsapp, `Hello ${business.name}, I need a security solution.`)} target="_blank" rel="noopener noreferrer" className="btn btn--wa"><WhatsAppIcon size={18} />WhatsApp</a>
          </div>
        </div>
      </div>

      <div className="footer__base">
        <div className="container">
          <span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span>
          <nav aria-label="Legal">{LEGAL_LINKS.map(([slug, label]) => <Link key={slug} href={`/legal/${slug}`}>{label}</Link>)}</nav>
        </div>
      </div>
    </footer>
  );
}
