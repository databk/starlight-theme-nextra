---
"starlight-theme-nextra": patch
---

Fix Pagination to match Nextra style and behavior

Rewrite the Pagination component to directly use Starlight route data
instead of wrapping the default Starlight Pagination. Key changes:

- Remove "Previous"/"Next" text labels, showing only page titles (like Nextra)
- Replace Starlight's solid filled arrows with Nextra's line-style arrow SVG
  (stroke-based, `M9 5l7 7-7 7` path, 20px size)
- Add responsive font size: `--sl-text-base` on mobile, `--sl-text-lg` on md+
- Add `focus-visible` outline for keyboard navigation
- Add `print:hidden` via Starlight's existing container class
- Maintain RTL support with conditional arrow rotation
- Make Footer background transparent to match Nextra (no separate bg color)
- Remove Footer extra padding/border to avoid double spacing with Pagination