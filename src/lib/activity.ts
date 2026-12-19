const FETCH_TIMEOUT_MS = 4000;
const ACTIVITY_TTL_MS = 30 * 60 * 1000;

export function fetchWithTimeout(url: string): Promise<Response> {
  // fetch resolves at headers. The signal must also cover the subsequent body read.
  return fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
}

export async function getActivityCharts(load: () => Promise<[string, string]>) {
  const cache: ActivityChartsCache = (globalThis.__activityCharts ??= {});
  if (cache.current && Date.now() - cache.current.at <= ACTIVITY_TTL_MS) return cache.current;

  cache.pending ??= load()
    .then(([githubSvg, giteaSvg]) => {
      cache.current = { githubSvg, giteaSvg, at: Date.now() };
      return cache.current;
    })
    .finally(() => {
      cache.pending = undefined;
    });
  return cache.pending;
}
