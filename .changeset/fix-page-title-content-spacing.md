---
"starlight-theme-nextra": patch
---

Fix page title to content spacing to match Nextra

Align the spacing between the page title (h1) and the body content
with Nextra's implementation. In Nextra, h1 has no margin-bottom and
the first paragraph's margin-top (1.25em) provides the gap. In
starlight-theme-nextra, h1 and body content are in separate content
panels with large padding, causing excessive spacing.

Changes:
- Remove h1 margin-bottom (was 1rem, Nextra has none)
- Remove padding-bottom on the title content-panel
- Remove padding-top and border-top on the body content-panel
- Let the first paragraph's margin-top (1.25rem) provide the spacing,
  matching Nextra's 1.25em gap