# SYN — Official Website & Web Wise Blog

**Parent brand:** Synergy AI (SYN)  
**Main website:** https://synai.loc.cc/  
**Blog:** https://blog.synai.loc.cc/ (Blogger)  
**Repository:** one repository for the public SYN website and shared brand source.

## Workstreams
- Main website: `website` branch → `website/` directory → `synai.loc.cc`
- Blog: `blog` branch → `blog/` directory → Blogger theme/source for `blog.synai.loc.cc`
- Shared system: `brand/`, `docs/`, `operations/`

## Project control
- **Linear project:** [SYN — Official Website & Web Wise Blog](https://linear.app/syn-work/project/syn-official-website-and-web-wise-blog-e54631e14c7d)
- **Shared Platform & QA issue:** [SYN-263 — Continuous Linear ↔ GitHub sync](https://linear.app/syn-work/issue/SYN-263/configure-continuous-linear-github-synchronization-for-syn-repository)
- Every pull request must reference a SYN issue key in its title or branch; GitHub Actions enforces this.

## Source-of-truth rules
- Linear: project scope, tasks, milestones, approvals and QA status.
- GitHub: code, design tokens, source assets, theme backups and release history.
- Blogger: actual published article/page content and publication status.
- Notion: brand and editorial handbook.
- Google Search Console / GA4: search and traffic evidence.

## Branch rules
- `main`: approved shared baseline only.
- `website`: main-site implementation.
- `blog`: Blogger theme, assets and blog-specific source.
- Use PRs into `main`; preview and QA are required before merge.
- Do not publish, change production DNS or replace the Blogger custom domain from a branch commit.

## Repository layout
- `brand/` — canonical identity, SVG master and design tokens.
- `website/` — official website source.
- `blog/` — Blogger theme source, editorial components and templates.
- `docs/` — architecture, design system, SEO and integration standards.
- `operations/` — QA, release checklists and archived snapshots.
- `backups/blogger/` — recoverable Blogger theme backup.

## Visual system
SYN Green Terminal: graphite, terminal green, emerald, mint, hex geometry, restrained glow, premium typography, accessibility and responsive behavior. See `docs/design-system.md`.

## Protected independent projects
- `1s.bot.cd` remains an independent product; it is a visual quality reference only.
- `syn-ai.us.ci` remains separate; preserve all tunnels, services and mail.
- Never copy their deployments, secrets or production records into this repository.

## Free-first policy
Use free tiers only. Stop and document a blocker before any paid requirement.
