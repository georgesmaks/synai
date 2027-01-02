# Blog — Blogger source

Branch: `blog`  
Publication: Syn AI Web Wise  
Blogger blog ID: `299508829152265622`  
Target host: `https://blog.synai.loc.cc/`

Blogger remains the content management system. This folder stores recoverable theme source, theme documentation, reusable article markup, graphics and validation notes. The public posts and pages remain managed in Blogger.

## Contents
- `theme/syn-web-wise-blogger-theme.xml` — SYN Green Terminal Blogger v3 XML template (source draft only; not installed live).
- `theme/README.md` — Theme architecture, widget mapping, compatibility notes, and rollback reference.
- `pages/` — Draft-only static page HTML fragments (`about.html`, `contact.html`, `privacy-policy.html`, `disclaimer.html`, `editorial-standards.html`).
- `qa/validation-report.md` — XML, widget, category, link, and draft validation results.
- `qa/syn-252-information-architecture.md` — `SYN-252` navigation, controlled 5-category taxonomy, and legacy label mapping.

Before changing the custom domain:
1. Read Blogger Publishing settings.
2. Record the exact CNAME pair returned by Blogger.
3. Prepare DNS without removing the currently working mapping.
4. Set the custom domain and wait for HTTPS.
5. Verify canonical URLs, feed/sitemap, posts and pages.
6. Keep a theme backup and rollback route.

Never publish from this repository automatically.


## Mobile layout maintenance

- The mobile-specific responsive overrides are tracked in `blog/mobile-overrides.css`.
- The same override block was applied to the live Blogger theme on 2027-01-02.
- A pre-change theme backup is stored on the paired Windows device in Downloads as `theme-299508829152265622 (3).xml`.
- The patched restore file was generated as `syn-web-wise-mobile-fixed.xml` and uploaded through Blogger Theme → Restore.
- The override block forces the header, search and menu to reflow on small screens; allows the tagline to wrap; constrains content/sidebar/footer to the viewport; and makes images, code blocks and tables responsive.
- Reduced-motion preferences remain respected.
- Verification: the live page HTML at `https://blog.synai.loc.cc/` returned the mobile patch marker and the viewport meta tag after restore.
- Follow-up visual QA is still required on a real iPhone at 320–430 CSS px widths, including open/closed navigation, search, article pages and long code blocks.
- Do not replace the whole theme or modify AdSense settings without a separate review. The two disabled AdSense widgets were preserved; only their invalid, unused widget-setting blocks were removed so Blogger would accept the restored template.

## Blogger search, speed and editorial setup — 2027-01-02

### Live settings verified
- Search engine visibility: ON.
- Search description: ON; current description retained.
- HTTPS availability: Available; HTTPS redirect: ON.
- Custom `robots.txt` and custom robots header tags: OFF (Blogger defaults retained; no unreviewed crawl rules).
- Main page limit: 7 posts.
- Lazy load images: ON.
- WebP image serving: ON.
- Image lightbox: ON.
- Custom GA4 Measurement ID: blank; do not add until the correct GA4 property/account is connected and checked.
- Blogger post template saved for new drafts: quick answer, problem, requirements, tested steps, verification, limits/privacy, official sources.

### Search Console / sitemap state
- The parent Domain property `synai.loc.cc` is present in Google Search Console.
- Current report has no meaningful search traffic yet.
- A previous sitemap submission for `www.synai.loc.cc/sitemap.xml` is in `Couldn't fetch` state.
- `blog.synai.loc.cc/sitemap.xml` returns HTTP 200 but currently contains an empty urlset; public Blogger feed also returns zero entries.
- The root `synai.loc.cc` currently redirects to this Blogger blog because Blogger Redirect domain remains ON. Do not change it until the main site is deployed and the DNS cutover is verified.
- The Blogspot-only property `https://aiwebwise.blogspot.com/` appears as not verified. The parent domain property is the intended Search Console property for the custom subdomain; don't alter verification without checking ownership.

### Content availability
- Blogger API blog summary reported 2 posts, but Get Blog Posts returned no posts.
- Public Atom/JSON feed returned 0 entries. This is an unresolved API/count discrepancy; no publicly published articles were confirmed on this date.
- The main site's Latest Articles widget reads the Blogger feed via JSONP (not cross-origin fetch) because the feed response does not emit `Access-Control-Allow-Origin`.
- The homepage will display up to three newly published public posts when they exist; until then it displays a neutral empty-state message.
- No post has been created or published in this audit.

### Google performance standards
- Use system fonts; avoid render-blocking external font imports.
- Use lazy loading for below-the-fold images and WebP for Blogger post images.
- Use responsive width constraints, semantic headings, concise page descriptions, crawlable links and canonical URLs.
- Do not report Core Web Vitals as passed until a live PageSpeed/CrUX measurement is available.
