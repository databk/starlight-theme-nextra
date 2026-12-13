---
"starlight-theme-nextra": minor
---

Fix UI alignment to match Nextra visual design

- Remove unused Tailwind CSS v4 dependency that caused UI misalignment via its preflight CSS reset
- Align color system with Nextra: use rgb(250,250,250) light bg / rgb(17,17,17) dark bg, primary hue 212/204, lightness 45%/55%
- Fix sidebar active link colors to match Nextra (primary-100 bg / primary-800 text in light, primary-400/10 bg / primary-600 text in dark)
- Always show breadcrumb with arrow separators (matching Nextra style)
- Increase content padding to 3rem (matching Nextra's md:px-12)
- Move ThemeSelect from header to sidebar bottom footer (matching Nextra layout)
- Add sticky sidebar footer with border-top separator for ThemeSelect
- Adjust ThemeSelect to be more compact (28px height, xs font)
- Move CSS variables out of @layer to ensure they override Starlight defaults
