import { expect, test } from 'bun:test';
import { calUrl } from '../src/scripts/analytics';
import { firstTouch, bookingLink } from '../src/scripts/attribution';

const landing = '/writing/voice-ai-agent-greeting-delay/';
const search = '?utm_source=linkedin&utm_medium=social&utm_campaign=voice-pilot&utm_content=reader&email=secret@example.org';
const touch = firstTouch(landing, search, 'https://www.google.com/private?name=secret');

test('the first campaign survives internal navigation and language changes without carrying the raw URL', () => {
  expect(touch).toEqual({ source: 'linkedin', medium: 'social', campaign: 'voice-pilot', landing });
  expect(firstTouch('/ru/advisory/', '?utm_source=google', '', JSON.stringify(touch))).toEqual(touch);
  const link = new URL(bookingLink(calUrl('advisory', 'ru'), touch));
  expect(Object.fromEntries(link.searchParams)).toEqual({
    lang: 'ru', utm_source: 'linkedin', utm_medium: 'social', utm_campaign: 'voice-pilot',
    utm_content: 'advisory', utm_term: landing
  });
  for (const placement of ['case', 'research'] as const)
    expect(bookingLink(calUrl(placement), touch)).toBe(calUrl(placement));
  expect(bookingLink('https://example.org/?utm_content=nav', touch)).toBe('https://example.org/?utm_content=nav');
});

test('recognize known referrers, discard private paths, malformed fields and untrusted stored data', () => {
  const chat = firstTouch('/', '', 'https://chatgpt.com/c/private');
  expect(chat).toEqual({ source: 'chatgpt.com', medium: 'referral', campaign: '', landing: '/' });
  expect(firstTouch('/', '', 'https://www.google.com/search?q=foo').medium).toBe('organic');
  expect(firstTouch('/', '?utm_source=chatgpt.com', '').source).toBe('chatgpt.com');
  for (const bad of ['{', 'null', '{"source":"a@b.com"}', '{"source":"linkedin","medium":"social","campaign":"=bad","landing":"/"}']) {
    const next = firstTouch('/ru/', '?utm_source=a@b.com&utm_campaign=hidden%40example.org', 'https://chatgpt.com.evil.example/', bad);
    expect(next).toEqual({ source: 'referral', medium: 'referral', campaign: '', landing: '/ru/' });
  }
  expect(firstTouch('/', '?utm_source=google&utm_source=linkedin', '').source).toBe('unknown');
  expect(firstTouch('/', '', 'https://rossev.dev/advisory/').source).toBe('unknown');
});
