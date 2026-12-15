---
title: Tailwind CSS
description: Using Tailwind CSS with Nexstar
---

## Overview

Tailwind CSS is a CSS framework that provides a set of pre-defined CSS classes to quickly style elements. Astro has excellent Tailwind CSS support.

## Setup

Follow the official [Tailwind CSS guide for Astro](https://docs.astro.build/en/guides/styling/#tailwind-css) to set up Tailwind CSS for your project.

### Install Tailwind

```bash
npm install tailwindcss @tailwindcss/vite
```

### Configure Vite

Add the Tailwind Vite plugin to your `astro.config.mjs`:

```js
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import nextra from 'starlight-theme-nextra'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  integrations: [
    starlight({
      title: 'My Docs',
      plugins: [nextra()],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
```

### Create the CSS File

Import Tailwind CSS into your custom CSS:

```css
/* src/styles/global.css */
@import 'tailwindcss';
```

### Import in Starlight

Add the CSS file to Starlight's `customCss`:

```js
starlight({
  title: 'My Docs',
  plugins: [nextra()],
  customCss: [
    'starlight-theme-nextra/styles/theme.css',
    'starlight-theme-nextra/styles/markdown.css',
    'starlight-theme-nextra/styles/components.css',
    './src/styles/global.css',
  ],
})
```

## Using Tailwind Classes

Once set up, you can use Tailwind classes in your MDX files:

```mdx
<div className="grid grid-cols-2 gap-4">
  <div className="p-4 rounded-lg bg-blue-50">
    Blue box
  </div>
  <div className="p-4 rounded-lg bg-green-50">
    Green box
  </div>
</div>
```

> **Note:** Tailwind utility classes work in MDX files but not in plain Markdown (`.md`) files.
