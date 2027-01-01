# SEO & Integrations Register

## Required at launch

| Service | Purpose | Status / action |
| -- | -- | -- |
| Google Search Console | Indexing, sitemap processing, search queries, crawl issues | Connect and verify the current Blogspot URL; tracked in <issue id="742cbcd0-b820-4715-a8da-a83be9551a10" label="SYN-233" href="https://linear.app/syn-work/issue/SYN-233/connect-google-search-console-and-submit-blogger-sitemap" /> |
| Blogger native SEO | Search visibility, descriptions, robots and canonical behavior | Audit first; tracked in <issue id="0f977494-3006-48f5-904c-c71e0513576a" label="SYN-234" href="https://linear.app/syn-work/issue/SYN-234/audit-blogger-native-seo-search-visibility-and-robots-settings" /> |
| HTTPS | Secure access | Verify current Blogspot HTTPS; Blogger indicates HTTPS is automatic for Blogspot addresses |
| Google Blogger Pages & Layout | About, Contact, Privacy, Disclaimer and navigation | Prepare in <issue id="d6828b72-a961-46d6-b83c-398ac76ef134" label="SYN-236" href="https://linear.app/syn-work/issue/SYN-236/prepare-blogger-navigation-labels-and-essential-static-pages" /> |

## Recommended, optional

| Service | Purpose | When to connect |
| -- | -- | -- |
| Google Analytics 4 | Traffic, engagement, article performance | After privacy review and only if useful; tracked in <issue id="c7fb8b48-17e1-4a40-aebd-c1d5796d24d2" label="SYN-235" href="https://linear.app/syn-work/issue/SYN-235/connect-google-analytics-4-after-baseline-and-privacy-review" /> |
| Bing Webmaster Tools | Secondary search engine coverage and sitemap monitoring | After Search Console and sitemap are confirmed |
| Search Console URL Inspection | Diagnose/index important individual URLs | During launch QA and after important page publication |

## Later / not needed to launch

| Service | Purpose | Decision |
| -- | -- | -- |
| Google AdSense | Monetization | Defer until original content quality and eligibility are established; no revenue promises |
| Newsletter platform | Subscriber capture and email delivery | Defer until an audience and consent process exist |
| Cloudflare | DNS/security/custom-domain capabilities | Not required for current Blogspot URL; reconsider only with a custom domain or specific need |
| Paid SEO suites | Keyword/backlink competitor research | Not required; use free Google/Bing tools first |
| Social auto-publishing | Distribution | Defer until editorial workflow and channels are selected |

## Search Console setup checklist

1. Select the exact property for [https://aiwebwise.blogspot.com/](<https://aiwebwise.blogspot.com/>).
2. Check whether the connected Google identity already has owner access.
3. Verify using an available method; do not modify DNS for this Blogspot-only setup.
4. Identify the actual sitemap/feed endpoints Blogger exposes and validate them.
5. Submit the proper endpoint, then record processing state.
6. Inspect homepage and key static pages; never request indexing for drafts.
7. Track index coverage, performance queries, clicks, impressions and CTR.

## GA4 setup checklist

1. Check for an existing property and web stream before creating anything.
2. Use one GA4 Measurement ID only.
3. Blogger has a native Google Analytics Measurement ID field.
4. Avoid duplicate tags from both native Blogger and injected theme code.
5. Verify test traffic in Realtime.
6. Update the Privacy Policy to reflect active measurement.

## Important SEO principles

* Helpful, original, people-first articles beat thin, mass-produced AI content.
* Use concise, descriptive titles and logical headings.
* Add accurate alt text to meaningful images.
* Build internal links that help readers, not keyword-stuffed link blocks.
* Use descriptive URLs/permalinks and avoid unnecessary URL changes.
* Keep content updated and correct errors.
* No search engine guarantees ranking or indexing simply because a sitemap was submitted.

## Evidence sources

* Blogger search visibility and SEO guidance: [https://support.google.com/blogger/answer/41373](<https://support.google.com/blogger/answer/41373>)
* Blogger settings, metadata and robots options: [https://support.google.com/blogger/answer/9691230](<https://support.google.com/blogger/answer/9691230>)
* Search Console sitemap report: [https://support.google.com/webmasters/answer/7451001](<https://support.google.com/webmasters/answer/7451001>)
* Google SEO Starter Guide: [https://developers.google.com/search/docs/fundamentals/seo-starter-guide](<https://developers.google.com/search/docs/fundamentals/seo-starter-guide>)
* Blogger and GA4 native integration: [https://support.google.com/analytics/answer/14854594](<https://support.google.com/analytics/answer/14854594>)
* Blogger static pages and navigation: [https://support.google.com/blogger/answer/165955](<https://support.google.com/blogger/answer/165955>)
* Bing sitemap submission: [https://www2.bing.com/webmasters/help/sitemaps-3b5cf6ed](<https://www2.bing.com/webmasters/help/sitemaps-3b5cf6ed>)