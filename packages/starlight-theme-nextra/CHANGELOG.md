# starlight-theme-nextra

## 0.2.0

### Minor Changes

- b04c716: Add Tailwind CSS v4 support and fix Copy Page button visibility

  - Add Tailwind CSS v4 integration with `@tailwindcss/vite` plugin
  - Create `tailwind.css` entry point with Nextra-compatible theme variables
  - Fix Copy Page button not displaying by embedding it into PageTitle component
  - Add Breadcrumb navigation to PageTitle for Nextra-style page headers
  - Redesign CopyPage component with Nextra-style button group (copy + dropdown)
  - Add `tailwind.css` export to package.json
  - Update docs site with Tailwind Vite plugin configuration

- f9cd078: Restyle all theme components to match Nextra's visual design

  Update Header, Sidebar, TableOfContents, Pagination, Footer, Search,
  ThemeSelect, LanguageSelect, SocialIcons, Banner, Hero, MarkdownContent,
  PageFrame, and TwoColumnContent components with Nextra-inspired styling:
  - Sidebar links with rounded corners, hover backgrounds, and active states
  - TOC with grid layout, depth-based indentation, and thin scrollbar
  - Pagination as simple text links with arrows instead of bordered cards
  - Footer with gray background matching Nextra
  - Header with semi-transparent backdrop blur and hover opacity
  - Search, ThemeSelect, LanguageSelect with consistent border and hover styles

## 0.1.0

### Minor Changes

- b7df0ad: **Nextra-style Starlight theme**

  - Implement Nextra-style theme for Astro Starlight with CSS color variables, typography, code blocks, and component styles
  - Override 13 Starlight components (Header, Sidebar, TableOfContents, Footer, Breadcrumb, BackToTop, CopyPage, PageFrame, TwoColumnContent, PaginationLinks, Banner, MobileMenu, Search)
  - Add `_meta` file compatibility plugin that reads `_meta.global.ts`/`_meta.ts` and converts to Starlight sidebar configuration, supporting separators, external links, menu type, and nested index pages

  **MDX components**

  - Add Nextra MDX component Astro versions: Callout (5 types: default/info/warning/error/important with SVG icons and emoji support), Cards, Card, Steps (with left border line), Tabs (with localStorage persistence, hash anchor switching, disabled state, keyboard navigation), Tab, Collapse, Button, FileTree (with Folder/File subcomponents, icons, collapse functionality), Folder, File, Bleed

  **Theme system**

  - Extend CSS color scale to 9-level primary (50-900) with accent mapping
  - Align CSS variables and class names with Starlight's actual system (`--sl-color-gray-1~7`, `--sl-color-accent/low/high`, `.header`, `.sidebar`, `.sidebar-pane`, etc.)
  - Add code block styles (line numbers, highlighted lines) and Twoslash CSS
  - Support `theme.layout` and menu type in meta plugin converter

  **CopyPage**

  - Implement CopyPage with dropdown menu, copy content, ChatGPT/Claude integration

  **Sidebar**

  - Add Sidebar anchor sub-lists with IntersectionObserver active tracking

  **Accessibility**

  - Add ARIA roles, attributes, and keyboard navigation for Tabs (ArrowLeft/ArrowRight, tabindex management)
  - Ensure WCAG 4.5:1 contrast for accent-background text and callout links in dark mode

  **Publishing**

  - Add npm package publishing configuration with exports, publishConfig, repository, keywords
  - Add Changesets for version management
  - Add MIT LICENSE
