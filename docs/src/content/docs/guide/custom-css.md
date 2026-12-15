---
title: Custom CSS
description: Adding custom CSS to your Nexstar site
---

## Custom CSS Support

Nexstar is built on Astro Starlight, which supports custom CSS through the `customCss` option. You can add your own CSS files to customize the appearance of your site.

### Adding Custom CSS

Add a custom CSS file to your Starlight configuration:

```js
// astro.config.mjs
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import nextra from 'starlight-theme-nextra'

export default defineConfig({
  integrations: [
    starlight({
      title: 'My Docs',
      plugins: [nextra()],
      customCss: [
        './src/styles/my-theme.css',
      ],
    }),
  ],
})
```

### Overriding CSS Variables

Nexstar uses CSS variables for theming. You can override them in your custom CSS:

```css
/* src/styles/my-theme.css */
:root {
  --nextra-primary-hue: 280; /* Purple */
  --nextra-primary-saturation: 80%;
  --nextra-primary-lightness: 50%;
}
```

See the [Theme System](/theme-system/) page for all available CSS variables.

### Using Tailwind CSS

Astro has excellent Tailwind CSS support. See the [Tailwind CSS](/advanced/tailwind-css/) guide for setup instructions.

### Astro CSS Features

Since Nexstar runs on Astro, you have access to all of Astro's CSS features:

- CSS Modules (`.module.css`)
- Sass/SCSS (`.scss`, `.sass`)
- PostCSS
- Tailwind CSS
- And more

For more information, see the [Astro CSS documentation](https://docs.astro.build/en/guides/styling/).
