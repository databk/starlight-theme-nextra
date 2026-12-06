# starlight-theme-nextra

**Bring the polished Nextra docs experience to Astro Starlight.**

[![npm version](https://img.shields.io/npm/v/starlight-theme-nextra.svg)](https://www.npmjs.com/package/starlight-theme-nextra)
[![license](https://img.shields.io/npm/l/starlight-theme-nextra.svg)](./LICENSE)

Love Nextra's sleek documentation UI but want to use Astro's blazing-fast Starlight engine? This theme package bridges the gap — delivering Nextra's signature look and feel as a drop-in Starlight plugin.

## Why starlight-theme-nextra?

- **Drop-in replacement** — One plugin call transforms your Starlight site into a Nextra-style docs experience
- **_meta file compatibility** — Reuse your existing Nextra `_meta.json` / `_meta.ts` files with zero migration effort
- **Beautiful by default** — Nextra's refined color system, typography, and component styling out of the box
- **Zero lock-in** — Built on Starlight's official component override system; all Starlight features still work

## Features

### UI Components

| Component | Description |
|-----------|-------------|
| **Callout** | 5 types (default, info, warning, error, important) with GitHub-style SVG icons and custom emoji support |
| **Tabs** | localStorage persistence via `storageKey`, URL hash anchor switching, and disabled tab state |
| **FileTree** | Interactive folder/file tree with collapsible folders, arrow icons, and file-type icons |
| **Steps** | Connected step indicators with left border line (Nextra signature style) |
| **CopyPage** | Dropdown menu to copy page content, or open it directly in ChatGPT / Claude |
| **Cards** | Grid layout cards with links and descriptions |

### Layout & Navigation

| Feature | Description |
|---------|-------------|
| **Sidebar** | Anchor sub-lists under the active page with IntersectionObserver scroll tracking |
| **BackToTop** | Elegant text link at the bottom of the table of contents (not a floating button) |
| **Header** | Nextra-style sticky navigation header |
| **TOC** | Refined table of contents with back-to-top link |

### Code Blocks

| Feature | Description |
|---------|-------------|
| **Line numbers** | Expressive Code integration with Nextra-style gutter styling |
| **Highlighted lines** | Visual accent for highlighted code lines with colored left border |
| **Twoslash** | Full Twoslash CSS support (popups, completions, error lines, tags) for TypeScript code blocks |

### Theme System

| Feature | Description |
|---------|-------------|
| **9-level color scale** | Primary colors from 50 to 900, mapped to Starlight's accent variables |
| **Dark & light modes** | Seamless theme switching with Nextra's color palette |
| **CSS cascade layers** | Properly layered styles that respect Starlight's cascade order |

### Meta Plugin

| Feature | Description |
|---------|-------------|
| **_meta.json / _meta.ts** | Full compatibility with Nextra's `_meta` file convention for sidebar ordering |
| **Menu type** | Support for `type: 'menu'` entries with nested `items` |
| **theme.layout** | Map Nextra's `theme.layout: 'full'` to Starlight's splash template |
| **Separators** | Visual separator entries in the sidebar |
| **Collapsed groups** | Control default sidebar group collapse state |

## Installation

```bash
# npm
npm install starlight-theme-nextra

# pnpm
pnpm add starlight-theme-nextra

# yarn
yarn add starlight-theme-nextra
```

## Quick Start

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

That's it — your Starlight site now has the Nextra look and feel.

## Configuration

```js
nextra({
  contentDir: 'src/content/docs',  // Where your _meta files live
  defaultMenuCollapseLevel: 2,      // Sidebar groups below this level start collapsed
})
```

## Using Nextra Components in MDX

The theme automatically registers Nextra-style MDX components. Use them directly in your `.mdx` files:

### Callout

```mdx
<Callout type="warning">
  This feature is experimental and may change.
</Callout>

<Callout type="info" emoji="💡">
  Pro tip: Use the emoji prop for custom icons.
</Callout>
```

### Tabs

```mdx
<Tabs items={['pnpm', 'npm', 'yarn']} storageKey="package-manager">
  <Tabs.Tab>**pnpm**: Fast, disk space efficient package manager.</Tabs.Tab>
  <Tabs.Tab>**npm** is a package manager for the JavaScript programming language.</Tabs.Tab>
  <Tabs.Tab>**Yarn** is a software packaging system.</Tabs.Tab>
</Tabs>
```

### Steps

```mdx
<Steps>
  ### Install the package

  Run the install command for your package manager.

  ### Configure your site

  Add the plugin to your Astro config.

  ### Write your docs

  Start creating content with Nextra-style components.
</Steps>
```

### FileTree

```mdx
<FileTree>
  <Folder name="src" defaultOpen>
    <Folder name="components">
      <File name="Button.astro" />
    </Folder>
    <File name="index.astro" />
  </Folder>
  <File name="package.json" />
</FileTree>
```

## Migrating from Nextra

1. **Keep your `_meta` files** — The built-in meta plugin reads `_meta.json` / `_meta.ts` files and converts them to Starlight sidebar entries automatically.
2. **Replace Nextra components** — Use the provided `<Callout>`, `<Tabs>`, `<Steps>`, `<FileTree>` components in your MDX files.
3. **Update your config** — Swap `nextra()` from Nextra for `nextra()` from this package in your Astro config.

## Requirements

- Astro 7.0+
- @astrojs/starlight 0.43+

## License

MIT © [databk](https://github.com/databk)
