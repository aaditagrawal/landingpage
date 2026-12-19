// One fetchWithTimeout request, from fetch() to res.text() or res.json().
let phase = "headers";
let armed = true;
let expired = false;

export function receiveHeaders() {
  if (phase !== "headers") return;
  phase = "body";
  armed = false; // clearTimeout in finally, before the body read
}

export function finish() {
  if (phase !== "body") return;
  phase = "done";
}

// Observe the four-second cutoff after processing any scheduled abort.
export function deadline() {
  if (expired) return;
  expired = true;
  if (armed && phase !== "done") phase = "aborted";
}

export function boundedWait(): boolean {
  return !expired || phase === "aborted" || phase === "done";
}
