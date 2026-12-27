import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import mdx from '@astrojs/mdx'
import nextra from 'starlight-theme-nextra'

export default defineConfig({
  integrations: [
    starlight({
      title: 'Nexstar Docs',
      favicon: '/favicon.ico',
      plugins: [nextra()],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/databk/starlight-theme-nextra' },
      ],
    }),
    mdx(),
  ],
})
