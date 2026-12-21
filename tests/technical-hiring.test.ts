import { beforeAll, describe, expect, setDefaultTimeout, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { SKILL_USAGE, TOPIC_EMAILS } from '../src/data/profile';
import { t } from '../src/i18n';
import { buildSite } from './fixtures/build';

setDefaultTimeout(120_000);
beforeAll(buildSite);
const page = (path: string) => readFileSync('dist' + path + 'index.html', 'utf8');
const links = (html: string) => [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map(m => m[1].replace(/&amp;/g, '&'));

test('hiring skill highlights the recent AI hire and the earlier team', () => {
  expect(SKILL_USAGE['Technical Hiring']).toEqual(['exp-kingpin', 'exp-battlepro']);
  const profile = readFileSync('dist/llms.txt', 'utf8');
  expect(profile).toContain('until the engineer joined');
  expect(profile).toContain('https://rossev.dev/technical-hiring/');
});

for (const lang of ['en', 'ru'] as const) {
  const prefix = lang === 'en' ? '/' : '/ru/';
  const route = prefix + 'technical-hiring/';
  const d = t(lang).technicalHiring;
  describe(route, () => {
    test('separates assessing a finalist from applying to employ Gleb', () => {
      const hire = page(prefix + 'hire/');
      expect(hire.split('id="advisory"')[0]).not.toContain(route);
      for (const source of [hire, page(prefix + 'advisory/'), page(prefix + 'cases/kingpin/'),
        page(prefix + 'writing/javascript-interview-2027/'), page(prefix + 'partials/case-kingpin/')]) {
        expect(links(source)).toContain(route);
      }
      expect(links(page(prefix))).not.toContain(route);
      expect(readFileSync('dist/sitemap-0.xml', 'utf8')).toContain('https://rossev.dev' + route);
    });

    test('publishes the fictional example without a fee, a booking link or a candidate upload', () => {
      const html = page(route);
      const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]);
      expect(ld.url).toBe('https://rossev.dev' + route);
      expect(ld.offers).toBeUndefined();
      expect(html).toContain('/og/technical-hiring.png');
      expect(html).toContain(d.sample);
      expect(html).toContain(d.limit);
      expect(html).toContain('id="sample"');
      expect(html).toContain('href="#sample"');
      expect(html).toContain(d.observations[3][1]);
      // Inlined font data can contain random sequences such as "2uSd".
      const markup = html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
      expect(/[$€£]\s*\d|\b\d+\s*(?:USD|EUR)\b|<form\b|\/cal\.com\/|\.pdf#page|Technical-Hiring\.pdf/i.test(markup)).toBe(false);
      const requests = links(html).filter(h => h.startsWith('mailto:')).map(h => new URL(h));
      expect(requests.length).toBeGreaterThan(1);
      expect(requests.every(u => u.pathname === TOPIC_EMAILS.advisory)).toBe(true);
      expect(requests[0].searchParams.get('subject')).toBe(d.subject);
      expect(requests[0].searchParams.get('body')).toBe(d.body);
      expect(html).toContain('data-copy="' + TOPIC_EMAILS.advisory + '"');
    });

    test('evaluation has a release rule and its own public sample', () => {
      const html = page(prefix + 'advisory/');
      expect(html).toContain('id="evaluation"');
      const pilot = html.split('id="evaluation"')[1].split('</article>')[0];
      expect(pilot).toContain(t(lang).advisory.evaluation.rule);
      expect(pilot).toContain(t(lang).advisory.evaluation.outcome);
      expect(pilot).toContain(t(lang).advisory.evaluation.retest);
      expect(pilot).toContain(t(lang).advisory.evaluation.cost);
    });
  });
}
