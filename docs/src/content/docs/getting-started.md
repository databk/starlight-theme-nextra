---
title: Getting Started
description: How to install and configure the Aextra theme
---

## Installation

First, make sure you have an Astro project with Starlight set up. If not, create one:

```bash
npm create astro@latest -- --template starlight
```

Then install the Aextra theme:

```bash
npm install starlight-theme-nextra
```

## Configuration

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