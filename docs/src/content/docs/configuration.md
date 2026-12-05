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

> **Note:** The `menu` type is not yet supported. It will be implemented in a future version.

## Page Theme

Each page can have its own theme configuration through the `theme` property in _meta files:

| Option | Default | Description | Status |
|--------|---------|-------------|--------|
| `collapsed` | `false` | Collapse sidebar item by default | Supported |
| `breadcrumb` | `true` | Show/hide breadcrumb navigation | Not yet supported |
| `copyPage` | `true` | Show/hide copy page button | Not yet supported |
| `footer` | `true` | Show/hide footer | Not yet supported |
| `layout` | `'default'` | Layout style (`'default'` or `'full'`) | Not yet supported |
| `navbar` | `true` | Show/hide navbar | Not yet supported |
| `pagination` | `true` | Show/hide pagination | Not yet supported |
| `sidebar` | `true` | Show/hide sidebar | Not yet supported |
| `timestamp` | `true` | Show/hide last updated timestamp | Not yet supported |
| `toc` | `true` | Show/hide table of contents | Not yet supported |
| `typesetting` | `'default'` | Typesetting style (`'default'` or `'article'`) | Not yet supported |