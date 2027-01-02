# SYN AI Web Wise — Blogger XML Theme

**Status:** Source draft only — NOT uploaded or installed on the live Blogger site.  
**Blog ID:** `299508829152265622`  
**Target host:** `https://blog.synai.loc.cc/` (DNS and custom-domain cutover remain untouched until approved).

## Design Identity
Aligned with `brand/tokens.css` and `brand/logo/syn-mark.svg`:
- Obsidian background: `#020503`
- Surfaces: `#080D09`, `#0C140E`, `#101B13`
- Terminal Emerald: `#00F078`
- Soft Mint: `#8DE8B2`
- Off-white primary text: `#F2F7F3`
- Secondary / Muted text: `#CDD8D0`, `#A2B2A7`
- Fonts: `Geist` and `Geist Mono` (with system fallbacks)

## Preserved Blogger Sections & Widgets
Matches the existing backup (`backups/blogger/theme-2027-01-01.xml.gz.b64`):
- `header` → `Header1` (`Header`)
- `search_top` → `BlogSearch1` (`BlogSearch`)
- `page_list_top` → `PageList1` (`PageList`, `visible='false'`)
- `ads` → `AdSense1`, `AdSense2` (`AdSense`, `visible='false'`, `ads='true'`)
- `page_body` → `FeaturedPost1`, `Blog1`, `PopularPosts1`
- `sidebar_top` → `Profile1` (`Profile`)
- `sidebar_bottom` → `Label1`, `BlogArchive1`, `ReportAbuse1`
- `footer` → `Attribution1` (`Attribution`)

## Supported Views & Features
- **Homepage** (`data:view.isHomepage`): overview banner, `FeaturedPost1`, post cards, pagination, feed links.
- **Categories / Labels** (`data:view.isLabelSearch`): all 5 controlled `SYN-252` categories (`Smart Fixes`, `AI Made Useful`, `Free & Better`, `Work Smarter`, `Tested & Compared`) plus `About` & `Contact` in nav. See `blog/qa/syn-252-information-architecture.md` for legacy label mapping.
- **Search** (`data:view.isSearch`): header search form, query banner, empty-state recovery.
- **Archive** (`data:view.isArchive`): period header, post cards, sidebar `BlogArchive1`.
- **Single Post** (`data:view.isPost`): breadcrumb, label chips, single `<h1>`, author/published/updated metadata, progressive-enhancement TOC (`#syn-toc`), readable `72ch` body, styled code/tables/callouts, copy-code button, inline AdSense hook, share links, native Blogger comments, related/popular posts.
- **Static Pages** (`data:view.isPage`): clean prose canvas without post-only chrome.
- **404 Error** (`data:view.isError`): branded 404 with Home link and `noindex, nofollow`.
- **Feeds**: Atom & RSS `<link rel='alternate'>` discovery + footer/in-page links.
- **Mobile & A11y**: responsive grid, mobile menu toggle with `Escape` support, skip link, `:focus-visible`, `44px` controls, `prefers-reduced-motion`.

## Rollback
The unmodified live theme backup is stored at `backups/blogger/theme-2027-01-01.xml.gz.b64` (SHA-256: `f60b724a981b9356dc087a08feb9bc52fb5c266d26b714f5140445862436bb79`). Follow `backups/blogger/README.md` before any future manual upload via Blogger **Theme → Restore**.
