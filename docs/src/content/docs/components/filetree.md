---
title: FileTree
description: Interactive file and folder tree component
---

## Overview

The `<FileTree>` component renders an interactive folder/file tree with collapsible folders, arrow icons, and file-type icons.

## Usage

```mdx
import { FileTree } from 'starlight-theme-nextra/mdx-components'

<FileTree>
  <Folder name="src" defaultOpen>
    <Folder name="components">
      <File name="Button.astro" />
    </Folder>
    <File name="index.astro" />
  </Folder>
  <File name="package.json" />
</FileTree>
```

## Components

### `<Folder>`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | — | Folder name |
| `defaultOpen` | `boolean` | `false` | Whether the folder is open by default |

### `<File>`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | — | File name |
| `active` | `boolean` | `false` | Highlight the file as active |

## Example

```mdx
<FileTree>
  <Folder name="src" defaultOpen>
    <Folder name="content" defaultOpen>
      <Folder name="docs" defaultOpen>
        <File name="_meta.global.ts" active />
        <File name="index.md" />
        <File name="getting-started.md" />
      </Folder>
    </Folder>
    <File name="content.config.ts" />
  </Folder>
  <File name="astro.config.mjs" />
  <File name="package.json" />
</FileTree>
```
