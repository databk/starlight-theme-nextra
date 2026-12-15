---
title: Mermaid Diagrams
description: Rendering Mermaid diagrams in your docs
---

## Overview

[Mermaid](https://mermaid.js.org) is a popular tool for generating diagrams from text. With Nexstar, you can render Mermaid diagrams in your documentation.

## Setup

### Install the Mermaid Remark Plugin

```bash
npm install @theguild/remark-mermaid
```

### Configure in Starlight

Add the remark plugin to your Starlight config:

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
        remarkPlugins: [
          ['@theguild/remark-mermaid', { strategy: 'inline-svg' }],
        ],
      },
    }),
  ],
})
```

## Usage

Use the `mermaid` code block language in your Markdown files:

````md
```mermaid
graph TD;
  A[Mobile app] --> Z[GraphQL API];
  B[Web app] --> Z;
  C[Node.js client] --> Z;
  Z --> E[REST API];
  Z --> F[GraphQL API];
  Z --> G[SOAP API];
```
````

## Supported Diagram Types

Mermaid supports many diagram types:

- **Flowcharts** (`graph`)
- **Sequence diagrams** (`sequenceDiagram`)
- **Class diagrams** (`classDiagram`)
- **State diagrams** (`stateDiagram`)
- **Entity relationship diagrams** (`erDiagram`)
- **User journey** (`journey`)
- **Gantt charts** (`gantt`)
- **Pie charts** (`pie`)
- And more

See the [Mermaid documentation](https://mermaid.js.org/intro/) for all supported diagram types.
