# Linear–GitHub Continuous Sync Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the single SYN Linear project and the single `georgesmaks/synai` GitHub repository stay linked during day-to-day development, without creating duplicate task trackers.

**Architecture:** Use Linear's native GitHub integration for PR/commit linking and PR lifecycle status automation. Use a repository-level GitHub webhook for commit events. Add a lightweight GitHub Actions check requiring a SYN issue identifier in every pull request. Linear remains the source of truth for tasks; GitHub remains the source of truth for code.

**Tech Stack:** Linear GitHub integration, GitHub repository webhook, GitHub Actions, Node.js (built-in APIs only).

**Spec:** `docs/superpowers/specs/2027-01-01-syn-website-blog-design.md`

## Global Constraints

- One Linear project only: `P-SYN-23`.
- One GitHub repository only: `georgesmaks/synai`.
- Main website stream: `Workstream › Main Website`; branch `website`.
- Blog stream: `Workstream › Blog`; branch `blog`.
- Shared platform stream: `Workstream › Shared Platform`.
- `main` is the approved production baseline; do not push feature changes directly to `main`.
- Never commit API keys, webhook secrets, OAuth tokens or personal data.
- Do not enable GitHub Issues two-way sync; it would duplicate Linear as a task tracker.
- No production deployment, DNS cutover or Blogger publishing as part of this sync task.
- Keep `1s.bot.cd` and `syn-ai.us.ci` independent and unchanged.

## Review Focus

- PR title has an issue key but branch name does not — must pass.
- Branch has an issue key but PR title does not — must pass.
- Neither title nor branch has an issue key — must fail.
- Lowercase or malformed issue key — must fail.
- Untrusted PR titles must be passed as environment values, not interpolated into shell source.

---

### Task 1: Document the canonical synchronization contract

**Files:**
- Create: `docs/linear-sync.md`
- Create: `docs/superpowers/plans/2027-01-01-linear-github-sync.md`

- [x] Record the native integration state and required owner action for the webhook.
- [x] Document exact issue-key syntax, branch naming, PR title naming and source-of-truth rules.
- [x] Document no GitHub Issues mirror and no secret storage in source.
- [x] Verify both docs exist on the feature branch.

### Task 2: Enforce Linear issue linking on pull requests

**Files:**
- Create: `scripts/check-linear-issue-link.mjs`
- Create: `tests/check-linear-issue-link.mjs`
- Create: `.github/workflows/linear-issue-link.yml`

**Interfaces:**
- Script: `node scripts/check-linear-issue-link.mjs <pr-title> <head-branch>` → exit 0 if either value contains `SYN-[0-9]+`, otherwise exit 1.
- Test script: `node tests/check-linear-issue-link.mjs`.

- [x] Write tests for title-only key, branch-only key, missing key and lowercase key.
- [x] Run tests before implementation and confirm the expected failure (missing validator).
- [x] Implement the minimal Node.js validator.
- [x] Run the exact repository test file on Windows Node 26.14.0: PASS (4 cases).
- [x] Add a pull-request workflow on Ubuntu using built-in Node.js and actions/checkout.
- [x] Verify GitHub Actions run #1: success.

### Task 3: Connect the exact repository and verify native sync

**Files:**
- Modify: Linear GitHub integration settings (UI only).
- Modify: GitHub repository webhook settings (UI only).

**Interfaces:**
- Repository: `georgesmaks/synai`.
- Linear project: `P-SYN-23`.
- Team: `SYN`.

- [x] Confirm Linear GitHub organization connection and personal GitHub account are Connected.
- [x] Confirm code access is enabled.
- [x] Enable commit linking in Linear; it is waiting for the repository webhook.
- [ ] Owner completes GitHub sudo-mode confirmation.
- [ ] Install repository-level webhook with the Linear-generated URL and secret; never copy the secret into chat or source.
- [ ] Verify webhook delivery and commit-to-issue linking.
- [x] Verify team PR lifecycle status automation: draft open → No action; open → In Progress; review activity → In Review; ready for merge → No action; merge → Done; closed without merge → No action.
- [x] Leave GitHub Issues Sync unconfigured to avoid duplicate task tracking.

### Task 4: Verify and document the end-to-end flow

**Files:**
- Modify: `docs/linear-sync.md`
- Modify: Linear issue `SYN-263`.

- [x] Create draft PR #1: `SYN-263: configure continuous Linear–GitHub sync`.
- [x] Confirm PR is attached to the Linear issue activity.
- [x] Confirm GitHub Actions run #1 passed.
- [x] Verify the team status mappings are configured; live event transition remains to be verified after the PR is marked ready for review.
- [ ] Verify a commit links to the issue after webhook activation.
- [x] Keep PR #1 as draft and unmerged pending review and webhook completion.
