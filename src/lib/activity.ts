const FETCH_TIMEOUT_MS = 4000;
const ACTIVITY_TTL_MS = 30 * 60 * 1000;

export async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

export async function getActivityCharts(load: () => Promise<[string, string]>) {
  let activity = globalThis.__activityCharts;
  if (!activity || Date.now() - activity.at > ACTIVITY_TTL_MS) {
    const [githubSvg, giteaSvg] = await load();
    activity = { githubSvg, giteaSvg, at: Date.now() };
    globalThis.__activityCharts = activity;
  }
  return activity;
}
