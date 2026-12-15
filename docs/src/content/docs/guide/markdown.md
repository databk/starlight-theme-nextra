---
title: Markdown & MDX
description: Writing content with Markdown and MDX in Nexstar
---

## MDX Support

Nexstar uses Astro's built-in MDX support. All `.mdx` files under `src/content/docs/` are rendered with [MDX](https://mdxjs.com/about), an advanced Markdown format with component support.

For example, you can import and use components inside your MDX files:

```mdx
## Hello MDX

import { Callout } from 'starlight-theme-nextra/mdx-components'

<Callout type="info">
  This is a callout component rendered inside MDX.
</Callout>
```

## GitHub Flavored Markdown

[GFM](https://github.github.com/gfm) is an extension of Markdown, created by GitHub, that adds support for strikethrough, task lists, tables, and more.

### Strikethrough

~~removed~~

```md
~~removed~~
```

### Task list

- [x] Write the press release
- [ ] Update the website
- [ ] Contact the media

```md
- [x] Write the press release
- [ ] Update the website
- [ ] Contact the media
```

### Table

| Syntax        | Description |   Test Text |
| :------------ | :---------: | ----------: |
| Header        |    Title    | Here's this |
| Paragraph     |    Text     |    And more |
| Strikethrough |             |    ~~Text~~ |

```md
| Syntax        | Description |   Test Text |
| :------------ | :---------: | ----------: |
| Header        |    Title    | Here's this |
| Paragraph     |    Text     |    And more |
| Strikethrough |             |    ~~Text~~ |
```

### Autolinks

Visit https://astro.build.

```md
Visit https://astro.build.
```

### Custom heading id

You can specify custom heading id using the format `## My heading [#custom-id]`:

```md
## Long heading about Nexstar [#about-aextra]
```

In this example, `#about-aextra` will be used as the heading link, replacing the default `#long-heading-about-aextra`.

## Frontmatter

Each Markdown/MDX file can include YAML frontmatter:

```yaml
---
title: My Page Title
description: A brief description of the page
---
```

Starlight uses the `title` and `description` from frontmatter for SEO metadata and sidebar display.
