import fs from 'fs'
import { header } from './prebuild-01-designs.mjs'
import { blogTree } from '../prebuild/sitetree-blog.mjs'
import { designTree } from '../prebuild/sitetree-designs.mjs'
import { mdxTree } from '../prebuild/sitetree-mdx.mjs'
import { newsletterTree } from '../prebuild/sitetree-newsletter.mjs'
import { showcaseTree } from '../prebuild/sitetree-showcase.mjs'

/*
 * A little helper function to determine whether we want
 * to prerender an MDX page yes or no
 *
 * @param {string} path - The page path (relative URL)
 * @return {boolean} prerender - True is the page should be prerendered
 */
function prerender(path) {
  const [a] = path.split('/').filter((chunk) => chunk.length > 0)

  return ['designs', 'docs', 'donate', 'patrons', 'stats', 'support', 'tools'].includes(a)
}

function generatePrerenderList() {
  // Most are easy
  const pages = {
    '/': 'Welcome to FreeSewing.eu',
    ...blogTree,
    ...designTree,
    ...newsletterTree,
    ...showcaseTree,
  }
  // But MDX needs a bit of work to filter outy dynamic pages
  for (const path of Object.keys(mdxTree)) {
    if (prerender(path)) pages[path] = mdxTree[path]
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
