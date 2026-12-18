import { readFileSync, writeFileSync } from "node:fs";
const { suites, stats } = JSON.parse(readFileSync("results.json", "utf8"));
const rows = [];
function visit(suite) {
  for (const spec of suite.specs) {
    for (const test of spec.tests) {
      const result = test.results.at(-1);
      rows.push({
        name: spec.title,
        browser: test.projectName,
        status: result.status,
        seconds: result.duration / 1000,
      });
    }
  }
  for (const child of suite.suites ?? []) visit(child);
}
suites.forEach(visit);
console.table(rows);
writeFileSync(
  "checks.json",
  JSON.stringify({ seconds: stats.duration / 1000, rows }, null, 2),
);
if (!rows.length || rows.some((row) => row.status !== "passed")) {
  throw Error("The run contains failed or skipped checks, or no cases ran.");
}
