---
title: Page Files
description: How page files work in Nexstar
---

## Page Files in Starlight

Unlike Nextra, which uses Next.js App Router conventions (`page.mdx` files), Nexstar runs on Astro Starlight, which uses a simpler file-based routing system.

In Starlight, any `.md` or `.mdx` file in `src/content/docs/` becomes a page. The file name (without extension) becomes the URL slug.

## File Structure Example

```
src/content/docs/
├── index.md              → /
├── getting-started.md    → /getting-started/
├── guide/
│   ├── index.md          → /guide/
│   ├── markdown.md       → /guide/markdown/
│   └── _meta.ts          → (sidebar config, not a page)
├── _meta.global.ts       → (global sidebar config, not a page)
```

## Index Pages

A file named `index.md` in a directory serves as the index page for that directory's URL:

- `src/content/docs/index.md` → `/`
- `src/content/docs/guide/index.md` → `/guide/`

## Supported Formats

- `.md` — Standard Markdown
- `.mdx` — Markdown with component support

## Frontmatter

Each page file can include YAML frontmatter:

```yaml
---
title: My Page Title
description: A brief description for SEO
---
```

## Migrating from Nextra

If you're migrating from Nextra, you'll need to:

1. Rename `page.mdx` files to `index.md` or `<name>.md`
2. Move files from `app/docs/` directory structure to `src/content/docs/`
3. Remove Next.js-specific imports and components
4. Replace Nextra components with Nexstar equivalents

See the [Migration Guide](/migrating-from-nextra/) for detailed instructions.
