'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import Logo from './Logo';
import { telHref } from '@/lib/links';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header({ business, services }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const [solid, setSolid] = useState(false);
  const [seen, setSeen] = useState(path);

  // Close the menus when the page changes.
  if (seen !== path) { setSeen(path); setOpen(false); setSub(false); }

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [open]);

  const active = (href) => (href === '/' ? path === '/' : path.startsWith(href));
  const social = Object.entries(business.social || {}).filter(([, url]) => url);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__in">
          <span className="topbar__item"><Icon name="pin" size={15} />{business.areasLine}</span>
          <a className="topbar__item" href={telHref(business.phone)}><Icon name="phone" size={15} />{business.phone}</a>
          {business.email && <a className="topbar__item topbar__mail" href={`mailto:${business.email}`}><Icon name="mail" size={15} />{business.email}</a>}
          <span className="topbar__social">
            {social.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon name={name} size={16} /></a>)}
            {social.length === 0 && <span className="topbar__item"><Icon name="clock" size={15} />{business.hours}</span>}
          </span>
        </div>
      </div>

      <header className={`header ${solid ? 'is-solid' : ''}`}>
        <div className="container header__in">
          <Link href="/" aria-label={`${business.name} home`}><Logo /></Link>

          <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
            {NAV.map((item) => (item.href === '/services' ? (
              <div className={`nav__drop ${sub ? 'is-open' : ''}`} key={item.href}>
                <Link href={item.href} className={active(item.href) ? 'is-active' : ''}>{item.label}</Link>
                <button type="button" className="nav__toggle" aria-label="Show services" aria-expanded={sub} onClick={() => setSub(!sub)}><Icon name="down" size={16} /></button>
                <div className="nav__menu">
                  {services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}><Icon name={s.icon} size={18} />{s.title}</Link>)}
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={active(item.href) ? 'is-active' : ''}>{item.label}</Link>
            )))}
            <Link href="/free-site-survey" className="btn btn--accent nav__cta">Free Site Survey <Icon name="arrow" size={17} /></Link>
          </nav>

          <Link href="/free-site-survey" className="btn btn--accent header__cta"><Icon name="calendar" size={17} />Free Site Survey<Icon name="arrow" size={17} /></Link>
          <a href={telHref(business.phone)} className="header__call" aria-label={`Call ${business.phone}`}><Icon name="phone" size={20} /></a>
          <button type="button" className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} size={24} /></button>
        </div>
      </header>
    </>
  );
}
