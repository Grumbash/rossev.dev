import { createHmac } from 'node:crypto';
import { validTouch } from '../src/scripts/attribution.js';

// Slow repeated submissions before they can consume Workspace quotas. The shared
// limiter is in Workspace, under a lock. Never persist addresses from request headers.
const clients = new Map<string, number[]>();
const maxBytes = 72_000;
function limited(key: string, now: number) {
  const recent = (clients.get(key) || []).filter(t => t > now - 600_000);
  if (recent.length >= 5) return true;
  if (clients.size >= 2048) clients.delete(clients.keys().next().value!);
  clients.set(key, [...recent, now]);
  return false;
}

function parse(raw: string) {
  const data = new URLSearchParams(raw);
  const email = data.get('email')?.trim();
  const lang = data.get('lang');
  const service = data.get('service');
  if (!email || email.length > 254 || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)
    || data.get('website') || (lang !== 'en' && lang !== 'ru')
    || (service !== 'call' && service !== 'diagnostics')) return;
  const fields = Array.from({ length: service === 'call' ? 5 : 4 }, (_, i) => 'answer' + i);
  const touch = {
    source: data.get('source') ?? 'unknown', medium: data.get('medium') ?? 'unknown',
    campaign: data.get('campaign') ?? '', landing: data.get('landing') ?? '/advisory/'
  };
  if (!validTouch(touch)) return;
  const allowed = ['email', 'lang', 'service', 'website', ...fields, ...Object.keys(touch)];
  for (const key of data.keys()) {
    if (!allowed.includes(key) || data.getAll(key).length !== 1) return;
  }
  const answers = fields.map(key => data.get(key)?.trim().replace(/\r\n?/g, '\n') || '');
  if (!answers[0] || answers.some(value => value.length > 1500 || value.includes('\0'))) return;
  return { request: { service, lang, email, answers }, touch: data.has('landing') ? touch : undefined };
}

export default {
  async fetch(request: Request) {
    const reply = (status: number) => Response.json({ saved: status === 200 }, {
      status, headers: { 'Cache-Control': 'no-store', Allow: 'POST' }
    });
    if (request.method !== 'POST') return reply(405);
    if (request.headers.get('origin') !== new URL(request.url).origin) return reply(403);
    if (request.headers.get('content-type')?.split(';')[0] !== 'application/x-www-form-urlencoded') return reply(415);
    if (Number(request.headers.get('content-length')) > maxBytes) return reply(413);
    const raw = await request.text();
    if (Buffer.byteLength(raw) > maxBytes) return reply(413);
    const data = parse(raw);
    if (!data) return reply(400);

    const token = process.env.ADVISORY_TOKEN;
    const url = process.env.ADVISORY_WORKSPACE_URL;
    if (!token || !url || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) return reply(503);
    const digest = (value: string) => createHmac('sha256', token).update(value).digest('hex');
    const client = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for') || data.request.email;
    if (limited(digest(client), Date.now())) return reply(429);
    // An identical retry must be safe even if Google saved the row but the response timed out.
    const id = digest(JSON.stringify(data.request));
    try {
      const signal = AbortSignal.timeout(20000);
      let result = await fetch(url, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, redirect: 'manual', signal,
        body: JSON.stringify({ token, id, ...data.request, touch: data.touch })
      });
      // ContentService serves results via a single-use URL. Never forward the POST or its token.
      if (result.status === 302 || result.status === 303) {
        const target = new URL(result.headers.get('location')!);
        if (target.origin !== 'https://script.googleusercontent.com') return reply(502);
        result = await fetch(target, { redirect: 'error', signal });
      }
      if (!result.ok) return reply(502);
      const receipt = await result.json();
      if (receipt?.saved !== true || receipt.id !== id) return reply(receipt?.limited ? 429 : 502);
      if (!receipt.notified) console.warn('Advisory notification pending');
      return reply(200);
    } catch {
      return reply(502);
    }
  }
};
