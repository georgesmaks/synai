# SYN visual identity source

## Master mark

`logo/syn-mark.svg` is the initial editable vector master for the approved SYN DNA double-helix emblem inside a dark circular badge.

## Design tokens

`tokens.css` defines the core palette, typography, spacing, radii, focus treatment, and reduced-motion behavior.

## Direction

- Dark technical surfaces, restrained green glow, clear hierarchy.
- Primary green: `#00E58A`.
- Emerald support: `#008878`.
- Mint highlight: `#A6FFD7`.
- Background: `#050807`.
- Display: Exo 2; body: Inter; technical labels: JetBrains Mono.
- Keep the emblem geometry consistent across SYN, SYN AI, and SYN AI Web Wise.

## Usage

Use the SVG as the single source mark and derive favicon, avatar, and wordmark lockups from it. Do not redraw separate inconsistent variants. Keep adequate contrast and keyboard focus; respect reduced-motion preferences.

This is a source asset commit only. It has not been applied to the live Blogger theme.

## Shared Blogger styling

`blogger-theme.css` is the shared SYN Green Terminal layer prepared for the Blogger Contempo Dark theme. It applies the approved dark/emerald palette, Exo 2 / Inter / JetBrains Mono typography, code-block treatment, accessible focus states, and reduced-motion handling. The existing Blogger template structure is preserved; the styling is appended as a CSS override. The live theme still requires preview and verification before the change is considered complete.


## Cross-platform rollout — 2027-01-01

- Google Sites support hub: [SYN AI](https://sites.google.com/view/syn1/home).
- Applied custom theme: **SYN Green Terminal**.
- Applied palette: `#00E58A` terminal green, `#061B13` deep green, `#050807` near-black background.
- Typography: Exo 2 headings, Inter body text.
- Applied the master DNA logo to the Google Sites header and published the theme.
- Removed generic empty template cards and the empty "Explore Syn AI" section. The homepage now has the SYN hero, concise purpose statement, and verified contact line.
- Blogger customizer: removed the old background image, set the main theme accent to `#00E58A`, changed the blog title to green Courier New, and set link/visited/hover colors to green.
- Blogger favicon is generated from `logo/syn-mark.svg`, uploaded and saved. Export is archived as `logo/syn-favicon.png.b64` (decode with `base64 -d ... > syn-favicon.png`).
- Blogger About Me profile gadget is disabled to keep the publication brand-led rather than exposing a personal profile.
- The current Blogger Contempo Dark template backup remains available under `backups/blogger/`.
- `blogger-theme.css` is a source/reference styling layer; it has not been imported into the live Blogger template. The live Blogger changes above were applied using Blogger's native Theme Customizer.
- Blogger article publication remains on Blogger; Google Sites is a branded navigation/resource hub and must link to Blogger rather than duplicating full article bodies.

- Google Sites Blog page was updated to link directly to the canonical Blogger URL `https://www.synai.loc.cc/`, avoiding duplicate article bodies.
- Google Sites About Syn page was replaced with SYN brand-purpose copy; the generic portfolio stock image and placeholder sections were removed.
- Free Resources and Guides pages now have concise descriptions. Their full curated link lists remain to be built and verified.
- Smart Fixes and AI Tools pages still require content inspection and population.
