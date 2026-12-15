---
title: Callout
description: Highlight important information with callout boxes
---

## Overview

The `<Callout>` component is a Nextra-style callout box for highlighting important information. It supports 5 types with GitHub-style SVG icons and custom emoji support.

## Usage

```mdx
import { Callout } from 'starlight-theme-nextra/mdx-components'

<Callout type="warning">
  This feature is experimental and may change.
</Callout>

<Callout type="info" emoji="💡">
  Pro tip: Use the emoji prop for custom icons.
</Callout>
```

## Types

| Type | Default Icon | Description |
|------|-------------|-------------|
| `default` | Info icon | General information |
| `info` | Info icon | Informational note |
| `warning` | Warning icon | Warning message |
| `error` | Error icon | Error or critical message |
| `important` | Important icon | Important information |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'default' \| 'info' \| 'warning' \| 'error' \| 'important'` | `'default'` | Callout type |
| `emoji` | `string` | — | Custom emoji to replace the default icon |

## GitHub Alert Syntax

You can also use GitHub alert syntax in `.md`/`.mdx` files, which automatically renders as callouts:

```md
> [!NOTE]
>
> Useful information that users should know.

> [!WARNING]
>
> Urgent info that needs immediate user attention.
```

See [GitHub Alert Syntax](/guide/github-alert-syntax/) for more details.
