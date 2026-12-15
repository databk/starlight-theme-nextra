---
title: LaTeX Math
description: Rendering LaTeX math equations in your docs
---

## Overview

Nexstar supports LaTeX math rendering through Astro's remark/rehype plugins.

## Setup

### Install Math Plugins

```bash
npm install remark-math rehype-katex
```

### Configure in Starlight

Add the plugins to your Starlight config:

```js
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import nextra from 'starlight-theme-nextra'

export default defineConfig({
  integrations: [
    starlight({
      title: 'My Docs',
      plugins: [nextra()],
      markdown: {
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
      },
    }),
  ],
})
```

### Add KaTeX CSS

Add the KaTeX stylesheet to your custom CSS:

```js
starlight({
  title: 'My Docs',
  plugins: [nextra()],
  customCss: [
    'katex/dist/katex.min.css',
  ],
})
```

## Usage

### Inline Math

Use `$...$` for inline math:

```md
The equation $E = mc^2$ is famous.
```

### Block Math

Use `$$...$$` for block math:

```md
$$
\frac{n!}{k!(n-k)!} = \binom{n}{k}
$$
```

### Example

```md
Inline: $a^2 + b^2 = c^2$

Block:
$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$
```

## Alternative: MathJax

You can also use [MathJax](https://www.mathjax.org/) instead of KaTeX:

```bash
npm install remark-math rehype-mathjax
```

```js
starlight({
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeMathjax],
  },
})
```
