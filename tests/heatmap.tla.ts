import { compactGithubSvg } from "../src/lib/heatmap.ts";

let score: number | null = 0;
let attrs = 'data-score="0" x="12" y="20"';

export function receive(next: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10, reverse: boolean) {
  score = next;
  attrs = reverse ? `x="12" y="20" data-score="${next}"` : `data-score="${next}" x="12" y="20"`;
}

export function omit(field: "data-score" | "x" | "y") {
  score = null;
  if (field === "data-score") attrs = 'x="12" y="20"';
  if (field === "x") attrs = 'data-score="1" y="20"';
  if (field === "y") attrs = 'data-score="1" x="12"';
}

export function completeOrFallback(): boolean {
  const result = compactGithubSvg(`<svg><rect data-score="0" x="0" y="20"/><rect ${attrs}/></svg>`);
  if (score === null || score > 4) return result === "";
  const paths =
    score === 0
      ? '<path data-score="0" d="M0 20h10v10h-10zM12 20h10v10h-10z"/>'
      : `<path data-score="0" d="M0 20h10v10h-10z"/><path data-score="${score}" d="M12 20h10v10h-10z"/>`;
  return result.slice(result.indexOf(">") + 1) === `${paths}</svg>`;
}
