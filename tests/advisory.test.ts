import { beforeAll, describe, expect, setDefaultTimeout, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { TOPIC_EMAILS } from '../src/data/profile';
import { buildSite } from './fixtures/build';

setDefaultTimeout(120_000);
beforeAll(buildSite);

const page = (path: string) => readFileSync('dist' + path + 'index.html', 'utf8');
const links = (html: string) => [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map(m => m[1].replace(/&amp;/g, '&'));

for (const prefix of ['/', '/ru/']) {
  const route = prefix + 'advisory/';
  describe(route, () => {
    test('the hero, main navigation and the contact topic all lead to the localized page', () => {
      const home = page(prefix);
      expect(links(home.split('</header>')[0])).toContain(route);
      expect(links(home.match(/<p class="hero-cta-note"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '')).toContain(route);
      expect(links(page(prefix + 'hire/').split('id="advisory"')[1]?.split('</article>')[0] ?? '')).toContain(route);
      expect(readFileSync('dist/sitemap-0.xml', 'utf8')).toContain('https://rossev.dev' + route);
    });

    test('shows experience before the offer, two scoped plans and an inline application for each format', () => {
      const html = page(route);
      const lead = html.split('id="call"')[0];
      expect(lead).toContain('Sully.ai');
      expect(lead).toContain('YAGNI');
      const report = html.split('id="diagnostics"')[1].split('</article>')[0];
      expect(report).toMatch(/one stage|один этап/i);
      expect(report).toMatch(/60[- ](minute|минут)/);
      expect(html).toMatch(/24 hours|24 часов/);
      const samples = html.split('id="examples"')[1].split('</summary>')[1].split('</details>')[0].split('<h3').slice(1);
      expect(samples.length).toBe(2);
      for (const sample of samples) {
        expect(sample).toMatch(/risks|риски/i);
        expect(sample).toMatch(/hypotheses|гипотезы/i);
        expect(sample).toMatch(/pass criteria|критерии проверки/i);
      }
      const forms = html.match(/<form\b[\s\S]*?<\/form>/g) || [];
      expect(forms.length).toBe(2);
      for (const form of forms) {
        expect(form).toContain('method="post"');
        expect(form).toContain('action="/api/submit-form"');
        expect(form).toContain('type="email"');
        expect(form).not.toContain('type="file"');
      }
    });

    test('a shared link previews the advisory offer', () => {
      const html = page(route);
      expect(html).toContain('property="og:image" content="https://rossev.dev/og/advisory.png"');
      expect(html).toContain('name="twitter:image" content="https://rossev.dev/og/advisory.png"');
      const png = readFileSync('dist/og/advisory.png');
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    });

    test('one evaluation inquiry and two priced requests, separate from the intro calendar', () => {
      const html = page(route);
      const calendars = links(html).filter(h => h.startsWith('https://cal.com/'));
      expect(calendars.map(h => new URL(h).pathname)).toEqual(['/rossev/intro']);
      expect(html).not.toContain('expert-advisory-call');
      expect(html).not.toMatch(/Expert (Advisory )?Call/i);
      const main = html.split(/<main\b/)[1].split('<footer')[0];
      const requests = links(main).filter(h => h.startsWith('mailto:')).map(h => new URL(h));
      expect(requests.length).toBe(3);
      expect(new Set(requests.map(u => u.searchParams.get('subject'))).size).toBe(3);
      for (const u of requests) {
        expect(u.pathname).toBe(TOPIC_EMAILS.advisory);
        expect(u.searchParams.get('body')).toBeTruthy();
      }
      const ru = prefix === '/ru/';
      const body = requests[1].searchParams.get('body')!;
      const prompts = ru ? [
        'Что происходит?', 'Чего вы ожидали?', 'Что уже пробовали?',
        'Какой результат сделал бы сессию полезной для вас?', 'Какие технические данные есть для проверки?'
      ] : [
        'What is happening?', 'What did you expect to happen?', 'What have you already tried?',
        'What outcome would make this session valuable?', 'What technical evidence is available?'
      ];
      expect(body.split(/\r?\n/).filter(Boolean)).toEqual(prompts);
      expect(TOPIC_EMAILS.advisory).toBe('advisory@rossev.dev');
      expect(main).toContain(ru ? 'Описать проблему' : 'Submit your problem');
      expect(main).toContain(ru ? 'Запросить техническое расследование' : 'Request a technical investigation');
      expect(main).toContain('$300');
      expect(main).toMatch(/\$1[,\s\u00a0]200/);
      expect(main).toMatch(/60 (?:min|мин)/);
      expect(main).toMatch(/48 (?:hours|час)/);
      expect(main).toContain('data-copy="' + TOPIC_EMAILS.advisory + '"');
      expect(main).toContain(TOPIC_EMAILS.advisory);
    });

    test('the outcome guarantee is confined to one session, with two documented examples', () => {
      const html = page(route);
      const session = html.split('id="call"')[1].split('id="diagnostics"')[0];
      const diagnostics = html.split('id="diagnostics"')[1].split('</article>')[0];
      expect(session).toMatch(/15 (?:min|мин)/);
      expect(session).toMatch(/90 (?:min|мин)/);
      expect(session).toMatch(/in writing|письменно/i);
      expect(session).toMatch(/full refund|верну все|верну всю/i);
      expect(session).toMatch(/<details\b/);
      expect(session).toMatch(/15s → 0s|15 с → 0/);
      expect(session).toContain('Sully.ai');
      expect(session).toContain('Opus');
      expect(session).toContain('Sonnet');
      expect(diagnostics).toMatch(/six hours|шести часов/i);
      expect(diagnostics).toMatch(/48 (?:hours|час)/);
      expect(diagnostics).not.toMatch(/full refund|верну всю|верну все/i);
      const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]);
      expect(ld.offers.map((o: any) => [o.price, o.priceCurrency])).toEqual([[300, 'USD'], [1200, 'USD']]);
    });

    test('four sources of evidence, with links back from the relevant cases and articles', () => {
      const proof = links(page(route));
      for (const path of ['cases/sully/', 'cases/yagni/', 'writing/what-one-pr-costs-us/', 'writing/benchmarking-review-models-on-our-own-prs/']) {
        expect(proof).toContain(prefix + path);
        expect(links(page(prefix + path).split('</header>').at(-1)!)).toContain(route);
      }
      expect(links(page(prefix + 'cases/kingpin/').split('</header>').at(-1)!)).not.toContain(route);
    });
  });
}

for (const prefix of ['/', '/ru/']) {
  test(prefix + 'voice guide connects the incident, a decision and the priced intake', () => {
    const guide = prefix + 'writing/voice-ai-agent-greeting-delay/';
    const advisory = page(prefix + 'advisory/');
    const article = page(guide);
    expect(links(advisory)).toContain(guide);
    expect(links(page(prefix + 'cases/sully/'))).toContain(guide);
    expect(links(article)).toContain(prefix + 'advisory/#call');
    expect(article).toContain('https://rossev.dev' + prefix + 'cases/sully/');
    expect(article).toContain('https://docs.livekit.io/reference/telephony/sip-participant/');
    expect(article).toContain('https://rossev.dev' + guide);
    expect(readFileSync('dist/sitemap-0.xml', 'utf8')).toContain('https://rossev.dev' + guide);
    expect(advisory).toContain('id="evidence"');
    for (const anchor of ['#call', '#diagnostics', '#evaluation', '#intro']) expect(links(advisory)).toContain(anchor);
    expect(advisory).toContain(prefix === '/' ? 'a test your team can rerun' : 'проверку, которую команда сможет повторить');
  });
}
