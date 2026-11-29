// Run: npm test (node's built-in runner; Node 22.18+ strips the types).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getSignals } from './signals.ts';

const reply = (body: unknown, ok = true) => (async () => ({ ok, json: async () => body })) as unknown as typeof fetch;

test('a failed fetch hides both signals', async () => {
  const s = await getSignals((async () => { throw new Error('offline'); }) as typeof fetch);
  assert.equal(s.lastDeploy, null);
  assert.equal(s.commitsWeek, null);
});

test('a rate-limited reply (403) hides both signals', async () => {
  const s = await getSignals(reply({ message: 'API rate limit exceeded' }, false));
  assert.equal(s.lastDeploy, null);
  assert.equal(s.commitsWeek, null);
});

test('good replies give a date and a count', async () => {
  const fetcher = (async (url: string) => ({
    ok: true,
    json: async () => (url.includes('/search/')
      ? { total_count: 39, incomplete_results: false }
      : { commit: { committer: { date: '2026-11-29T19:33:31Z' } } }),
  })) as unknown as typeof fetch;
  const s = await getSignals(fetcher);
  assert.equal(s.commitsWeek, 39);
  assert.equal(s.lastDeploy?.toISOString(), '2026-11-29T19:33:31.000Z');
});

test('incomplete search results are not shown', async () => {
  const s = await getSignals(reply({ total_count: 5, incomplete_results: true }));
  assert.equal(s.commitsWeek, null);
});
