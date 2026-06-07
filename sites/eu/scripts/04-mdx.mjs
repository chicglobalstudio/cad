import fs from 'fs'
import { basename, dirname } from 'path'
import { glob } from 'glob'
import matter from 'gray-matter'
import { capitalize, orderBy } from '../../../packages/utils/src/index.mjs'
import { header } from './01-designs.mjs'
import { i18n } from '@freesewing/collection'

/*
 * Ensure key can be used in an import statement
 */
const toImportKey = (key) =>
  key.split('-').join('').split(' ').join('').split('(').join('').split(')').join('')

const parseMdxOnDisk = async () => {
  const mdx = await glob('./mdx/**/*.mdx')
  const routing = { pages: {}, routes: {}, frontmatter: {} }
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
      filePath.slice(-10) === '/index.mdx' ? filePath.slice(3, -10) : filePath.slice(3, -4)
    const Component = toImportKey(
      urlPath
        .split('/')
        .map((chunk) => capitalize(chunk))
        .join('')
    )
    // We add the date so we can sort by date
    routing.frontmatter[urlPath] = data.data
    routing.pages[Component] = file
    routing.routes[urlPath] = `<Route path="${urlPath}" element={(
      <PageWrapper title={\`${data.data.title}\`}>
        <MdxWrapper>
          <${Component} />
        </MdxWrapper>
      </PageWrapper>
    )} />`
  }

  return routing
}

/*
 * Write post type sitetree and frontmatter
 */
function writeMdxFrontmatter(frontmatter) {
  const tree = {}
  for (const [path, data] of Object.entries(frontmatter)) {
    tree[path] = data.title
  }
  const content = [header, `export const mdxTree = ${JSON.stringify(tree)}`, '']
  fs.promises.writeFile(`./prebuild/sitetree-mdx.mjs`, content.join('\n'))
  fs.promises.writeFile(`./prebuild/frontmatter-mdx.json`, JSON.stringify(frontmatter))
}

/*
 * Write post routing data
 */
function writePostsRouting(type, routing) {}

/*
 * Helper method to generate the jargon imports umbrella file
 */
const ensureJargonImports = async () => {
  const data = []
  const imports = []
  const pages = await glob('./mdx/docs/sewing/*/index.mdx')

  for (const page of pages) {
    try {
      const file = `./${page}`
      const md = await fs.readFileSync(file, 'utf-8')
      const fm = matter(md)
      const key = fm.data.title
      const ikey = toImportKey(key)
      imports.push(`import ${ikey}, { frontMatter as ${ikey}Fm } from '${page}'`)
      data.push(
        `  "${fm.data?.term ? fm.data.term.toLowerCase() : key.toLowerCase()}": {` +
          `title: "${fm.data?.title ? fm.data.title : key.toUpperCase()}", ` +
          `aliases: ${fm.data?.aliases ? JSON.stringify(fm.data.aliases) : '[]'}, ` +
          `content: ${ikey} }`
      )
    } catch (err) {
      console.log(`Error in page: ${page}`, err)
    }
  }

  fs.writeFileSync(
    './prebuild/jargon.mjs',
    header +
      '\n' +
      imports.join('\n') +
      '\n\n' +
      'export const jargon = {' +
      '\n' +
      data.join(',\n') +
      '\n}\n'
  )
}

/*
 * Helper method to generate the terminology imports umbrella file
 */
const ensureTerminologyImports = async () => {
  const data = []
  const pages = (await glob('./mdx/designs/*.mdx')).filter(
    (path) => path !== 'mdx/designs/index.mdx'
  )
  for (const page of pages) {
    const file = `./${page}`
    const md = await fs.readFileSync(file, 'utf-8')
    const fm = matter(md)
    const key = page.split('/').pop().slice(0, -4)
    data.push(
      `  "${key.split('-').join(' ').toLowerCase()}": { ` +
        `title: "${i18n[key].en.t}", ` +
        `aliases: ${fm.data.aliases ? JSON.stringify(fm.data.aliases) : '[]'}, ` +
        `url: "/designs/${key}/" }`
    )
  }

  fs.writeFileSync(
    './prebuild/terminology.mjs',
    header + '\n' + 'export const terminology = {' + '\n' + data.join(',\n') + '\n}\n'
  )
}

async function prebuild() {
  // Load data
  const { pages, routes, frontmatter } = await parseMdxOnDisk()

  // Write to disk
  fs.writeFileSync(`./prebuild/mdx-routes.json`, JSON.stringify({ pages, routes }, null, 2))
  writeMdxFrontmatter(frontmatter)

  // Handle jargon & terminology
  await ensureJargonImports()
  await ensureTerminologyImports()
}

prebuild()
