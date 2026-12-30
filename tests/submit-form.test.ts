import { afterEach, beforeEach, expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import api from '../api/submit-form';

const url = 'https://rossev.dev/api/submit-form';
const target = 'https://script.google.com/macros/s/testId/exec';
const email = 'test+advisory@example.com';
const token = 'a'.repeat(64);
const fields = { email, service: 'call', lang: 'ru', answer0: '=1+2', answer1: 'Голос' };
const realFetch = globalThis.fetch;
const original = { token: process.env.ADVISORY_TOKEN, url: process.env.ADVISORY_WORKSPACE_URL };
let rows: string[][];
let sent: any[];
let mailError = false;

function post(values: Record<string, string> = {}, origin = 'https://rossev.dev') {
  return api.fetch(new Request(url, {
    method: 'POST', headers: { origin, 'x-real-ip': crypto.randomUUID() },
    body: new URLSearchParams({ ...fields, ...values })
  }));
}

beforeEach(() => {
  process.env.ADVISORY_TOKEN = token;
  process.env.ADVISORY_WORKSPACE_URL = target;
  rows = [];
  sent = [];
  mailError = false;
  const props: Record<string, string> = { preview: createHash('sha256').update(token).digest('hex'), BOOK: 'book' };
  // Exercise the actual Apps Script adapter with only Google I/O replaced.
  const receive = runInNewContext(readFileSync('scripts/intake/Code.gs', 'utf8') + '\ndoPost', {
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k: string) => props[k] }) },
    Utilities: { DigestAlgorithm: {}, computeDigest: (_: unknown, s: string) => Array.from(createHash('sha256').update(s).digest()) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) },
    Sheets: { Spreadsheets: { Values: {
      get: () => ({ values: rows }),
      append: (data: any, _book: string, _range: string, options: any) => {
        expect(options.valueInputOption).toBe('RAW');
        rows.push(data.values[0]);
        return { updates: { updatedRows: 1, updatedRange: 'Requests!A2:Q2' } };
      },
      update: (data: any) => { rows.at(-1)![10] = data.values[0][0]; }
    } } },
    MailApp: { sendEmail: (msg: any) => { if (mailError) throw new Error(); sent.push(msg); } },
    ContentService: { MimeType: {}, createTextOutput: (s: string) => ({ setMimeType: () => new Response(s) }) }
  });
  globalThis.fetch = (async (input, init) => {
    if (input !== target) throw new Error();
    return receive({ postData: { contents: init!.body } });
  }) as typeof fetch;
});
afterEach(() => {
  globalThis.fetch = realFetch;
  if (original.token) process.env.ADVISORY_TOKEN = original.token;
  else delete process.env.ADVISORY_TOKEN;
  if (original.url) process.env.ADVISORY_WORKSPACE_URL = original.url;
  else delete process.env.ADVISORY_WORKSPACE_URL;
});

test('one plain text receipt even after a retry, with the correct reply address and no leaked answers', async () => {
  for (let i = 0; i < 2; i++) expect(await (await post()).json()).toEqual({ saved: true });
  expect(rows.length).toBe(1);
  expect(rows[0][5]).toBe('=1+2');
  expect(rows[0][10]).toBe('Sent');
  expect(sent.length).toBe(1);
  expect(sent[0].to).toBe('advisory@rossev.dev');
  expect(sent[0].subject).toContain('[Preview] Technical Debugging Session');
  expect(sent[0].noReply).toBe(true);
  expect(sent[0].body.split('\n')[0]).toContain(email);
  expect(sent[0].body).toContain('Голос');
});

test('a failed email cannot lose a saved investigation', async () => {
  mailError = true;
  expect((await post({ service: 'diagnostics', lang: 'en' })).status).toBe(200);
  expect(rows[0][2]).toBe('Technical Diagnostics');
  expect(rows[0][10]).toBe('Failed');
  expect(rows[0][12]).toBe('New');
});

test('invalid submissions cannot reach the ledger or choose a recipient', async () => {
  expect((await api.fetch(new Request(url))).status).toBe(405);
  expect((await post({}, 'https://invalid.example')).status).toBe(403);
  for (const bad of [{ website: 'spam' }, { email: email + '\r\nBcc: a@x.net' }, { answer0: '  ' },
    { lang: 'other' }, { service: 'constructor' }, { answer0: 'a'.repeat(1501) }, { to: email }]) {
    expect((await post(bad)).status).toBe(400);
  }
  expect(rows.length).toBe(0);
  expect(sent.length).toBe(0);
});

test('no success for missing secrets, invalid tokens, redirects to other domains or mismatched receipts', async () => {
  delete process.env.ADVISORY_TOKEN;
  expect((await post()).status).toBe(503);
  process.env.ADVISORY_TOKEN = 'b'.repeat(64);
  expect((await post()).status).toBe(502);
  for (const response of [Response.redirect('https://example.org/'), Response.json({ saved: true, id: 'other' }), new Response('error')]) {
    globalThis.fetch = (async () => response) as typeof fetch;
    expect((await post()).status).toBe(502);
  }
  expect(sent.length).toBe(0);
});

test('both forms keep source alongside the private receipt and ignore attribution changes on retry', async () => {
  const touch = { source: 'chatgpt.com', medium: 'referral', campaign: 'voice-pilot', landing: '/writing/voice-ai-agent-greeting-delay/' };
  for (const service of ['diagnostics', 'call']) {
    expect((await post({ service, ...touch })).status).toBe(200);
    expect((await post({ service })).status).toBe(200);
    expect(rows.at(-1)!.slice(13, 17)).toEqual(Object.values(touch));
    expect(sent.at(-1).body).toContain('chatgpt.com');
  }
  expect(rows).toHaveLength(2);
  expect(sent).toHaveLength(2);
});

test('never write arbitrary tracking text into the ledger', async () => {
  const valid = { source: 'linkedin', medium: 'social', campaign: 'voice', landing: '/' };
  for (const bad of [{ source: 'foo@example.org' }, { medium: '=1+2' }, { campaign: 'a\nb' }, { landing: '/?email=secret' }]) {
    expect((await post({ ...valid, ...bad })).status).toBe(400);
  }
  expect(rows).toHaveLength(0);
});

test('an existing ledger gets headers once, with no write over an occupied column', () => {
  let header = ['Email', 'Request ID', 'Follow-up'];
  let occupied = true;
  let writes = 0;
  const migrate = runInNewContext(readFileSync('scripts/intake/Code.gs', 'utf8') + '\naddAttributionColumns', {
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'book' }) },
    Sheets: { Spreadsheets: {
      get: (_: string, opts: any) => opts.ranges
        ? { sheets: [{ data: [{ rowData: [{ values: [{ userEnteredFormat: { textFormat: { bold: true } } }] }] }] }] }
        : { sheets: [{ properties: { title: 'Requests', sheetId: 9, gridProperties: { columnCount: 26 } } }] },
      Values: {
        get: (_: string, range: string) => ({ values: range === 'Requests!K1:T1' ? [header] : occupied ? [['existing']] : [] })
      },
      batchUpdate: ({ requests }: any) => {
        const update = requests[0].updateCells;
        expect(update.start).toEqual({ sheetId: 9, rowIndex: 0, columnIndex: 13 });
        expect(update.rows[0].values[0].userEnteredFormat.textFormat.bold).toBe(true);
        expect(requests.slice(1).map((r: any) => r.updateDimensionProperties.range.startIndex)).toEqual([13,14,15,16,17,18,19]);
        header = [...header, ...update.rows[0].values.map((cell: any) => cell.userEnteredValue.stringValue)];
        writes++;
      }
    } }
  });
  expect(() => migrate()).toThrow('already in use');
  occupied = false;
  migrate();
  migrate();
  expect(writes).toBe(1);
  expect(header.slice(3)).toEqual(['Source', 'Medium', 'Campaign', 'Landing', 'Qualified', 'Paid USD', 'Paid UTC']);
});
