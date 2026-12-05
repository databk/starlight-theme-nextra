---
title: Meta Files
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
      // ... more theme options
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

## Sorting

Pages are sorted based on their order in the `_meta` file. Pages not listed in `_meta` are sorted alphabetically and placed after listed pages.

The special `index` page is always placed first unless explicitly ordered in `_meta`.

## Display Modes

- **`normal`** — The default behavior, item is displayed in the sidebar
- **`hidden`** — The item is completely hidden from the sidebar
- **`children`** — For folders: the folder itself is hidden, but its children are shown