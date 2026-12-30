import { beforeAll, expect, setDefaultTimeout, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { hasChrome, probeServer } from './fixtures/probe';
import { buildSite } from './fixtures/build';

setDefaultTimeout(120000);
beforeAll(buildSite);
const site = 'https://rossev.dev';
const read = (route: string) => readFileSync('dist' + route + 'index.html', 'utf8');
const topics = [
  ['voice-ai-consultant', 'sully', 'call', 'voice-ai-agent-greeting-delay', 'debug-voice-ai-latency'],
  ['ai-agent-evaluation', 'yagni', 'evaluation', 'how-to-evaluate-ai-coding-agents-in-production'],
  ['coding-agent-consultant', 'yagni', 'diagnostics', 'benchmarking-review-models-on-our-own-prs', 'what-one-pr-costs-us']
];

for (const prefix of ['/', '/ru/']) {
  for (const [slug, company, offer, ...posts] of topics) {
    const route = prefix + slug + '/';
    test(route + ' is discoverable, attributed and backed by the relevant case and worksheets', () => {
      const page = read(route);
      const action = prefix + 'advisory/#' + offer;
      expect(page).toContain('rel="canonical" href="' + site + route + '"');
      expect(page).not.toContain('noindex');
      expect(page.match(/<h1\b/g)).toHaveLength(1);
      expect(page).toContain('href="' + action + '"');
      expect(page).toContain('data-track="advisory_open"');
      expect(page).toContain('data-track-placement="' + slug + '"');
      expect(read(prefix + 'advisory/')).toContain('href="' + route + '"');
      const study = prefix + 'cases/' + company + '/';
      expect(page).toContain('href="' + study + '"');
      expect(read(study)).toContain('href="' + route + '"');
      for (const article of posts) {
        const path = prefix + 'writing/' + article + '/';
        const post = read(path);
        expect(page).toContain('href="' + path + '#worksheet"');
        expect(post).toContain('href="' + route + '"');
        expect(post).toContain('id="worksheet"');
        expect(post).toContain('<table');
        expect(post).toContain('download=');
        expect(readFileSync('dist/worksheets/' + article + '.csv','utf8').trim().split('\n').length).toBeGreaterThan(2);
      }
      const ld = [...page.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
        .map(m => JSON.parse(m[1])).find(node => node['@type'] === 'Service');
      expect(ld.url).toBe(site + route);
      expect(ld.provider['@id']).toBe(site + '/#person');
      expect(ld.provider.sameAs).toContain('https://dev.to/grumbash');
      expect(ld.offers.url).toBe(site + action);
      expect(ld.offers.price).toBe(offer === 'evaluation' ? undefined : offer === 'call' ? 300 : 1200);
      expect(readFileSync('dist/sitemap-0.xml','utf8')).toContain('<loc>' + site + route + '</loc>');
      expect(readFileSync('dist/llms.txt','utf8')).toContain(site + route);
    });
  }
}

test.skipIf(!hasChrome())('latency intervals stay proportional in a narrow worksheet', async () => {
  const server = probeServer(() => `<script>
    window.addEventListener('load', () => {
      const sheet = document.getElementById('worksheet');
      sheet.style.width = '276px';
      const bars = [...sheet.querySelectorAll('.intervals span')];
      const result = document.createElement('pre');
      result.id = '__probe';
      result.textContent = JSON.stringify(bars.map(el => Math.round(1900 * el.getBoundingClientRect().width / sheet.clientWidth)));
      document.body.append(result);
    });
  </script>`);
  try {
    const widths = await server.run('/ru/writing/debug-voice-ai-latency/', 'chart');
    expect(widths).toEqual([800, 400, 200, 250, 250]);
  } finally {
    server.stop();
  }
});
