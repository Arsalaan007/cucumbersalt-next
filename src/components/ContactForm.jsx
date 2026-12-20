'use client';
import { useState } from 'react';
import { contact } from '@/config';

export default function ContactForm() {
  const [state, setState] = useState('idle'); // idle | sending | sent | mail | error
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get('company')) return; // honeypot
    const data = Object.fromEntries(fd.entries());
    delete data.company;
    const name = `${data.first || ''} ${data.last || ''}`.trim();
    const text = `Name: ${name}\nEmail: ${data.email}\nBrand: ${data.brand || '-'}\n\n${data.message}`;

    if (contact.formEndpoint) {
      setState('sending');
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...contact.formExtra, ...data, name }),
        });
        if (!res.ok) throw new Error('Request failed');
        setState('sent');
      } catch {
        setError('Sorry, that did not go through. Please try again in a moment.');
        setState('error');
      }
    } else if (contact.email) {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('New enquiry' + (data.brand ? ' — ' + data.brand : ''))}&body=${encodeURIComponent(text)}`;
      setState('mail');
    } else {
      setError('The contact form is not connected yet — set formEndpoint or email in src/config.js.');
      setState('error');
    }
  }

  if (state === 'sent' || state === 'mail') {
    return (
      <div className="success-msg" role="status">
        <div className="success-check">✓</div>
        <h3 className="success-title">{state === 'sent' ? 'Message sent.' : 'Almost there.'}</h3>
        <p className="success-sub">
          {state === 'sent' ? "Thank you for reaching out. We'll be in touch within 24–48 hours." : 'Your email app should have opened with your message — just hit send.'}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="form-row">
        <div>
          <label className="form-label" htmlFor="first">First Name</label>
          <input className="form-input" id="first" name="first" type="text" placeholder="Aisha" autoComplete="given-name" required />
        </div>
        <div>
          <label className="form-label" htmlFor="last">Last Name</label>
          <input className="form-input" id="last" name="last" type="text" placeholder="Sharma" autoComplete="family-name" />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="email">Email</label>
        <input className="form-input" id="email" name="email" type="email" placeholder="hello@yourbrand.com" autoComplete="email" required />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="brand">Brand Name</label>
        <input className="form-input" id="brand" name="brand" type="text" placeholder="Your Brand" autoComplete="organization" />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="message">Tell us about your project</label>
        <textarea className="form-input" id="message" name="message" rows={5} placeholder="We're launching a new collection and need..." required />
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0 }} />
      <button className="form-submit" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send Message →'}</button>
      {state === 'error' && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
}
