# Blog — Blogger source

Branch: `blog`  
Publication: Syn AI Web Wise  
Blogger blog ID: `299508829152265622`  
Target host: `https://blog.synai.loc.cc/`

Blogger remains the content management system. This folder stores recoverable theme source, theme documentation, reusable article markup, graphics and validation notes. The public posts and pages remain managed in Blogger.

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
