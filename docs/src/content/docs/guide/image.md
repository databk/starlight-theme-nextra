---
title: Images
description: Using images in your Nexstar documentation
---

## Overview

Nexstar inherits Astro's powerful image handling capabilities. Astro provides built-in image optimization for supported formats.

## Using Images in Markdown

Use standard Markdown image syntax:

```md
![Alt text](/path/to/image.png)
```

Place images in the `public/` directory for static assets:

```
public/
├── logo.svg
├── screenshot.png
└── diagram.jpg
```

## Using Images in MDX

In MDX files, you can use Astro's `<Image />` component for optimized images:

```mdx
import { Image } from 'astro:assets'

<Image src="/screenshot.png" alt="Screenshot" width={500} height={300} />
```

## Image Optimization

Astro automatically optimizes images:

- Converts to efficient formats (WebP, AVIF)
- Resizes images to the correct dimensions
- Generates responsive `srcset` attributes
- Lazy-loads images by default

## Static Assets

For images that should not be optimized (like SVGs or GIFs), place them in the `public/` directory and reference them with absolute paths:

```md
![Logo](/logo.svg)
```
