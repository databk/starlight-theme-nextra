# starlight-theme-nextra

## 0.3.3

### Patch Changes

- 33b4451: Align page layout with Nextra: full-width header, wider content area, fixed TOC width
- 0ea787a: Align Search component with Nextra: replace Starlight CSS variables with exact Tailwind color values, add focus ring effect, match input font sizes, add dropdown transition animation, fix result padding and group title styles
- ed7148f: Align TOC component with Nextra: exact colors, mask effect, depth indentation, BackToTop button with circular icon and opacity animation
- 560fb61: Fix CopyPage dropdown option heights: use fixed line-height for title (1.25rem) and description (1rem), remove gap to ensure consistent spacing across items with and without link-arrow icons
- 7c516d3: Remove all code block customizations: remove .nextra-code-block container styles (copy button, language label, copy icon animation), remove custom inline code and pre styling, remove Expressive Code overrides, remove Twoslash styles. Revert to Starlight's default code block appearance.

## 0.3.2

### Patch Changes

- 95ab145: Align Table styling with Nextra: bordered cells, striped rows, dark mode, horizontal scroll
- 91c9436: Align Callout component with Nextra: fix icons, colors, spacing, and structure
- 9f40422: Align Cards component with Nextra: structure, styles, animations, and arrow prop
- f0c569c: Align FileTree component with Nextra: replace icons, remove arrow, fix spacing
- 94e9955: Align Tabs component with Nextra: exact colors, spacing, border, and animations

## 0.3.1

### Patch Changes

- 1677efe: Fix MDX component display in docs: rename .md to .mdx for files using components, fix import paths, add live component examples, and style Starlight asides with Nextra callout appearance.
- 7ccda03: Replace placeholder docs with comprehensive documentation migrated from Nextra, covering guides, file conventions, components, theme system, migration guide, and advanced topics. Use "Nexstar" as the project display name.
- 517434d: Align navbar icon styles with Nextra

  - Replace language select icon from Starlight's Translate to Nextra's
    Globe icon (viewBox 2 2 16 16, 12px)
  - Increase mobile hamburger menu icon size from 1em (~16px) to 1.5rem
    (24px) to match Nextra's MenuIcon height
  - Increase mobile menu button size from 2rem to 2.5rem to accommodate
    the larger icon

- 37cc4af: Remove sidebar anchor links (should only appear in On this page) and fix theme switch sticky position jitter
- e52fef1: Fix sidebar issues: remove duplicate separator labels, fix theme switch width and sidebar overflow

## 0.3.0

### Minor Changes

- 2caa5f5: Replace search with Nextra-style inline search component

  Replace Starlight's default button+dialog search with Nextra-style
  inline search input and dropdown results. The new search component
  uses Pagefind's JavaScript API directly (instead of Pagefind UI)
  to render results matching Nextra's visual style.

  Key changes:
  - Inline search input in the navbar (replaces button+dialog modal)
  - Dropdown search results panel below the input
  - Results grouped by page title with uppercase section headers
  - Search result excerpts with highlighted match terms
  - Keyboard navigation (Arrow Up/Down, Enter, Escape)
  - Global shortcuts: `/` to focus search, `Cmd+K`/`Ctrl+K` to focus
  - Loading spinner and error states
  - Backdrop-blur translucent results panel

### Patch Changes

- 406b09d: Align GitHub icon style with Nextra navbar

  - Increase GitHub icon size from 1em (~16px) to 1.5em (~24px) to match
    Nextra's `height="24"` icon
  - Remove hover color transition on social icon links (Nextra has none)
  - Remove `.social-icons::after` divider line (Nextra has none)
  - Inherit parent color for social icons instead of forcing gray-3
  - Keep hover effect only for theme/language buttons in right group

- c751206: Fix heading anchor link style to match Nextra

  Replace Starlight's default SVG link icon with Nextra-style `#` symbol
  for heading anchor links. Align color, hover behavior, and `:target`
  state with Nextra's `subheading-anchor` implementation.

- c662d2c: Fix page title to content spacing to match Nextra

  Align the spacing between the page title (h1) and the body content
  with Nextra's implementation. In Nextra, h1 has no margin-bottom and
  the first paragraph's margin-top (1.25em) provides the gap. In
  starlight-theme-nextra, h1 and body content are in separate content
  panels with large padding, causing excessive spacing.

  Changes:
  - Remove h1 margin-bottom (was 1rem, Nextra has none)
  - Remove padding-bottom on the title content-panel
  - Remove padding-top and border-top on the body content-panel
  - Let the first paragraph's margin-top (1.25rem) provide the spacing,
    matching Nextra's 1.25em gap

- e4ea7e0: Align search box position with Nextra navbar layout

  Adjust the desktop header grid to `auto 1fr auto` and right-align
  the search container, matching Nextra's navbar where the search box
  sits to the right (after nav links, before social icons) rather than
  filling the center column.

- 6f06d82: Align Sidebar styling with Nextra

  - Category headers (.large): override Starlight's larger font and white
    color to use text-sm + font-semibold + gray-1, matching Nextra's
    Separator component
  - Category group spacing: add mt-1.25rem for group items and mb-0.5rem
    for group labels, matching Nextra's not-first:mt-5 mb-2
  - Nested list margin-inline-start: add 0.75rem, matching Nextra's ms-3
  - Anchor link padding: 0.2em 0.5rem -> 0.375rem 0.5rem, matching
    Nextra's py-1.5 px-2
  - Anchor active state: add primary background color (matching Nextra's
    bg-primary-100) instead of only text color change
  - Anchor hash opacity: 0.4/0.6 -> 0.25, matching Nextra's before:opacity-25
  - Sidebar footer padding: 1rem 1rem -> 1rem 0 + margin-inline 1rem,
    matching Nextra's py-4 mx-4
  - Remove sidebar right border, matching Nextra (no border-inline-end)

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

- 8148117: Replace Starlight ThemeSelect with Nextra-style custom theme switch

  - Replace native `<select>` with custom button + dropdown component matching Nextra's ThemeSwitch
  - Use Sun/Moon SVG icons (12px) that switch based on resolved theme
  - Custom dropdown panel with backdrop-blur, semi-transparent background, shadow-lg, border
  - Options: Light, Dark, System with checkmark icon for selected item
  - Button: 28px height, 6px border-radius, 8px padding, 12px font-size (matching Nextra exactly)
  - Sticky sidebar footer with border-top separator (matching Nextra layout)
  - Hide duplicate theme switches in header and mobile-preferences
  - Integrate with Starlight's theme system (localStorage key, data-theme attribute, auto mode)

- f5c5fd5: Fix UI alignment to match Nextra visual design

  - Remove unused Tailwind CSS v4 dependency that caused UI misalignment via its preflight CSS reset
  - Align color system with Nextra: use rgb(250,250,250) light bg / rgb(17,17,17) dark bg, primary hue 212/204, lightness 45%/55%
  - Fix sidebar active link colors to match Nextra (primary-100 bg / primary-800 text in light, primary-400/10 bg / primary-600 text in dark)
  - Always show breadcrumb with arrow separators (matching Nextra style)
  - Increase content padding to 3rem (matching Nextra's md:px-12)
  - Move ThemeSelect from header to sidebar bottom footer (matching Nextra layout)
  - Add sticky sidebar footer with border-top separator for ThemeSelect
  - Adjust ThemeSelect to be more compact (28px height, xs font)
  - Move CSS variables out of @layer to ensure they override Starlight defaults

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

### Patch Changes

- 0f8e1ce: Fix opaque bar in semi-transparent header caused by nested backdrop-filter

  The Starlight Header renders a nested `<div class="header">` inside the
  outer `<header class="header">`. Both elements share the same `.header`
  class, so the semi-transparent background (`color-mix 70%`) and
  `backdrop-filter: blur(12px)` were applied to both layers. Two stacked
  backdrop-filters with 70% opacity backgrounds resulted in ~91% opacity,
  creating a visible opaque bar where scrolling text was completely hidden
  instead of showing the expected blurred effect.

  Fix: Use `header.header` selector for the outer header only, and reset
  `backdrop-filter: none` and `background-color: transparent` on the inner
  `div.header`. Also make the search button background transparent to
  avoid a separate opaque region.

- ee985d6: Align layout spacing with Nextra

  Fix several layout parameter mismatches with Nextra:

  - Sidebar width: 18.75rem -> 16rem (matching Nextra's w-64)
  - Sidebar padding-bottom: 0 -> 1rem (matching Nextra's p-4)
  - Content padding: fixed 3rem -> responsive 1rem (mobile) / 3rem (>=72rem)
    (matching Nextra's px-4 md:px-12)
  - Navbar padding: 1rem (mobile) -> 1.5rem all viewports
    (matching Nextra's pl-[max(env(safe-area-inset-left),1.5rem)])

- ee985d6: Add page max-width to match Nextra layout

  Nextra constrains its entire layout (navbar, sidebar, content, footer)
  within a max-width of 90rem (1440px) centered with mx-auto. Starlight
  has no such constraint, causing the sidebar and header to stick to the
  viewport edges on wide screens.

  Add `--sl-page-max-width: 90rem` CSS variable and apply it to:
  - `.page` container: max-width + margin-inline auto
  - `.header` (fixed): inset-inline 0 + max-width + margin-inline auto
  - `.sidebar-pane` (fixed, desktop): inset-inline-start offset to align
    with the centered container's left edge

- 0bb3585: Fix Pagination to match Nextra style and behavior

  Rewrite the Pagination component to directly use Starlight route data
  instead of wrapping the default Starlight Pagination. Key changes:

  - Remove "Previous"/"Next" text labels, showing only page titles (like Nextra)
  - Replace Starlight's solid filled arrows with Nextra's line-style arrow SVG
    (stroke-based, `M9 5l7 7-7 7` path, 20px size)
  - Add responsive font size: `--sl-text-base` on mobile, `--sl-text-lg` on md+
  - Add `focus-visible` outline for keyboard navigation
  - Add `print:hidden` via Starlight's existing container class
  - Maintain RTL support with conditional arrow rotation
  - Make Footer background transparent to match Nextra (no separate bg color)
  - Remove Footer extra padding/border to avoid double spacing with Pagination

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
