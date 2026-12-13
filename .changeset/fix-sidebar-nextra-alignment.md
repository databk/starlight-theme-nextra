---
"starlight-theme-nextra": patch
---

Align Sidebar styling with Nextra

- Category headers (.large): override Starlight's larger font and white
  color to use text-sm + font-semibold + gray-1, matching Nextra's
  Separator component
- Category group spacing: add mt-1.25rem for group items and mb-0.5rem
  for group labels, matching Nextra's not-first:mt-5 mb-2
- Nested list margin-inline-start: add 0.75rem, matching Nextra's ms-3
- Anchor link padding: 0.2em 0.5rem -> 0.375rem 0.5rem, matching
  Nextra's py-1.5 px-2
- Anchor active state: add primary background color (matching Nextra's
  bg-primary-100) instead of only text color change
- Anchor hash opacity: 0.4/0.6 -> 0.25, matching Nextra's before:opacity-25
- Sidebar footer padding: 1rem 1rem -> 1rem 0 + margin-inline 1rem,
  matching Nextra's py-4 mx-4
- Remove sidebar right border, matching Nextra (no border-inline-end)
