# Blogger Theme & Static Drafts — Validation Report (SYN-251 & SYN-252)

**Date:** 2027-01-02  
**Branch:** `linear/session/e8bdcde1-24b5-4873-b464-b43f0407ae50` (preserved as selected in Linear)  
**Target publication:** Syn AI Web Wise (Blogger ID `299508829152265622`)  
**Safety status:** Source-only. No live theme upload, no published pages, no DNS changes.

## Files Created / Updated (11 files)
- `blog/theme/syn-web-wise-blogger-theme.xml` — Complete Blogger v3 XML theme (`b:layoutsVersion='3'`, `b:defaultwidgetversion='2'`, `b:responsive='true'`, 68,910 bytes).
- `blog/theme/README.md` — Theme architecture, widget mapping, compatibility notes, and rollback reference.
- `blog/pages/about.html` — Static page draft (**DRAFT ONLY**, aligned to `SYN-252` 5 categories).
- `blog/pages/contact.html` — Static page draft (**DRAFT ONLY**, verified email `hello@synai.loc.cc`).
- `blog/pages/privacy-policy.html` — Static page draft (**DRAFT ONLY**, confirm GA4 status before publishing).
- `blog/pages/disclaimer.html` — Static page draft (**DRAFT ONLY**).
- `blog/pages/editorial-standards.html` — Static page draft (**DRAFT ONLY**, includes AI Assistance Disclosure).
- `blog/pages/README.md` — Draft inventory and target Blogger slugs.
- `blog/qa/syn-252-information-architecture.md` — `SYN-252` navigation, controlled 5-category taxonomy, and legacy label mapping.
- `blog/qa/validation-report.md` — This validation report.
- `blog/README.md` — Updated index pointing to `theme/`, `pages/`, and `qa/`.

## Gaps Identified & Resolved Against SYN-251 / SYN-252
1. **Taxonomy mismatch resolved (`SYN-252`):** Replaced legacy 6-label nav/footer links (`docs/content-governance.md`) with `SYN-252`'s **5 controlled categories** (`Smart Fixes`, `AI Made Useful`, `Free & Better`, `Work Smarter`, `Tested & Compared`) plus `About` & `Contact` in primary navigation, and documented the 6→5 mapping in `blog/qa/syn-252-information-architecture.md`.
2. **Article Table of Contents added (`SYN-251`):** Added progressive-enhancement `#syn-toc` inside single-post view (scans `h2`/`h3`, shown only when 2+ headings exist).
3. **AI Assistance Disclosure added (`SYN-252`):** Added explicit `AI Assistance Disclosure` section in `blog/pages/editorial-standards.html`.
4. **Explicit `data:view.isPage` marker (`SYN-251`):** Added `syn-static-page` class condition for static pages.

## Automated Validation Results
Executed locally using .NET `System.Xml.XmlDocument` (`XmlReaderSettings` with DTD parsing enabled and `XmlResolver = $null`) and PowerShell checks:

| Check | Result |
|---|---|
| Strict XML well-formedness | **PASS** |
| Unique section & widget IDs (8 sections, 13 widgets) | **PASS** (0 duplicates, 0 missing vs backup) |
| Blogger layout flags (`b:layoutsVersion='3'`, `b:defaultwidgetversion='2'`, `b:responsive='true'`) | **PASS** |
| `SYN-252` 5 controlled category links (nav + footer = 2 each) | **PASS** |
| Primary nav includes `About` & `Contact` (`p/about.html`, `p/contact.html` = 2 each) | **PASS** |
| Footer includes `privacy-policy.html`, `disclaimer.html`, `editorial-standards.html` (1 each) | **PASS** |
| No legacy `AI%20%26%20Automation` link remaining in XML | **PASS** |
| Article TOC (`#syn-toc`, `#syn-toc-list`) | **PASS** |
| Explicit `data:view.isPage` check | **PASS** |
| `AI Assistance Disclosure` in `editorial-standards.html` | **PASS** |
| All 5 drafts tagged `DRAFT ONLY`, zero `<h1>` in body fragments | **PASS** |
| AdSense loader & `inlineAd` hook preserved | **PASS** |
| Native Blogger comments (`synComments`, iframe form) | **PASS** |
| Atom & RSS feed discovery + links | **PASS** |
| Accessibility (`skip-link`, `:focus-visible`, `prefers-reduced-motion`, `44px` controls) | **PASS** |

## MCP Access & Blocker Check
- **GitHub MCP (`github_mcp_server`):** Connected as `georgesmaks`. Verified `georgesmaks/synai` branches (`main`, `blog`, `website`, `SYN-263/linear-github-sync`).
- **Linear MCP (`linear`):** Connected. Inspected `SYN-251` and `SYN-252` full descriptions and checklists.
- **Blogger via `viasocket` MCP:** Signed in (`tsmaks35@gmail.com`, org `G s`), **BLOCKED**: `list_connections` returned `[]` (no active Google Blogger OAuth connection bound to this MCP token). Additionally, `viasocket`'s Google Blogger service (`rowwje2q5ol0`) only exposes post/blog/pageview actions — it has **no theme upload/preview API and no static pages API**. Therefore live Blogger inspection/preview was **not** run via MCP and must be done manually in Blogger (**Theme → Edit HTML → Preview**) or after connecting Google Blogger OAuth.

## Manual Gates Remaining Before Closing SYN-251 / SYN-252
- **SYN-251:** Live Blogger desktop/mobile preview evidence + owner approval before installing theme.
- **SYN-252:** Blogger live draft creation (preserving existing untitled/corrupted draft) + GA4 confirmation for `privacy-policy.html` + navigation destination test on live preview + owner approval before publishing.

## Rollback Reference
Unmodified backup verified at `backups/blogger/theme-2027-01-01.xml.gz.b64`  
SHA-256: `f60b724a981b9356dc087a08feb9bc52fb5c266d26b714f5140445862436bb79`
