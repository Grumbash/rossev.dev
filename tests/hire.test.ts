import { beforeAll, describe, expect, setDefaultTimeout, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { PROFILE, TOPICS } from '../src/data/profile';
import { PLACEMENTS } from '../src/scripts/analytics';
import { buildSite } from './fixtures/build';

setDefaultTimeout(120_000);

const PAGES = { en: 'dist/hire/index.html', ru: 'dist/ru/hire/index.html' } as const;
const html: Record<string, string> = {};

beforeAll(() => {
  buildSite();
  for (const [l, f] of Object.entries(PAGES)) html[l] = existsSync(f) ? readFileSync(f, 'utf8') : '';
});

const graphOf = (page: string): any[] => {
  const raw = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? '{}';
  const ld = JSON.parse(raw);
  return ld['@graph'] ?? [ld];
};
const hrefs = (page: string) => [...page.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
const fileOf = (path: string) => `dist${path.replace(/[?#].*$/, '')}index.html`;

const PERSON_ID = 'https://rossev.dev/#person';

describe('/hire page', () => {
  test('roles, advisory, research and speaking all have evidence and localized contact topics', () => {
    expect(TOPICS.map(t => t.id)).toEqual(['roles', 'advisory', 'research', 'talks']);
    for (const l of ['en', 'ru'] as const) {
      expect(html[l]).toContain(`<html lang="${l}"`);
      expect(html[l]).toContain(PROFILE.opportunities[l]);
      expect(html[l]).not.toMatch(/hire-diff|#pilot|YAGNI pilot|пилот YAGNI/i);
      for (const topic of TOPICS) {
        expect(html[l]).toContain(`id="${topic.id}"`);
        expect(html[l]).toContain(topic.name[l]);
        expect(html[l]).toContain(topic.text[l]);
        expect(topic.proof.length).toBeGreaterThan(0);
      }
    }
  });

  test('the first section offers an interview, CV and direct email before the other topics', () => {
    for (const l of ['en', 'ru'] as const) {
      const main = html[l].split(/<main\b/)[1].split('</main>')[0];
      const first = main.split('id="advisory"')[0].split('class="hire-jump"')[0];
      expect(first).toContain('id="roles"');
      expect(first).toContain(PROFILE.opportunities[l]);
      expect(first).toContain(l === 'en' ? 'Book a 30-minute interview' : 'Собеседование на 30 минут');
      expect(first).toContain('Google Meet');
      expect(first).toContain('https://cal.com/rossev/engineering-interview?');
      expect(first).toMatch(/<a\b[^>]*href="\/gleb-rosev-cv\.pdf"[^>]*target="_blank"/);
      expect(first).toContain('href="mailto:gleb@rossev.dev"');
      expect(first).not.toContain('data-letter=');
      expect(first).not.toContain('expert-advisory-call');
    }
  });

  test('shows no prices: the first step is a call', () => {
    // The print-only CV (tests/print.test.ts) is a CV, not an offer: its "$10M+ in investment" is no price.
    for (const l of ['en', 'ru'] as const) expect(html[l].replace(/<section[^>]*class="print-cv"[\s\S]*?<\/section>/, '')).not.toMatch(/[$€₽]\s?\d|\d\s?(?:USD|EUR)/);
  });

  test('every cal.com link is tagged with the hire placement', () => {
    expect(PLACEMENTS as readonly string[]).toContain('hire');
    for (const l of ['en', 'ru'] as const) {
      const cal = [...html[l].matchAll(/<a[^>]+href="(https:\/\/cal\.com[^"]+)"[^>]*>/g)];
      expect(cal.length).toBeGreaterThan(0);
      for (const [tag, href] of cal) {
        const link = new URL(href.replace(/&amp;/g, '&'));
        expect(link.searchParams.get('utm_content')).toBe('hire');
        expect(link.pathname).toBe('/rossev/engineering-interview');
        expect(PROFILE.email).toBe('gleb@rossev.dev');
        expect(tag).toContain('data-track-placement="hire"');
      }
    }
  });

  test('every proof link opens a page that exists on the site', () => {
    for (const l of ['en', 'ru'] as const) {
      const local = hrefs(html[l]).filter((h) => h.startsWith('/') && !/\.(pdf|txt|svg|png)$/.test(h));
      for (const h of local) expect(existsSync(fileOf(h)), `${l}: ${h}`).toBe(true);
    }
  });

  test('JSON-LD identifies a personal contact page without employer or service offers', () => {
    for (const l of ['en', 'ru'] as const) {
      const graph = graphOf(html[l]);
      const person = graph.find((n) => n['@type'] === 'Person');
      expect(person?.['@id']).toBe(PERSON_ID);
      expect(person.jobTitle).toBe(PROFILE.title);
      expect(graph.find(n => n['@type'] === 'ContactPage').about['@id']).toBe(PERSON_ID);
      expect(JSON.stringify(graph)).not.toMatch(/YAGNI|worksFor|makesOffer|Service/);
    }
  });
});

describe('links to /hire', () => {
  test('the nav on every page links it in the page language', () => {
    expect(hrefs(readFileSync('dist/index.html', 'utf8'))).toContain('/hire/');
    expect(hrefs(readFileSync('dist/ru/index.html', 'utf8'))).toContain('/ru/hire/');
    expect(hrefs(readFileSync('dist/how-its-built/index.html', 'utf8'))).toContain('/hire/');
  });

  test('the sitemap lists both languages', () => {
    const xml = readFileSync('dist/sitemap-0.xml', 'utf8');
    expect(xml).toContain('<loc>https://rossev.dev/hire/</loc>');
    expect(xml).toContain('<loc>https://rossev.dev/ru/hire/</loc>');
  });

  test('/llms.txt names the same topics and links to the study', () => {
    const llms = readFileSync('dist/llms.txt', 'utf8');
    const section = llms.split('\n## ').find((s) => s.startsWith('Work with me')) ?? '';
    expect(section).toContain('https://rossev.dev/hire/');
    for (const topic of TOPICS) expect(section).toContain(topic.name.en);
    expect(section).toContain(PROFILE.opportunities.en);
    expect(llms).toContain('https://rossev.dev/research/engineering-organizations-in-the-agentic-era/');
  });
});
