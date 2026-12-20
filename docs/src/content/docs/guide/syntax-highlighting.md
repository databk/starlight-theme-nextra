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

## Code Block Showcase

The following examples demonstrate various code block styles and features for visual comparison with Nextra.

### Basic blocks

```js
console.log('hello, world')
```

```ts
interface User {
  id: number
  name: string
  email: string
}

const user: User = {
  id: 1,
  name: 'Alice',
  email: 'alice@example.com',
}
```

```python
def fibonacci(n: int) -> int:
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

for i in range(10):
    print(f"fib({i}) = {fibonacci(i)}")
```

```css
.button {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  background-color: #0066cc;
  color: white;
  font-weight: 500;
  transition: background-color 0.2s;
}

.button:hover {
  background-color: #0052a3;
}
```

```bash
npm install
npm run dev
git add -A && git commit -m "feat: add new feature"
git push origin main
```

```json
{
  "name": "starlight-theme-nextra",
  "version": "0.3.2",
  "type": "module",
  "scripts": {
    "build": "turbo run build",
    "dev": "turbo run dev"
  }
}
```

```jsx
function Counter() {
  const [count, setCount] = useState(0)
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  )
}
```

```go
package main

import "fmt"

func main() {
  nums := []int{2, 3, 4}
  sum := 0
  for _, num := range nums {
    sum += num
  }
  fmt.Println("sum:", sum)
}
```

```rust
fn main() {
    let mut v = vec![1, 2, 3];
    v.push(4);
    println!("v = {:?}", v);
}
```

### Inline code

Here is some `inline code` in a sentence, and another `const x = 42` example. Compare with Nextra's `bg-black/[0.03]` and `dark:bg-white/10` styling.

### Highlighted lines

```js {1,4-5}
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```

```ts {2,5-7}
interface Config {
  debug: boolean
  port: number
  host: string
  retries: number
  timeout: number
  verbose: boolean
}

const config: Config = {
  debug: true,
  port: 3000,
  host: 'localhost',
  retries: 3,
  timeout: 5000,
  verbose: false,
}
```

### Line numbers

```js showLineNumbers
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```

```python showLineNumbers
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)
```

### Filenames

```js filename="example.js"
console.log('hello, world')
```

```ts filename="src/types.ts"
export interface User {
  id: number
  name: string
  email: string
}
```

```css filename="styles.css"
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}
```

### Diff blocks

```diff
- const oldName = 'before'
+ const newName = 'after'
- function oldFunc() { return null }
+ function newFunc() { return true }
```

### Terminal blocks

```sh
$ npm install
$ npm run build
$ npm run preview
```

### Copy disabled

```js copy=false
console.log('no copy button here')
```

### Long code block (horizontal scroll)

```js
const veryLongVariableName = someFunction(argumentOne, argumentTwo, argumentThree, argumentFour, argumentFive, argumentSix, argumentSeven, argumentEight)
```

### Nested code in markdown

````md
```js {1,3}
const a = 1
const b = 2
const c = 3
```
````

## Nextra-style Code Blocks

Nexstar applies Nextra-style visual treatment to code blocks through Expressive Code:

- Rounded corners (`border-radius: 0.375rem`)
- `github-light`/`github-dark` Shiki themes (same as Nextra)
- Pure white/black code backgrounds
- `gray-300`/`neutral-700` border ring
- `0.9em` font size with `1.7` line height
- Primary-600 based line highlight backgrounds
- `gray-600`/`gray-400` gutter line numbers with `2.6rem` width
- Nextra-style inline code with `rgba` backgrounds and borders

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
      borderRadius: '0.375rem',
      codeLineHeight: '1.7',
      codeFontSize: '0.9em',
    },
  },
  plugins: [nextra()],
})
```

Nexstar automatically sets sensible defaults for these options to match the Nextra look.
