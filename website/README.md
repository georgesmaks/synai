# Main Website — synai.loc.cc

**Branch:** `website` in `georgesmaks/synai`  
**Hosting target:** Cloudflare Workers + Static Assets (Free-first)  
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

## Build and deploy
The root `wrangler.jsonc` deploys the `website/` directory as Cloudflare Worker static assets.

Before deployment, copy the canonical shared tokens into the static asset directory:

```sh
cp brand/tokens.css website/tokens.css
npx wrangler deploy
```

No framework or paid dependency is required. Use the Cloudflare account that owns `synai.loc.cc`.

## Motion and responsive behavior
- The hero DNA emblem uses a slow, restrained float and glow; orbit rings drift subtly.
- All decorative animation is disabled under `prefers-reduced-motion: reduce`.
- Mobile navigation is a compact menu; the hero copy, action links and emblem reflow into a single-column layout at phone widths.
- Main-site mobile overflow corrections were added after local preview inspection.

## SEO and QA
- Canonical URL, description and Open Graph metadata are included.
- `robots.txt` and `sitemap.xml` are included.
- The approved logo master is copied to `website/assets/syn-mark.svg`.
- Shared design tokens are sourced from `brand/tokens.css` at build time.
- Responsive navigation, reduced-motion support, keyboard focus and mobile layout are included.
- Verify a preview URL before attaching the production hostname.

## Release guardrails
- Use the `website` branch for this workstream.
- Do not change the Blogger subdomain, its CNAME, mail records or Google verification records.
- Do not attach `synai.loc.cc` to production until preview QA is accepted.
- GitHub installation for `georgesmaks` must be connected to the Cloudflare account that owns `synai.loc.cc` before enabling branch-based automatic deployments.
