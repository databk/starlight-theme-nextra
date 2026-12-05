---
title: Configuration
description: How to configure the Aextra theme
---

## Theme Configuration

Aextra supports the following configuration options:

### Primary Color

Customize the primary color by setting CSS variables in your custom CSS:

```css
:root {
  --nextra-primary-hue: 212;
  --nextra-primary-saturation: 100%;
  --nextra-primary-lightness: 47%;
}
```

### Navbar Height

Adjust the navbar height:

```css
:root {
  --nextra-navbar-height: 64px;
}
```

### Sidebar

Control sidebar behavior through the plugin options:

```js
nextra({
  defaultMenuCollapseLevel: 2,
})
```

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
  versions: {
    type: 'menu',
    title: 'Versions',
    items: {
      v3: { title: 'v3 Docs', href: 'https://example.com/v3' },
      v2: { title: 'v2 Docs', href: 'https://example.com/v2' },
    },
  },
}
```

## Page Theme

Each page can have its own theme configuration through the `theme` property in _meta files:

| Option | Default | Description |
|--------|---------|-------------|
| `breadcrumb` | `true` | Show/hide breadcrumb navigation |
| `collapsed` | `false` | Collapse sidebar item by default |
| `copyPage` | `true` | Show/hide copy page button |
| `footer` | `true` | Show/hide footer |
| `layout` | `'default'` | Layout style (`'default'` or `'full'`) |
| `navbar` | `true` | Show/hide navbar |
| `pagination` | `true` | Show/hide pagination |
| `sidebar` | `true` | Show/hide sidebar |
| `timestamp` | `true` | Show/hide last updated timestamp |
| `toc` | `true` | Show/hide table of contents |
| `typesetting` | `'default'` | Typesetting style (`'default'` or `'article'`) |