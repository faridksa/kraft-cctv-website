'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon, { WhatsAppIcon } from './Icon';
import { LogoMark } from './Logo';
import { telHref, waHref } from '@/lib/links';

const QUICK = [
  'I want a free site survey for CCTV.',
  'My CCTV is not working, I need repair.',
  'I need a biometric attendance system.',
  'Please share AMC details.',
];

// WhatsApp chat box and back-to-top on every page; on phones also a Call / WhatsApp / Quote bar.
export default function FloatingActions({ business }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [top, setTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const send = (message) => {
    window.open(waHref(business.whatsapp, `Hello ${business.name}, ${message}`), '_blank', 'noopener');
    setOpen(false);
    setText('');
  };

  return (
    <>
      <div className="float">
        {top && <button type="button" className="float__top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><Icon name="up" /></button>}

        {open && (
          <div className="chat" role="dialog" aria-label="Chat on WhatsApp">
            <div className="chat__head">
              <LogoMark size={38} light />
              <div><b>{business.name}</b><small>Replies on WhatsApp</small></div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat"><Icon name="close" size={18} /></button>
            </div>
            <div className="chat__body">
              <p>Hello! How can we help you secure your property?</p>
              {QUICK.map((q) => <button type="button" key={q} onClick={() => send(q)}>{q}</button>)}
            </div>
            <form className="chat__form" onSubmit={(e) => { e.preventDefault(); if (text.trim()) send(text.trim()); }}>
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your message" aria-label="Your message" maxLength={300} />
              <button type="submit" aria-label="Send on WhatsApp"><Icon name="send" size={18} /></button>
            </form>
          </div>
        )}

        <button type="button" className="float__wa" onClick={() => setOpen(!open)} aria-label="Chat on WhatsApp" aria-expanded={open}>
          {open ? <Icon name="close" size={26} /> : <WhatsAppIcon size={30} />}
        </button>
      </div>

      <div className="mobilebar">
        <a href={telHref(business.phone)}><Icon name="phone" size={19} />Call Now</a>
        <a className="is-wa" href={waHref(business.whatsapp, `Hello ${business.name}, I need a security solution.`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={19} />WhatsApp</a>
        <Link className="is-quote" href="/free-site-survey"><Icon name="calendar" size={19} />Free Survey</Link>
      </div>
    </>
  );
}
