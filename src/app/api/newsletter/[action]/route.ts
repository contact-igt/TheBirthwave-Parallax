import { isCheckinApp } from '@/lib/app-mode';

const paths: Record<string, string> = { subscribe: 'subscribe', verify: 'verify', unsubscribe: 'unsubscribe', resubscribe: 'resubscribe/confirm' };
const headers = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' };

export async function POST(request: Request, context: { params: Promise<{ action: string }> }) {
  if (isCheckinApp()) return Response.json({ message: 'Not found' }, { status: 404, headers });
  const action = (await context.params).action;
  if (!Object.hasOwn(paths, action)) return Response.json({ message: 'Not found' }, { status: 404, headers });
  const base = process.env.BLOG_API_BASE_URL?.trim().replace(/\/$/, '');
  if (!base) return Response.json({ message: 'Newsletter service is temporarily unavailable.' }, { status: 503, headers });
  try {
    const parsed = new URL(base);
    if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) throw new Error('Invalid API URL');
    const body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) return Response.json({ message: 'Invalid request.' }, { status: 400, headers });
    const payload = action === 'subscribe'
      ? { email: body.email, consent: body.consent, consent_text: body.consent_text, consent_version: body.consent_version, source: 'blog_sidebar' }
      : { token: body.token };
    const response = await fetch(`${base}/public/newsletter/${paths[action]}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), cache: 'no-store', signal: AbortSignal.timeout(10000) });
    const data = await response.json().catch(() => ({}));
    return Response.json({ message: typeof data.message === 'string' ? data.message : 'Please try again later.' }, { status: response.status, headers });
  } catch {
    return Response.json({ message: 'Newsletter service is temporarily unavailable. Please try again.' }, { status: 503, headers });
  }
}
