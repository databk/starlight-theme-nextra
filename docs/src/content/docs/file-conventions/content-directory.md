---
title: Content Directory
description: Organizing content in the src/content/docs directory
---

## Content Directory

In Nexstar, all documentation content lives under `src/content/docs/`. This is the standard Starlight content directory.

## Structure

```
src/content/docs/
├── _meta.global.ts        # Global sidebar configuration
├── index.md               # Home page
├── getting-started.md     # Getting started page
├── configuration.md       # Configuration page
├── guide/
│   ├── _meta.ts           # Local sidebar config for guide/
│   ├── markdown.md
│   ├── syntax-highlighting.md
│   └── ...
├── components/
│   ├── _meta.ts
│   ├── callout.md
│   └── ...
├── advanced/
│   ├── _meta.ts
│   ├── tailwind-css.md
│   └── ...
```

## Content Collections

Starlight uses Astro's Content Collections API. The collection is defined in `src/content.config.ts`:

```ts
import { defineCollection } from 'astro:content'
import { docsLoader } from '@astrojs/starlight/loaders'
import { docsSchema } from '@astrojs/starlight/schema'

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
}
```

This provides:

- Type-safe frontmatter validation
- Automatic slug generation
- Content querying APIs
- Build-time error checking

## Organizing Files

You can organize files in two ways:

### Flat Structure

All pages at the root level:

```
src/content/docs/
├── _meta.global.ts
├── index.md
├── getting-started.md
├── configuration.md
```

### Nested Structure

Pages organized in subdirectories:

```
src/content/docs/
├── _meta.global.ts
├── index.md
├── guide/
│   ├── _meta.ts
│   ├── markdown.md
│   └── syntax-highlighting.md
├── advanced/
│   ├── _meta.ts
│   └── tailwind-css.md
```

Use `_meta.ts` files in each subdirectory to control the sidebar ordering within that directory.
