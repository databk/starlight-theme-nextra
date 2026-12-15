---
title: Links
description: Linking between pages in Nexstar
---

## Internal Links

Use standard Markdown link syntax to link between pages:

```md
Click [here](/getting-started/) to read more.
```

Astro automatically handles internal links with client-side navigation, making page transitions fast and seamless — similar to a Single-Page Application (SPA).

## External Links

External links are automatically opened in a new tab:

```md
Visit [Astro](https://astro.build) for more info.
```

## Relative Links

You can use relative links within your content:

```md
See the [configuration guide](../configuration/) for details.
```

## Anchor Links

Link to specific sections within a page using heading IDs:

```md
Jump to [Custom heading id](#custom-heading-id)
```

Heading IDs are automatically generated from heading text. You can also specify custom IDs:

```md
## My Section [#my-custom-id]
```
