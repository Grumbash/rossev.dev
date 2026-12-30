// One public landing page per tab. Keep neither arbitrary referrers nor query strings.
export type Touch = { source: string; medium: string; campaign: string; landing: string };
const channels: Record<string, string> = {
  'chatgpt.com': 'chatgpt.com', 'chat.openai.com': 'chatgpt.com', 'perplexity.ai': 'perplexity.ai',
  'claude.ai': 'claude.ai', 'gemini.google.com': 'gemini.google.com', 'copilot.microsoft.com': 'copilot.microsoft.com',
  'linkedin.com': 'linkedin', 'lnkd.in': 'linkedin', 'dev.to': 'dev.to', 'github.com': 'github',
  'instagram.com': 'instagram', 'reddit.com': 'reddit', 'news.ycombinator.com': 'hackernews',
  'google.com': 'google', 'bing.com': 'bing', 'duckduckgo.com': 'duckduckgo', 'yandex.ru': 'yandex'
};
const sources = new Set([...Object.values(channels), 'chatgpt', 'perplexity', 'claude', 'gemini',
  'devto', 'twitter', 'x', 'telegram', 'newsletter', 'youtube', 'referral', 'unknown']);
const media = new Set(['social', 'organic', 'referral', 'email', 'post', 'paid', 'cpc', 'ai', 'unknown']);
const slug = /^(?:[a-z][a-z0-9_-]{0,63})?$/;
const path = /^\/(?:ru\/)?(?:[a-z0-9-]+\/)*$/;

export function validTouch(t: Touch): boolean {
  return !!t && sources.has(t.source) && media.has(t.medium)
    && typeof t.campaign === 'string' && slug.test(t.campaign)
    && typeof t.landing === 'string' && t.landing.length <= 160 && path.test(t.landing);
}

export function firstTouch(landing: string, search: string, referrer: string, stored?: string | null): Touch {
  if (stored) {
    try {
      const t = JSON.parse(stored);
      if (validTouch(t)) return { source: t.source, medium: t.medium, campaign: t.campaign, landing: t.landing };
    } catch { /* Ignore a damaged or older session. */ }
  }
  const query = new URLSearchParams(search);
  const tag = (key: string) => {
    const values = query.getAll('utm_' + key);
    return values.length === 1 ? values[0].toLowerCase() : '';
  };
  let source = 'unknown';
  try {
    const { hostname } = new URL(referrer);
    const domain = Object.keys(channels).find(d => hostname === d || hostname.endsWith('.' + d));
    if (domain) source = channels[domain];
    else if (hostname !== 'rossev.dev' && (typeof location === 'undefined' || hostname !== location.hostname)) source = 'referral';
  } catch { /* Direct or unavailable. */ }
  const tagged = sources.has(tag('source'));
  if (tagged) source = tag('source');
  let medium = ['google', 'bing', 'duckduckgo', 'yandex'].includes(source) ? 'organic'
    : source === 'unknown' ? 'unknown' : 'referral';
  if (tagged && media.has(tag('medium'))) medium = tag('medium');
  const campaign = tagged && slug.test(tag('campaign')) ? tag('campaign') : '';
  return { source, medium, campaign, landing };
}

export function bookingLink(href: string, touch: Touch): string {
  const url = new URL(href);
  const params = url.searchParams;
  if (url.origin !== 'https://cal.com' || !['/rossev/intro', '/rossev/engineering-interview'].includes(url.pathname)
    || ['case', 'research'].includes(params.get('utm_content') || '')) return href;
  params.set('utm_source', touch.source);
  params.set('utm_medium', touch.medium);
  if (touch.campaign) params.set('utm_campaign', touch.campaign);
  // Reserve content for /booked placement. Term is the public entry path, never search text.
  params.set('utm_term', touch.landing);
  return url.href;
}

let current: Touch | undefined;
export function visit(): Touch | undefined {
  if (current) return current;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) return;
  const landing = new URL(canonical.href).pathname;
  if (!path.test(landing) || landing.length > 160 || /^\/(ru\/)?(booked|404|c|research)(\/|$)/.test(landing)) return;
  const key = 'rosev_visit_v1';
  let saved;
  try { saved = sessionStorage.getItem(key); } catch { /* Storage is optional. */ }
  current = firstTouch(landing, location.search, document.referrer, saved);
  try { sessionStorage.setItem(key, JSON.stringify(current)); } catch { /* Page only. */ }
  return current;
}

export function initAttribution() {
  const touch = visit();
  if (!touch) return;
  const update = () => {
    for (const a of document.querySelectorAll<HTMLAnchorElement>('a[data-track="cta_book"][href]')) {
      const href = bookingLink(a.href, touch);
      if (href !== a.href) a.href = href;
    }
  };
  update();
  document.addEventListener('site:lang', update);
  document.addEventListener('htmx:afterSwap', update);
}
