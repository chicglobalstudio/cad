import { designTree } from 'prebuild/sitetree-designs.mjs'

/*
 * This object represents the navigation structure
 * It's a simple key/value object where:
 * - key: the relative path to the page
 * - value: the title of the page
 */
const siteStructure = {
  '/designs': 'Designs',
  ...designTree,
  '/docs': 'Documentation',
  '/showcase': 'Showcase',
  '/blog': 'Blog',
  '/editor': 'Editor',
}

// Run this once only as it never changes
export const siteTree = buildTree(siteStructure)

/**
 * Build a tree from the site structure
 *
 * @param {object} structure - The (flat) site structure object
 * @return {object} tree - The hierarchical site structure object
 */
function buildTree(structure) {
  const root = { children: {} }

  for (const path of Object.keys(structure)) {
    const parts = path.split('/').filter(Boolean)
    let node = root
    let currentPath = ''

    for (const part of parts) {
      currentPath += '/' + part
      if (!node.children[part]) {
        node.children[part] = {
          section: parts[0],
          title: structure[currentPath] || 'FIXME: No title',
          path,
          children: {},
        }
      }
      node = node.children[part]
    }
  }

  return root.children
}
