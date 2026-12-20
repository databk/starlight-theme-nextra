import type { StarlightPlugin } from '@astrojs/starlight/types'
import { resolveMetaFiles } from './converter'
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers'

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
                  themes: ((config.expressiveCode as Record<string, any>)?.themes) ?? ['github-light', 'github-dark'],
                  plugins: [
                    pluginLineNumbers(),
                    ...(((config.expressiveCode as Record<string, any>)?.plugins) ?? []),
                  ],
                  styleOverrides: {
                    borderRadius: '0.375rem',
                    borderWidth: '1px',
                    borderColor: ['#404040', '#d1d5db'],
                    codeFontSize: '0.9em',
                    codeLineHeight: '1.7',
                    codePaddingBlock: '1rem',
                    codePaddingInline: '1rem',
                    codeBackground: ['#000000', '#ffffff'],
                    codeFontFamily: 'var(--__sl-font-mono)',
                    gutterForeground: ['#9ca3af', '#4b5563'],
                    gutterHighlightForeground: ['#9ca3af', '#4b5563'],
                    gutterBorderWidth: '0px',
                    frames: {
                      editorActiveTabBackground: ['#171717', '#f3f4f6'],
                      editorActiveTabForeground: ['#e5e7eb', '#374151'],
                      editorActiveTabBorderColor: 'transparent',
                      editorTabBarBackground: ['#171717', '#f3f4f6'],
                      editorTabBarBorderColor: ['#404040', '#d1d5db'],
                      editorTabBarBorderBottomColor: ['#404040', '#d1d5db'],
                      editorBackground: ['#000000', '#ffffff'],
                      terminalBackground: ['#000000', '#ffffff'],
                      terminalTitlebarBackground: ['#171717', '#f3f4f6'],
                      terminalTitlebarForeground: ['#e5e7eb', '#374151'],
                      terminalTitlebarBorderBottomColor: ['#404040', '#d1d5db'],
                      terminalTitlebarDotsForeground: ['#e5e7eb', '#374151'],
                      terminalTitlebarDotsOpacity: '0.15',
                      frameBoxShadowCssValue: 'none',
                      inlineButtonForeground: ['#e5e7eb', '#374151'],
                      inlineButtonBorder: ['#e5e7eb', '#374151'],
                      inlineButtonBorderOpacity: '0.4',
                      inlineButtonBackgroundIdleOpacity: '0',
                      inlineButtonBackgroundHoverOrFocusOpacity: '0.2',
                      inlineButtonBackgroundActiveOpacity: '0.3',
                    },
                    textMarkers: {
                      markBackground: ['rgba(0, 140, 255, 0.2)', 'rgba(0, 102, 204, 0.1)'],
                      markBorderColor: ['rgba(0, 140, 255, 0.4)', 'rgba(0, 102, 204, 0.2)'],
                      lineMarkerAccentWidth: '2px',
                      insBackground: ['rgba(0, 140, 255, 0.2)', 'rgba(0, 102, 204, 0.1)'],
                      insBorderColor: ['rgba(0, 140, 255, 0.4)', 'rgba(0, 102, 204, 0.2)'],
                      delBackground: ['rgba(0, 140, 255, 0.2)', 'rgba(0, 102, 204, 0.1)'],
                      delBorderColor: ['rgba(0, 140, 255, 0.4)', 'rgba(0, 102, 204, 0.2)'],
                      inlineMarkerBorderWidth: '2px',
                      inlineMarkerBorderRadius: '0.125rem',
                      inlineMarkerPadding: '0.15rem',
                    },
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
