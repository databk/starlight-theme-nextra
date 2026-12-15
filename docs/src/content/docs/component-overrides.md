---
title: Component Overrides
description: How Nexstar overrides Starlight components to achieve the Nextra look
---

## Overview

Nexstar overrides several Starlight components to achieve the Nextra visual style. Each override wraps the default Starlight component and applies Nextra-style CSS.

## Overridden Components

| Component | Purpose |
|-----------|---------|
| `Header` | Top navigation bar with Nextra styling |
| `Sidebar` | Left sidebar with Nextra link styles |
| `TableOfContents` | Right-side TOC with Nextra formatting |
| `Footer` | Page footer with Nextra layout |
| `Banner` | Top announcement banner |
| `PageTitle` | Page heading with Nextra typography |
| `MarkdownContent` | Markdown content wrapper |
| `Hero` | Landing page hero section |
| `ThemeSelect` | Dark/light mode toggle |
| `LanguageSelect` | Language switcher |
| `Pagination` | Previous/next page navigation |
| `SocialIcons` | Social media links |
| `Search` | Search button and modal |
| `PageFrame` | Overall page frame layout |
| `TwoColumnContent` | Two-column content layout |

## How Overrides Work

Each override follows this pattern:

1. Import the default Starlight component
2. Render it with additional CSS styling
3. Pass through all props and slots

```astro
---
import Default from '@astrojs/starlight/components/Header.astro'
const { ...rest } = Astro.props
---
<Default {...rest}>
  <slot />
</Default>

<style>
  :global(.sl-header) {
    /* Nextra-specific styles */
  }
</style>
```

## Customizing Overrides

You can further customize any component by creating your own override that wraps the Nexstar version:

```astro
---
import NextraHeader from 'starlight-theme-nextra/components/Header.astro'
---
<NextraHeader>
  <slot />
</NextraHeader>

<style>
  /* Your custom styles */
</style>
```

Then register it in your Starlight config:

```js
starlight({
  components: {
    Header: './src/components/MyHeader.astro',
  },
})
```

## Component Override Priority

When you specify custom components in Starlight's config, they take priority over Nexstar's overrides:

```js
starlight({
  plugins: [nextra()],
  components: {
    // This will be used instead of Nexstar's Header override
    Header: './src/components/MyHeader.astro',
  },
})
```

Nexstar only overrides components that you haven't explicitly customized. This ensures your custom components always take precedence.
