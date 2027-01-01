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
- Native Linear GitHub integration is already connected to the GitHub account; the exact repository webhook is pending owner sudo-mode confirmation.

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
3. PR marked ready for review: move to In Review (if the native integration offers this mapping).
4. PR merged to the target workstream branch or `main`: move to Done only when the Linear issue's acceptance criteria are satisfied.
5. Failed checks or requested changes keep the issue open and are recorded in Linear.

Do not assume all transitions are enabled until verified in Linear settings.

## Native integration scope
- PR and commit linking: expected to be automatic when issue keys are present.
- Commit linking requires a GitHub webhook. Install the repository-level webhook using the payload URL and secret generated inside Linear. Do not store the secret in Git, Linear issue text, Notion, screenshots or chat.
- PR status automation: configure from Linear's GitHub settings only after confirming the exact available branch mappings.
- GitHub Issues Sync: intentionally disabled.
- Linear Agent / Automations: optional for summaries and scheduled reporting; they do not replace PR linking.

## Other services
- Notion: embed Linear project/issue/view links. Notion previews update when Linear content changes, but this is not full two-way task synchronization.
- Slack: notifications and issue creation from messages, if connected and explicitly configured. Linear remains the task source of truth.
- PostHog: analytics source only. Do not write web events into the separate SYN API Check project.
- Postman: API test evidence can be attached to Linear issues; it is not a task-sync system.
- Google Search Console and GA4: reporting evidence is linked to the relevant Linear issues/project updates; no direct two-way task sync is expected.
- Blogger: publishing state remains in Blogger; use Linear for workflow/approval and record the live URL after publishing.

## Security and duplication controls
- Never commit webhook secrets, API keys, OAuth tokens or personal data.
- Prefer native OAuth integrations over custom polling or duplicated sync services.
- Do not create the same task independently in GitHub Issues, Notion and Linear.
- If a service cannot provide a real event/webhook integration, document it as a linked reference or evidence source, not as live sync.

## Verification
- Confirm repository access in Linear.
- Confirm GitHub webhook delivery.
- Confirm a test commit and PR appear on the same Linear issue.
- Confirm PR lifecycle automation maps to the intended status.
- Confirm a PR without a SYN key fails the repository check.
