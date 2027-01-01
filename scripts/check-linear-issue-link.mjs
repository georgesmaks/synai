#!/usr/bin/env node
const [, , prTitle = "", headBranch = ""] = process.argv;
const source = `${prTitle} ${headBranch}`;
const match = source.match(/\bSYN-\d+\b/);

if (!match) {
  console.error("Missing Linear issue reference. Add SYN-123 to the PR title or head branch.");
  process.exit(1);
}

console.log(`Linear issue reference detected: ${match[0]}`);
