# P-SYN-23 Linear issue inventory (read-only snapshot)

Captured: 2027-01-01
Project: SYN — Official Website & Web Wise Blog (P-SYN-23)

## SYN-227 — Audit Blogger configuration and document baseline
- ID: 0bf217cf-723c-4dc8-96b4-691830fca70c
- Status: In Progress
- Labels: Blogger, QA
- Updated: 2027-01-01T13:41:08.913Z
- Milestone: 02 — Blogger Foundation & Publishing Verified

## Goal

Audit the live Blogger configuration and document the baseline before structural changes.

## Verified Blogger dashboard — 2027-01-01

* Blog: Syn AI Web Wise; ID 299508829152265622; language English.
* Blogspot fallback: [https://aiwebwise.blogspot.com/](<https://aiwebwise.blogspot.com/>).
* Reader access Public; search-engine visibility ON.
* Current theme Contempo Dark.
* One draft post: "From Long Voice Notes to Organized Tasks: A Free, No-Code AI Workflow" (ID `6048424177595424196`); not published.
* Three page drafts: About SYN AI Web Wise, Privacy Policy, Disclaimer; none published.
* Blogger connector still fails to list the draft post; dashboard UI is current verification source.
* Google Analytics Measurement ID blank.
* Custom robots.txt and custom robots header tags OFF; retain Blogger defaults.
* Search description enabled; time zone Cairo (GMT+02:00).

## Layout baseline

* Sidebar Top: About Me profile gadget.
* Search Top: Search This Blog gadget.
* Header: Syn AI Web Wise Page Header gadget.
* No Pages gadget configured. No navigation changes made.
* Review About Me profile gadget before launch.

## Custom domain — VERIFIED LIVE

* Blogger custom domain: `www.synai.loc.cc`.
* DNS unchanged: www CNAME to `ghs.google.com`; apex A records point to Google's Blogger IP range; Google verification TXT exists.
* Blogger HTTPS availability: Available.
* HTTPS Redirect: ON.
* Redirect domain (apex to www): ON.
* Performed an HTTPS availability refresh: toggled OFF, confirmed Blogger saved Status: No, then toggled ON and confirmed Blogger saved Status: Available.
* Fresh external curl checks after refresh:
  * `http://synai.loc.cc/` → HTTP 200, final URL `https://www.synai.loc.cc/`.
  * `https://synai.loc.cc/` → HTTP 200, final URL `https://www.synai.loc.cc/`.
  * `http://www.synai.loc.cc/` → HTTP 200, final URL `https://www.synai.loc.cc/`.
  * `https://www.synai.loc.cc/` → HTTP 200.
* Apex-to-www redirect and HTTPS now work. No DNS records were changed.

## Search Console and feeds

* Search Console Domain property `synai.loc.cc` is available, selected, and ownership verified.
* One sitemap already submitted: `https://www.synai.loc.cc/sitemap.xml`, status "Couldn't fetch", last read Jan 1, 2027.
* Sitemap endpoint returns HTTP 200 valid XML but currently zero URL entries.
* Atom and RSS feeds return HTTP 200 but zero post entries because the only post is a draft.
* Blogspot robots.txt returns HTTP 200, allows root, disallows /search and /share-widget, and declares sitemap URL.

## Still required

* Review and approve page drafts; confirm public contact method.
* Review About Me gadget and navigation.
* Publish approved content before rechecking populated sitemap.
* Finish visual identity and theme redesign after review.

## Guardrails

No DNS edits, no public post/page publication, and no theme replacement without approval and backup.

---

## SYN-228 — Define blog information architecture and content taxonomy
- ID: 22dff881-9c54-46aa-88d8-5077e922ff37
- Status: Todo
- Labels: Blogger, Content
- Updated: 2027-01-01T12:50:53.183Z
- Milestone: 02 — Blogger Foundation & Publishing Verified

## Goal

Lock the information architecture for Syn AI Web Wise before applying it in Blogger.

## Site navigation

Home | Start Here | AI Workflows | Smart Fixes | Free Tools | Developer Tools | About | Contact

Use Blogger's Pages gadget for static pages and label links for editorial categories. Keep the menu short on mobile; do not create one page per category.

## Controlled post labels

* AI Workflows
* Smart Fixes
* Free Tools
* Automation
* Developer Tools
* Practical Guides

Use 1–3 relevant labels per post. Avoid near-duplicate labels, dates, and keyword stuffing.

## Essential static pages

1. About — mission, audience, editorial promise, author identity.
2. Contact — only a verified working contact route.
3. Privacy Policy — describe only services actually enabled (Blogger/Google, analytics if enabled, embedded media, forms if any).
4. Disclaimer — independent editorial content, tool limitations, no guarantees, affiliate disclosure only if relevant.
5. Editorial Standards — optional page describing sources, testing, updates and corrections.

Do not publish generic legal text that falsely claims tools or tracking are enabled.

## Post structure

Problem → context → solution → prerequisites → numbered steps → tested result/limitations → privacy/security → alternatives → sources → next step.

## Acceptance

* Menu and labels match the above taxonomy.
* Pages are reviewed for factual accuracy before publication.
* Mobile menu works and no dead links remain.
* SEO title and description exist for each static page where Blogger supports them.

## Current blocker

Dashboard UI access is pending because the paired Windows device is offline. Taxonomy is prepared; Blogger settings/pages have not been changed.

---

## SYN-229 — Create essential static pages
- ID: deef0f67-bfe6-4eb7-8fa6-e04700f5f31c
- Status: Duplicate
- Labels: Blogger, Operations
- Updated: 2027-01-01T12:49:08.572Z
- Milestone: none

## Goal

Prepare the core trust and information pages for the blog.

## Deliverables

* About page describing the blog's practical AI and smart technology focus.
* Contact page using only a verified contact route; do not invent an email address.
* Privacy Policy appropriate to actual enabled Blogger features and embedded services.
* Disclaimer covering informational content, AI/tool limitations and affiliate disclosures only if applicable.
* Short editorial standards page or section.

## Guardrails

* Inspect actual features before describing data collection.
* Do not make unsupported legal-compliance claims.
* Save pages as drafts or unpublished until reviewed.

---

## SYN-230 — Configure SEO and discoverability baseline
- ID: ce5f479f-cd51-46cc-b9b5-6cafa03cb09e
- Status: Todo
- Labels: SEO, Blogger
- Updated: 2027-01-01T12:50:54.568Z
- Milestone: 04 — SEO & Publishing Operations

## Goal

Make Syn AI Web Wise technically discoverable with safe Blogger-native settings.

## Safe configuration target

* Search-engine visibility: ON.
* HTTPS availability and HTTPS redirect: ON for the Blogspot URL.
* Blog search description: concise, accurate summary of the editorial promise.
* Site feed: Full or Until Jump Break; never None if feeds are part of discovery/workflow.
* Custom robots.txt: OFF unless a specific, validated requirement exists.
* Custom robots header tags: OFF unless there is a page-specific, tested requirement.
* Default Blogger robots.txt should remain intact.
* Canonical links should be enabled/served correctly by Blogger; do not inject duplicate canonicals.

## Metadata standard

* Unique, concise post title with the main reader intent.
* Unique search description written for humans.
* Short stable permalink, no dates/keyword stuffing unless genuinely needed.
* Logical H2/H3 structure under the theme's page title.
* Descriptive image filenames and useful alt text.
* Contextual internal links and authoritative external sources.
* No hidden keyword blocks or repetitive labels.

## Sitemap and feeds

* Verify [https://aiwebwise.blogspot.com/sitemap.xml](<https://aiwebwise.blogspot.com/sitemap.xml>) returns valid XML.
* Verify /robots.txt and ensure it advertises Blogger's sitemap.
* Verify Atom feed separately as a feed, not a replacement sitemap.
* Submit sitemap only after the endpoint is valid and the blog has useful public URLs.
* Sitemap submission does not guarantee indexing.

## QA

* Inspect homepage and a published post on mobile and desktop.
* Check canonical URL, title, description, robots directives, HTTP status, broken links and image alt text.
* Record evidence in Linear.

## Current blocker

Windows Blogger dashboard is offline; no setting has been changed. The previous Search Console sitemap attempt failed with a missing XML tag. Revalidate live endpoints before retrying.

## References

* Blogger Help: [https://support.google.com/blogger/answer/9691230](<https://support.google.com/blogger/answer/9691230>)
* Blogger search visibility: [https://support.google.com/blogger/answer/41373](<https://support.google.com/blogger/answer/41373>)
* Blogger theme backup: [https://support.google.com/blogger/answer/41387](<https://support.google.com/blogger/answer/41387>)

---

## SYN-231 — Establish editorial workflow and article template
- ID: 7560bdb3-bd72-4240-b818-5d848ab71782
- Status: Todo
- Labels: Content, Operations
- Updated: 2027-01-01T13:24:50.953Z
- Milestone: 04 — SEO & Publishing Operations

## Purpose

Use Linear as the editorial command center for Syn AI Web Wise, from idea to published article and measured outcome.

## Editorial pillars

1. Practical AI — workflows that solve a real task.
2. Smart Fixes — small technology fixes and useful shortcuts.
3. Free Tools — genuinely usable free tools and honest quota limits.
4. Automation — lightweight no-code/low-code workflows.
5. Developer Tools — APIs, MCP, hosting and open-source utilities.
6. New Ideas — original combinations and experiments with reproducible steps.

## Article issue title

\[YYYY-MM-DD\] Clear, benefit-led title

## Required issue fields

* Reader problem, audience and search intent.
* Primary query and related questions.
* Outline and unique angle.
* Primary sources and access date.
* Exact tools/versions tested.
* Free-tier quota, regional availability (including Egypt where relevant), card requirement, expiry and paid conversion risk.
* Steps and expected result.
* Known limitations, privacy and security review.
* Draft link and Blogger post ID.
* SEO title, description, permalink, labels and image alt text.
* Fact-check and reviewer sign-off.
* Public URL, publication timestamp and post-publication metrics.

## Workflow

Backlog → Todo → In Progress → In Review → Done.
Use a checklist inside each issue for Idea, Research, Outline, Draft, Fact-check, SEO QA, Approval, Blogger Draft, Read-back, Publish Approval, Published, URL Verified and Measurement. Do not add team-wide states just for this project.

## Quality gate

* Prefer first-party documentation and hands-on reproduction.
* No fabricated screenshots, test results, pricing or free-tier promises.
* Distinguish observed, documented and inferred claims.
* Avoid thin AI rewrites and repetitive news summaries.
* Article must remain useful without the reader buying a product.
* Every post includes sources and a last-verified date for changing facts.

## Cadence

Aim for one useful article per day only when the backlog and QA allow it. No filler. Build a 7–14 article reviewed backlog before activating a recurring schedule.

## Guardrails

No automatic public publishing. Draft and read back first; publish only after explicit approval.

---

## SYN-232 — Run website QA and prepare visual-identity handoff
- ID: 4297bfb4-416a-42a9-9b2a-f6ccb8fa52b4
- Status: In Progress
- Labels: QA, Later Design
- Updated: 2027-01-01T14:39:16.415Z
- Milestone: none

## Goal

Verify public rendering and consistency of the SYN identity across the canonical Blogger blog and Google Sites resource hub.

## Verified public endpoints — 2027-01-01

* Blogger: [https://www.synai.loc.cc/](<https://www.synai.loc.cc/>) — HTTP 200, title "Syn AI Web Wise".
* Google Sites: [https://sites.google.com/view/syn1/home](<https://sites.google.com/view/syn1/home>) — HTTP 200, title "SYN AI".
* Google Sites Blog page: [https://sites.google.com/view/syn1/blog](<https://sites.google.com/view/syn1/blog>) — public page displays a green hyperlink to the canonical Blogger URL.

## Brand rollout evidence

* Google Sites custom theme SYN Green Terminal created and published.
* Master DNA emblem used in Google Sites header.
* Shared colors #050807, #061B13, #00E58A, #008878, #A6FFD7.
* Google Sites typography Exo 2 headings, Inter body.
* Google Sites home page cleaned of generic empty template cards and empty Explore section.
* Google Sites About Syn page replaced with brand-purpose copy; removed stock photo and generic portfolio placeholders (Clients, Work experience, Education).
* Google Sites Blog page updated to link to [https://www.synai.loc.cc/](<https://www.synai.loc.cc/>).
* Google Sites Free Resources page now has a concise description about verified free tools, limits, availability and privacy.
* Google Sites Guides page now has a concise description about setup, troubleshooting and automation.
* Blogger old background image removed; main accent green; title green Courier New; link colors green.
* Blogger custom favicon uploaded and saved.
* Blogger About Me profile gadget disabled.
* Blogger Contempo Dark theme backup retained.

## Platform roles

* Blogger is the only canonical article publishing platform.
* Google Sites is a branded navigation/resource hub; do not duplicate full Blogger article bodies.
* Linear controls workflow and approvals; Notion holds durable brand/editorial knowledge; GitHub holds source and backups.

## Remaining QA

* Smart Fixes page appeared blank during inspection; AI Tools page has not yet been inspected.
* Check mobile and desktop breakpoints on both sites.
* Review About Syn and Blog pages on mobile after the recent changes.
* Check Free Resources and Guides for accurate, maintained links; descriptions are present but detailed resource lists are not yet added.
* Review Blogger article layout after the first approved public post exists.
* Check contrast, keyboard focus, image loading and navigation usability.

## Guardrails

No article or static-page publication without approval. No DNS edits or changes to unrelated [1s.bot](<http://1s.bot>) properties.

---

## SYN-233 — Connect Google Search Console and submit Blogger sitemap
- ID: 742cbcd0-b820-4715-a8da-a83be9551a10
- Status: Duplicate
- Labels: SEO, Integrations
- Updated: 2027-01-01T12:49:07.392Z
- Milestone: 04 — SEO & Publishing Operations

## Goal

Connect the exact Syn AI Web Wise property in Google Search Console and establish verified indexing visibility.

## Tasks

* Confirm final property scope: current Blogspot URL [https://aiwebwise.blogspot.com/](<https://aiwebwise.blogspot.com/>) (no custom domain assumed).
* Check whether the Google account already owns a matching Search Console property.
* Verify ownership using a supported method without changing DNS.
* Locate and validate Blogger sitemap/feed endpoints before submission.
* Submit the correct sitemap/feed if accepted by Search Console.
* Inspect homepage and first important pages with URL Inspection.
* Record discovered URLs, indexing status, crawl issues and enhancement reports.

## Acceptance

* Correct property verified.
* Sitemap/feed submitted and processing status recorded.
* Homepage inspection result captured.
* Any verification or access blocker documented.

## Guardrails

* Do not buy a domain or modify DNS.
* Do not create another Google account.
* Do not request indexing for unpublished drafts.

---

## SYN-234 — Audit Blogger native SEO, search visibility and robots settings
- ID: 0f977494-3006-48f5-904c-c71e0513576a
- Status: In Progress
- Labels: SEO, Blogger
- Updated: 2027-01-01T13:41:10.552Z
- Milestone: none

## Goal

Audit Blogger-native SEO and indexing controls before changing crawler rules.

## Verified public responses and dashboard values — 2027-01-01

* Blogspot homepage returns HTTP 200; title "Syn AI Web Wise"; language English.
* Blogger search description enabled; search-engine visibility ON.
* `/robots.txt` returns HTTP 200 and includes `Disallow: /search`, `Disallow: /share-widget`, `Allow: /`, and Blogger sitemap directive.
* Custom robots.txt override OFF; custom robots header tags OFF. Leave defaults unchanged.
* `/sitemap.xml` returns valid XML but currently zero URL entries.
* Atom and RSS feeds contain zero public post entries; the only post is a draft.
* Blog time zone Cairo (GMT+02:00); theme Contempo Dark.
* Google Analytics Measurement ID blank.
* Search Console Domain property `synai.loc.cc` is selected and ownership verified; existing sitemap shows "Couldn't fetch" while empty.

## Custom domain SEO / canonical state — VERIFIED LIVE

* Blogger HTTPS availability Available; HTTPS Redirect ON; Redirect domain ON.
* Refreshed HTTPS availability OFF → saved Status: No → ON → saved Status: Available.
* Fresh checks: apex HTTP and HTTPS both return HTTP 200 and redirect to `https://www.synai.loc.cc/`.
* www HTTP redirects to HTTPS and returns HTTP 200; www HTTPS returns HTTP 200.
* All four URL variants resolve successfully to canonical www HTTPS.

## Still required

* Publish at least one approved post/page, then recheck sitemap and feeds.
* Confirm canonical tags and indexing after public content exists.
* Review page descriptions and post metadata.

## Notes

No custom crawler rules have been added. No DNS records changed. No duplicate sitemap submitted.

---

## SYN-235 — Connect Google Analytics 4 after baseline and privacy review
- ID: c7fb8b48-17e1-4a40-aebd-c1d5796d24d2
- Status: Backlog
- Labels: Integrations, Operations
- Updated: 2027-01-01T12:50:56.625Z
- Milestone: none

## Goal

Measure useful blog traffic and article performance only after the site structure and privacy disclosure are ready.

## Tasks

* Check if a GA4 property already exists for Syn AI Web Wise.
* If one exists, confirm property and Web data stream ownership.
* If none exists, prepare a minimal GA4 setup for owner approval.
* Add the GA4 Measurement ID through Blogger's native Settings field.
* Verify tag firing and page_view events without duplicate tagging.
* Document retention, consent/privacy implications and measurement scope.

## Acceptance

* One correct GA4 property/stream, if approved.
* No duplicate Google tag.
* Test visit visible in Realtime/DebugView.
* Privacy Policy accurately reflects analytics use.

## Guardrails

* Do not create duplicate accounts/properties unnecessarily.
* Do not paste Measurement IDs unless confirmed.
* No paid upgrades.

---

## SYN-236 — Prepare Blogger navigation, labels and essential static pages
- ID: d6828b72-a961-46d6-b83c-398ac76ef134
- Status: In Progress
- Labels: Blogger, Operations
- Updated: 2027-01-01T13:20:32.850Z
- Milestone: 02 — Blogger Foundation & Publishing Verified

## Goal

Create a clean information architecture and complete core site pages.

## Verified Blogger page work — 2027-01-01

Three pages have been created and saved as drafts; none is published:

1. **About SYN AI Web Wise** — purpose, content scope, editorial approach, and unique search description.
2. **Privacy Policy** — provisional Blogger/Google and external-link notice; notes GA4 was blank at last check and comments are disabled. Requires legal/content review and verified operator contact before publication.
3. **Disclaimer** — general educational information, changing product details, security, external links, and professional-advice limitations.

## Contact page

Blocked until a public contact method is verified. Do not publish a placeholder email or unverified contact form.

## Layout baseline

* Sidebar (Top): About Me profile gadget.
* Search (Top): Search This Blog gadget.
* Header: Syn AI Web Wise Page Header gadget.
* No Pages gadget currently configured.
* No navigation changes have been made.
* Do not add public navigation until pages are approved and published.

## Navigation draft

Home | Start Here | AI Workflows | Smart Fixes | Free Tools | Developer & Automation | About | Contact

## Content taxonomy

Use a small controlled label set: AI Workflows, Smart Fixes, Free Tools, Automation, Developer Tools, Practical Guides.

## Acceptance still required

* Reopen and review all three saved drafts.
* Confirm a public contact method and finish Contact page.
* Review Privacy Policy against actual enabled Blogger/Google features before publication.
* Approve publication of each page separately.
* Configure and test desktop/mobile navigation after pages are published.
* Decide whether the About Me profile gadget should remain or be removed.

## Guardrails

No placeholder contact details, no unsupported legal claims, and no publication without explicit approval.

---

## SYN-237 — Add Bing Webmaster Tools after sitemap validation
- ID: 52316bc7-f2d7-4126-aefe-3689d0334cef
- Status: Backlog
- Labels: SEO, Integrations
- Updated: 2027-01-01T12:50:57.585Z
- Milestone: none

## Goal

Establish secondary search monitoring for Bing after Google Search Console and the actual Blogger sitemap/feed path are confirmed.

## Tasks

* Check whether a Bing Webmaster Tools account/property already exists.
* Add the exact Blogspot URL if absent.
* Use supported verification or import from Search Console where available.
* Submit a valid Blogger sitemap/feed endpoint.
* Record crawl/indexing status and any issues.

## Acceptance

* Property verified.
* Sitemap/feed accepted or a clear incompatibility documented.
* No DNS changes or new paid accounts.

---

## SYN-238 — Create a daily editorial pipeline and reusable article template
- ID: 08724979-7972-4a65-a48a-a18c9bb8be7c
- Status: Backlog
- Labels: Content, Operations
- Updated: 2027-01-01T10:51:21.027Z
- Milestone: none

## Purpose

Use Linear as the editorial command center for Syn AI Web Wise, from idea to published article and measured outcome.

## Recommended workflow states

Idea → Research → Outline → Draft → Fact-check → SEO Review → Ready for Approval → Scheduled → Published → Update Needed.

Use the team's existing states as much as possible; do not change the team-wide workflow solely for this project.

## Issue structure

Create one issue per article using a consistent title format:
\[YYYY-MM-DD\] Article title

Each article issue should contain:

* Reader problem and target audience.
* Search intent / primary query and related queries.
* Working title and outline.
* Research links and evidence.
* Tools tested, versions, free limits, region restrictions and card requirements.
* Draft link / Blogger post ID.
* SEO title, meta description, slug, labels and image alt text.
* Fact-check/privacy/safety checklist.
* Reviewer approval.
* Published URL and publication date.
* Post-publication metrics and update date.

## Editorial cadence

Aim for one useful article daily, but never create low-quality filler to meet a quota. Keep a reviewed backlog so publishing is reliable.

## Linear governance

* Project documents = durable policies, templates and decisions.
* Project issues = deliverables and article lifecycle.
* Project updates = weekly progress, risks and blockers.
* Project views = active foundation work and editorial queue.
* Labels = Blogger, SEO, Content, Integrations, Operations, QA, Later Design.

## Acceptance

* Article template is ready.
* Workflow is documented and can be used for the first article.
* No scheduled automation is activated without approval.
* Linear remains the source of truth for tasks and decisions.

---

## SYN-239 — SYN-Design — Approve master logo and source asset package
- ID: da4879b5-2070-49c8-bc4a-45fc1fd6aecb
- Status: In Review
- Labels: Later Design, QA
- Updated: 2027-01-01T14:28:08.766Z
- Milestone: 01 — Brand & Governance Locked

## Canonical master mark

* [Editable SYN DNA emblem SVG](<https://github.com/georgesmaks/synai/blob/main/brand/logo/syn-mark.svg>).
* [Design tokens](<https://github.com/georgesmaks/synai/blob/main/brand/tokens.css>).
* [Brand README](<https://github.com/georgesmaks/synai/blob/main/brand/README.md>).
* [Favicon export archive](<https://github.com/georgesmaks/synai/blob/main/brand/logo/syn-favicon.png.b64>).

## Applied usage — 2027-01-01

* Google Sites hub uses the master DNA emblem in its header; public site: [https://sites.google.com/view/syn1/home](<https://sites.google.com/view/syn1/home>).
* Blogger favicon generated from the master SVG and saved in Blogger settings.
* Both sites use the same dark/green visual language; do not redraw or alter the master emblem independently.

## Acceptance still required

* Review the mark at favicon, 32px, 64px and hero sizes.
* Derive consistent horizontal lockups for SYN, SYN AI and SYN AI Web Wise from the same master.
* Keep exports and source files versioned in GitHub.

---

## SYN-240 — SYN-Design — Build reusable SYN Green Terminal design system
- ID: 2493f4c6-11a9-43dd-b8d3-9e9bf5f6ef84
- Status: In Progress
- Labels: Later Design, QA
- Updated: 2027-01-01T14:28:10.296Z
- Milestone: 03 — Official Website & Source Control

## Shared design system — applied

### Tokens

* Background #050807; deep surface #061B13.
* Primary terminal green #00E58A; emerald #008878; mint #A6FFD7; muted text #87958E.
* Typography: Exo 2 headings, Inter body, JetBrains Mono technical/code.
* DNA master mark inside dark circular badge.
* HEX-inspired geometry, restrained glow, readable contrast, mobile-first layout and reduced-motion support.

### Google Sites — applied and published

* Custom theme **SYN Green Terminal** created and applied.
* Master logo uploaded and visible in site header.
* Custom colors #00E58A, #061B13 and #050807.
* Exo 2 headings and Inter body text.
* Updated header brand to SYN AI.
* Removed generic empty template cards and the empty Explore section.
* Published successfully and verified public URL: [https://sites.google.com/view/syn1/home](<https://sites.google.com/view/syn1/home>) (HTTP 200; title SYN AI).

### Blogger — native customizer changes applied

* Removed the old background image.
* Main theme accent set to #00E58A.
* Blog title set to green Courier New; link, visited and hover colors set to green.
* Custom favicon uploaded and saved.
* About Me profile gadget disabled to keep the publication brand-led.
* Canonical site: [https://www.synai.loc.cc/](<https://www.synai.loc.cc/>) (HTTP 200).
* Existing Contempo Dark theme backup retained.

### Source and rollback

* [Master SVG](<https://github.com/georgesmaks/synai/blob/main/brand/logo/syn-mark.svg>).
* [Tokens](<https://github.com/georgesmaks/synai/blob/main/brand/tokens.css>).
* [Blogger CSS reference](<https://github.com/georgesmaks/synai/blob/main/brand/blogger-theme.css>) — source/reference only; not imported into live Blogger template. Live changes above use native Blogger Theme Customizer.
* [Blogger theme backup](<https://github.com/georgesmaks/synai/tree/main/backups/blogger>).

### Remaining work

* Review both sites on mobile and desktop.
* Make sure Google Sites Blog navigation points to the canonical Blogger URL; keep article bodies in Blogger only.
* Review any additional page styling before applying further custom CSS.

---

## SYN-241 — SYN — Official website source and deployment
- ID: a169c091-e49a-4d76-9c17-97e763369d37
- Status: In Progress
- Labels: Operations, QA
- Updated: 2027-01-01T17:36:01.992Z
- Milestone: 03 — Official Website & Source Control

# SYN Official Website — Source and Deployment

## Canonical brand

* Parent brand: **Synergy AI (SYN)**.
* Official parent website URL: `https://syn.is-an.ai/`.
* Publication: **SYN AI Web Wise**.
* Blog target URL: `https://blog.syn.is-an.ai/` (planned; not configured yet).
* Product/service routes may be added under the parent site, e.g. `/tools`, `/platform`, `/projects`. Separate subdomains only when operational separation requires it.

## Existing production resources

* Cloudflare Pages project: `syn-profile`, project ID `ac6ede42-5d53-44e4-9721-925333b13783`.
* Pages subdomain: `syn-profile.pages.dev`.
* Custom domain `syn.is-an.ai`: active on the Pages project.
* Latest production deployment: `ac79c9e2`, HTTP 200.
* Current page is outdated: title "SynAI - The execution layer for AI"; dark purple/teal theme; links still point to the former Netlify project.
* Extra `www.syn.is-an.ai` domain is pending with error "CNAME record not set". It is not required; do not use it unless DNS operator approves.
* Netlify project `syn-ai-xun2` still exists; a Cloudflare migration had already been deployed. Treat Netlify as legacy/rollback until the new Cloudflare site is stable. Do not delete it yet.

## DNS authority and ownership

* `is-an.ai` is authoritative on Hurricane Electric nameservers `ns1.he.net`–`ns5.he.net`; it is not a Cloudflare zone in the connected Mr.smaks account.
* Cloudflare connected account (Mr.smaks) has only the Full DNS zone `synai.loc.cc`, on Free Website plan.
* Cloudflare Full DNS for the parent `is-an.ai` cannot be configured from this account because the parent zone/nameserver control is outside this account.
* Cloudflare Pages supports a custom subdomain without onboarding the parent zone: CNAME at the authoritative DNS provider to `syn-profile.pages.dev`, after Pages association. Official documentation: [https://developers.cloudflare.com/pages/configuration/custom-domains/](<https://developers.cloudflare.com/pages/configuration/custom-domains/>).
* Cloudflare partial-zone proxy setup is Business/Enterprise only and is not suitable for the free-only constraint.
* Do not change [is-an.ai](<http://is-an.ai>) nameservers or attempt Full DNS. Do not affect any other [is-an.ai](<http://is-an.ai>) subdomains.
* To move the Blogger publication to `blog.syn.is-an.ai`, request the blog CNAME and unique security CNAME from Blogger first, then add those records in [HE.net](<http://HE.net>). Until configured, the working fallback is `https://www.synai.loc.cc/`.

## Website scope

* Parent website is one polished Synergy AI corporate/product home.
* Learn from the independent `1s.bot.cd` site's visual language only; do not copy its source, content, code, repository, DNS, or functionality.
* Parent site should introduce Synergy AI, explain its mission and capabilities, showcase verified projects, link to the Web Wise blog and contact.
* `1s.bot.cd` is a separate product and stays untouched.

## Source repository

* Target single project repository name: `Syn-Website-blog` (case-insensitive GitHub slug will be `syn-website-blog`).
* Existing `georgesmaks/synai` contains an un-deployed prototype, brand assets, theme reference and Blogger backup. No repo rename/move has been made.
* Do not create a second repo or repurpose unrelated repositories. Before implementation, decide a migration plan and verify repo rename is available; preserve all history and assets.

## Platform decision

* Use the existing Cloudflare Pages project for the official parent website, provided the source/repo integration can be safely corrected.
* Cloudflare Workers are not needed for the static parent site.
* Keep Blogger for editorial publishing.
* Google Sites is not the canonical parent site; it is optional and should be demoted/retired once the Cloudflare parent site has equivalent approved pages. Do not maintain duplicate public home pages.

## Current state

* No changes to DNS, Cloudflare Pages configuration, Netlify, or GitHub repos during this audit.
* Parent Pages project is active but needs a complete redesign and source audit.
* Blog migration and subdomain CNAME are pending.
* Full DNS was not achieved and is not required to reach the desired parent URL.

---

## SYN-242 — Deferred — standalone website not required while Blogger hosts SYN
- ID: 4aa3886d-8519-4d92-96ea-22f74283da91
- Status: Canceled
- Labels: Later Design, QA
- Updated: 2027-01-01T12:54:43.547Z
- Milestone: 03 — Official Website & Source Control

## Decision — deferred

A separate standalone website is not required for the current launch. The existing Blogger publication will also serve as the public SYN website using the custom domain `www.synai.loc.cc`, with the bare `synai.loc.cc` intended to redirect to it.

## Rationale

* DNS is already configured toward Blogger: apex A records point to Google's Blogger IP range and www CNAME points to `ghs.google.com`.
* Blogger accepted `www.synai.loc.cc` as its custom domain.
* This avoids maintaining two public sites, duplicated navigation, and split SEO.

## Reopen only if

A distinct product landing page or documentation portal becomes necessary and the user approves a separate platform and deployment.

## Protection

No Azure deployment, no DNS changes, and no changes to unrelated `1s.bot` projects.

---

## SYN-243 — SYN-Publishing — Verify Blogger MCP read/write lifecycle and safe sync
- ID: 1b5978bc-eec8-4a3b-8a96-226103f66d92
- Status: In Progress
- Labels: Blogger, Integrations, QA, Operations
- Updated: 2027-01-01T13:05:51.985Z
- Milestone: 02 — Blogger Foundation & Publishing Verified

## Goal

Validate the Blogger connector's safe publishing lifecycle for Syn AI Web Wise.

## Confirmed connector capabilities

* List blogs.
* Create and update posts.
* Read posts and search posts.
* Publish a post or revert it to draft.
* Read pageviews.

The connector does not expose Blogger theme, static Pages, Layout, or settings management in its documented actions.

## Confirmed Blogger dashboard state — 2027-01-01

* Target blog: Syn AI Web Wise, ID 299508829152265622.
* Blogger UI shows exactly one draft:
  * Title: "From Long Voice Notes to Organized Tasks: A Free, No-Code AI Workflow".
  * Post ID: `6048424177595424196`.
  * Draft dated Jan 1, 2027.
* The draft was opened read-only for inspection; no content was changed and it was not published.
* The connector's Get Blog Posts action still returns "No posts found", despite the dashboard showing the draft. Treat this as a connector limitation/bug and use the UI to verify the draft until resolved.

## Custom domain and publishing

* Blogger custom domain saved as `www.synai.loc.cc`.
* HTTPS availability and HTTPS redirect toggles were enabled.
* Blogger HTTPS status currently reads "Unknown"; public HTTP returns 404 and HTTPS handshakes fail.
* Bare-domain redirect remains OFF until HTTPS is active.
* Blogspot remains the fallback during activation.

## Safe publishing lifecycle

1. Read the current post inventory from the Blogger dashboard if connector read fails.
2. Keep new articles as drafts.
3. Read back and compare title/body/labels.
4. Preview in Blogger UI.
5. Publish only after explicit editorial approval.
6. Verify public URL and record post ID, URL, timestamp and state in Linear.

## Guardrails

No deletion, no theme/settings changes through undocumented actions, no public publishing without approval, and no automatic two-way body overwrite.

---

## SYN-244 — SYN-Publishing — Connect Search Console and build measurement baseline
- ID: 593174dc-df64-40e3-a7a6-b58fb0c94676
- Status: In Progress
- Labels: SEO, Integrations, QA
- Updated: 2027-01-01T13:41:11.668Z
- Milestone: 04 — SEO & Publishing Operations

## Goal

Connect the correct Search Console property and build an organic-search baseline for Syn AI Web Wise.

## Verified Search Console state — 2027-01-01

* Domain property `synai.loc.cc` exists, is selected (`sc-domain:synai.loc.cc`), and ownership is verified.
* One sitemap already submitted: `https://www.synai.loc.cc/sitemap.xml`.
* Status: **Couldn't fetch**; last read Jan 1, 2027; discovered pages 0.
* No new sitemap was submitted.

## Verified live endpoints

* `https://www.synai.loc.cc/sitemap.xml` returns HTTP 200 and valid XML but currently zero URL entries.
* Atom and posts feeds return HTTP 200 but zero entries.
* One article and three static pages remain drafts; none is publicly indexable.

## Custom domain state — VERIFIED LIVE

* Blogger HTTPS availability Available; HTTPS Redirect ON; Redirect domain ON.
* Refreshed HTTPS availability OFF, confirmed save, then ON, confirmed Available.
* Fresh external tests:
  * `http://synai.loc.cc/` → HTTP 200 → `https://www.synai.loc.cc/`.
  * `https://synai.loc.cc/` → HTTP 200 → `https://www.synai.loc.cc/`.
  * `http://www.synai.loc.cc/` → HTTP 200 → `https://www.synai.loc.cc/`.
  * `https://www.synai.loc.cc/` → HTTP 200.
* All four variants now resolve to canonical www HTTPS.

## Next steps

1. Publish at least one approved post and approved pages before expecting populated sitemap/feed URLs.
2. Recheck the existing sitemap after public URLs exist; do not submit duplicates.
3. Inspect URL indexing for canonical homepage and approved article URLs.
4. Build impressions/clicks/CTR/query baseline after Search Console processes data.

## Guardrails

No DNS changes, no duplicate sitemap submissions, no fabricated metrics, and no paid SEO tools.

---

## SYN-245 — [2027-01-01] From Long Voice Notes to Organized Tasks — fact-check and SEO review
- ID: ec3a5e61-9b6c-44da-9d63-3a265168a2a2
- Status: In Progress
- Labels: Blogger, SEO, Content
- Updated: 2027-01-01T13:24:52.101Z
- Milestone: none

## Existing Blogger draft

* Title: From Long Voice Notes to Organized Tasks: A Free, No-Code AI Workflow
* Blogger post ID: `6048424177595424196`
* Current state: Draft; not published.
* Blogger editor URL: [https://www.blogger.com/blog/post/edit/299508829152265622/6048424177595424196](<https://www.blogger.com/blog/post/edit/299508829152265622/6048424177595424196>)

## Review scope

1. Verify every named transcription and AI tool against current official documentation.
2. Verify free-tier availability, quotas, upload support, regional eligibility (Egypt), card requirements, and any paid conversion boundary. Do not call a tier free unless confirmed.
3. Add primary-source links and a last-verified date for claims that change.
4. Clarify that the workflow is an example and tool interfaces/limits can vary by account and region.
5. Add privacy guidance: voice notes may contain personal or confidential data; avoid uploading sensitive recordings without understanding provider retention and processing terms.
6. Add a clear safety note not to record, type, or operate the workflow while driving.
7. Review headings, search intent, SEO title/description, permalink, controlled labels, and image alt text.
8. Preview on mobile and verify links before requesting publication approval.

## Required metadata

* Labels: AI Workflows, Practical Guides, Free Tools (only if all promoted tools qualify).
* Primary intent: turn a long voice note into a prioritized task list.
* Add a concise unique search description and an accurate permalink.

## Approval gate

Keep the Blogger post as a draft. Do not edit the live post or publish it until fact-checking and editorial review are complete and the user explicitly approves publication.

---

## SYN-246 — SYN canonical domain and platform migration — synai.loc.cc + blog.synai.loc.cc
- ID: e8ab0a48-3475-4a51-80eb-1c9d24695294
- Status: Todo
- Labels: none
- Updated: 2027-01-01T18:23:51.161Z
- Milestone: none

# Goal

Establish `https://synai.loc.cc` as the only official homepage and `https://blog.synai.loc.cc` as the only extra public hostname for now.

## Required architecture

* Primary: [synai.loc.cc](<http://synai.loc.cc>) — premium SYN Green Terminal site.
* Blog: [blog.synai.loc.cc](<http://blog.synai.loc.cc>) — Blogger platform and modern supported Blogger theme.
* Google Sites: supporting presence only, no competing homepage.
* DNS: Yunamo presently controls the delegated `.loc.cc` hostname. Evaluate whether custom NS to Cloudflare Free is viable. Do not assume Cloudflare can directly onboard a subdomain as a full zone.
* Website: Cloudflare Pages/Workers Free preferred; use interactive UI and Workers only as needed. Do not use Vercel Hobby for commercial use; Vercel Pro is paid and not approved.
* Email: Cloudflare Email Routing receive/forward + Zoho SMTP send, on [synai.loc.cc](<http://synai.loc.cc>), after exact records and routing destination are confirmed.

## Critical preservation

* Keep [syn-ai.us.ci](<http://syn-ai.us.ci>) tunnels, server services, existing DNS and mail intact. Do not move or edit those records as part of this task.
* Blogger currently reports URL [https://www.synai.loc.cc/](<https://www.synai.loc.cc/>) (LIVE), blog ID 299508829152265622, 1 post, 3 pages. This must be inspected and safely moved to [blog.synai.loc.cc](<http://blog.synai.loc.cc>); do not change without reading the exact settings/CNAME pair and preserving the live site.
* Existing repo georgesmaks/synai is the official website source. It contains index.html but currently only a lightweight landing page linking to [1s.bot.cd](<http://1s.bot.cd>). Evolve this repo; don't create separate repos per page.
* Existing Netlify project syn-ai-xun2 has Ready deploy; don't use as canonical deploy unless explicitly selected as fallback.

## Execution checklist

 1. Open Yunamo dashboard and inspect [synai.loc.cc](<http://synai.loc.cc>):
    * current nameservers and delegation mode
    * full DNS record inventory
    * DNSSEC status
    * availability of custom nameservers
 2. Verify Cloudflare custom domain/zone onboarding for delegated subdomain. Preserve all records and email route before any NS change.
 3. Inspect Blogger settings and confirm current custom domain, fallback and HTTPS. Prepare exact required Blogger CNAME pair, then plan cutover to [blog.synai.loc.cc](<http://blog.synai.loc.cc>).
 4. Inspect Google Sites owner, current URL, publish status and custom-domain eligibility. Set supporting role only; do not create a duplicate full site.
 5. Design master brand system: green DNA icon, dark graphite base, bright green accents, readable typography, micro-interactions, accessible navigation, responsive layout, reduced motion.
 6. Build internal routes/sections (About, Products, Services, Projects, Resources, Contact) inside georgesmaks/synai. Use GitHub Projects for board and milestones instead of extra repos.
 7. Deploy to Cloudflare Free only if custom domain and quota preflight succeeds.
 8. Set up Cloudflare Email Routing inbound, verify destination address, publish Zoho outbound SPF/DKIM and DMARC. Test inbound and outbound separately.
 9. SEO: one canonical URL per property, sitemap/indexing, OpenGraph, JSON-LD as appropriate, Search Console and Bing after deployment.
10. Linear/Slack cleanup: inventory and classify old records; archive only clearly obsolete material. Preserve projects related to CStudio, Syn API One Way Gateway and SYN Production Restoration & Quality. Do not blanket delete.
11. Test: mobile/desktop, performance, accessibility, links, HTTPS, mail deliverability, robots/indexing, and rollback.

## Constraints

* Free tier only.
* No new public domains beyond the two above.
* No writes to DNS/email/platform hosting until the current setup is documented and rollback is possible.
* No deletion of unrelated projects, repos, channels or server resources.
