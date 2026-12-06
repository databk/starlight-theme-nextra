---
"starlight-theme-nextra": minor
---

Add Tailwind CSS v4 support and fix Copy Page button visibility

- Add Tailwind CSS v4 integration with `@tailwindcss/vite` plugin
- Create `tailwind.css` entry point with Nextra-compatible theme variables
- Fix Copy Page button not displaying by embedding it into PageTitle component
- Add Breadcrumb navigation to PageTitle for Nextra-style page headers
- Redesign CopyPage component with Nextra-style button group (copy + dropdown)
- Add `tailwind.css` export to package.json
- Update docs site with Tailwind Vite plugin configuration