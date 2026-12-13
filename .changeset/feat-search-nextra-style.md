---
"starlight-theme-nextra": minor
---

Replace search with Nextra-style inline search component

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