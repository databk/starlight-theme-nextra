# starlight-theme-nextra

A Nextra-style theme for [Astro Starlight](https://starlight.astro.build/).

## Features

- Nextra-style color system with 9-level primary color scale
- Callout component with 5 types (default/info/warning/error/important) and SVG icons
- Steps component with left border line
- FileTree with Folder/File subcomponents, icons, and collapse functionality
- CopyPage with dropdown menu, copy content, ChatGPT/Claude integration
- Tabs with storageKey (localStorage persistence), hash anchor switching, disabled state
- Sidebar with anchor sub-lists and IntersectionObserver active tracking
- BackToTop as TOC bottom text link
- Code block styles (line numbers, highlighted lines, Twoslash CSS)
- `_meta` file compatibility plugin with menu type and theme.layout support

## Installation

```bash
npm install starlight-theme-nextra
```

## Usage

```js
// astro.config.mjs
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

## Options

```js
nextra({
  contentDir: 'src/content/docs',     // default
  defaultMenuCollapseLevel: 2,         // default
})
```

## License

MIT
