import fs from 'fs'
import { header } from './prebuild-01-designs.mjs'
import { frontmatter } from '../prebuild/frontmatter.mjs'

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
  // We need an array holding { path, title } objects
  const pages = [
    { path: '/', title: 'Welcome to FreeSewing.eu' }
  ]
  for (const [path, page] of Object.entries(frontmatter)) {
    // Pages with a _ in the path are dynamic
    if (!path.includes('_')) pages.push ({ path, title: page.title })
  }

  // Write prerender list to disk
  fs.writeFileSync(
    `./prebuild/prerender.mjs`,
    header + '\n' + `export const pagesToPrerender = ${JSON.stringify(pages, null, 2)}`
  )
}

generatePrerenderList()
