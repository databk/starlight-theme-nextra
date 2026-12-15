---
title: Cards
description: Grid layout cards with links and descriptions
---

## Overview

The `<Cards>` component creates a grid layout of cards with links and descriptions — perfect for showcasing options, features, or navigation links.

## Usage

```mdx
import { Cards, Card } from 'starlight-theme-nextra/mdx-components'

<Cards>
  <Card title="Getting Started" href="/getting-started/">
    Learn how to install and configure Nexstar.
  </Card>
  <Card title="Configuration" href="/configuration/">
    Explore all available configuration options.
  </Card>
  <Card title="Components" href="/components/">
    Discover Nextra-style MDX components.
  </Card>
</Cards>
```

## Props

### `<Cards>`

No props — it's a container that creates the grid layout.

### `<Card>`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | — | Card title |
| `href` | `string` | — | Link URL |
| `icon` | `string` | — | Optional icon name |

## Example

```mdx
<Cards>
  <Card title="Callout" href="/components/callout/">
    Highlight important information with callout boxes.
  </Card>
  <Card title="Tabs" href="/components/tabs/">
    Tabbed content sections with persistence.
  </Card>
  <Card title="Steps" href="/components/steps/">
    Connected step indicators for tutorials.
  </Card>
  <Card title="FileTree" href="/components/filetree/">
    Interactive file and folder tree component.
  </Card>
</Cards>
```
