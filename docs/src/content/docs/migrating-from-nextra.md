---
title: Migrating from Nextra
description: How to migrate your Nextra documentation site to Nexstar
---

## Overview

Nexstar is designed to make migrating from Nextra as smooth as possible. The core migration features are:

1. **_meta file compatibility** — Keep your existing `_meta.ts` / `_meta.json` files
2. **Nextra-style components** — Use familiar `<Callout>`, `<Tabs>`, `<Steps>`, `<FileTree>` components
3. **Visual consistency** — The Nextra look and feel is preserved

## Migration Steps

### 1. Create a New Astro Starlight Project

```bash
npm create astro@latest -- --template starlight
```

### 2. Install Nexstar

```bash
npm install starlight-theme-nextra
```

### 3. Configure Astro

Replace your Nextra config with the Nexstar plugin:

```js
// astro.config.mjs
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

### 4. Move Your Content

Move your Markdown/MDX files from Nextra's directory structure to Starlight's:

| Nextra | Nexstar |
|--------|--------|
| `content/*.mdx` | `src/content/docs/*.mdx` |
| `app/docs/**/page.mdx` | `src/content/docs/**/*.md` |
| `content/_meta.js` | `src/content/docs/_meta.ts` |
| `app/docs/_meta.global.js` | `src/content/docs/_meta.global.ts` |

### 5. Rename Page Files

Nextra uses `page.mdx` as the convention for each route. In Starlight, the file name is the route:

| Nextra | Nexstar |
|--------|--------|
| `app/docs/guide/page.mdx` | `src/content/docs/guide/index.md` |
| `app/docs/guide/markdown/page.mdx` | `src/content/docs/guide/markdown.md` |

### 6. Update Component Imports

Replace Nextra component imports with Nexstar equivalents:

| Nextra | Nexstar |
|--------|--------|
| `import { Callout } from 'nextra/components'` | `import Callout from 'starlight-theme-nextra/mdx-components/Callout.astro'` |
| `import { Tabs } from 'nextra/components'` | `import Tabs from 'starlight-theme-nextra/mdx-components/Tabs.astro'` |
| `import { Steps } from 'nextra/components'` | `import Steps from 'starlight-theme-nextra/mdx-components/Steps.astro'` |
| `import { FileTree } from 'nextra/components'` | `import FileTree from 'starlight-theme-nextra/mdx-components/FileTree.astro'` |

### 7. Update _meta Files

Your `_meta.ts` files should work as-is. Just move them to the correct location:

```
# Nextra structure
content/_meta.js
content/guide/_meta.js

# Nexstar structure
src/content/docs/_meta.ts
src/content/docs/guide/_meta.ts
```

### 8. Remove Next.js-specific Code

Remove any Next.js-specific imports and patterns:

- `import Link from 'next/link'` → Use standard Markdown links
- `import Image from 'next/image'` → Use `import { Image } from 'astro:assets'`
- `next.config.mjs` configuration → `astro.config.mjs`
- React components in MDX → Astro components or islands

## What Works Automatically

- **_meta file parsing** — Nexstar's meta plugin reads `_meta.ts` / `_meta.json` files and converts them to Starlight sidebar entries
- **GitHub alert syntax** — `> [!NOTE]` etc. are automatically rendered as callouts
- **Nextra visual style** — The entire UI is styled to match Nextra's look

## What Needs Manual Changes

- **Page file naming** — `page.mdx` → `index.md` or `<name>.md`
- **Directory structure** — Move from `app/docs/` to `src/content/docs/`
- **Next.js imports** — Replace `next/link`, `next/image` with Astro equivalents
- **React components** — Convert to Astro components or use islands for interactivity
- **Configuration** — Move from `next.config.mjs` to `astro.config.mjs`

## Key Differences

| Feature | Nextra | Nexstar |
|---------|--------|--------|
| Framework | Next.js | Astro |
| Rendering | SSR/SSG | Static by default |
| Client JS | React hydration | Zero JS by default |
| Components | React | Astro |
| Routing | App Router | File-based |
| Search | Pagefind | Pagefind (via Starlight) |
| i18n | Next.js i18n | Starlight i18n |
