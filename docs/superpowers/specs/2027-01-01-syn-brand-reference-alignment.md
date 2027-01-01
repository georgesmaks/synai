# SYN Brand Reference Alignment — Main Website & Blog

**Date:** 2027-01-01  
**Status:** Approved identity direction; visual composition and implementation proceed in Product Design Work mode.

## Reference
Private source repository: `georgesmaks/1s.bot`.  
Use it only as the reference for the shared SYN identity and quality bar.

Inspected source evidence:
- `docs/superpowers/specs/2026-12-26-syn-unified-design-system.md`
- `.github/skills/syn-design-review/SKILL.md`
- `.github/skills/syn-frontend-craft/SKILL.md`
- `.github/skills/syn-motion-design/SKILL.md`
- `src/app/globals.css`
- `src/app/layout.tsx`

## Reuse only
- Obsidian: `#020503`
- Terminal Emerald: `#00F078`
- Soft Mint: `#8DE8B2`
- Muted Emerald: `#5FBF89`
- Deep Green: `#07341D`
- Off-white: `#F2F7F3`
- Secondary text: `#CDD8D0`
- Muted text: `#A2B2A7`
- Typography: Geist + Geist Mono
- Restrained emerald emphasis, crisp borders, balanced spacing, clear type hierarchy, responsive layouts, accessible focus and purposeful micro-interactions.

## Do not reuse
- The API Check homepage or its section sequence.
- Its product diagnostic mark, API form, provider cards, assistant orb or API-specific components.
- Its product copy, screenshots, source code, route structure, API behavior or backend.
- Its exact page composition or product-specific interaction patterns.

## New Main Website — Synergy AI
The official website is a parent-brand destination, not another API Check interface.
- Original hero built around the Synergy AI mission and DNA brand emblem.
- A distinctive composition with a strong editorial headline, custom brand visual and two clear paths into the SYN ecosystem.
- Original sections for Products, Services, Projects, Resources, About and Contact.
- Product and project claims must be based on real, verified information.
- Off-white is the primary text; emerald is reserved for emphasis, actions and meaningful states.
- Refined asymmetry, modern grid, quiet surfaces and restrained glow.
- Responsive desktop/tablet/mobile, accessible and performance-conscious.

## New Blog — SYN AI Web Wise
The blog is a separate editorial product with the same SYN identity.
- Shared DNA mark, Geist/Geist Mono, Obsidian, Terminal Emerald and off-white.
- Different layout and page anatomy: article-first, readable width, clear title/category/date, strong navigation and discovery.
- Comfortable line length and line height, clear H2/H3 hierarchy, useful code blocks, tables, callouts and related articles.
- Green is used for links, key headings, focus and action; off-white/white remains the primary reading text.
- Preserve Blogger as the CMS; no new CMS or database.

## Foundation baseline — verified before design implementation
### GitHub
- Main repository: `georgesmaks/synai`, public, default branch `main`.
- Branches `main`, `website`, and `blog` exist and now point to the same shared brand-token baseline.
- Initial repo contains a single `index.html`, documentation, brand assets and Blogger theme backup; it does not yet contain a frontend package/build/test setup or CI workflow.
- Branch metadata currently reports `protected: false` for all three branches. Branch-protection API detail is not accessible to the current GitHub integration, so do not claim protections are configured.
- The current main commit has zero GitHub check runs. CI, preview deployment and build verification are still to be established.
- No files, workflows or settings were changed in `georgesmaks/1s.bot`.

### Cloudflare
- Zone `synai.loc.cc` is active on the Free Website plan.
- Root currently has four A records to Google Sites IPs.
- `www.synai.loc.cc` currently points to `ghs.google.com`.
- `blog.synai.loc.cc` has no DNS record in the current zone inventory.
- Cloudflare Email Routing records are present, including MX, SPF and DKIM. Preserve them.
- A Google site-verification TXT record exists at the apex.
- No DNS records were changed.

### Blogger
- Blog ID: `299508829152265622`.
- Name: Syn AI Web Wise; status LIVE; language English.
- Blogger API reports current URL `https://www.synai.loc.cc/`, one post and three pages.
- A separate Get Blog Posts call returns “No posts found” despite the one-post count. Treat this as an unresolved connector/API discrepancy, not proof the blog has no content.
- The new target host `blog.synai.loc.cc` is not yet configured in DNS.
- No Blogger settings, posts, pages or themes were changed.

### Google and analytics
- The current Cloudflare apex includes a Google site-verification TXT record.
- Search Console and GA4 are not connected to the OpenSEO project yet. Do not create duplicate properties.
- The connected PostHog organization has a one-project limit and currently uses that project for SYN API Check. Do not route website/blog events there or attempt to create a second project on the free plan.

## Next execution sequence
1. Use Product Design in ChatGPT Work mode to create and review visual concepts for the main website and blog.
2. Approve the final composition for each property.
3. Build the main-site preview on the `website` branch and Blogger theme preview/source on the `blog` branch.
4. Add CI, build checks, responsive/accessibility/SEO checks and preview deployments.
5. Verify Blogger publishing settings and the exact CNAME pair before any domain migration.
6. Connect the user's Google account to Search Console/GA4 integrations and reuse existing properties.
7. Only after previews pass and owner approval, plan production DNS and Blogger cutover.

## Release boundary
No production deployment, DNS cutover, Blogger theme installation, content publication, Google property creation, PostHog project change or changes to the reference repository are authorized by this document.
