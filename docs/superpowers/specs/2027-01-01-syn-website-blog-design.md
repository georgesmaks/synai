# SYN Official Website & Web Wise Blog — Design Specification

**Date:** 2027-01-01  
**Status:** Proposed — awaiting owner approval  
**Parent brand:** Synergy AI (SYN)  
**Tagline:** SYN — Think Beyond.  
**Main host:** https://synai.loc.cc/  
**Blog host:** https://blog.synai.loc.cc/  
**Publication:** SYN AI Web Wise

## 1. Intent

Build one coherent public SYN identity with two distinct experiences:
- A premium, high-impact official website that introduces Synergy AI, its products, services, projects and useful resources.
- A practical, readable editorial blog hosted by Blogger, with the same identity but an article-first layout.

The goal is a credible and memorable parent-brand website, not a basic landing page or a generic AI template. The blog should attract search traffic with useful, original, well-verified articles about AI, smart fixes, free tools, automation and practical technology.

## 2. Goals

- Make `synai.loc.cc` the canonical official homepage.
- Keep `blog.synai.loc.cc` as the only separate public hostname for the blog.
- Use one design system and one canonical logo source across both properties.
- Keep one GitHub repository with two clear delivery branches.
- Use Linear as the single work and approval system.
- Keep Google Sites as a supporting Google presence, not a second homepage.
- Use free tiers only.
- Preview and test all changes before any production cutover.

## 3. Non-goals

- Do not merge or modify 1s.bot.cd; it is an independent project and visual-quality reference only.
- Do not alter syn-ai.us.ci, its tunnels, services, DNS or email.
- Do not replace Blogger with a custom CMS.
- Do not create more public domains, separate repositories or a duplicate task database.
- Do not add a database, authentication, newsletter, commerce or backend API until a real requirement exists.
- Do not route website analytics into the separate SYN API Check PostHog project.
- Do not change Zoho outbound email configuration.
- Do not deploy, change DNS or publish content without the relevant approval gate.

## 4. Approaches considered

### A. Cloudflare Workers + React/Vite + Blogger — selected recommendation

- React + TypeScript + Vite builds a static frontend.
- Cloudflare Workers serves the generated static assets; add Worker logic only for a real dynamic need.
- Wrangler preview URLs are used for branch/PR review.
- Blogger remains the blog CMS and receives a dedicated theme source from the same repository.
- One repository: `georgesmaks/synai`.
- Branches: `main` (approved production), `website` (main-site work), `blog` (Blogger theme and blog source).

Why: maximum design control, simple static-first operation, one hosting/DNS provider, a free-first path and a clear preview-to-release workflow.

### B. Google Sites + Blogger

Why not selected: easiest administration, but less control over the advanced visual system, layout detail and interaction quality expected for the official site.

### C. Vercel + Blogger

Why not selected: capable frontend platform, but adds another hosting provider and plan/billing constraints to a setup that should stay free-first and simple.

## 5. Brand and visual system

### Identity
- Parent name: Synergy AI.
- Short name: SYN.
- Product/technology label: SYN AI.
- Editorial brand: SYN AI Web Wise.
- Tagline: SYN — Think Beyond.

### Master mark
Use the approved DNA double-helix emblem inside a dark circular badge. Use one canonical SVG source. Generate favicon, social avatar and other variants from that source. Do not redraw or independently stylize the mark per site.

### Palette
| Token | Value | Purpose |
|---|---|---|
| Graphite | #050807 | Main background |
| Deep green | #061B13 | Surface and panels |
| Terminal green | #00E58A | Primary actions and focus |
| Emerald | #008878 | Secondary accent |
| Mint | #A6FFD7 | Highlight text and glow |
| Muted grey-green | #87958E | Secondary text |
| Border | rgba(0,229,138,0.24) | Fine borders |

### Typography
- Exo 2: display headings and brand statements.
- Inter: body copy and long-form reading.
- JetBrains Mono: code, terminal labels and technical metadata.

### Visual language
- Hex-inspired geometry and precise technical grid.
- Controlled terminal/code motifs; never fake unreadable code.
- Layered panels, fine borders and restrained green glow.
- High contrast, generous spacing, deliberate alignment and distinctive type hierarchy.
- Motion should be subtle, purposeful and disabled/reduced when the user prefers reduced motion.

## 6. Main website information architecture

Primary navigation:
- Home
- Products
- Services
- Projects
- Resources
- About
- Contact

### Homepage composition
1. **Header:** SYN mark/wordmark, concise nav, one primary action.
2. **Hero:** bold Synergy AI positioning, a custom DNA/hex technical visual, short promise, two clear routes: Explore SYN and Read the Blog.
3. **Brand/mission strip:** explain what Synergy AI builds and why.
4. **Products and tools:** cards for real products only; do not invent product capabilities.
5. **Services/capabilities:** concise service categories supported by real work.
6. **Featured projects:** showcase independent projects with correct descriptions and external links.
7. **Resources:** curated guides and free-tool content linking to the blog.
8. **Editorial feature:** latest/featured SYN AI Web Wise articles.
9. **About / contact CTA:** trustworthy identity and verified contact route.
10. **Footer:** canonical navigation, social links only when verified, legal pages.

### Interaction principles
- Navigation and buttons must work.
- Hover/focus states should be clear and keyboard accessible.
- Use accordions/tabs only when they improve information access.
- No fake dashboard, fabricated metrics, invented customer logos or unsupported testimonials.
- No animation that blocks content or hurts mobile performance.

## 7. Blog experience

Blogger remains the CMS. The theme should share the logo, palette, typography and component language but prioritize reading:
- Strong editorial header and clear categories.
- Search and category navigation.
- Article title, summary, author/date and updated date when available.
- Readable content width and line height.
- Table of contents for long guides where useful.
- Code blocks, warning/tip callouts, tables and screenshots with descriptive alt text.
- Related articles, archive navigation and clear footer.
- No intrusive ad placement; preserve the existing AdSense account and comply with policy.

Categories:
1. AI & Automation
2. Smart Fixes
3. Free Tools & Resources
4. Practical Tutorials
5. Developer & APIs
6. Reviews & Comparisons

Every article must solve a real reader problem, verify current product limits, confirm Egypt availability, state card requirements and paid-conversion caveats, cite authoritative sources, and be reviewed before publication.

## 8. Google Sites role

Google Sites is a supporting knowledge/discovery surface only:
- A short Google-friendly introduction to SYN.
- Curated resource/documentation links where they add unique value.
- Links to the official website and blog.
- No duplicate full homepage and no copied full articles.
- Preserve current Google Sites ownership and content until audited.

## 9. Technical architecture

### Main website
- React + TypeScript + Vite.
- Cloudflare Workers Static Assets as the delivery runtime.
- Use a small Worker only if a genuine dynamic route/API requirement appears.
- Configure static assets with explicit 404 or SPA fallback according to the final routing strategy.
- Keep dependencies lean and use current official docs through Context7.
- No database or authentication for the first release.

### Repository
`georgesmaks/synai`

- `brand/`: canonical logo and design tokens.
- `website/`: main website source.
- `blog/`: Blogger theme source, article markup patterns and blog-specific assets.
- `docs/`: architecture, design system, editorial governance and service registry.
- `operations/`: QA/release checklists and historical snapshots.
- `backups/blogger/`: recoverable Blogger theme backup.

### Branches
- `main`: approved shared/production baseline.
- `website`: main website development.
- `blog`: Blogger theme and blog source.

### Preview and release
- Build and lint on every change.
- Create a Cloudflare Worker preview URL from the website branch/PR.
- Review the actual rendered page on desktop and mobile.
- Merge to main only after review and approval.
- Production domain is attached only after the production build is approved and rollback is documented.

## 10. SEO and measurement

### Search Console
- Reuse the verified Domain property `sc-domain:synai.loc.cc` if available to the connected Google account.
- Do not create duplicate properties.
- Submit the final sitemap after the blog host migration and main-site release.
- Check indexing and canonical selection for the homepage and key article URLs.

### GA4
- Reuse the existing correct GA4 property if available.
- Inspect Blogger native Measurement ID and website tags to avoid duplicate collection.
- Use one implementation per property.
- Update the privacy notice to match the actual data collected.

### AdSense
- Preserve existing account and publisher code.
- Verify placements after the design changes; avoid accidental clicks or intrusive layouts.

### PostHog
- The connected project named SYN API Check belongs to an independent product.
- Do not send the new website/blog traffic into it.
- Only use PostHog if a separate project and free quota are available.

### SEO requirements
- Unique titles and meta descriptions.
- Canonical URLs.
- Correct robots directives.
- Sitemap and feed checks.
- Open Graph and social cards.
- Structured data only when valid and not duplicated.
- Descriptive image alt text.
- Internal links that help readers.
- Mobile rendering, performance and broken-link checks.

## 11. Integrations and source of truth

| System | Responsibility |
|---|---|
| Linear | Tasks, milestones, workstream views, approvals and QA evidence |
| GitHub | Code, theme source, logo/tokens, PRs and version history |
| Blogger | Actual article body and publication status |
| Notion | One brand/editorial handbook and durable policies |
| Cloudflare | DNS, Workers hosting, inbound Email Routing |
| Google Search Console | Indexing and organic search evidence |
| GA4 | Traffic and engagement measurement |
| Google Sites | Supporting curated presence |
| Slack | Notifications and discussion only |
| Postman | API contract tests when actual endpoints exist |
| Context7 | Current docs during implementation |
| Product Design | Visual ideation and prototype work in Work mode |
| tldraw | Architecture diagrams and flow maps |
| Canva | Optional campaign graphics, not canonical design source |

## 12. Release gates

A release is ready only when:
- Build and type/lint checks pass.
- No broken links, missing assets or console errors.
- Desktop/tablet/mobile layouts are reviewed.
- Keyboard, focus, contrast and reduced-motion behavior are checked.
- Canonical, robots, metadata and sitemap are verified.
- Analytics fires once only and no sensitive form values are captured.
- Blogger theme backup and rollback are available.
- DNS changes and Blogger custom-domain migration are reviewed.
- Owner approves production release.

## 13. Current constraints and unresolved dependencies

- The current Blogger custom-domain mapping is `www.synai.loc.cc`; exact Blogger CNAME values must be read from Publishing settings before moving to `blog.synai.loc.cc`.
- Cloudflare DNS currently routes the root to Google Sites and `www` to Blogger. Do not change production records until the replacement previews are ready.
- Google Search Console and GA4 are not yet connected to the OpenSEO integration; the user must connect the Google account in its integrations page.
- The OpenSEO project default market currently resolves to US; correct it to Egypt before keyword/rank research.
- Product Design's full workflow requires ChatGPT Work mode; it is not supported in standard chat.
- The tldraw architecture board exists but its interactive edit timed out; it needs a later successful diagram pass.

## 14. Approval boundary

This specification is a proposed design. No frontend application code, dependencies, deployment, production DNS change, Blogger theme installation, Google property creation, or public content publication should begin until the owner approves this design and its implementation plan.
