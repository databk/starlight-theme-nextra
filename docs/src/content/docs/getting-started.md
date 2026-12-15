---
title: Getting Started
description: How to install and configure the Aextra theme
---

## Installation

### Prerequisites

Aextra requires:

- Astro 7.0+
- @astrojs/starlight 0.43+

### Create a New Project

If you don't have an Astro Starlight project yet, create one:

```bash
npm create astro@latest -- --template starlight
```

### Install Aextra

Then install the Aextra theme:

```bash
npm install starlight-theme-nextra
```

### Configure Your Site

Add the theme plugin to your `astro.config.mjs`:

```js
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import nextra from 'starlight-theme-nextra'

export default defineConfig({
  integrations: [
    starlight({
      title: 'My Docs',
      plugins: [nextra()],
    }),
  ],
})
```

That's it — your Starlight site now has the Nextra look and feel.

## Using _meta Files

Aextra supports Nextra's `_meta.ts` file system for sidebar configuration. Place `_meta.ts` files in your `src/content/docs/` directories:

```ts
// src/content/docs/_meta.ts
export default {
  'getting-started': 'Getting Started',
  'configuration': 'Configuration',
  'advanced': {
    title: 'Advanced',
    type: 'menu',
  },
}
```

The theme will automatically read these files and convert them to Starlight's sidebar configuration.

## Using MDX Components

Aextra registers Nextra-style MDX components automatically. Use them directly in your `.mdx` files:

```mdx
<Callout type="warning">
  This feature is experimental and may change.
</Callout>
```

See the [Components](/components/) section for all available components.
