import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const rubric = JSON.parse(
  readFileSync(new URL("../assets/blank.json", import.meta.url), "utf8"),
);
export function score(entries) {
  if (!Array.isArray(entries) || entries.length !== rubric.length)
    throw Error("Expected 20 checks.");
  const partial = [];
  let total = 0;
  for (const check of rubric) {
    const matches = entries.filter((row) => row?.id === check.id);
    if (matches.length !== 1 || matches[0].name !== check.name)
      throw Error("Missing, duplicated or renamed check " + check.id);
    const { points, evidence } = matches[0];
    if (![0, 2, 5].includes(points))
      throw Error("Use 0, 2 or 5 for check " + check.id);
    if (typeof evidence !== "string" || (points && !evidence.trim()))
      throw Error("Evidence required for check " + check.id);
    if (points !== 5) partial.push(check.name);
    total += points;
  }
  return { total, partial };
}
if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  try {
    if (!process.argv[2]) throw Error("Usage: node score.mjs review.json");
    const { total, partial } = score(
      JSON.parse(readFileSync(process.argv[2], "utf8")),
    );
    console.log(
      "Research coverage " +
        total +
        "/100" +
        (partial.length ? " (provisional)" : ""),
    );
    for (const name of partial) console.log("Open · " + name);
    console.log(
      "Self-reported evidence. This tool validates the record and adds points.",
    );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
