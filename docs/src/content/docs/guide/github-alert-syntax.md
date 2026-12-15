---
title: GitHub Alert Syntax
description: Using GitHub-style alert callouts in your docs
---

## Overview

Nexstar supports [GitHub alert syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#alerts) in `.md`/`.mdx` files. These are automatically rendered as Nextra-style `<Callout>` components.

## Usage

```md
> [!NOTE]
>
> Useful information that users should know, even when skimming content.

> [!TIP]
>
> Helpful advice for doing things better or more easily.

> [!IMPORTANT]
>
> Key information users need to know to achieve their goal.

> [!WARNING]
>
> Urgent info that needs immediate user attention to avoid problems.

> [!CAUTION]
>
> Advises about risks or negative outcomes of certain actions.
```

## Example

> [!NOTE]
>
> Useful information that users should know, even when skimming content.

> [!TIP]
>
> Helpful advice for doing things better or more easily.

> [!IMPORTANT]
>
> Key information users need to know to achieve their goal.

> [!WARNING]
>
> Urgent info that needs immediate user attention to avoid problems.

> [!CAUTION]
>
> Advises about risks or negative outcomes of certain actions.

## Using Callout Component Directly

For more control, you can use the `<Callout>` component directly in MDX:

```mdx
import { Callout } from 'starlight-theme-nextra/mdx-components'

<Callout type="warning">
  This feature is experimental and may change.
</Callout>

<Callout type="info" emoji="💡">
  Pro tip: Use the emoji prop for custom icons.
</Callout>
```

See the [Callout component](/components/callout/) page for all available options.
