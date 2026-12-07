import Link from 'next/link';
import Icon, { WhatsAppIcon } from './Icon';
import { telHref, waHref } from '@/lib/links';

export function Heading({ kicker, title, text }) {
  return (
    <div className="heading" data-reveal>
      {kicker && <span>{kicker}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({ title, text, crumbs = [], image }) {
  return (
    <section className="pagehero">
      {image && <img src={image} alt="" className="pagehero__img" />}
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map(([label, href]) => (href ? <Link key={label} href={href}>{label}</Link> : <span key={label}>{label}</span>))}
        </nav>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}

export function ServiceGrid({ services }) {
  return (
    <div className="cards">
      {services.map((s, i) => (
        <Link href={`/services/${s.slug}`} className="card" key={s.slug} data-reveal style={{ '--d': `${(i % 4) * 80}ms` }}>
          <div className="card__img">
            <img src={s.image} alt={s.title} loading="lazy" />
            <span><Icon name={s.icon} size={22} /></span>
          </div>
          <h3>{s.title}</h3>
          <p>{s.short}</p>
          <em>View details <Icon name="arrow" size={16} /></em>
        </Link>
      ))}
    </div>
  );
}

export function WhyStrip({ items }) {
  return (
    <div className="why" data-reveal>
      {items.map((w) => (
        <div key={w.title}>
          <Icon name={w.icon} size={30} />
          <b>{w.title}</b>
          <span>{w.text}</span>
        </div>
      ))}
    </div>
  );
}

export function Process({ steps }) {
  return (
    <ol className="process">
      {steps.map((s, i) => (
        <li key={s.title} data-reveal style={{ '--d': `${i * 90}ms` }}>
          <span>{String(i + 1).padStart(2, '0')}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q} data-reveal>
          <summary>{f.q}<Icon name="down" size={18} /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ business, title = 'Need a security system you can rely on?', text = 'Book a free site survey. We will look, listen and give you a written quotation.' }) {
  return (
    <section className="cta">
      <div className="container cta__in" data-reveal>
        <div><h2>{title}</h2><p>{text}</p></div>
        <div className="cta__actions">
          <Link href="/free-site-survey" className="btn btn--orange">Free Site Survey <Icon name="arrow" size={18} /></Link>
          <a href={telHref(business.phone)} className="btn btn--ghost"><Icon name="phone" size={18} />{business.phone}</a>
          <a href={waHref(business.whatsapp, `Hello ${business.name}, I would like a quote.`)} target="_blank" rel="noopener noreferrer" className="btn btn--wa"><WhatsAppIcon size={18} />WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
