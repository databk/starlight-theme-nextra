---
title: Syntax Highlighting
description: Code block syntax highlighting with Shiki
---

## Overview

Nexstar uses [Shiki](https://shiki.style) via Starlight's built-in [Expressive Code](https://expressive-code.com/) integration for syntax highlighting at build time. It's very reliable and performant.

```js
console.log('hello, world')
```

## Features

### Highlighting lines

You can highlight specific lines of code by adding a `{}` attribute to the code block:

````md
```js {1,4-5}
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```
````

Result:

```js {1,4-5}
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```

### Copy button

A copy button is shown on code blocks by default. You can disable it with the `copy=false` attribute:

````md
```js copy=false
console.log('hello, world')
```
````

### Line numbers

Line numbers can be added to code blocks with the `showLineNumbers` attribute:

````md
```js showLineNumbers
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```
````

Result:

```js showLineNumbers
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```

### Filenames and titles

You can add a filename to your code blocks with the `filename` attribute:

````md
```js filename="example.js"
console.log('hello, world')
```
````

Result:

```js filename="example.js"
console.log('hello, world')
```

## Nextra-style Code Blocks

Nexstar applies Nextra-style visual treatment to code blocks through Expressive Code:

- Rounded corners (`border-radius: 0.5rem`)
- Nextra-style line height and font size
- Colored left border for highlighted lines
- Nextra-style gutter for line numbers

## Twoslash Support

Nexstar includes full Twoslash CSS support for TypeScript code blocks, including popups, completions, error lines, and tags.

## Supported languages

Check [this list](https://github.com/shikijs/shiki/blob/main/docs/languages.md) for all supported languages.

## Configuration

You can customize Expressive Code options through Starlight's config:

```js
starlight({
  expressiveCode: {
    styleOverrides: {
      borderRadius: '0.5rem',
      codeLineHeight: '1.7',
      codeFontSize: 'var(--sl-text-code)',
    },
  },
  plugins: [nextra()],
})
```

Nexstar automatically sets sensible defaults for these options to match the Nextra look.
