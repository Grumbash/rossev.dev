// What Google, answer engines and a skeptical reader see about Gleb must agree
// across the page, its JSON-LD and llms.txt. Checks the built output, not the source.
import { beforeAll, describe, expect, setDefaultTimeout, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { buildSite } from './fixtures/build';

// Bun 1.3 rejects a per-hook timeout; the build in beforeAll needs more than the 5s default.
setDefaultTimeout(120_000);

let html = '';
let llms = '';
let graph: any[] = [];

beforeAll(() => {
  buildSite();
  html = readFileSync('dist/index.html', 'utf8');
  llms = readFileSync('dist/llms.txt', 'utf8');
  const raw = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? '{}';
  const ld = JSON.parse(raw);
  graph = ld['@graph'] ?? [ld];
});

const byType = (t: string) => graph.find((n) => n['@type'] === t);
const visibleEn = () =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<span class="lang-ru">[\s\S]*?<\/span>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
describe('identity', () => {
  test('the public contact is the work inbox and the intro calendar stays on Cal.com', () => {
    const inbox = 'gleb@rossev.dev';
    expect(byType('Person').email).toBe('mailto:' + inbox);
    expect(llms).toContain('**Email**: ' + inbox);
    expect(readFileSync('dist/gleb-rosev.vcf', 'utf8')).toContain('EMAIL;TYPE=INTERNET:' + inbox);
    for (const prefix of ['', 'ru/']) {
      const home = readFileSync('dist/' + prefix + 'index.html', 'utf8');
      expect(home).toContain(`href="mailto:${inbox}"`);
      expect(home).toContain(`data-copy="${inbox}"`);
      expect(home).toContain('href="https://cal.com/rossev/intro?');
    }
  });

  test('JSON-LD is a graph: ProfilePage about a Person with a stable @id', () => {
    const person = byType('Person');
    const page = byType('ProfilePage');
    expect(person?.['@id']).toBe('https://rossev.dev/#person');
    expect(page?.mainEntity?.['@id']).toBe('https://rossev.dev/#person');
    expect(byType('WebSite')).toBeDefined();
  });

  test('the Person carries both spellings, a url, an image and what he knows', () => {
    const person = byType('Person');
    expect(person.alternateName).toContain('Gleb Rossev');
    expect(person.url).toBe('https://rossev.dev/');
    expect(person.image).toMatch(/^https:\/\/rossev\.dev\//);
    expect(person.knowsAbout?.length).toBeGreaterThan(3);
    expect(person.jobTitle).toBe('AI Engineer');
    expect(person.worksFor).toBeUndefined();
  });

  test('the profile and llms.txt agree without repeating a third-person bio in the hero', () => {
    const summary = byType('Person').description;
    expect(summary).toContain('Gleb Rosev (also spelled Rossev) is an AI engineer');
    expect(llms).toContain(summary);
  });

  test('past roles stay in the past on all public profile surfaces', () => {
    const read = (path: string) => readFileSync('dist/' + path, 'utf8');
    for (const page of ['index.html', 'hire/index.html', 'booked/index.html', 'c/index.html', 'research/index.html']) {
      for (const prefix of ['', 'ru/']) {
        expect(read(prefix + page)).not.toMatch(/worksFor|label-now|Nov 2026 — Present|ноя 2026 — сейчас|I work at YAGNI|Now: Founding Engineer|Сейчас: Founding Engineer/);
      }
    }
    for (const f of ['gleb-rosev.vcf', 'site.webmanifest', 'linkedin-banner.svg', 'og-card.svg']) {
      expect(read(f)).not.toContain('YAGNI');
    }
    expect(read('gleb-rosev.vcf')).toContain('TITLE:AI Engineer');
    expect(llms).toContain('2026-12-11');
    expect(llms).not.toMatch(/Current Role|all in on YAGNI/);
  });

  test('llms.txt opens with the same third-person sentence', () => {
    const line = llms.split('\n').find((l) => l.startsWith('Gleb Rosev (also spelled Rossev) is'));
    expect(line).toBeDefined();
    expect(llms.indexOf(line!)).toBeLessThan(400);
  });
});

describe('facts agree everywhere', () => {
  test('the Kingpin -80% is called feedback analysis time, never triage', () => {
    for (const text of [visibleEn(), llms]) expect(text).not.toMatch(/triage time/i);
    expect(visibleEn()).toMatch(/-80%\s*Feedback analysis time/i);
  });

  test('the timeline, case studies, print CV and machine-readable profile share the confirmed dates', () => {
    for (const [company, en, ru] of [
      ['kingpin', 'Sep 2024 — Nov 2025', 'сен 2024 — ноя 2025'],
      ['sully', 'Nov 2025 — Oct 2026', 'ноя 2025 — окт 2026'],
      ['yagni', 'Nov 2026 — Dec 2026', 'ноя 2026 — дек 2026']
    ]) {
      expect(llms).toContain(en);
      for (const route of ['', 'hire/', 'cases/' + company + '/']) {
        expect(readFileSync('dist/' + route + 'index.html', 'utf8')).toContain(en);
        expect(readFileSync('dist/ru/' + route + 'index.html', 'utf8')).toContain(ru);
      }
    }
  });

  test('the first-week PR count does not imply a measured share of agent work', () => {
    expect(visibleEn()).toMatch(/28 PRs\s*Merged in my first week/);
    for (const text of [visibleEn(), readFileSync('dist/ru/index.html', 'utf8'), llms]) {
      expect(text).not.toMatch(/89%|98% (of the code|кода)|97% (of the planning|планирования)/);
    }
  });
});
