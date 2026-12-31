import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = path => readFileSync(path, "utf8");
const base = "https://manit0717.github.io/frame-to-flow/";
test("sitemap and canonical URLs use the current Pages base", () => {
  const sitemap = read("docs/sitemap.xml");
  for (const [file, route] of [["index.html", ""], ["3d-website-research.html", "3d-website-research.html"], ["no-27/index.html", "no-27/"]]) {
    const url = base + route;
    assert.ok(sitemap.includes("<loc>" + url + "</loc>"));
    assert.ok(read("docs/" + file).includes('rel="canonical" href="' + url + '"'));
  }
  assert.ok(!sitemap.includes("/apex-motion/"));
});
