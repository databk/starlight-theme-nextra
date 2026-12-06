import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import mdx from '@astrojs/mdx'
import nextra from 'starlight-theme-nextra'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  integrations: [
    starlight({
      title: 'Aextra Docs',
      plugins: [nextra()],
      customCss: [
        'starlight-theme-nextra/styles/tailwind.css',
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/yu/starlight-theme-nextra' },
      ],
    }),
    mdx(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
