# SYN — Blogger, Main Site & Personal Site

**Repository:** `georgesmaks/blogger-main-personal-3-sites`  
**Purpose:** one coordinated source repository for three independent SYN web properties. Each property keeps its own identity, story, content, and delivery path.

## The three sites

1. **Blogger** — SYN AI Web Wise, the editorial publication at https://blog.synai.loc.cc/ (Google Blogger owns published posts and pages).
2. **Main Site** — the official SYN website at https://synai.loc.cc/.
3. **Personal Site** — the separate personal web presence (its production hostname and deployment are tracked independently).

These are not one combined website. This repository groups their source, assets, documentation, and operational references while preserving each site's independent identity and deployment.

## Workstreams

- Blogger: `blog` branch → `blog/` directory → Blogger theme/source and publishing support.
- Main Site: `website` branch → `website/` directory → official main-site source.
- Personal Site: dedicated folder/branch and deployment mapping to be documented when its canonical hostname and source are confirmed.
- Shared source: `brand/`, `docs/`, `operations/`.

## Project control
- **Linear project:** [SYN — Official Website & Web Wise Blog](https://linear.app/syn-work/project/syn-official-website-and-web-wise-blog-e54631e14c7d)
- **Shared Platform & QA issue:** [SYN-263 — Continuous Linear ↔ GitHub sync](https://linear.app/syn-work/issue/SYN-263/configure-continuous-linear-github-synchronization-for-syn-repository)
- Every pull request must reference a SYN issue key in its title or branch; GitHub Actions enforces this.

## Source-of-truth rules

- Linear: project scope, site-specific tasks, milestones, approvals, QA status, and evidence.
- GitHub: source code, design tokens, assets, theme backups, and release history.
- Blogger: actual published article/page content and publication state.
- Notion: brand, identity, editorial, and operating decisions.
- Slack: notifications and discussion, not a second task tracker.
- Postman: API contract tests for APIs that belong to these sites.
- PostHog: analytics only for the explicitly selected site/project; do not reuse the separate SYN API Check analytics project.

## Branch rules

- `main`: approved shared baseline and repository documentation.
- `website`: Main Site implementation.
- `blog`: Blogger theme, assets, and blog-specific source.
- Personal Site work must remain isolated from the other two sites.
- Use PRs into `main`; preview and QA are required before merge.
- Do not publish, change production DNS, or replace Blogger's custom domain from a branch commit.

## Repository layout

- `brand/` — canonical identity, SVG master, and design tokens.
- `website/` — Main Site source.
- `blog/` — Blogger theme source, editorial components, and templates.
- `personal/` — Personal Site source (to be mapped to its confirmed hostname and deployment).
- `docs/` — architecture, per-site identity, design system, SEO, and integration standards.
- `operations/` — QA, release checklists, service mapping, and archived snapshots.
- `backups/blogger/` — recoverable Blogger theme backup.

## Visual system

SYN Green Terminal is the shared parent-brand design language, not a requirement to erase the individual site's identity. Apply it appropriately to each property while preserving its own story, audience, layout, and content voice. See `docs/design-system.md`.

## Protected independent projects

- `1s.bot.cd` remains an independent product; it is a visual quality reference only.
- `syn-ai.us.ci` remains separate; preserve all tunnels, services, and mail.
- Never copy their deployments, secrets, or production records into this repository.

## Free-first policy

Use free tiers only. Stop and document a blocker before any paid requirement.
