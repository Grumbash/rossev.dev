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

    test('a shared link previews the advisory offer', () => {
      const html = page(route);
      expect(html).toContain('property="og:image" content="https://rossev.dev/og/advisory.png"');
      expect(html).toContain('name="twitter:image" content="https://rossev.dev/og/advisory.png"');
      const png = readFileSync('dist/og/advisory.png');
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    });

    test('two individually priced email requests, separate from the intro calendar', () => {
      const html = page(route);
      expect(html).not.toContain('href="https://cal.com/');
      const main = html.split(/<main\b/)[1].split('<footer')[0];
      const requests = links(main).filter(h => h.startsWith('mailto:')).map(h => new URL(h));
      expect(requests.length).toBe(2);
      expect(new Set(requests.map(u => u.searchParams.get('subject'))).size).toBe(2);
      for (const u of requests) {
        expect(u.pathname).toBe(TOPIC_EMAILS.advisory);
        expect(u.searchParams.get('body')).toBeTruthy();
      }
      expect(main).toContain('$300');
      expect(main).toMatch(/\$1[,\s\u00a0]200/);
      expect(main).toMatch(/60 (?:min|мин)/);
      expect(main).toMatch(/48 (?:hours|час)/);
      expect(main).toContain('data-copy="' + TOPIC_EMAILS.advisory + '"');
      expect(main).toContain(TOPIC_EMAILS.advisory);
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
