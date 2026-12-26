import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { score } from "../skills/apex-motion/scripts/score.mjs";
import { progress } from "../skills/apex-motion/assets/scroll-scene.mjs";
import { Script } from "node:vm";
const read = (p) => readFileSync(p, "utf8");
const skill = "skills/apex-motion/";
const sample = JSON.parse(read("docs/no27.json"));

test("skill identity, portable paths and frontmatter", () => {
  const md = read(skill + "SKILL.md");
  assert.match(md, /^---\nname: apex-motion\ndescription: .{1,1024}\n/);
  assert.equal(md.split("\n---\n").length, 2);
  assert.ok(md.length < 15000);
});
test("both studies contain ten source records", () => {
  for (const name of ["immersive", "portfolio"]) {
    const md = read(skill + "references/" + name + ".md");
    assert.equal(md.match(/^## \d+\. \[/gm).length, 10);
  }
});
test("all relative Markdown links and embedded images resolve", () => {
  for (const file of readdirSync(".", { recursive: true }).filter(
    (p) =>
      p.endsWith(".md") &&
      !p.startsWith("node_modules/") &&
      !p.startsWith(".git/"),
  )) {
    const md = read(file);
    for (const m of md.matchAll(/\]\(([^)]+)\)|src="([^"]+)"/g)) {
      const target = m[1] || m[2];
      if (/^(?:https?:|#)/.test(target)) continue;
      assert.ok(
        existsSync(resolve(dirname(file), target.split("#")[0])),
        file + " → " + target,
      );
    }
  }
});
test("progress clamps both ends, respects header and reverses", () => {
  assert.deepEqual(
    [100, 74, -160, -394, -628, -862, -1000, -394, 74].map((y) =>
      progress(y, 936, 74),
    ),
    [0, 0, 0.25, 0.5, 0.75, 1, 1, 0.5, 0],
  );
  assert.equal(progress(0, 0), 0);
});
test("score matches the published record and the empty sheet", () => {
  assert.deepEqual(score(sample), {
    total: 94,
    partial: ["Phone and reflow", "Interaction and frames"],
  });
  assert.equal(score(JSON.parse(read(skill + "assets/blank.json"))).total, 0);
});
test("incomplete, duplicate, invalid and unsupported scores fail", () => {
  assert.throws(() => score(sample.slice(1)));
  for (const change of [{ id: 2 }, { points: 4 }, { evidence: " " }])
    assert.throws(() =>
      score([{ ...sample[0], ...change }, ...sample.slice(1)]),
    );
});
test("demo scripts parse and demo images are local WebP files", () => {
  const root = "examples/no-27/";
  new Script(read(root + "main.js"));
  for (const f of ["index", "lab", "check"]) {
    const html = read(root + f + ".html");
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))
      new Script(m[1]);
  }
  for (const file of ["race", "detail"])
    assert.equal(
      readFileSync(root + file + ".webp")
        .subarray(8, 12)
        .toString(),
      "WEBP",
    );
});
