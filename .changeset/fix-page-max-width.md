---
"starlight-theme-nextra": patch
---

Add page max-width to match Nextra layout

Nextra constrains its entire layout (navbar, sidebar, content, footer)
within a max-width of 90rem (1440px) centered with mx-auto. Starlight
has no such constraint, causing the sidebar and header to stick to the
viewport edges on wide screens.

Add `--sl-page-max-width: 90rem` CSS variable and apply it to:
- `.page` container: max-width + margin-inline auto
- `.header` (fixed): inset-inline 0 + max-width + margin-inline auto
- `.sidebar-pane` (fixed, desktop): inset-inline-start offset to align
  with the centered container's left edge