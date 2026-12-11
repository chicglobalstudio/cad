import fs from 'fs'
import { header } from './prebuild-02-pages.mjs'
import { tree } from '../prebuild/sitetree.mjs'

function generatePrerenderList() {
  // Most are easy
  const pages = {
    '/': 'Welcome to FreeSewing.dev',
    '/sitemap': 'Sitemap',
  }
  // But MDX needs a bit of work to filter outy dynamic pages
  for (const [id, page] of Object.entries(tree)) {
    pages[page.path] = tree[id]
  }

  // Now massage it into the correct structure, which is an
  // array holding { path, title } objects
  const pagesToPrerender = []
  for (const [path, title] of Object.entries(pages)) pagesToPrerender.push({ path, title })

  // Write prerender list to disk
  fs.writeFileSync(
    `./prebuild/prerender.mjs`,
    header + '\n' + `export const pagesToPrerender = ${JSON.stringify(pagesToPrerender, null, 2)}`
  )
}

generatePrerenderList()
