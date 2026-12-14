import { frontmatter } from 'prebuild/frontmatter.mjs'
import { buildTree, flattenTree, getBreadcrumbsAndTitle } from './utils.mjs'

// Run this once only as it never changes
export const siteTree = buildTree(frontmatter)

// Non-hierarchical list of all pages
export const flatSiteTree = flattenTree(siteTree)

export { getBreadcrumbsAndTitle }
