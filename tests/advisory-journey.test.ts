import { beforeAll, expect, setDefaultTimeout, test } from 'bun:test';
import { buildSite } from './fixtures/build';
import { hasChrome, probeServer } from './fixtures/probe';

setDefaultTimeout(120_000);
beforeAll(buildSite);

test.skipIf(!hasChrome())('an intake retry keeps the campaign and translates the error without losing the issue', async () => {
  // The browser never contacts an intake endpoint. Only the second synthetic attempt succeeds.
  const server = probeServer(() => `<script>
    window.addEventListener('load', async () => {
      const form = document.querySelector('#call form');
      const issue = form.elements.answer0;
      const status = form.querySelector('[role=status]');
      const fetchPage = window.fetch.bind(window);
      const attempts = [];
      window.fetch = async (url, options) => {
        if (url !== form.action) return fetchPage(url, options);
        attempts.push(Object.fromEntries(options.body));
        return Response.json({ saved: attempts.length === 2 });
      };
      form.closest('details').open = true;
      form.elements.email.value = 'test@example.com';
      issue.value = 'synthetic missing greeting';
      const submit = async () => {
        form.requestSubmit();
        while (form.querySelector('[type=submit]').disabled) await new Promise(r => setTimeout(r, 10));
      };
      await submit();
      const switched = new Promise(r => document.addEventListener('site:lang', r, { once: true }));
      document.querySelector('a[data-lang-switch]').click();
      await switched;
      const after = { text: status.textContent, issue: issue.value,
        booking: Object.fromEntries(new URL(document.querySelector('a[data-track=cta_book]').href).searchParams) };
      await submit();
      const result = document.createElement('pre');
      result.id = '__probe';
      result.textContent = JSON.stringify({ attempts, after, success: status.textContent, cleared: !issue.value });
      document.body.append(result);
    });
  </script>`);
  try {
    const r = await server.run('/advisory/?utm_source=chatgpt.com&utm_campaign=voice-pilot', 'retry');
    expect(r.after.issue).toBe('synthetic missing greeting');
    expect(r.after.text).toContain('Не удалось подтвердить');
    expect(r.after.booking).toMatchObject({ lang: 'ru', utm_source: 'chatgpt.com', utm_campaign: 'voice-pilot', utm_content: 'advisory' });
    expect(r.attempts.map((a: any) => a.lang)).toEqual(['en', 'ru']);
    for (const attempt of r.attempts)
      expect(attempt).toMatchObject({ source: 'chatgpt.com', campaign: 'voice-pilot', landing: '/advisory/' });
    expect(r.success).toContain('Заявка принята');
    expect(r.cleared).toBe(true);
  } finally {
    server.stop();
  }
});
