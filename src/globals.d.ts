type ActivityCharts = { githubSvg: string; giteaSvg: string; at: number };
type ActivityChartsCache = { current?: ActivityCharts; pending?: Promise<ActivityCharts> };

/**
 * Build-time memo shared by every render of /experience in a single `astro build`
 * (and across dev-server module reloads), so the upstream chart APIs are hit once.
 */
declare var __activityCharts: ActivityChartsCache | undefined;
