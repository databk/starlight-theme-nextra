---
"starlight-theme-nextra": patch
---

Fix opaque search button background in semi-transparent header

The search button in the header had an opaque background color
(`var(--sl-color-bg)`) which created a visible opaque white/dark bar
in the middle of the semi-transparent header, breaking the uniform
backdrop-blur effect. Changed to `transparent` so the header's
semi-transparent background and backdrop-blur applies uniformly
across the entire header, matching Nextra's navbar design.
