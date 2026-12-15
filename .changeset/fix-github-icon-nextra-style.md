---
"starlight-theme-nextra": patch
---

Align GitHub icon style with Nextra navbar

- Increase GitHub icon size from 1em (~16px) to 1.5em (~24px) to match
  Nextra's `height="24"` icon
- Remove hover color transition on social icon links (Nextra has none)
- Remove `.social-icons::after` divider line (Nextra has none)
- Inherit parent color for social icons instead of forcing gray-3
- Keep hover effect only for theme/language buttons in right group