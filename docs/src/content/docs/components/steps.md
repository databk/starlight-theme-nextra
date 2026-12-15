---
title: Steps
description: Connected step indicators for tutorials
---

## Overview

The `<Steps>` component creates connected step indicators with a left border line — the signature Nextra style for tutorials and guides.

## Usage

```mdx
import { Steps } from 'starlight-theme-nextra/mdx-components'

<Steps>
  ### Install the package

  Run the install command for your package manager.

  ### Configure your site

  Add the plugin to your Astro config.

  ### Write your docs

  Start creating content with Nextra-style components.
</Steps>
```

## How It Works

The `<Steps>` component wraps heading elements (`###` by default) and their content into visually connected steps. Each step has:

- A numbered indicator on the left
- A connecting line between steps
- Content indented from the step marker

## Best Practices

- Use `###` (h3) headings for each step
- Keep step titles concise and action-oriented
- Add descriptive content below each step heading
- Use code blocks within steps for commands

## Example

```mdx
<Steps>
  ### Install Nexstar

  ```bash
  npm install starlight-theme-nextra
  ```

  ### Add to your config

  ```js
  // astro.config.mjs
  starlight({
    plugins: [nextra()],
  })
  ```

  ### Start writing docs

  Create `.md` or `.mdx` files in `src/content/docs/`.
</Steps>
```
