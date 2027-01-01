# SYN Digital Architecture

## Canonical public properties
| Property | Role | Platform |
|---|---|---|
| https://synai.loc.cc/ | Official parent website | Cloudflare Workers (Free target) |
| https://blog.synai.loc.cc/ | Official editorial publication | Blogger |
| Google Sites | Supporting Google ecosystem presence only | Google Sites |

No further public hostnames are approved now.

## Delivery model
One repository, one Linear project, two independent workstreams and one shared platform lane.

- Main website → `website` branch.
- Blog → `blog` branch.
- Shared brand/design/docs → `main`, promoted through PRs.

## Services
- Cloudflare: DNS, Workers, inbound Email Routing.
- Blogger: editorial CMS.
- Google Search Console: indexing and organic search.
- GA4: only after verifying the correct property and avoiding duplicate tracking.
- AdSense: existing user-managed account; preserve it.
- Notion: durable brand/editorial handbook.
- Slack: notifications only.
- Postman: API contracts/tests when endpoints exist.
- PostHog: do not use the connected SYN API Check project for this website. A dedicated project is required; verify availability before adding.
- Canva: optional campaign exports, not design source of truth.
- Context7: current docs for implementation.
- Product Design: full design workflow only in Work mode.
- tldraw: architecture diagrams and flows.

## Deployment
Build a static-first, interactive-when-needed website on Cloudflare Workers. Preview branch deployments before production. Do not change root DNS until the new site is ready and rollback is documented.

Astro's current Cloudflare integration documentation has removed the Pages adapter and points users to Workers; do not start an Astro Pages deployment based on old tutorials.

## Blogger migration
Current Blogger mapping must be read before cutover. Keep the currently live URL intact until Blogger provides the exact CNAME pair for `blog.synai.loc.cc`, DNS is ready and Blogger HTTPS is available.

## Protected services
Do not change `1s.bot.cd`, `syn-ai.us.ci`, existing server tunnels, API services, email routing or unrelated repositories.
