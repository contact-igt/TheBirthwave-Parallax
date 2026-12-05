'use client';

import { useState, type FormEvent } from 'react';
import styles from './blog.module.css';

const consentText = 'I agree to receive email updates from The Birthwave.';
export function NewsletterForm({ heading, description, placeholder, button }: { heading: string; description: string; placeholder: string; button: string }) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true); setMessage('');
    try {
      const response = await fetch('/api/newsletter/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: data.get('email'), consent: data.get('consent') === 'on', consent_text: consentText, consent_version: 'v1' }) });
      const result = await response.json();
      setMessage(response.ok ? 'Check your inbox to confirm your subscription.' : (result.message || 'Please try again later.'));
      if (response.ok) form.reset();
    } catch { setMessage('Newsletter service is temporarily unavailable. Please try again.'); }
    finally { setBusy(false); }
  }
  return <div className={styles.block}><h2>{heading || 'Subscribe to our newsletter'}</h2><p>{description}</p><form onSubmit={submit} className={styles.newsletterForm}><label>Email address<input type="email" name="email" required maxLength={191} placeholder={placeholder || 'Email address'} /></label><label className={styles.newsletterConsent}><input type="checkbox" name="consent" required />{consentText}</label><button className={styles.solidLink} disabled={busy}>{busy ? 'Please wait…' : button || 'Subscribe'}</button><p role="status" aria-live="polite">{message}</p></form></div>;
}
