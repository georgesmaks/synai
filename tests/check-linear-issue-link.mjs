import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const validator = path.join(here, "..", "scripts", "check-linear-issue-link.mjs");

const cases = [
  { name: "issue key in PR title", title: "SYN-263: wire GitHub sync", branch: "feature/sync", expected: 0 },
  { name: "issue key in branch", title: "Wire GitHub sync", branch: "SYN-263/linear-github-sync", expected: 0 },
  { name: "no issue key", title: "Wire GitHub sync", branch: "feature/linear-github-sync", expected: 1 },
  { name: "case-sensitive issue key", title: "syn-263: wire sync", branch: "feature/sync", expected: 1 },
];

for (const item of cases) {
  const result = spawnSync(process.execPath, [validator, item.title, item.branch], { encoding: "utf8" });
  assert.equal(result.status, item.expected, `${item.name}: expected exit ${item.expected}, got ${result.status}. stderr=${result.stderr}`);
}
console.log(`PASS: ${cases.length} Linear issue-link cases`);
