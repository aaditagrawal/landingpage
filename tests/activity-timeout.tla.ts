// One fetchWithTimeout request, from fetch() to res.text() or res.json().
let phase = "headers";
let expired = false;

export function receiveHeaders() {
  if (phase !== "headers") return;
  phase = "body";
}

export function finish() {
  if (phase !== "body") return;
  phase = "done";
}

// AbortSignal.timeout remains armed through both headers and body consumption.
export function deadline() {
  if (expired) return;
  expired = true;
  if (phase !== "done") phase = "aborted";
}

export function boundedWait(): boolean {
  return !expired || phase === "aborted" || phase === "done";
}
