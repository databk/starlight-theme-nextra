---
"starlight-theme-nextra": minor
---

Replace Starlight ThemeSelect with Nextra-style custom theme switch

- Replace native `<select>` with custom button + dropdown component matching Nextra's ThemeSwitch
- Use Sun/Moon SVG icons (12px) that switch based on resolved theme
- Custom dropdown panel with backdrop-blur, semi-transparent background, shadow-lg, border
- Options: Light, Dark, System with checkmark icon for selected item
- Button: 28px height, 6px border-radius, 8px padding, 12px font-size (matching Nextra exactly)
- Sticky sidebar footer with border-top separator (matching Nextra layout)
- Hide duplicate theme switches in header and mobile-preferences
- Integrate with Starlight's theme system (localStorage key, data-theme attribute, auto mode)
