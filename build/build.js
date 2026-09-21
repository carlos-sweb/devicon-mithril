import { readdir, readFile } from 'fs/promises'
import { join, basename } from 'path'
import { existsSync, mkdirSync } from 'fs'

const ICONS_DIR   = join(import.meta.dir, '../node_modules/devicon/icons')
const OUT_DIR     = join(import.meta.dir, '../icons')
const OUT_LYNX_DIR = join(import.meta.dir, '../icons-lynx')

// Ensure output directories exist
if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true })
if (!existsSync(OUT_LYNX_DIR)) mkdirSync(OUT_LYNX_DIR, { recursive: true })

/**
 * Convert a devicon filename (e.g. "javascript-original-wordmark") to a
 * PascalCase component name with "Dev" prefix.
 *
 * Examples:
 *   javascript-original          → DevJavascriptOriginal
 *   javascript-original-wordmark → DevJavascriptOriginalWordmark
 *   adonisjs-plain-wordmark      → DevAdonisjsPlainWordmark
 */
function toComponentName(slug) {
  const parts = slug.split('-')
  const pascal = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('')
  return `Dev${pascal}`
}

/**
 * Extract the inner content of an <svg> tag and also read its viewBox
 * (since vitess-original-wordmark uses 256x256).
 */
function parseSvg(svgContent) {
  const viewBoxMatch = svgContent.match(/viewBox="([^"]*)"/)
  const viewBox = viewBoxMatch ? viewBoxMatch[1] : '0 0 128 128'

  const inner = svgContent
    .replace(/^[\s\S]*?<svg[^>]*>/i, '')
    .replace(/<\/svg>\s*$/i, '')
    .trim()

  return { inner, viewBox }
}

// Collect all SVGs: walk each icon subfolder
const iconDirs = await readdir(ICONS_DIR)
const svgFiles = []

for (const dir of iconDirs) {
  const dirPath = join(ICONS_DIR, dir)
  let files
  try {
    files = await readdir(dirPath)
  } catch {
    continue
  }
  for (const file of files) {
    if (file.endsWith('.svg')) {
      svgFiles.push({ file, path: join(dirPath, file) })
    }
  }
}

// Sort alphabetically by filename
svgFiles.sort((a, b) => a.file.localeCompare(b.file))

const exportLines = []
const generatedNames = []

for (const { file, path } of svgFiles) {
  const slug          = basename(file, '.svg')       // e.g. "javascript-original"
  const componentName = toComponentName(slug)        // e.g. "DevJavascriptOriginal"

  const svgRaw = await readFile(path, 'utf8')
  const { inner, viewBox } = parseSvg(svgRaw)

  const svgSafe = inner
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${')

  // Use dynamic viewBox only when it differs from default
  const attrsExpr = viewBox === '0 0 128 128'
    ? `{ ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}) }`
    : `{ ..._attrs(vnode.attrs?.size), viewBox: '${viewBox}', ...(vnode.attrs || {}) }`

  // mithril-lynx: merge SVG markup into `content` (no m.trust children)
  const lynxAttrsExpr = viewBox === '0 0 128 128'
    ? `{ ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: \`${svgSafe}\` }`
    : `{ ..._attrs(vnode.attrs?.size), viewBox: '${viewBox}', ...(vnode.attrs || {}), content: \`${svgSafe}\` }`

  const componentCode = `import _attrs from '../default_attrs.js'
import m from 'mithril'

/** Mithril component for the devicon "${slug}" icon. */
const ${componentName} = {
  view: (vnode) => m(
    'svg',
    ${attrsExpr},
    m.trust(\`${svgSafe}\`)
  )
}

export default ${componentName}
`

  const lynxComponentCode = `import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "${slug}" icon. */
const ${componentName} = {
  view: (vnode) => m(
    'svg',
    ${lynxAttrsExpr}
  )
}

export default ${componentName}
`

  const dtsCode = `declare const ${componentName}: { view: (vnode: import('mithril').Vnode<{ size?: number; [key: string]: any }>) => any }
export default ${componentName}
`

  await Bun.write(join(OUT_DIR, `${componentName}.js`), componentCode)
  await Bun.write(join(OUT_DIR, `${componentName}.d.ts`), dtsCode)
  await Bun.write(join(OUT_LYNX_DIR, `${componentName}.js`), lynxComponentCode)
  await Bun.write(join(OUT_LYNX_DIR, `${componentName}.d.ts`), dtsCode)

  exportLines.push(`export { default as ${componentName} } from './icons/${componentName}.js'`)
  generatedNames.push({ slug, componentName })
}

// Generate index.js
await Bun.write(join(import.meta.dir, '../index.js'), exportLines.join('\n') + '\n')

// Generate index.d.ts
const dtsExports = generatedNames.map(({ componentName }) =>
  `export declare const ${componentName}: { view: (vnode: import('mithril').Vnode<{ size?: number; [key: string]: any }>) => any }`
).join('\n')

await Bun.write(join(import.meta.dir, '../index.d.ts'), `import type { Vnode } from 'mithril'\n\n${dtsExports}\n`)

console.log(`✓ Generated ${generatedNames.length} icon components (+ .d.ts) in icons/`)
console.log(`✓ Generated ${generatedNames.length} icon components (+ .d.ts) in icons-lynx/`)
console.log(`✓ Written index.js and index.d.ts`)
