---
title: Theme System
description: Understanding the Nextra-style CSS variable theme system
---

## CSS Variables

Nexstar uses a CSS variable-based theming system inspired by Nextra. All theme colors are derived from three primary variables:

```css
:root {
  --nextra-primary-hue: 212;
  --nextra-primary-saturation: 100%;
  --nextra-primary-lightness: 47%;
}
```

### Color Scale

From these three variables, a full color scale is generated and mapped to Starlight's accent variables:

| Variable | Formula |
|----------|---------|
| `--sl-color-primary-50` | `hsl(h s l+52%)` |
| `--sl-color-primary-100` | `hsl(h s l+49%)` |
| `--sl-color-primary-200` | `hsl(h s l+41%)` |
| `--sl-color-primary-300` | `hsl(h s l+32%)` |
| `--sl-color-primary-400` | `hsl(h s l+21%)` |
| `--sl-color-primary-500` | `hsl(h s l+5%)` |
| `--sl-color-primary-600` | `hsl(h s l)` |
| `--sl-color-primary-700` | `hsl(h s l-6%)` |
| `--sl-color-primary-800` | `hsl(h s l-13%)` |
| `--sl-color-primary-900` | `hsl(h s l-21%)` |

### Background

```css
:root {
  --nextra-bg: 255 255 255; /* Light mode */
}

:root[data-theme='dark'] {
  --nextra-bg: 17 17 17; /* Dark mode */
}
```

## Customization

To customize the theme, add a custom CSS file to your Starlight configuration:

```js
starlight({
  title: 'My Docs',
  plugins: [nextra()],
  customCss: [
    './src/styles/my-theme.css',
  ],
})
```

Then override the CSS variables:

```css
/* src/styles/my-theme.css */
:root {
  --nextra-primary-hue: 280; /* Purple */
  --nextra-primary-saturation: 80%;
  --nextra-primary-lightness: 50%;
}
```

## Dark Mode

Dark mode is handled by Starlight's built-in `ThemeProvider`. The theme automatically switches when the user selects dark mode, and all CSS variables are updated accordingly.

## Typography

The theme uses system fonts by default:

```css
--sl-font-sans: ui-sans-serif, system-ui, -apple-system, ...;
--sl-font-mono: ui-monospace, SFMono-Regular, ...;
```

You can override these with custom fonts using Starlight's `customCss` option.

## CSS Cascade Layers

Nexstar properly layers its styles using CSS cascade layers, respecting Starlight's cascade order. This ensures that:

1. Starlight's base styles come first
2. Nexstar's theme styles override Starlight's defaults
3. Your custom CSS can override both

The layer order is:

```css
@layer starlight, nextra-theme, nextra-components, nextra-markdown, custom;
```
