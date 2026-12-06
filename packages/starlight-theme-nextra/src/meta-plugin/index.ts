import type { StarlightPlugin } from '@astrojs/starlight/types'
import { resolveMetaFiles } from './converter'

export interface NextraPluginOptions {
  contentDir?: string
  defaultMenuCollapseLevel?: number
}

export function nextraPlugin(options: NextraPluginOptions = {}): StarlightPlugin {
  const contentDir = options.contentDir ?? 'src/content/docs'
  const defaultMenuCollapseLevel = options.defaultMenuCollapseLevel ?? 2

  return {
    name: 'starlight-theme-nextra',
    hooks: {
      'config:setup'({ config, updateConfig, logger }) {
        logger.info('Loading Nextra _meta files...')

        try {
          const { sidebar: metaSidebar, hasMeta, layoutMap } = resolveMetaFiles(contentDir, defaultMenuCollapseLevel)

          if (hasMeta && metaSidebar.length > 0) {
            logger.info(`Loaded ${metaSidebar.length} sidebar entries from _meta files`)
            updateConfig({
              sidebar: metaSidebar.map(item => item.items ? { ...item, items: item.items ?? [] } : item) as any,
            })
          } else {
            logger.info('No _meta files found, using default Starlight sidebar')
          }

          if (Object.keys(layoutMap).length > 0) {
            logger.info(`Found ${Object.keys(layoutMap).length} pages with theme.layout overrides`)
          }
        } catch (err) {
          logger.warn(`Failed to load _meta files: ${JSON.stringify(err, null, 2)}`)
        }

        const existingCustomCss = config.customCss ?? []
        updateConfig({
          customCss: [
            'starlight-theme-nextra/styles/tailwind.css',
            'starlight-theme-nextra/styles/theme.css',
            'starlight-theme-nextra/styles/markdown.css',
            'starlight-theme-nextra/styles/components.css',
            ...existingCustomCss,
          ],
          ...(config.expressiveCode === false
            ? {}
            : {
                expressiveCode: {
                  ...((config.expressiveCode as Record<string, any>) ?? {}),
                  styleOverrides: {
                    borderRadius: '0.5rem',
                    codeLineHeight: '1.7',
                    codeFontSize: 'var(--sl-text-code)',
                    ...((config.expressiveCode as Record<string, any>)?.styleOverrides ?? {}),
                  },
                },
              }),
          components: {
            PageFrame: 'starlight-theme-nextra/components/PageFrame.astro',
            TwoColumnContent: 'starlight-theme-nextra/components/TwoColumnContent.astro',
            Header: 'starlight-theme-nextra/components/Header.astro',
            Sidebar: 'starlight-theme-nextra/components/Sidebar.astro',
            TableOfContents: 'starlight-theme-nextra/components/TableOfContents.astro',
            Footer: 'starlight-theme-nextra/components/Footer.astro',
            Banner: 'starlight-theme-nextra/components/Banner.astro',
            PageTitle: 'starlight-theme-nextra/components/PageTitle.astro',
            MarkdownContent: 'starlight-theme-nextra/components/MarkdownContent.astro',
            Hero: 'starlight-theme-nextra/components/Hero.astro',
            ThemeSelect: 'starlight-theme-nextra/components/ThemeSelect.astro',
            LanguageSelect: 'starlight-theme-nextra/components/LanguageSelect.astro',
            Pagination: 'starlight-theme-nextra/components/Pagination.astro',
            SocialIcons: 'starlight-theme-nextra/components/SocialIcons.astro',
            Search: 'starlight-theme-nextra/components/Search.astro',
            ...config.components,
          },
        })
      },
    },
  }
}

export default nextraPlugin
