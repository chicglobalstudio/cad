/**
 * A method to capitalize a string
 *
 * @param {string} string - The input string
 * @return {string} String - The input string capitalized (first letter only)
 */
export function capitalize(string) {
  return typeof string === 'string' ? string.charAt(0).toUpperCase() + string.slice(1) : ''
}

/**
 * Build a tree from the site structure
 *
 * @param {object} structure - The site frontmatter object
 * @return {object} tree - The hierarchical site structure object
 */
export function buildTree(frontmatter) {
  const root = { children: {} }

  for (const path of Object.keys(frontmatter).sort()) {
    const parts = path.split('/').filter(Boolean)
    let node = root
    let currentPath = ''

    for (const part of parts) {
      currentPath += '/' + part
      if (!node.children[part]) {
        node.children[part] = {
          section: parts[0],
          title:
            frontmatter[currentPath].sidebar_label ||
            frontmatter[currentPath].title ||
            'FIXME: No title for ' + currentPath,
          order: frontmatter[currentPath].order,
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
 * @param {object} siteTree - The siteTree object
 * @return {array} crumbs - The breadcrumbs array
 */
export const getBreadcrumbsAndTitle = (path, siteTree = {}) => {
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
