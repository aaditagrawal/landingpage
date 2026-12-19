import { expect, test } from "bun:test";
import { compactGithubSvg } from "../src/lib/heatmap.ts";

const first = '<rect data-score="0" x="0" y="20"/>';

test("unsupported scores trigger fallback even alongside recognized days", () => {
  for (const score of [5, 9, 10]) {
    const day = `<rect data-score="${score}" x="12" y="20"/>`;
    expect(compactGithubSvg(`<svg>${first}${day}</svg>`)).toBe("");
    expect(compactGithubSvg(`<svg>${day}</svg>`)).toBe("");
  }
});

test("a different attribute order cannot silently drop a day", () => {
  const day = '<rect x="12" y="20" data-score="4"/>';
  const svg = compactGithubSvg(`<svg>${first}${day}</svg>`);
  expect(svg).toContain('<path data-score="0" d="M0 20h10v10h-10z"/>');
  expect(svg).toContain('<path data-score="4" d="M12 20h10v10h-10z"/>');
});
