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

test("an incomplete day falls back instead of producing a partial chart", () => {
  for (const attrs of ['data-score="1" y="20"', 'data-score="1" x="12"', 'x="12" y="20"']) {
    expect(compactGithubSvg(`<svg>${first}<rect ${attrs}/></svg>`)).toBe("");
  }
});

test("dated rectangles keep dimensions, month labels and repeated intensities", () => {
  const svg = compactGithubSvg(`<svg width="54" height="32">
    <rect style="fill:#EEEEEE" data-score="1" data-date="2025-12-14" x="27" y="20" width="10" height="10"/>
    <rect data-score="1" data-date="2025-12-21" x="39" y="20" width="10" height="10"/>
    <text x="27" y="10">Dec</text><text x="0" y="30">Sun</text>
  </svg>`);
  expect(svg).toContain('viewBox="0 0 54 32"');
  expect(svg).toContain('<text x="27" y="10">Dec</text>');
  expect(svg).not.toContain("Sun");
  expect(svg).toContain('<path data-score="1" d="M27 20h10v10h-10zM39 20h10v10h-10z"/>');
});
