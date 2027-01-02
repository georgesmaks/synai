# Main Website — synai.loc.cc

**Repository:** `georgesmaks/blogger-main-personal-3-sites`  
**Branch:** `website`  
**Hosting target:** Cloudflare Workers Static Assets (Free-first)  
**Worker name:** `synai-main`  
**Canonical host:** https://synai.loc.cc/

## Scope

The main Synergy AI website is a distinct parent-brand home. It is not the Blogger blog and not the personal profile site at `syn.is-an.ai`.

## Information architecture

- Home / brand introduction
- Approach / meaning of Synergy
- What we do / practical AI, connected workflows and simple solutions
- Projects / expandable project directory
- Journal / links to SYN AI Web Wise at `https://blog.synai.loc.cc/`
- Contact / clear next step through the journal until a dedicated contact channel is approved

## Deployment

- Cloudflare's official `cf` CLI is installed as a project development dependency in `package.json`.
- GitHub Actions is the only deployment environment; no CLI installation or login is required on Windows.
- Workflow: `.github/workflows/deploy-main-site.yml`.
- Trigger: pushes to the `website` branch that change `website/**`, or manual workflow dispatch.
- The workflow runs from this directory, validates with `npx cf deploy . --dry-run`, then deploys the static assets using `npx cf deploy .`.
- The package name `synai-main` is the Worker name used for this assets-only deployment.
- GitHub repository secrets required: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- No Wrangler configuration or Wrangler commands are used.
- The production custom domain is intentionally not attached by this workflow. Verify the Worker preview on `workers.dev` and approve the production cutover separately.

## Motion and responsive behavior

- The hero artwork is static; decorative movement is restrained.
- All decorative animation is disabled under `prefers-reduced-motion: reduce`.
- Mobile navigation is a compact menu; the hero copy, action links and emblem reflow into a single-column layout at phone widths.

## SEO and QA

- Canonical URL, description and Open Graph metadata are included.
- `robots.txt` and `sitemap.xml` are included.
- The approved logo master is in `assets/Syn_logo.png`.
- Shared design tokens are loaded locally from `/tokens.css`.
- Responsive navigation, reduced-motion support, keyboard focus and mobile layout are included.
- Core Web Vitals have not yet been measured on a live Cloudflare deployment.

## Release guardrails

- Use the `website` branch for this workstream.
- Do not change the Blogger subdomain, its CNAME, mail records or Google verification records.
- Do not attach `synai.loc.cc` to production until preview QA and the production cutover are explicitly approved.
- Keep Blogger and Personal Site deployment workflows isolated from this workflow.
