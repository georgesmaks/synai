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
