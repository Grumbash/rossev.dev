import { beforeAll, expect, setDefaultTimeout, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { TOPIC_EMAILS } from '../src/data/profile';
import { buildSite } from './fixtures/build';

setDefaultTimeout(120_000);
beforeAll(buildSite);
const read = (file: string) => readFileSync('dist/' + file, 'utf8');
const study = 'research/engineering-organizations-in-the-agentic-era/';
const benchmark = 'benchmarking-review-models-on-our-own-prs';
const cost = 'what-one-pr-costs-us';

for (const prefix of ['', 'ru/']) {
  const path = (route: string) => '/' + prefix + route;
  const page = (route: string) => read(prefix + route + 'index.html');

  test(path('research/') + ' separates published work, experiments and plans', () => {
    const home = page('');
    const index = page('research/');
    expect(home).toContain('href="' + path('research/') + '"');
    expect(home).toContain('href="' + path(study) + '"');
    expect(index).toContain('href="' + path(study) + '"');
    for (const slug of [benchmark, cost]) {
      for (const html of [home, index, page(study)]) expect(html).toContain('href="' + path('writing/' + slug + '/') + '"');
    }
    for (const slug of ['sleep-agent-learning-from-experience', 'handoff-prompt-is-the-roadmap']) {
      expect(index).toContain(path('writing/' + slug + '/'));
    }
    expect(index).toContain(prefix ? 'В планах' : 'Planned');
    expect(index).toContain(prefix ? 'Эксперимент' : 'Experiment');
    expect(index).toContain(prefix ? 'Публикация' : 'Publication');
  });

  test(path(study) + ' has a direct invitation, limits, metadata and a working local link graph', () => {
    const html = page(study);
    expect(html).toContain(prefix ? 'Ищу участников' : 'Recruiting participants');
    expect(TOPIC_EMAILS.research).toBe('research@rossev.dev');
    expect(html).toContain('href="https://cal.com/rossev/research-interview?');
    expect(html).toContain('mailto:' + TOPIC_EMAILS.research + '?subject=');
    expect(html).toContain('>' + TOPIC_EMAILS.research + '</a>');
    expect(html).toMatch(prefix ? /обезличенн/i : /anonymized/i);
    expect(html).toMatch(prefix ? /CTO/ : /VPs of Engineering/);
    expect(html).not.toMatch(/"@type":"(?:ScholarlyArticle|Dataset)"/);
    for (const route of [study, 'research/']) {
      const url = 'https://rossev.dev' + path(route);
      expect(read('sitemap-0.xml')).toContain('<loc>' + url + '</loc>');
      const body = page(route);
      expect(body).toContain('property="og:url" content="' + url + '"');
      const image = body.match(/property="og:image" content="https:\/\/rossev.dev(.*?)"/)?.[1];
      expect(image).toBeDefined();
      expect(image).not.toBe('/og-card.png');
      const png = readFileSync('dist' + image);
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
      for (const [, href] of body.matchAll(/<a\b[^>]*href="(\/[^"?#]*)/g)) {
        expect(existsSync('dist' + href + (href.endsWith('/') ? 'index.html' : '')), href).toBe(true);
      }
    }
  });
}
