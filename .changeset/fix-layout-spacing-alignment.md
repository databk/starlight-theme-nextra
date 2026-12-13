---
"starlight-theme-nextra": patch
---

Align layout spacing with Nextra

Fix several layout parameter mismatches with Nextra:

- Sidebar width: 18.75rem -> 16rem (matching Nextra's w-64)
- Sidebar padding-bottom: 0 -> 1rem (matching Nextra's p-4)
- Content padding: fixed 3rem -> responsive 1rem (mobile) / 3rem (>=72rem)
  (matching Nextra's px-4 md:px-12)
- Navbar padding: 1rem (mobile) -> 1.5rem all viewports
  (matching Nextra's pl-[max(env(safe-area-inset-left),1.5rem)])
