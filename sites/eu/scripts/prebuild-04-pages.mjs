import fs from 'fs'
import { basename, dirname } from 'path'
import { glob } from 'glob'
import matter from 'gray-matter'
import { capitalize, orderBy } from '../../../packages/utils/src/index.mjs'
import { header } from './prebuild-01-designs.mjs'

function mdxProsePage(urlPath) {
  if (urlPath.slice(0, 5) === '/docs') return true
  if (urlPath.slice(0, 8) === '/designs') return true

  return false
}

/*
 * Ensure key can be used in an import statement
 */
const toImportKey = (key) =>
  key
    .split('-')
    .join('')
    .split(' ')
    .join('')
    .split('(')
    .join('')
    .split(')')
    .join('')
    .split(':')
    .join('__')

const parseMdxOnDisk = async () => {
  // Note that we do not want the post pages
  const mdx = (await glob('./pages/**/[^_]*.mdx'))
    .filter(page => {
      const chunks = page.split('/')
      return (chunks.length > 3 && ['blog','showcase','newsletter'].includes(chunks[1]))
        ? false
        : true
    })
  const all = { pages: {}, routes: {}, frontmatter: {}, jargon: {}, terminology: {} }
  let i = 0
  for (const file of mdx) {
    // Extract content
    const content = await fs.readFileSync(file, 'utf-8')
    // Extract fontmatter
    const data = matter(content)
    // Store routing data
    i++
    const filePath = `${dirname(file)}/${basename(file)}`
    const urlPath =
      filePath.slice(-10) === '/index.mdx' ? filePath.slice(5, -10) : filePath.slice(5, -4)
    const Component = toImportKey(
      urlPath
        .split('/')
        .map((chunk) => capitalize(chunk))
        .join('')
    )
    // We add the date so we can sort by date
    all.frontmatter[urlPath] = data.data
    if (typeof all.frontmatter[urlPath].order === 'undefined') all.frontmatter[urlPath].order = all.frontmatter[urlPath].title
    else all.frontmatter[urlPath].order += all.frontmatter[urlPath].title
    all.pages[Component] = file
    all.routes[urlPath] = `<Route path="${urlPath}" element={(<${Component} />)} />`
    // Check for jargon entries
    if (data.data.jargon) all.jargon[file] = { filePath, urlPath, frontmatter: data.data }
    // Check for terminology entries
    if (data.data.terminology) all.terminology[file] = { filePath, urlPath, frontmatter: data.data }
  }

  return all
}

/*
 * Write post type sitetree and frontmatter
 */
function writeMdxFrontmatter(frontmatter) {
  const tree = {}
  for (const [path, data] of Object.entries(frontmatter)) {
    tree[path] = data.menuTitle || data.title
  }
  const content = [header, `export const mdxTree = ${JSON.stringify(tree)}`, '']
  fs.promises.writeFile(`./prebuild/sitetree-mdx.mjs`, content.join('\n'))
  fs.promises.writeFile(`./prebuild/frontmatter-mdx.json`, JSON.stringify(frontmatter, null, 2))
  // Also write umbrella frontmatter file
  fs.promises.writeFile(
    `./prebuild/frontmatter.mjs`,
    [
      header,
      `import designs from './frontmatter-designs.json' with { type: "json" }`,
      `import mdx from './frontmatter-mdx.json' with { type: "json" }`,
      `import blog from './frontmatter-blog.json' with { type: "json" }`,
      `import newsletter from './frontmatter-newsletter.json' with { type: "json" }`,
      `import showcase from './frontmatter-showcase.json' with { type: "json" }`,
      `import { frontmatter as jsx } from '../lib/frontmatter-jsx.mjs'`,
      `for (const key in jsx) jsx[key].order = jsx[key].title`,
      `export const frontmatter = { ...designs, ...mdx, ...blog, ...newsletter, ...showcase, ...jsx }`
    ].join("\n")
  )
}

/*
 * Helper method to generate the imports umbrella file for jargon/terminology
 */
const ensureKeywordImports = async (type, entries) => {
  const data = []
  const imports = []
  const lut = []
  for (const [file, entry] of Object.entries(entries)) {
    const key = entry.urlPath.split('/').pop()
    const ikey = key.split('-').join('_')
    data.push(
      `  "${key.split('-').join(' ').toLowerCase()}": { ` +
        `title: "${entry.frontmatter.title}", ` +
        `aliases: ${entry.frontmatter.aliases ? JSON.stringify(entry.frontmatter.aliases) : '[]'}, ` +
        `url: "${entry.urlPath}", ` +
        `key: "${ikey}" }`
    )
    imports.push(`import ${ikey} from "${file}"`)
    lut.push(`  "${ikey}": ${ikey},`)
  }

  fs.writeFileSync(
    `./prebuild/${type}.mjs`,
    header + '\n' + `export const ${type} = {` + '\n' + data.join(',\n') + '\n}\n'
  )
  fs.writeFileSync(
    `./prebuild/${capitalize(type)}.jsx`,
    header +
      '\n' +
      imports.join('\n') +
      `

const jargonLut = {
${lut.join('\n')}
}

const Null = () => null

export const Jargon = ({ term }) => {
  const Component = jargonLut[term.toLowerCase()] || Null

  return <Component />
}
`
  )
}

const writeTags = (frontmatter) => {
  const tags = {}
  for (const [slug, data] of Object.entries(frontmatter)) {
    if (data.tags && Array.isArray(data.tags)) {
      for (const Tag of data.tags) {
        const tag = Tag.toLowerCase().replaceAll(' ', '-')
        if (typeof tags[tag] === 'undefined') tags[tag] = {}
        tags[tag][slug] = data.title
      }
    }
  }

  fs.writeFileSync(
    `./prebuild/tags.mjs`,
    header + '\n' + `export const tags = ${JSON.stringify(tags)}`
  )
}

async function prebuild() {
  // Load data
  const { pages, routes, frontmatter, jargon, terminology } = await parseMdxOnDisk()

  // Write routing data to disk
  fs.writeFileSync(`./prebuild/mdx-routes.json`, JSON.stringify({ pages, routes }, null, 2))

  // Write frontmatter to disk
  writeMdxFrontmatter(frontmatter)

  // Write tags to disk
  writeTags(frontmatter)

  // Write jargon & terminology to disk
  await ensureKeywordImports('jargon', jargon)
  await ensureKeywordImports('terminology', terminology)
}

prebuild()
