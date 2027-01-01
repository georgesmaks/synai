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
