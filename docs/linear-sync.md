# Linear ↔ GitHub Sync Contract

## Source of truth
- Linear is the only task tracker for the SYN ecosystem.
- GitHub is the source of truth for code, branches, commits, pull requests and checks.
- Do not enable GitHub Issues two-way sync for this repository; it would create a second task tracker.

## Connected accounts and repository
- Linear workspace: `syn-work`.
- Linear team: `SYN`.
- Linear project: `P-SYN-23 — SYN — Official Website & Web Wise Blog`.
- GitHub repository: `georgesmaks/synai`.
- Linear GitHub organization connection: Connected.
- Personal GitHub account: Connected.
- Code access: enabled.
- Linear Agent repository access: restricted to `georgesmaks/synai` with **Read** permission.
- Commit linking toggle: enabled, awaiting GitHub webhook.
- Slack workspace: connected; team channel `#all-syn` is already configured.
- Linear Notion issue/project preview integration: Connected.
- Linear Agent Notion connector: OAuth popup opened but remained blank; connection not confirmed.

## Workstream routing
| Linear label | GitHub workstream branch | Public target |
|---|---|---|
| `Workstream › Main Website` | `website` | `synai.loc.cc` |
| `Workstream › Blog` | `blog` | `blog.synai.loc.cc` |
| `Workstream › Shared Platform` | Task-specific branch from `main` | Shared services |

The `website` and `blog` branches are long-lived integration branches, not direct production branches. Production baseline remains `main`. Task-specific branches are created from the appropriate workstream branch and merged by PR only.

## Naming contract
- Issue key: `SYN-123`.
- Task branch: `SYN-123/short-description`.
- PR title: `SYN-123: concise change`.
- PR description should include `Fixes SYN-123` only when merging the PR should close the issue. Use `Relates to SYN-123` for non-closing work.
- Commit message: `SYN-123: concise change` or `Fixes SYN-123`.

Every PR must contain a SYN issue key in its title or head branch. GitHub Actions enforces this rule.

## Expected lifecycle
1. Linear issue enters In Progress when task branch work starts.
2. PR opened as draft: issue remains In Progress.
3. PR marked ready for review: move to In Review if the team automation is configured to do so.
4. PR merged to the target branch: move to the mapped completion state only when acceptance criteria are satisfied.
5. Failed checks or requested changes keep the issue open and are recorded in Linear.

Verified in Team settings → Issues → Rules → Pull requests and commits:
- Draft PR open → No action.
- PR or commit open → In Progress.
- PR review request or activity → In Review.
- PR ready for merge → No action.
- PR or commit merge → Done.
- PR closed without merge → No action.

These are team-wide defaults and therefore apply to both the `website` and `blog` target branches. Branch-specific overrides are not required for the current two-stream model.

## Native integration scope
- PR linking: a draft PR titled `SYN-263: configure continuous Linear–GitHub sync` was created and its attachment appeared in the `SYN-263` activity timeline.
- Commit linking requires a GitHub webhook. Linear generated a repository webhook payload URL and secret; the setup modal is open but GitHub required owner sudo-mode re-authentication before repository settings could be changed. The secret was not copied into chat or source.
- PR lifecycle status automation is already configured in Team settings → Issues → Rules → Pull requests and commits, with the mappings listed above.
- GitHub Issues Sync: intentionally not configured.
- Linear Agent access to repository code is scoped to the single SYN repository and Read only.

## CI verification
- GitHub Actions workflow: `.github/workflows/linear-issue-link.yml`.
- Validator: `scripts/check-linear-issue-link.mjs`.
- Tests: `tests/check-linear-issue-link.mjs`.
- Verified on Windows Node 26.14.0: PASS (4 cases).
- GitHub Actions run #1 for draft PR #1: success.
- PR #1 remains draft and unmerged.

## Other services
- Notion: Linear's native issue/project preview integration is connected; previews reflect Linear changes after reload. This is not full two-way database synchronization. The separate Linear Agent Notion connector needs OAuth completion.
- Slack: connected, and team notifications are routed to `#all-syn`.
- PostHog: analytics source only. Do not write web events into the separate SYN API Check project. Linear Agent OAuth was initiated with access limited to that project and Read permissions; automations are disabled, and Google sign-in is pending.
- Postman: API test evidence can be attached to Linear issues; it is not a task-sync system.
- Google Search Console and GA4: reporting evidence is linked to relevant Linear issues/project updates; no direct two-way task sync is expected.
- Blogger: publishing state remains in Blogger; use Linear for workflow/approval and record the live URL after publishing.

## Security and duplication controls
- Never commit webhook secrets, API keys, OAuth tokens or personal data.
- Prefer native OAuth integrations over custom polling or duplicated sync services.
- Do not create the same task independently in GitHub Issues, Notion and Linear.
- If a service cannot provide a real event/webhook integration, document it as a linked reference or evidence source, not as live sync.

## Verification still required
- Owner completes GitHub sudo-mode confirmation.
- Install repository webhook and verify delivery.
- Confirm commit link appears on the same Linear issue.
- Configure PR lifecycle automation and verify status transitions.
- Complete the Linear Agent Notion OAuth connection or leave it as a simple preview integration.
