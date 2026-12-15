---
title: Search
description: Built-in search functionality in Nexstar
---

## Overview

Nexstar inherits Starlight's built-in search functionality. Starlight uses [Pagefind](https://pagefind.app), a static search library that indexes your HTML files and provides lightning-fast, client-side full-text search — all with no server required.

## Setup

Search is enabled by default. No additional configuration is needed.

## How It Works

1. When you build your site, Pagefind indexes all the generated HTML files
2. The search index is stored as static files in your build output
3. When users search, the lookup happens entirely in the browser
4. Results are displayed in a modal overlay

## Customizing Search

You can configure search behavior through Starlight's options:

```js
starlight({
  title: 'My Docs',
  plugins: [nextra()],
  search: {
    // Override default search options
  },
})
```

## Disabling Search

To disable search entirely:

```js
starlight({
  title: 'My Docs',
  plugins: [nextra()],
  search: false,
})
```

## Nextra-style Search UI

Nexstar overrides Starlight's search component with a Nextra-style search button and modal. The search behavior remains the same — only the visual presentation changes.
