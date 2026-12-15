---
title: Welcome to Nexstar
description: A Nextra-style theme for Astro Starlight
template: splash
hero:
  title: Nexstar
  tagline: A Nextra-style theme for Astro Starlight — beautiful docs, zero client JS.
  actions:
    - text: Get Started
      link: /getting-started/
      icon: right-arrow
    - text: View on GitHub
      link: https://github.com/databk/starlight-theme-nextra
      icon: external
---

## What is Nexstar?

Nexstar brings the beloved Nextra documentation theme to Astro's Starlight ecosystem. It provides:

- **Nextra's visual style** — the clean, modern look you know and love
- **Zero client-side JavaScript** — built with Astro's island architecture
- **_meta file compatibility** — use your existing Nextra `_meta.ts` files
- **Full Starlight power** — search, i18n, code highlighting, and more

## Quick Start

Install the theme in your Astro Starlight project:

```bash
npm install starlight-theme-nextra
```

Then add it to your `astro.config.mjs`:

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
