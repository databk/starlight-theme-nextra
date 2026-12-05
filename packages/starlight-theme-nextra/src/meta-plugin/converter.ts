import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, dirname, resolve, sep } from 'node:path'
import type { StarlightSidebarItem } from '@astrojs/starlight/types'

type NextraMetaValue =
  | string
  | { title?: string; href?: string; type?: 'page' | 'doc' | 'menu' | 'separator'; display?: 'normal' | 'hidden' | 'children'; theme?: Record<string, unknown>; items?: Record<string, NextraMetaValue> }

type NextraMetaRecord = Record<string, NextraMetaValue>

interface DirEntry {
  name: string
  isDirectory: boolean
  isMdxFile: boolean
  fullPath: string
  relativePath: string
}

export function resolveMetaFiles(
  contentDir: string,
  defaultMenuCollapseLevel: number,
): StarlightSidebarItem[] {
  const projectRoot = findProjectRoot()
  const fullContentDir = resolve(projectRoot, contentDir)

  if (!existsSync(fullContentDir)) {
    return []
  }

  const globalMeta = loadGlobalMeta(fullContentDir)
  const entries = scanDirectory(fullContentDir, '')

  return buildSidebar(entries, globalMeta, fullContentDir, defaultMenuCollapseLevel)
}

function findProjectRoot(): string {
  let current = process.cwd()
  for (let i = 0; i < 10; i++) {
    if (existsSync(join(current, 'package.json')) || existsSync(join(current, 'astro.config.mjs'))) {
      return current
    }
    const parent = dirname(current)
    if (parent === current) break
    current = parent
  }
  return process.cwd()
}

function loadGlobalMeta(contentDir: string): NextraMetaRecord {
  const globalMetaPaths = [
    join(contentDir, '_meta.global.ts'),
    join(contentDir, '_meta.global.js'),
    join(contentDir, '_meta.global.json'),
  ]

  for (const metaPath of globalMetaPaths) {
    if (existsSync(metaPath)) {
      try {
        return parseMetaFile(metaPath)
      } catch {
        continue
      }
    }
  }
  return {}
}

function loadLocalMeta(dirPath: string): NextraMetaRecord {
  const localMetaPaths = [
    join(dirPath, '_meta.ts'),
    join(dirPath, '_meta.js'),
    join(dirPath, '_meta.json'),
  ]

  for (const metaPath of localMetaPaths) {
    if (existsSync(metaPath)) {
      try {
        return parseMetaFile(metaPath)
      } catch {
        continue
      }
    }
  }
  return {}
}

function parseMetaFile(metaPath: string): NextraMetaRecord {
  const content = readFileSync(metaPath, 'utf-8')

  if (metaPath.endsWith('.json')) {
    return JSON.parse(content)
  }

  const defaultExportMatch = content.match(/export\s+default\s+({[\s\S]*})/)
  if (defaultExportMatch) {
    try {
      return eval(`(${defaultExportMatch[1]})`)
    } catch {
      return {}
    }
  }

  return {}
}

function scanDirectory(baseDir: string, relativePath: string): DirEntry[] {
  const fullDir = join(baseDir, relativePath)
  if (!existsSync(fullDir)) return []

  const items = readdirSync(fullDir)
  const entries: DirEntry[] = []

  for (const item of items) {
    const itemPath = join(fullDir, item)
    const stat = statSync(itemPath)
    const itemRelativePath = relativePath ? join(relativePath, item) : item

    if (stat.isDirectory()) {
      entries.push({
        name: item,
        isDirectory: true,
        isMdxFile: false,
        fullPath: itemPath,
        relativePath: itemRelativePath,
      })
    } else if (/\.(mdx?|md)$/.test(item)) {
      const baseName = item.replace(/\.(mdx?|md)$/, '')
      entries.push({
        name: baseName,
        isDirectory: false,
        isMdxFile: true,
        fullPath: itemPath,
        relativePath: itemRelativePath.replace(/\.(mdx?|md)$/, ''),
      })
    }
  }

  return entries
}

function buildSidebar(
  entries: DirEntry[],
  globalMeta: NextraMetaRecord,
  contentDir: string,
  defaultMenuCollapseLevel: number,
): StarlightSidebarItem[] {
  const sidebar: StarlightSidebarItem[] = []

  const sortedEntries = sortEntries(entries, globalMeta)

  for (const entry of sortedEntries) {
    const metaValue = globalMeta[entry.name]

    if (metaValue && typeof metaValue === 'object' && metaValue.display === 'hidden') {
      continue
    }

    if (metaValue && typeof metaValue === 'object' && metaValue.type === 'separator') {
      sidebar.push({
        type: 'group',
        label: typeof metaValue.title === 'string' ? metaValue.title : '',
        collapsed: true,
        items: [],
      })
      continue
    }

    if (entry.isDirectory) {
      const subEntries = scanDirectory(contentDir, entry.relativePath)
      const localMeta = loadLocalMeta(entry.fullPath)
      const mergedMeta = { ...globalMeta[entry.name + '/*'], ...localMeta }

      const subItems = buildSidebar(subEntries, mergedMeta, contentDir, defaultMenuCollapseLevel)

      if (subItems.length > 0) {
        const label =
          (metaValue && typeof metaValue === 'object' && typeof metaValue.title === 'string')
            ? metaValue.title
            : titleFromFilename(entry.name)

        const collapsed =
          (metaValue && typeof metaValue === 'object' && metaValue.theme && 'collapsed' in metaValue.theme)
            ? metaValue.theme.collapsed as boolean
            : false

        sidebar.push({
          type: 'group',
          label,
          collapsed,
          items: subItems,
        })
      }
    } else if (entry.isMdxFile) {
      if (entry.name === 'index' && !relativePathHasParent(entry.relativePath)) {
        continue
      }

      const label =
        (metaValue && typeof metaValue === 'string')
          ? metaValue
          : (metaValue && typeof metaValue === 'object' && typeof metaValue.title === 'string')
            ? metaValue.title
            : titleFromFilename(entry.name)

      const slug = entry.relativePath.replace(/\\/g, '/').replace(/^\//, '')

      if (metaValue && typeof metaValue === 'object' && metaValue.href) {
        sidebar.push({
          type: 'link',
          label,
          link: metaValue.href,
        })
      } else {
        sidebar.push({
          type: 'link',
          label,
          slug,
        })
      }
    }
  }

  return sidebar
}

function sortEntries(entries: DirEntry[], meta: NextraMetaRecord): DirEntry[] {
  const metaKeys = Object.keys(meta).filter(k => k !== '*')
  const hasIndexKey = metaKeys.includes('index')

  return entries.sort((a, b) => {
    if (!hasIndexKey) {
      if (b.name === 'index') return 1
      if (a.name === 'index') return -1
    }

    const indexA = metaKeys.indexOf(a.name)
    const indexB = metaKeys.indexOf(b.name)

    if (indexA === -1 && indexB === -1) return a.name < b.name ? -1 : 1
    if (indexA === -1) return 1
    if (indexB === -1) return -1
    return indexA - indexB
  })
}

function titleFromFilename(name: string): string {
  return name
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function relativePathHasParent(relativePath: string): boolean {
  return relativePath.includes(sep) || relativePath.includes('/')
}

export { convertMetaToSidebar }