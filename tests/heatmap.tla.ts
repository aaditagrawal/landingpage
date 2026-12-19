import { compactGithubSvg } from "../src/lib/heatmap.ts";

let score = 0;
let reordered = false;

export function receive(next: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10, reverse: boolean) {
  score = next;
  reordered = reverse;
}

export function completeOrFallback(): boolean {
  const attrs = reordered
    ? `x="12" y="20" data-score="${score}"`
    : `data-score="${score}" x="12" y="20"`;
  const result = compactGithubSvg(`<svg><rect data-score="0" x="0" y="20"/><rect ${attrs}/></svg>`);
  if (score > 4) return result === "";
  const paths =
    score === 0
      ? '<path data-score="0" d="M0 20h10v10h-10zM12 20h10v10h-10z"/>'
      : `<path data-score="0" d="M0 20h10v10h-10z"/><path data-score="${score}" d="M12 20h10v10h-10z"/>`;
  return result.includes(`${paths}</svg>`);
}
