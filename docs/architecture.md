# SYN Digital Architecture

## Three independent properties

| Property | Source | Hosting / delivery | Boundary |
|---|---|---|---|
| Main Site — https://synai.loc.cc/ | `website/` | Cloudflare Worker `synai-main-website` | Own config, assets and deploy workflow |
| Blogger — https://blog.synai.loc.cc/ | `blog/` and `backups/blogger/` | Google Blogger | Blogger owns live publishing; no Worker |
| Personal Site | `personal/` | Not selected yet | Isolated workspace; no deployment until hostname/platform is confirmed |

## Repository isolation

One repository is used for coordinated ownership, not to combine the sites into one application.

- `website/`, `blog/`, and `personal/` are independent source roots.
- Each Worker-backed site must have its own `cf/config`, Worker name, static asset directory and CI workflow.
- Every workflow must run from its own site folder and filter changes to that folder.
- The root `index.html` is a preserved design reference only. It is not a build or deployment entrypoint.
- `brand/` is shared identity material only. It must not contain site content or deployment settings.

## Main Site delivery

- Worker: `synai-main-website`
- Config: `website/cloudflare.config.ts`
- Static assets: `website/public/`
- Entrypoint: `website/src/index.ts`
- Workflow: `.github/workflows/deploy-main-site.yml`
- Health endpoint: `/health`
- CLI: Cloudflare `cf` only; do not use Wrangler.
- The workflow working directory is `website/` and its path filter is restricted to Main Site files.

## Blogger

Blogger remains the CMS and host for posts and pages. The repository stores theme/source backups and supporting assets only. Never deploy Blogger content through the Main Site Worker.

## Personal Site

The folder is reserved and isolated. Do not select a hostname, deploy a Worker, or route DNS until the canonical Personal Site hostname and hosting choice are explicitly confirmed.

## Protected independent services

Do not change `1s.bot.cd`, `syn-ai.us.ci`, existing server tunnels, API services, email routing, SYN API Check or the separate API Gateway.
