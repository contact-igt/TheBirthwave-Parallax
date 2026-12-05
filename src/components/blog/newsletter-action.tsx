'use client';

import { useState } from 'react';
import styles from './blog.module.css';

type Action = 'verify' | 'unsubscribe' | 'resubscribe';
const labels: Record<Action, string> = { verify: 'Confirm subscription', unsubscribe: 'Unsubscribe', resubscribe: 'Confirm resubscription' };
export function NewsletterAction({ action, token }: { action: Action; token: string }) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  async function confirm() {
    setBusy(true); setMessage('');
    try {
      const response = await fetch(`/api/newsletter/${action}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }), cache: 'no-store' });
      const result = await response.json();
      setMessage(response.ok ? result.message : response.status === 404 ? 'This link is invalid or has expired. Please request a new link.' : (result.message || 'Please try again later.'));
      if (response.ok) setDone(true);
    } catch { setMessage('Newsletter service is temporarily unavailable. Please try again.'); }
    finally { setBusy(false); }
  }
  if (!token) return <p>This link is invalid. Please request a new link.</p>;
  return <><p>Please confirm your choice below.</p>{!done && <button type="button" className={styles.solidLink} onClick={confirm} disabled={busy}>{busy ? 'Please wait…' : labels[action]}</button>}<p role="status" aria-live="polite">{message}</p></>;
}
