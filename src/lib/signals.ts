// Two GitHub signals, read once at build time from the public API (no token: public repos only).
// A failed or odd response gives null, and the page hides that signal instead of showing a made-up value.

const OWNER = 'DarkoKuzmanovic';

async function getJson(url: string, fetcher: typeof fetch): Promise<any> {
  try {
    const res = await fetcher(url, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'quz.ma-build' },
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export interface Signals {
  lastDeploy: Date | null; // newest commit on quz.ma's main: Workers Builds deploys every push to main
  commitsWeek: number | null; // commits authored in the last 7 days, in public repos Darko owns
  checked: Date;
}

export async function getSignals(fetcher: typeof fetch = fetch, now = new Date()): Promise<Signals> {
  const since = new Date(now.getTime() - 7 * 864e5).toISOString().slice(0, 10);
  // user: limits the search to repos Darko owns, so org repos (work) never count.
  const q = encodeURIComponent(`author:${OWNER} user:${OWNER} author-date:>=${since}`);
  const [main, search] = await Promise.all([
    getJson(`https://api.github.com/repos/${OWNER}/quz.ma/commits/main`, fetcher),
    getJson(`https://api.github.com/search/commits?q=${q}&per_page=1`, fetcher),
  ]);
  const date = new Date(main?.commit?.committer?.date ?? NaN);
  const count = search?.incomplete_results === false ? search.total_count : null;
  return {
    lastDeploy: Number.isNaN(date.getTime()) ? null : date,
    commitsWeek: Number.isInteger(count) && count >= 0 ? count : null,
    checked: now,
  };
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Belgrade' });
