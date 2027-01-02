# SYN-252 — Information Architecture & Category-to-Label Mapping

**Status:** Draft architecture aligned with Linear issue `SYN-252`.  
**Safety rule:** No Blogger labels, pages, posts, or live drafts have been modified or deleted. The existing untitled/corrupted draft in Blogger must be preserved.

## Controlled Categories (Primary Navigation)
`SYN-252` defines **5 controlled primary categories**:

| # | Controlled Category | Blogger Label URL Slug |
|---|---|---|
| 1 | `Smart Fixes` | `/search/label/Smart%20Fixes` |
| 2 | `AI Made Useful` | `/search/label/AI%20Made%20Useful` |
| 3 | `Free & Better` | `/search/label/Free%20%26%20Better` |
| 4 | `Work Smarter` | `/search/label/Work%20Smarter` |
| 5 | `Tested & Compared` | `/search/label/Tested%20%26%20Compared` |

## Primary Navigation Bar
1. Home (`/`)
2. Smart Fixes (`/search/label/Smart%20Fixes`)
3. AI Made Useful (`/search/label/AI%20Made%20Useful`)
4. Free & Better (`/search/label/Free%20%26%20Better`)
5. Work Smarter (`/search/label/Work%20Smarter`)
6. Tested & Compared (`/search/label/Tested%20%26%20Compared`)
7. About (`/p/about.html` — **Draft only**)
8. Contact (`/p/contact.html` — **Draft only**)

## Reconciliation: Legacy Governance Labels → Controlled Categories
`docs/content-governance.md` originally listed 6 broader labels. To avoid duplicate label systems, map them into the 5 `SYN-252` controlled categories as follows:

| Legacy Label (`docs/content-governance.md`) | Mapped Controlled Category (`SYN-252`) | Notes |
|---|---|---|
| `Smart Fixes` | `Smart Fixes` | Direct 1:1 match. |
| `AI & Automation` | `AI Made Useful` | AI workflows, prompts, and automation. |
| `Free Tools & Resources` | `Free & Better` | Free-tier guides, limits, and Egypt availability. |
| `Practical Tutorials` | `Work Smarter` | Step-by-step productivity and setup tutorials. |
| `Developer & APIs` | `Work Smarter` | Technical/API guides grouped under Work Smarter (no separate duplicate top-level nav label). |
| `Reviews & Comparisons` | `Tested & Compared` | Side-by-side comparisons and verified verdicts. |

## Page Hierarchy (Drafts Only)
- `/p/about.html` — `blog/pages/about.html` (Draft only)
- `/p/contact.html` — `blog/pages/contact.html` (Draft only; uses verified inbound email `hello@synai.loc.cc`)
- `/p/privacy-policy.html` — `blog/pages/privacy-policy.html` (Draft only; confirm GA4 status before publication)
- `/p/disclaimer.html` — `blog/pages/disclaimer.html` (Draft only)
- `/p/editorial-standards.html` — `blog/pages/editorial-standards.html` (Draft only; includes AI assistance disclosure)

## Preservation Safeguards
- Existing untitled/corrupted draft in Blogger: **preserve, do not delete**.
- Existing published pages/posts: **not modified**.
- All 5 static page files remain **drafts only** until owner approval.
