---
title: Configuration
description: How to configure the Nexstar theme plugin
---

## Plugin Options

Nexstar accepts the following configuration options:

```js
nextra({
  contentDir: 'src/content/docs',
  defaultMenuCollapseLevel: 2,
})
```

| Option | Default | Description |
|--------|---------|-------------|
| `contentDir` | `'src/content/docs'` | Directory where your content and `_meta` files live |
| `defaultMenuCollapseLevel` | `2` | Sidebar groups below this level start collapsed |

## _meta File Format

The `_meta.global.ts` and `_meta.ts` files support the following entry types:

### Simple Title

```ts
export default {
  'page-name': 'Custom Title',
}
```

### Page with Options

```ts
export default {
  'page-name': {
    type: 'page',
    title: 'Custom Title',
    display: 'normal', // or 'hidden' or 'children'
    theme: {
      sidebar: true,
      toc: true,
      breadcrumb: true,
      footer: true,
      navbar: true,
      pagination: true,
      timestamp: true,
      layout: 'default', // or 'full'
      typesetting: 'default', // or 'article'
      collapsed: false,
      copyPage: true,
    },
  },
}
```

### External Link

```ts
export default {
  'external-link': {
    title: 'External',
    href: 'https://example.com',
  },
}
```

### Separator

```ts
export default {
  _: {
    type: 'separator',
    title: 'Section Title',
  },
}
```

### Menu

```ts
export default {
  'menu-item': {
    type: 'menu',
    title: 'Menu Title',
    items: {
      'sub-item': 'Sub Item Title',
      'external': {
        title: 'External',
        href: 'https://example.com',
      },
    },
  },
}
```

> **Note:** The `menu` type creates a sidebar group with nested items.

## Page Theme

Each page can have its own theme configuration through the `theme` property in _meta files:

| Option | Default | Description | Status |
|--------|---------|-------------|--------|
| `collapsed` | `false` | Collapse sidebar item by default | Supported |
| `breadcrumb` | `true` | Show/hide breadcrumb navigation | Not yet supported |
| `copyPage` | `true` | Show/hide copy page button | Not yet supported |
| `footer` | `true` | Show/hide footer | Not yet supported |
| `layout` | `'default'` | Layout style (`'default'` or `'full'`) | Supported |
| `navbar` | `true` | Show/hide navbar | Not yet supported |
| `pagination` | `true` | Show/hide pagination | Not yet supported |
| `sidebar` | `true` | Show/hide sidebar | Not yet supported |
| `timestamp` | `true` | Show/hide last updated timestamp | Not yet supported |
| `toc` | `true` | Show/hide table of contents | Not yet supported |
| `typesetting` | `'default'` | Typesetting style (`'default'` or `'article'`) | Not yet supported |

### Layout: Full

The `layout: 'full'` option maps to Starlight's splash template, which renders the page with full container width:

```ts
export default {
  'landing-page': {
    theme: {
      layout: 'full',
    },
  },
}
```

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
