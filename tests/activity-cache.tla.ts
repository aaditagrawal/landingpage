// Two /experience renders on one globalThis during a single cold or stale interval.
let renders = 0;
let pending = 0;
let fresh = false;

export function render() {
  if (renders === 2) return;
  renders++;
  if (fresh || pending > 0) return; // getActivityCharts reuses cache.pending before awaiting
  pending++;
}

// Promise.all resolves after both charts have returned data or an empty fallback.
export function publish() {
  if (pending === 0) return;
  pending--;
  fresh = true;
}

export function singleFlight(): boolean {
  return pending <= 1;
}
