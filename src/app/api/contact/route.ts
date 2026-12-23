import { parseContact } from '@/lib/contact';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_BODY = 20_000;
const MIN_FILL_MS = 2500;

// shortcut: counts live in one server instance and trust x-forwarded-for, which Vercel sets itself.
// Move them to a shared store, keyed by an address your proxy sets, if you host elsewhere or spam gets through.
const recent = new Map<string, number[]>();

function isRateLimited(ip: string, now: number) {
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const reply = (status: number, error?: string) => Response.json(error ? { ok: false, error } : { ok: true }, { status });

export async function POST(request: Request) {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return reply(403, 'forbidden');

  if (Number(request.headers.get('content-length')) > MAX_BODY) return reply(413, 'too-large');
  const body = await request.text();
  if (body.length > MAX_BODY) return reply(413, 'too-large');
  let input: Record<string, unknown>;
  try {
    input = JSON.parse(body) ?? {};
  } catch {
    return reply(400, 'invalid-json');
  }

  const { message, errors } = parseContact(input);
  if (Object.keys(errors).length > 0) return reply(422, 'invalid');

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) return reply(503, 'not-connected');

  // Bots get a normal answer, so they have nothing to adapt to.
  if (input.topic_code || typeof input.elapsed !== 'number' || input.elapsed < MIN_FILL_MS) return reply(200);

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (isRateLimited(ip, Date.now())) return reply(429, 'too-many');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        reply_to: message.email,
        subject: `[Portfolio] ${message.subject}`,
        text: `${message.message}\n\n${message.name}\n${message.email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return reply(200);
    console.error('Resend rejected a contact message', response.status, await response.text());
  } catch (error) {
    console.error('Contact message could not be sent', error);
  }
  return reply(502, 'send-failed');
}
