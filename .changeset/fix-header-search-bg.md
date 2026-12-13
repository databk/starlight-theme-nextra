---
"starlight-theme-nextra": patch
---

Fix opaque bar in semi-transparent header caused by nested backdrop-filter

The Starlight Header renders a nested `<div class="header">` inside the
outer `<header class="header">`. Both elements share the same `.header`
class, so the semi-transparent background (`color-mix 70%`) and
`backdrop-filter: blur(12px)` were applied to both layers. Two stacked
backdrop-filters with 70% opacity backgrounds resulted in ~91% opacity,
creating a visible opaque bar where scrolling text was completely hidden
instead of showing the expected blurred effect.

Fix: Use `header.header` selector for the outer header only, and reset
`backdrop-filter: none` and `background-color: transparent` on the inner
`div.header`. Also make the search button background transparent to
avoid a separate opaque region.
