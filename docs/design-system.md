# SYN Unified Design System

## Brand alignment
The 1s.bot repository is the visual identity reference only. Reuse the shared brand grammar—palette, typography, restrained emerald emphasis, clean dark surfaces and accessible interaction states. Do not copy its homepage layout, section order, content, product components, source code or API-specific UI.

## Shared palette
- Obsidian background: `#020503`
- Terminal Emerald: `#00F078`
- Soft mint: `#8DE8B2`
- Muted emerald: `#5FBF89`
- Deep green: `#07341D`
- Off-white primary text: `#F2F7F3`
- Secondary text: `#CDD8D0`
- Muted text: `#A2B2A7`
- Surface: `#080D09`
- Raised surface: `#0C140E`
- Border: `#203528`

## Typography
- Geist for display and body text.
- Geist Mono for code, technical labels and metadata.
- Load locally/self-host where the platform allows it. Avoid runtime font CSS dependencies on the main site.
- Keep line lengths and line heights comfortable for editorial reading.

## Main website — distinct composition
Create a unique Synergy AI parent-brand homepage. It must not resemble a reskinned API Check homepage.
- Strong editorial brand hero with a bespoke visual motif.
- Distinct information architecture for Products, Services, Projects, Resources, About and Contact.
- Use white/off-white as the primary text color; reserve green for key phrases, actions, focus and meaningful status.
- Use asymmetric but balanced layout, refined grid, restrained depth and purposeful motion.
- Avoid fake dashboards, invented product claims, testimonials, customers or metrics.

## Blog — editorial composition
Blogger uses the same palette, Geist family, logo and visual language, but a different layout optimized for reading.
- Off-white/white text on dark surfaces; emerald links, section markers and calls to action.
- Clear title/category/date hierarchy and comfortable article measure.
- Calm article canvas, readable body text, clear code blocks, tables and callouts.
- Strong navigation, archive/category discovery and related posts.
- No copied homepage hero or duplicated main-site sections.

## Interaction and accessibility
- WCAG AA contrast: normal text >= 4.5:1; large text >= 3:1.
- Keyboard navigation and visible focus.
- Respect reduced motion and text zoom to 200%.
- Motion communicates action/state; no perpetual decorative motion.
- Minimum 44px target size for primary controls.
- Mobile-first; no horizontal overflow or clipped controls.

## Source governance
- `brand/tokens.css` is the canonical cross-platform token source.
- `brand/logo/syn-mark.svg` is the one approved DNA mark master.
- Main website and Blogger theme must consume the same semantic tokens.
- Do not create parallel logo masters, competing palettes or ad-hoc override files.
