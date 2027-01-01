## 10. Brand system — SYN Green Terminal

The brand identity is a single shared system across the official site, Blogger publication, and any future knowledge portal. Do not create unrelated visual identities for each property.

### Brand architecture

* SYN — master brand and general identity.
* SYN AI — AI products, tools, and applied solutions.
* SYN AI Web Wise — editorial publication on Blogger.
* Tagline: SYN — Think Beyond.

### Visual direction

* Core mark: the approved DNA double-helix emblem inside a dark circular badge. Keep proportions and geometry consistent; do not redraw the mark differently per site.
* Background: near-black #050807 and deep green-black #061B13.
* Primary terminal green: #00E58A.
* Emerald accent: #008878.
* Light highlight: #A6FFD7.
* Secondary text: #87958E.
* Typography: Exo 2 or Rajdhani for display headings; Inter for body; JetBrains Mono for terminal/code labels. Verify font licensing and fallback behavior before embedding.
* Visual language: hex-inspired geometry, thin technical grid lines, subtle terminal cursor/code motifs, restrained glow, clean spacing, readable contrast.
* Avoid excessive neon, noisy hacker clichés, illegible code textures, and animations that reduce accessibility or mobile performance.

### Non-negotiable consistency rules

1. Use the same approved logo master, palette tokens, typography roles, spacing scale, icon style, and button behavior on all properties.
2. Keep the Blogger editorial UI calmer and more readable than the main product site; apply brand colors without sacrificing article readability.
3. Maintain responsive light/dark contrast checks and visible keyboard focus.
4. Store source logo files, SVG masters, favicon variants, social preview images, and design tokens in a versioned GitHub repository once repository setup is approved.
5. Every design change must reference this section and be reviewed against the brand checklist before release.

### Design tokens

```css
:root {
  --syn-bg: #050807;
  --syn-surface: #061B13;
  --syn-green: #00E58A;
  --syn-emerald: #008878;
  --syn-mint: #A6FFD7;
  --syn-muted: #87958E;
  --syn-border: rgba(0, 229, 138, 0.24);
  --syn-glow: 0 0 24px rgba(0, 229, 138, 0.18);
  --syn-font-display: "Exo 2", "Rajdhani", sans-serif;
  --syn-font-body: "Inter", sans-serif;
  --syn-font-mono: "JetBrains Mono", monospace;
}
```

## 11. Platform and repository architecture

| Property | Role | System of record | Build approach |
| -- | -- | -- | -- |
| [synai.loc.cc](<http://synai.loc.cc>) | Official SYN AI home/product landing site | Linear for delivery; GitHub for source | Static site, responsive, free hosting only; confirm existing DNS/hosting ownership before deployment |
| [aiwebwise.blogspot.com](<http://aiwebwise.blogspot.com>) | Editorial publication | Blogger for published posts; Linear for production tasks; Notion for editorial knowledge | Blogger theme and native pages; blogger mashrom for approved post operations |
| Google Sites | Optional documentation/curated resource portal only | Not enabled yet | Do not create until a distinct use case is approved |

GitHub is recommended for source control and change history, not as a separate CMS. Use one repository for the official website and a separate repository/folder for brand assets only if it materially simplifies reuse. Do not put Blogger credentials, API tokens, private contact data, or unpublished personal information in the repository.

## 12. Operating system and system ownership

* Notion: long-lived knowledge, decisions, brand guide, editorial strategy, playbooks, and knowledge base. Reuse the existing SYN publishing space; do not create a duplicate workspace.
* Linear: delivery management, milestones, issue ownership, priorities, blockers, QA evidence, release readiness, and publishing follow-ups. This project remains the execution tracker.
* GitHub: versioned source code, design assets, theme backups, release history, CI checks, and deployment source where appropriate.
* Blogger: public article/page content and publication state. blogger mashrom is an execution connector, not the editorial source of truth.
* Google Search Console: search indexing and organic search performance evidence.
* GA4: optional analytics after privacy and duplicate-tag review.
* n8n: optional later automation for controlled notifications/sync only after the manual process is stable. Never auto-publish without an explicit approval gate.

Do not maintain duplicate task databases in Notion and Linear. Link the Notion editorial reference to the matching Linear issue; use Linear status for work progress.

## 13. Publishing and sync protocol

One article = one Linear issue. Required states:
Idea → Research → Draft → Fact-check → Editorial QA → SEO QA → Approved → Blogger Draft → Published → Verified → Measure/Refresh.

Required data on each article issue:

* Working title, reader problem, audience, category/label, target query and search intent.
* Primary sources, verification date, technical versions, tool region/availability, free-tier limits, card requirements, and paid upgrade caveats.
* Draft/document link, Blogger post ID, final public URL, publication timestamp, and status.
* SEO title/description, permalink, image/alt text, internal links, and post-publication QA evidence.
* Performance snapshot date and Search Console metrics when available.

Publication controls:

1. Research and draft in the editorial workspace; create/update the related Linear issue.
2. Verify current claims and test instructions where practical.
3. Run editorial and SEO checklists. Record unresolved uncertainty explicitly.
4. Obtain approval in Linear before creating or publishing the Blogger post.
5. Use blogger mashrom to create a Blogger draft first. Confirm the returned blog/post identity and draft state.
6. Review the actual Blogger preview/live rendering, metadata, links, images, and mobile layout.
7. Publish only after a distinct approval step. Verify returned public URL and load the public page.
8. Update the Linear issue with Blogger post ID, URL, timestamp, and evidence; update Notion publishing log.
9. After publication, record Search Console/analytics data on a defined review cadence. Do not claim synchronization unless both sides were checked.

Synchronization model:

* Linear is authoritative for task status and approvals.
* Notion is authoritative for durable editorial context and policy.
* Blogger is authoritative for the actual post body and publication status.
* GitHub is authoritative for site/theme/source assets.
* Synchronization is link-and-metadata based initially; no automatic two-way body overwrite.
* Detect conflicts before any update. Never overwrite a published Blogger article from a stale Notion/Linear copy.
* Keep a recoverable copy/version before changing a Blogger theme or major site source.

## 1. Mission and editorial promise

Publish useful, accessible technology content focused on artificial intelligence, practical smart fixes, simple automations, and new ideas that readers can actually try.

Every article should answer:

* What real problem does this solve?
* What is the simplest safe way to do it?
* What tools are required, and are they free?
* What limitations, privacy risks, quotas, or paid upgrade requirements exist?
* What result should the reader expect?

Avoid shallow AI news summaries, hype, unverified claims, and unnecessary complexity.

## 2. Website foundation

Platform: Blogger
Current blog: Syn AI Web Wise
URL: [https://aiwebwise.blogspot.com/](<https://aiwebwise.blogspot.com/>)
Content language: English, matching the blog's current locale.

Recommended information architecture:

* Home
* Start Here
* AI Workflows
* Smart Fixes
* Free Tools
* Developer & Automation
* About
* Contact

Suggested editorial labels (keep a small controlled set):

* AI Workflows
* Smart Fixes
* Free Tools
* Automation
* Developer Tools
* Practical Guides

Do not make every label a top-level navigation item. Use category/label pages and curated navigation.

## 3. Essential pages and trust

Required:

* About: mission, audience, editorial promise, publisher identity (Syn).
* Contact: verified contact channel only; never invent an address.
* Privacy Policy: reflect actual Blogger features, analytics, cookies, comments, embedded media, and third-party services actually enabled.
* Disclaimer: educational/informational scope, AI-generated output limitations, independent verification, and affiliate disclosure only if affiliate links are used.
* Editorial Standards: source checking, corrections, update dates, hands-on verification, and tool-cost disclosure.

Do not claim legal compliance without a proper review. Do not describe analytics/cookies as active until checked.

## 4. SEO and discoverability

First-party Google tasks:

* Google Search Console: verify ownership after deciding the final domain; submit the actual sitemap/feed URL and inspect indexing.
* Google Analytics 4: optional; only add after deciding whether measurement is needed and reviewing privacy implications.
* Blogger native settings: search description, HTTPS, visibility, custom robots.txt/header tags only after careful validation.
* Google Search Essentials: write useful people-first pages, descriptive titles, clear headings, descriptive image alt text, internal links, and original examples.
* Bing Webmaster Tools: optional secondary discovery channel.
* Structured data: begin with Blogger theme's existing output; audit before adding custom schema. Avoid duplicate/invalid JSON-LD.
* Performance: use responsive images, compress media, limit embeds/widgets, and audit mobile rendering.

SEO checks:

* Confirm canonical URLs and redirects.
* Confirm sitemap/feed behavior and crawlability.
* Ensure key pages/posts are indexable.
* Unique title and meta description for each article.
* Clear URL slug, one descriptive H1, logical H2/H3 hierarchy.
* Relevant internal links and cited external sources.
* Add useful image alt text (not keyword stuffing).
* Keep articles original and useful; do not mass-produce thin AI pages.
* Monitor Search Console indexing, queries, clicks, impressions, CTR, and page experience.

## 5. Recommended connections

Connect only when needed:

1. Google Search Console — core SEO/indexing.
2. Google Analytics 4 — optional traffic measurement.
3. Google AdSense — later monetization only after content quality and eligibility; not a launch dependency.
4. Bing Webmaster Tools — optional search coverage.
5. Cloudflare — only if a custom domain/DNS/security requirement is approved; Blogger hosting does not require it for the current [blogspot.com](<http://blogspot.com>) address.
6. Email/contact route — use an existing verified Syn contact address, not a fabricated address.
7. Optional newsletter — defer until a real audience and consent process exist.

No paid service is required for basic Blogger foundation. Verify all current product limits and country eligibility before enabling third-party integrations.

## 6. Editorial operating system

Article lifecycle:
Idea → Research → Outline → Draft → Fact-check → Practical QA → SEO QA → Review → Approved → Publish → Measure → Update.

Article quality checklist:

* Specific problem and audience.
* Clear outcome in title and opening.
* Steps tested where practical.
* Tools/versions/availability checked.
* Free tier, quotas, region and payment-card requirements stated accurately.
* Privacy and security risks explained.
* Sources cited for current or non-obvious claims.
* Screenshots/images are original, licensed, or properly attributed.
* Useful internal links and next step.
* No fabricated experience or results.
* Final proofread and mobile formatting check.

Recommended frequency: one strong post per day only when quality/research capacity supports it. Maintain a small queue of reviewed drafts rather than sacrificing accuracy.

## 7. Linear governance

Linear is the source of truth for work:

* Project: roadmap, scope, milestones, progress, risks.
* Issues: one deliverable per issue; checklists and acceptance criteria in description.
* Labels: SEO, Blogger, Content, Operations, QA, Integrations, Later Design.
* Project updates: record completed work, blockers, evidence, next steps.
* Documents: decisions, editorial standards, publishing SOP, integration register.
* Cycles: optional short execution windows; do not force sprint ceremony for a solo workflow.

Keep all tasks linked to this project. Close an issue only after evidence is checked. Record links to Blogger pages, Search Console properties, and audits in the relevant issue; do not store credentials or API secrets in Linear.

## 8. Deferred visual phase

Later green technology identity inspired by [https://1s.bot.cd/](<https://1s.bot.cd/>). Use it as a visual reference, not as a source to copy. This phase includes color system, typography, logo/wordmark, header, cards, buttons, and Blogger theme adaptation. No visual redesign is part of the current foundation phase.

## 9. Launch gate

Do not consider the blog launch-ready until:

* Settings are audited and recorded.
* Navigation and essential pages are complete.
* Privacy/disclaimer match actual services.
* HTTPS and mobile layout are checked.
* Search visibility, sitemap/feed and canonical behavior are verified.
* Search Console is connected and indexing inspected (once approved).
* Editorial template and quality process are usable.
* No unresolved broken links or obvious accessibility issues remain.
* First batch of original reviewed articles is ready.