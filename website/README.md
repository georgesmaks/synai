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

Run the automated QA check before deploying:

```sh
node scripts/check-website.mjs
npx wrangler deploy
```

Note: Do **not** blindly overwrite `website/tokens.css` with `brand/tokens.css` — `website/tokens.css` intentionally uses a system UI font stack to avoid third-party font requests while keeping all `--syn-*` color tokens aligned with `brand/tokens.css` (enforced by `scripts/check-website.mjs`).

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
- Shared design tokens in `website/tokens.css` are checked against `brand/tokens.css` color tokens by `scripts/check-website.mjs`.
- GitHub Actions workflow `.github/workflows/website-qa.yml` runs `node scripts/check-website.mjs` on PRs and pushes to `website`.
- Responsive navigation, reduced-motion support, keyboard focus and mobile layout are included.
- Verify a preview URL before attaching the production hostname.

## Release guardrails
- Use the `website` branch for this workstream.
- Do not change the Blogger subdomain, its CNAME, mail records or Google verification records.
- Do not attach `synai.loc.cc` to production until preview QA is accepted.
- GitHub installation for `georgesmaks` must be connected to the Cloudflare account that owns `synai.loc.cc` before enabling branch-based automatic deployments.

## Performance and search readiness — 2027-01-02

- Uses the approved `website/assets/Syn_logo.png` (the middle Syn mark from the approved three-mark identity), not the old DNA-only symbol.
- The whole-logo float/glow and orbit animations were removed. The static Syn mark remains stable; DNA-only movement is not yet approved for production.
- Google Fonts import removed; system UI font stack used to avoid a third-party font request.
- Header backdrop blur removed to reduce scroll/rendering cost.
- Shared design tokens are loaded locally from `/tokens.css`.
- Images have explicit dimensions; hero logo uses high fetch priority and below-fold logos are lazy loaded.
- Blog latest-article cards load through Blogger JSONP because the public feed has no CORS header; card titles and summaries are inserted with `textContent`, and article links are restricted to the HTTPS blog host.
- When Blogger has no public posts, the section shows a neutral empty state instead of failing.
- Canonical, title, meta description, robots meta, Open Graph/Twitter card data and Organization JSON-LD are included.
- `robots.txt` and `sitemap.xml` are present. The sitemap currently lists only the root homepage.
- Core Web Vitals have **not** been measured yet. Run PageSpeed Insights / Lighthouse after a Cloudflare preview is deployed. Targets: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at the 75th percentile.
- Production domain is not attached yet. `synai.loc.cc` currently redirects to Blogger through the active Blogger Redirect domain option. Keep this enabled until Cloudflare Worker preview is deployed and verified, then coordinate DNS + Blogger redirect cutover.
- Cloudflare deployment remains blocked until the GitHub App installation for `georgesmaks` is connected to the correct Cloudflare `mr.smaks` account.
