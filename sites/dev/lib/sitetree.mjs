import { mdxTree } from 'prebuild/sitetree-mdx.mjs'
import { buildTree, getBreadcrumbsAndTitle } from 'eu/lib/utils.mjs'

/*
 * This object represents the navigation structure
 * It's a simple key/value object where:
 * - key: the relative path to the page
 * - value: the title of the page
 */
const siteStructure = mdxTree

// Run this once only as it never changes
export const siteTree = buildTree(siteStructure)

// Number of pages on the site
export const pageCount = Object.keys(siteStructure).length

export { getBreadcrumbsAndTitle }
