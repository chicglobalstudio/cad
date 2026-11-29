import { designTree } from 'prebuild/sitetree-designs.mjs'
import { blogTree } from 'prebuild/sitetree-blog.mjs'
import { showcaseTree } from 'prebuild/sitetree-showcase.mjs'
import { newsletterTree } from 'prebuild/sitetree-newsletter.mjs'
import { mdxTree } from 'prebuild/sitetree-mdx.mjs'
import { buildTree, getBreadcrumbsAndTitle } from './utils.mjs'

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

export { getBreadcrumbsAndTitle }
