---
"starlight-theme-nextra": minor
---

#### Nextra-style Starlight theme

- Implement Nextra-style theme for Astro Starlight with CSS color variables, typography, code blocks, and component styles
- Override 13 Starlight components (Header, Sidebar, TableOfContents, Footer, Breadcrumb, BackToTop, CopyPage, PageFrame, TwoColumnContent, PaginationLinks, Banner, MobileMenu, Search)
- Add `_meta` file compatibility plugin that reads `_meta.global.ts`/`_meta.ts` and converts to Starlight sidebar configuration, supporting separators, external links, menu type, and nested index pages

#### MDX components

- Add Nextra MDX component Astro versions: Callout (5 types: default/info/warning/error/important with SVG icons and emoji support), Cards, Card, Steps (with left border line), Tabs (with localStorage persistence, hash anchor switching, disabled state, keyboard navigation), Tab, Collapse, Button, FileTree (with Folder/File subcomponents, icons, collapse functionality), Folder, File, Bleed

#### Theme system

- Extend CSS color scale to 9-level primary (50-900) with accent mapping
- Align CSS variables and class names with Starlight's actual system (`--sl-color-gray-1~7`, `--sl-color-accent/low/high`, `.header`, `.sidebar`, `.sidebar-pane`, etc.)
- Add code block styles (line numbers, highlighted lines) and Twoslash CSS
- Support `theme.layout` and menu type in meta plugin converter

#### CopyPage

- Implement CopyPage with dropdown menu, copy content, ChatGPT/Claude integration

#### Sidebar

- Add Sidebar anchor sub-lists with IntersectionObserver active tracking

#### Accessibility

- Add ARIA roles, attributes, and keyboard navigation for Tabs (ArrowLeft/ArrowRight, tabindex management)
- Ensure WCAG 4.5:1 contrast for accent-background text and callout links in dark mode

#### Publishing

- Add npm package publishing configuration with exports, publishConfig, repository, keywords
- Add Changesets for version management
- Add MIT LICENSE---
"starlight-theme-nextra": minor
---

#### Nextra-style Starlight theme

- Implement Nextra-style theme for Astro Starlight with CSS color variables, typography, code blocks, and component styles
- Override 13 Starlight components (Header, Sidebar, TableOfContents, Footer, Breadcrumb, BackToTop, CopyPage, PageFrame, TwoColumnContent, PaginationLinks, Banner, MobileMenu, Search)
- Add `_meta` file compatibility plugin that reads `_meta.global.ts`/`_meta.ts` and converts to Starlight sidebar configuration, supporting separators, external links, menu type, and nested index pages

#### MDX components

- Add Nextra MDX component Astro versions: Callout (5 types: default/info/warning/error/important with SVG icons and emoji support), Cards, Card, Steps (with left border line), Tabs (with localStorage persistence, hash anchor switching, disabled state, keyboard navigation), Tab, Collapse, Button, FileTree (with Folder/File subcomponents, icons, collapse functionality), Folder, File, Bleed

#### Theme system

- Extend CSS color scale to 9-level primary (50-900) with accent mapping
- Align CSS variables and class names with Starlight's actual system (`--sl-color-gray-1~7`, `--sl-color-accent/low/high`, `.header`, `.sidebar`, `.sidebar-pane`, etc.)
- Add code block styles (line numbers, highlighted lines) and Twoslash CSS
- Support `theme.layout` and menu type in meta plugin converter

#### CopyPage

- Implement CopyPage with dropdown menu, copy content, ChatGPT/Claude integration

#### Sidebar

- Add Sidebar anchor sub-lists with IntersectionObserver active tracking

#### Accessibility

- Add ARIA roles, attributes, and keyboard navigation for Tabs (ArrowLeft/ArrowRight, tabindex management)
- Ensure WCAG 4.5:1 contrast for accent-background text and callout links in dark mode

#### Publishing

- Add npm package publishing configuration with exports, publishConfig, repository, keywords
- Add Changesets for version management
- Add MIT LICENSE
