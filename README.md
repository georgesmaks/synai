# SYN — Blogger, Main Site & Personal Site

One GitHub repository, three independent web properties. Shared brand resources are deliberately separated from each site's source and deployment.

## Site boundaries

| Site | Source folder | Platform / deployment | Worker |
|---|---|---|---|
| Main Site | `website/` | Cloudflare Workers — clean setup pending | Not deployed |
| Blogger | `blog/` and `backups/blogger/` | Google Blogger | None — Blogger hosts it |
| Personal Site | `personal/` | To be selected after its hostname/source is confirmed | Not created yet |

**These folders are separate deployment roots.** No site may publish from the repository root or another site's directory.

## Repository layout

- `website/` — Main Site HTML and design source.
- `blog/` — Blogger theme source, editorial templates and publishing notes.
- `backups/blogger/` — recoverable Blogger theme backup.
- `personal/` — reserved, isolated Personal Site workspace.
- `brand/` — approved shared SYN identity assets and design tokens.
- `docs/` — architecture and implementation standards.
- `operations/` — release records and operational references.
- Root `index.html` — retained as the original design/source reference only; it is not a deployment root.

## Main Site deployment

The Main Site hosting and Worker configuration will be created cleanly after the site source and deployment flow are verified. No legacy Worker configuration or deployment workflow is retained.

## Isolation rules

1. Keep each site's source and configuration inside its own folder.
2. Keep a distinct runtime configuration, deployment workflow and production hostname for every independently deployed site.
3. A workflow must have a path filter and working directory matching exactly one site.
4. Blogger remains hosted and published through Blogger; do not attach a Worker to its hostname.
5. Personal Site deployment remains independent of the Main Site and must use its own hostname and platform configuration.
6. Shared `brand/` assets may be consumed by sites, but site-specific content and runtime configuration must not be shared.
7. Never put secrets in Git. Use per-environment GitHub Actions secrets.
8. Changes go through a pull request and must be checked before merging.

## Source of truth

- GitHub: code, source assets, documentation and release history.
- Blogger: live posts, pages and publication state.
- Linear: project scope, milestones, tasks and approvals.
- Notion: brand and editorial decisions.

## Protected projects

Do not alter `1s.bot.cd`, `syn-ai.us.ci`, SYN API Check, or the separate API Gateway while working on these sites.

## Cost policy

Free tiers only. Stop and report if a required step needs a paid plan.
