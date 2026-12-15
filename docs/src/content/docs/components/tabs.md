---
title: Tabs
description: Tabbed content sections with persistence
---

## Overview

The `<Tabs>` component creates tabbed content sections with localStorage persistence and URL hash anchor switching.

## Usage

```mdx
import { Tabs } from 'starlight-theme-nextra/mdx-components'

<Tabs items={['pnpm', 'npm', 'yarn']} storageKey="package-manager">
  <Tabs.Tab>**pnpm**: Fast, disk space efficient package manager.</Tabs.Tab>
  <Tabs.Tab>**npm** is a package manager for the JavaScript programming language.</Tabs.Tab>
  <Tabs.Tab>**Yarn** is a software packaging system.</Tabs.Tab>
</Tabs>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `string[]` | — | Array of tab labels |
| `storageKey` | `string` | — | localStorage key for persisting active tab |
| `defaultIndex` | `number` | `0` | Default active tab index |

## Features

- **localStorage persistence** — The active tab is saved to localStorage and restored on page reload
- **URL hash anchor switching** — Tabs can be linked to directly via URL hash
- **Disabled tab state** — Individual tabs can be disabled

## Example

```mdx
<Tabs items={['pnpm', 'npm', 'yarn']} storageKey="package-manager">
  <Tabs.Tab>pnpm add starlight-theme-nextra</Tabs.Tab>
  <Tabs.Tab>npm install starlight-theme-nextra</Tabs.Tab>
  <Tabs.Tab>yarn add starlight-theme-nextra</Tabs.Tab>
</Tabs>
```
