import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/layout/page-shell';
import { NewsletterAction } from '@/components/blog/newsletter-action';
import styles from '@/components/blog/blog.module.css';

export const metadata: Metadata = { title: 'Newsletter | The Birthwave', robots: { index: false, follow: false }, referrer: 'no-referrer' };
export default async function NewsletterPage({ params, searchParams }: { params: Promise<{ action: string }>; searchParams: Promise<{ token?: string | string[] }> }) {
  const { action } = await params;
  if (action !== 'verify' && action !== 'unsubscribe' && action !== 'resubscribe') notFound();
  const value = (await searchParams).token;
  const token = typeof value === 'string' && value.length <= 512 ? value : '';
  const title = action === 'verify' ? 'Confirm your subscription' : action === 'unsubscribe' ? 'Unsubscribe from our newsletter' : 'Confirm your resubscription';
  return <PageShell><main className={styles.page}><div className={styles.container}><div className={styles.articleHeader}><h1>{title}</h1><NewsletterAction action={action} token={token} /></div></div></main></PageShell>;
}
