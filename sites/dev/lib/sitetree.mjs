import frontmatter from 'prebuild/frontmatter-mdx.json' with { type: 'json' }
import { buildTree, getBreadcrumbsAndTitle } from 'eu/lib/utils.mjs'

/*
 * This object represents the navigation structure
 * It's a simple key/value object where:
 * - key: the relative path to the page
 * - value: the page frontmatter
 */
const siteStructure = frontmatter

// Run this once only as it never changes
export const siteTree = buildTree(frontmatter)

// Number of pages on the site
export const pageCount = Object.keys(siteStructure).length

export { getBreadcrumbsAndTitle }
