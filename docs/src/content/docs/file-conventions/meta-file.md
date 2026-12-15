---
title: _meta Files
description: Understanding the _meta file system for sidebar navigation
---

## What are _meta Files?

`_meta` files are a powerful feature borrowed from Nextra that allows you to control the sidebar navigation structure of your documentation site. They provide a way to:

- **Order** pages in the sidebar
- **Rename** sidebar entries
- **Hide** pages from the sidebar
- **Add separators** and section headers
- **Create external links** in the sidebar
- **Configure page-level theme** options
- **Create menus** with nested items

## File Types

### `_meta.global.ts`

The global meta file lives at the root of your content directory (`src/content/docs/`). It defines the overall sidebar structure and can reference pages and directories across your entire docs site.

### `_meta.ts`

Local meta files live inside specific directories. They control the sidebar structure for the pages within that directory only.

## Entry Types

### Simple String Entry

The simplest form — just a title override:

```ts
export default {
  'my-page': 'My Custom Title',
}
```

### Page Entry

A page with full configuration options:

```ts
export default {
  'my-page': {
    type: 'page', // or 'doc'
    title: 'My Custom Title',
    display: 'normal', // 'normal' | 'hidden' | 'children'
    theme: {
      sidebar: true,
      toc: true,
      layout: 'default', // or 'full'
      collapsed: false,
    },
  },
}
```

### Separator Entry

Adds a visual separator with an optional title:

```ts
export default {
  _: {
    type: 'separator',
    title: 'Section Name',
  },
}
```

### External Link Entry

Adds a link to an external site:

```ts
export default {
  'external-resource': {
    title: 'External Resource',
    href: 'https://example.com',
  },
}
```

### Menu Entry

Creates a menu with nested items:

```ts
export default {
  'company': {
    type: 'menu',
    title: 'Company',
    items: {
      'about': {
        title: 'About',
        href: '/about',
      },
      'contact': {
        title: 'Contact Us',
        href: 'mailto:hi@example.com',
      },
    },
  },
}
```

## Sorting

Pages are sorted based on their order in the `_meta` file. Pages not listed in `_meta` are sorted alphabetically and placed after listed pages.

The special `index` page is always placed first unless explicitly ordered in `_meta`.

## Display Modes

- **`normal`** — The default behavior, item is displayed in the sidebar
- **`hidden`** — The item is completely hidden from the sidebar
- **`children`** — For folders: the folder itself is hidden, but its children are shown

## Fallbacks

Use the `'*'` key to define fallback configuration for all items in a folder:

```ts
export default {
  '*': {
    type: 'page',
  },
  index: 'Home',
  about: 'About',
}
```

## `_meta.global` vs `_meta` Files

You can use either `_meta.global.ts` or individual `_meta.ts` files in each directory, but not both.

With `_meta.global.ts`, folder items must include an `items` field:

```ts
// _meta.global.ts
export default {
  fruits: {
    type: 'page',
    title: 'Fruits',
    items: {
      apple: 'Apple',
      banana: 'Banana',
    },
  },
}
```

With individual `_meta.ts` files:

```ts
// src/content/docs/_meta.ts
export default {
  fruits: {
    type: 'page',
    title: 'Fruits',
  },
}

// src/content/docs/fruits/_meta.ts
export default {
  apple: 'Apple',
  banana: 'Banana',
}
```

## How Nexstar Processes _meta Files

Nexstar's meta plugin (`resolveMetaFiles`) performs the following steps:

1. Scans the content directory for all `.md`/`.mdx` files and subdirectories
2. Loads `_meta.global.ts` and local `_meta.ts` files
3. Merges global and local meta configurations
4. Builds a sidebar structure with proper ordering, separators, and nesting
5. Collects layout mappings (e.g., `theme.layout: 'full'` → splash template)
6. Passes the sidebar configuration to Starlight via `updateConfig`

This all happens at build time, so there is zero runtime overhead.
