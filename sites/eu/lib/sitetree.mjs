import { designTree } from 'prebuild/sitetree-designs.mjs'
import { blogTree } from 'prebuild/sitetree-blog.mjs'
import { showcaseTree } from 'prebuild/sitetree-showcase.mjs'
import { newsletterTree } from 'prebuild/sitetree-newsletter.mjs'
import { mdxTree } from 'prebuild/sitetree-mdx.mjs'

/*
 * This object represents the navigation structure
 * It's a simple key/value object where:
 * - key: the relative path to the page
 * - value: the title of the page
 */
const siteStructure = {
  '/designs': 'Designs',
  '/docs': 'Documentation',
  '/showcase': 'Showcase',
  '/blog': 'Blog',
  '/editor': 'Editor',
  '/newsletter': 'Newsletter',
  ...designTree,
  ...blogTree,
  ...showcaseTree,
  ...newsletterTree,
  ...mdxTree,
}

// Run this once only as it never changes
export const siteTree = buildTree(siteStructure)

// Number of pages on the site
export const pageCount = Object.keys(siteStructure).length

/**
 * Build a tree from the site structure
 *
 * @param {object} structure - The (flat) site structure object
 * @return {object} tree - The hierarchical site structure object
 */
function buildTree(structure) {
  const root = { children: {} }

  for (const path of Object.keys(structure).sort()) {
    const parts = path.split('/').filter(Boolean)
    let node = root
    let currentPath = ''

    for (const part of parts) {
      currentPath += '/' + part
      if (!node.children[part]) {
        node.children[part] = {
          section: parts[0],
          title: structure[currentPath] || 'FIXME: No title for ' + currentPath,
          path,
          id: part,
          children: {},
        }
      }
      node = node.children[part]
    }
  }

  return root.children
}

/**
 * Extract a breadcrumbs path from the page path
 *
 * This is suitable to pass to @freesewing/components/Breadcrumbs
 *
 * @param {string} path - The current page path
 * @return {array} crumbs - The breadcrumbs array
 */
export const getBreadcrumbsAndTitle = (path) => {
  const segments = path.split('/').filter(Boolean)
  const breadcrumbs = []

  // Start at the top
  let current = siteTree
  let currentPath = ''

  // Walk the pages
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i]
    currentPath += `/${segment}`
    const node = Object.values(current).find((item) => item.path === currentPath)
    if (!node) break

    if (i < segments.length - 1) {
      breadcrumbs.push({
        label: node.title,
        href: node.path,
      })
    } else return [breadcrumbs, node.title]

    // Switch current to the children
    current = node.children
  }

  // Fallback
  return [breadcrumbs, 'FreeSewing']
}
