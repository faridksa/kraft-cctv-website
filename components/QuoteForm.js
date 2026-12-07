'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon, { WhatsAppIcon } from './Icon';
import { waHref } from '@/lib/links';

const EMPTY = { name: '', phone: '', service: '', area: '', message: '', company: '' };

// The enquiry is emailed (FormSubmit, no server needed) and WhatsApp opens with the same details.
// With no email set, it simply goes by WhatsApp.
export default function QuoteForm({ services, whatsapp, email = '', compact = false, selected = '' }) {
  const [form, setForm] = useState({ ...EMPTY, service: selected });
  const [state, setState] = useState('idle'); // idle | sent
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const waText = `Hello, I want a quote.\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service || 'Not sure'}\nArea: ${form.area || '-'}${form.message ? `\nDetails: ${form.message}` : ''}`;

  const submit = (e) => {
    e.preventDefault();
    setError('');
    if (form.company) return setState('sent'); // hidden field: only bots fill it
    if (form.name.trim().length < 2) return setError('Please enter your name.');
    if (form.phone.replace(/\D/g, '').length < 10) return setError('Please enter a 10 digit phone number.');
    if (email) {
      // keepalive lets the email finish even if the phone switches to WhatsApp straight away.
      fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: `Website enquiry: ${form.name}`, _template: 'table', _captcha: 'false', Name: form.name, Phone: form.phone, Service: form.service || 'Not sure', Area: form.area || '-', Message: form.message || '-' }),
      }).catch(() => {});
    }
    // Opened directly from the button press, so the browser does not block it.
    window.open(waHref(whatsapp, waText), '_blank', 'noopener');
    setState('sent');
  };

  if (state === 'sent') {
    return (
      <div className="form__done" role="status">
        <span><Icon name="check" size={30} /></span>
        <h3>Thank you, {form.name.split(' ')[0]}!</h3>
        <p>Press <b>Send</b> in WhatsApp to confirm your request. We will call you on {form.phone}.</p>
        <a className="btn btn--wa" href={waHref(whatsapp, waText)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} />Open WhatsApp again</a>
        <button type="button" className="form__again" onClick={() => { setForm(EMPTY); setState('idle'); }}>Send another request</button>
      </div>
    );
  }

  return (
    <form className={`form ${compact ? 'form--compact' : ''}`} onSubmit={submit} noValidate>
      <label><span>Your name *</span><input value={form.name} onChange={set('name')} autoComplete="name" maxLength={80} required /></label>
      <label><span>Phone number *</span><input value={form.phone} onChange={set('phone')} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} required /></label>
      <label><span>Service needed</span>
        <select value={form.service} onChange={set('service')}>
          <option value="">Select a service</option>
          {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
          <option value="Not sure">Not sure, please advise</option>
        </select>
      </label>
      <label><span>Your area</span><input value={form.area} onChange={set('area')} placeholder="e.g. Mira Road" maxLength={80} /></label>
      {!compact && <label className="form__wide"><span>Tell us about your site</span><textarea value={form.message} onChange={set('message')} rows={4} maxLength={800} /></label>}
      {/* Honeypot: people never see this field, form-filling bots do. */}
      <input className="form__hp" tabIndex={-1} autoComplete="off" value={form.company} onChange={set('company')} aria-hidden="true" name="company" />
      {error && <p className="form__error" role="alert">{error}</p>}
      <button type="submit" className="btn btn--orange form__wide">
        Request Quote <Icon name="arrow" size={18} />
      </button>
      <p className="form__note form__wide">We use your details only to reply to this request. See our <Link href="/legal/privacy-policy">Privacy Policy</Link>.</p>
    </form>
  );
}
