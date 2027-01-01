# Linear–GitHub Continuous Sync Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the single SYN Linear project and the single `georgesmaks/synai` GitHub repository stay linked during day-to-day development, without creating duplicate task trackers.

**Architecture:** Use Linear's native GitHub integration for issue/PR/commit linking and PR lifecycle status automation. Use a repository-level GitHub webhook for commit events. Add a lightweight GitHub Actions check that requires a SYN issue identifier in every pull request. Linear remains the source of truth for tasks; GitHub remains the source of truth for code.

**Tech Stack:** Linear GitHub integration, GitHub repository webhook, GitHub Actions, Bash, GitHub REST API.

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
- Multiple issue keys — allow linking but ensure PR body identifies intended primary issue.
- Fork PRs and untrusted PR titles — validation must not execute untrusted code or expose secrets.

---

### Task 1: Document the canonical synchronization contract

**Files:**
- Create: `docs/linear-sync.md`
- Create: `docs/superpowers/plans/2027-01-01-linear-github-sync.md`

**Interfaces:**
- Produces: canonical linking rules and expected Linear/GitHub lifecycle mapping.

- [ ] Record the native integration state and required owner action for the webhook.
- [ ] Document exact issue-key syntax: `SYN-123`.
- [ ] Document branch naming: `SYN-123/short-description`.
- [ ] Document PR title naming: `SYN-123: concise change`.
- [ ] Document no GitHub Issues mirror and no secret storage in source.
- [ ] Verify both docs exist on the feature branch.

### Task 2: Enforce Linear issue linking on pull requests

**Files:**
- Create: `scripts/check-linear-issue-link.sh`
- Create: `tests/check-linear-issue-link.sh`
- Create: `.github/workflows/linear-issue-link.yml`

**Interfaces:**
- Script: `scripts/check-linear-issue-link.sh <pr-title> <head-branch>` → exit 0 if either value contains `SYN-[0-9]+`, otherwise exit 1.
- Test script: runs positive and negative cases and exits non-zero on regression.
- Workflow: pull_request opened/edited/synchronize/reopened; run tests then enforce the PR's title and head branch.

- [ ] Write tests for title-only key, branch-only key and missing key.
- [ ] Run tests and confirm the expected failure before implementation.
- [ ] Implement the minimal shell validator.
- [ ] Run tests and confirm all cases pass.
- [ ] Add a pull-request workflow that runs on Ubuntu without third-party actions.
- [ ] Verify YAML and shell files are present on the feature branch.

### Task 3: Connect the exact repository and verify native sync

**Files:**
- Modify: Linear integration settings (UI only).
- Modify: GitHub repository webhook settings (UI only).

**Interfaces:**
- Repository: `georgesmaks/synai`.
- Linear project: `P-SYN-23`.
- Team: `SYN`.

- [ ] Owner completes GitHub sudo-mode confirmation.
- [ ] Confirm exact repo access in Linear's GitHub integration.
- [ ] Install repository-level webhook with Linear-generated URL and secret; never copy the secret into chat or source.
- [ ] Enable commit and PR linking.
- [ ] Configure branch/status automations if the available settings support the intended mapping.
- [ ] Verify commit and PR activity appear on `SYN-263`.
- [ ] Record evidence and any plan/permission limitations.

### Task 4: Verify and document the end-to-end flow

**Files:**
- Modify: `docs/linear-sync.md`
- Modify: Linear issue `SYN-263`.

- [ ] Create a test PR named `SYN-263: configure Linear GitHub sync`.
- [ ] Verify the PR links back to the correct Linear issue.
- [ ] Verify status transitions from PR activity.
- [ ] Verify a commit links to the issue after webhook activation.
- [ ] Keep the PR unmerged until preview and owner review.
- [ ] Record any remaining owner-only action as a blocker, not as completed work.
