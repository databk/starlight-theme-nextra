import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, dirname, resolve, sep } from 'node:path'

type NextraMetaValue =
  | string
  | {
      title?: string
      href?: string
      type?: 'page' | 'doc' | 'menu' | 'separator'
      display?: 'normal' | 'hidden' | 'children'
      theme?: Record<string, unknown>
      items?: Record<string, NextraMetaValue>
    }

type NextraMetaRecord = Record<string, NextraMetaValue>

interface DirEntry {
  name: string
  isDirectory: boolean
  isMdxFile: boolean
  fullPath: string
  relativePath: string
}

interface SidebarItem {

  label: string
  collapsed?: boolean
  items?: SidebarItem[]
  link?: string
  slug?: string
}

interface ResolveResult {
  sidebar: SidebarItem[]
  hasMeta: boolean
  layoutMap: Record<string, string>
}

function ensureItems(item: SidebarItem): SidebarItem {
  if (item.items && item.items.length === 0) {
    return item
  }
  return item
}

export function resolveMetaFiles(
  contentDir: string,
  defaultMenuCollapseLevel: number,
): ResolveResult {
  const projectRoot = findProjectRoot()
  const fullContentDir = resolve(projectRoot, contentDir)

  if (!existsSync(fullContentDir)) {
    return { sidebar: [], hasMeta: false, layoutMap: {} }
  }

  const globalMeta = loadGlobalMeta(fullContentDir)
  const rootLocalMeta = loadLocalMeta(fullContentDir)
  const mergedRootMeta = { ...globalMeta, ...rootLocalMeta }
  const hasMeta = Object.keys(mergedRootMeta).length > 0

  const entries = scanDirectory(fullContentDir, '')

  const sidebar = buildSidebar(entries, mergedRootMeta, fullContentDir, defaultMenuCollapseLevel)
  const layoutMap = collectLayoutMappings(entries, mergedRootMeta, fullContentDir)

  return { sidebar, hasMeta, layoutMap }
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

  // Match: export default { ... }
  const directExportMatch = content.match(/export\s+default\s+({[\s\S]*?})\s*(?:;|$)/)
  if (directExportMatch) {
    try {
      return eval(`(${directExportMatch[1]})`)
    } catch {
      // fall through
    }
  }

  // Match: const meta = { ... }; export default meta
  const constExportMatch = content.match(
    /(?:const|let|var)\s+(\w+)\s*=\s*({[\s\S]*?})\s*(?:;|$)[\s\S]*?export\s+default\s+\1/
  )
  if (constExportMatch) {
    try {
      return eval(`(${constExportMatch[2]})`)
    } catch {
      // fall through
    }
  }

  // Match: export { ... } or other patterns - try to extract any object literal
  const anyObjectMatch = content.match(/=\s*({[\s\S]*?})\s*(?:;|$)/)
  if (anyObjectMatch) {
    try {
      return eval(`(${anyObjectMatch[1]})`)
    } catch {
      // fall through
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
  meta: NextraMetaRecord,
  contentDir: string,
  defaultMenuCollapseLevel: number,
  dirPrefix: string = '',
): SidebarItem[] {
  const sidebar: SidebarItem[] = []
  const metaKeys = Object.keys(meta).filter(k => k !== '*')
  const wildcardMeta =
    meta['*'] && typeof meta['*'] === 'object' ? (meta['*'] as NextraMetaRecord) : {}

  const processedNames = new Set<string>()

  // First pass: process meta keys in order (includes metadata-only entries)
  for (const metaKey of metaKeys) {
    const metaValue = meta[metaKey]

    if (metaValue && typeof metaValue === 'object' && metaValue.display === 'hidden') {
      processedNames.add(metaKey)
      continue
    }

    if (metaValue && typeof metaValue === 'object' && metaValue.type === 'separator') {
      sidebar.push({
        label: typeof metaValue.title === 'string' ? metaValue.title : '',
        collapsed: true,
        items: [],
      })
      processedNames.add(metaKey)
      continue
    }

    // Check if this meta key corresponds to a filesystem entry
    const matchingEntry = entries.find(e => e.name === metaKey)
    if (matchingEntry) {
      processedNames.add(metaKey)
      // Will be processed in second pass
      continue
    }

    // Metadata-only entry (e.g., external link, separator with no matching file)
    if (metaValue && typeof metaValue === 'object' && metaValue.href) {
      sidebar.push({
        label: typeof metaValue.title === 'string' ? metaValue.title : titleFromFilename(metaKey),
        link: metaValue.href,
      })
      processedNames.add(metaKey)
      continue
    }

    // Menu type - create a sidebar group with items from the menu definition
    if (metaValue && typeof metaValue === 'object' && metaValue.type === 'menu') {
      const menuItems = metaValue.items ?? {}
      const subItems: SidebarItem[] = []

      for (const [itemKey, itemValue] of Object.entries(menuItems)) {
        if (typeof itemValue === 'string') {
          subItems.push({
            label: itemValue,
            slug: computeSlug(dirPrefix + itemKey),
          })
        } else if (itemValue && typeof itemValue === 'object') {
          if (itemValue.href) {
            subItems.push({
              label: typeof itemValue.title === 'string' ? itemValue.title : titleFromFilename(itemKey),
              link: itemValue.href,
            })
          } else {
            subItems.push({
              label: typeof itemValue.title === 'string' ? itemValue.title : titleFromFilename(itemKey),
              slug: computeSlug(dirPrefix + itemKey),
            })
          }
        }
      }

      if (subItems.length > 0) {
        sidebar.push({
          label: typeof metaValue.title === 'string' ? metaValue.title : titleFromFilename(metaKey),
          collapsed: false,
          items: subItems,
        })
      }

      processedNames.add(metaKey)
      continue
    }
  }

  // Second pass: process filesystem entries sorted by meta order
  const sortedEntries = sortEntries(entries, meta)

  for (const entry of sortedEntries) {
    if (processedNames.has(entry.name)) {
      // Already processed via meta key in first pass - find and add it
      const metaValue = meta[entry.name]

      if (metaValue && typeof metaValue === 'object' && metaValue.display === 'hidden') {
        continue
      }

      if (entry.isDirectory) {
        const subEntries = scanDirectory(contentDir, entry.relativePath)
        const localMeta = loadLocalMeta(entry.fullPath)
        const dirWildcardMeta =
          localMeta['*'] && typeof localMeta['*'] === 'object'
            ? (localMeta['*'] as NextraMetaRecord)
            : {}
        const mergedLocalMeta = { ...dirWildcardMeta, ...localMeta }

        const subItems = buildSidebar(subEntries, mergedLocalMeta, contentDir, defaultMenuCollapseLevel, entry.relativePath + '/')

        if (subItems.length > 0) {
          const label =
            metaValue && typeof metaValue === 'object' && typeof metaValue.title === 'string'
              ? metaValue.title
              : titleFromFilename(entry.name)

          const collapsed =
            metaValue &&
            typeof metaValue === 'object' &&
            metaValue.theme &&
            'collapsed' in metaValue.theme
              ? (metaValue.theme.collapsed as boolean)
              : false

          sidebar.push({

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
          metaValue && typeof metaValue === 'string'
            ? metaValue
            : metaValue && typeof metaValue === 'object' && typeof metaValue.title === 'string'
              ? metaValue.title
              : titleFromFilename(entry.name)

        const slug = computeSlug(entry.relativePath)

        if (metaValue && typeof metaValue === 'object' && metaValue.href) {
          sidebar.push({
            label,
            link: metaValue.href,
          })
        } else {
          sidebar.push({
            label,
            slug,
          })
        }
      }
      continue
    }

    // Entry not in meta - process with wildcard defaults
    if (entry.isDirectory) {
      const subEntries = scanDirectory(contentDir, entry.relativePath)
      const localMeta = loadLocalMeta(entry.fullPath)
      const dirWildcardMeta =
        localMeta['*'] && typeof localMeta['*'] === 'object'
          ? (localMeta['*'] as NextraMetaRecord)
          : {}
      const mergedLocalMeta = { ...dirWildcardMeta, ...localMeta }

      const subItems = buildSidebar(subEntries, mergedLocalMeta, contentDir, defaultMenuCollapseLevel, entry.relativePath + '/')

      if (subItems.length > 0) {
        sidebar.push({

          label: titleFromFilename(entry.name),
          items: subItems,
        })
      }
    } else if (entry.isMdxFile) {
      if (entry.name === 'index' && !relativePathHasParent(entry.relativePath)) {
        continue
      }

      sidebar.push({
        label: titleFromFilename(entry.name),
        slug: computeSlug(entry.relativePath),
      })
    }
  }

  return sidebar
}

function computeSlug(relativePath: string): string {
  // Convert Windows path separators to forward slashes
  let slug = relativePath.replace(/\\/g, '/').replace(/^\//, '')
  // Starlight uses the directory name as the ID for index files
  // e.g., "guide/index" -> "guide"
  slug = slug.replace(/\/index$/, '')
  return slug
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

function collectLayoutMappings(
  entries: DirEntry[],
  meta: NextraMetaRecord,
  contentDir: string,
): Record<string, string> {
  const layoutMap: Record<string, string> = {}

  for (const entry of entries) {
    const metaValue = meta[entry.name]

    if (metaValue && typeof metaValue === 'object' && metaValue.theme) {
      const theme = metaValue.theme as Record<string, unknown>
      if (theme.layout === 'full') {
        const slug = computeSlug(entry.relativePath)
        layoutMap[slug] = 'splash'
      }
    }

    if (entry.isDirectory) {
      const subEntries = scanDirectory(contentDir, entry.relativePath)
      const localMeta = loadLocalMeta(entry.fullPath)
      const subLayoutMap = collectLayoutMappings(subEntries, localMeta, contentDir)
      Object.assign(layoutMap, subLayoutMap)
    }
  }

  return layoutMap
}
