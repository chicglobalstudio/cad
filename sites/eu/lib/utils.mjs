import orderBy from 'lodash/orderBy.js'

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
  // Update structure so we can use orderBy
  const pages = []
  for (const path of Object.keys(frontmatter))
    pages.push({ path, ...frontmatter[path], chunks: path.split('/').length })
  // Now get to work
  const root = { children: {} }
  for (const page of orderBy(pages, ['chunks', 'order'])) {
    const parts = page.path.split('/').filter(Boolean)
    let node = root
    let currentPath = ''

    for (const part of parts) {
      currentPath += '/' + part
      if (!node.children[part]) {
        node.children[part] = {
          section: parts[0],
          title:
            frontmatter[currentPath]?.sidebar_label ||
            frontmatter[currentPath]?.title ||
            'FIXME: No title for ' + currentPath,
          order: frontmatter[currentPath]?.order,
          icon: frontmatter[currentPath]?.icon,
          path: page.path,
          id: part,
          children: {},
        }
        if (frontmatter[currentPath]?.hide_from_sidebar) node.children[part].hide_from_sidebar = true
      }
      node = node.children[part]
    }
  }

  return root.children
}

/**
 * Flatten a site tree so we get site-wide page order
 *
 * @param {object} structure - The site tree object
 * @return {object} tree - The ordered site pages as a flat array
 */
export function flattenTree(tree) {
  const pages = []
  // Now walk the tree
  for (const page of Object.values(tree)) {
    pages.push(page.path)
    if (page.children) pages.push(...flattenTree(page.children))
  }

  return pages
}

/**
 * Extract a breadcrumbs path from the page path
 *
 * This is suitable to pass to @freesewing/components/Breadcrumbs
 *
 * @param {string} path - The current page path
 * @param {object} frontmatter - The frontmatter object
 * @return {array} crumbs - The breadcrumbs array
 */
export const getBreadcrumbs = (path, frontmatter = {}) => {
  const segments = path.split('/').filter(Boolean)
  const crumbs = []
  let href = ''
  // Walk the pages
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i]
    href += `/${segment}`
    if (frontmatter[href]) {
      crumbs.push({
        href,
        label: frontmatter[href]?.sidebar_label || frontmatter[href].title,
      })
    }
    // Dynamic URLS: tags
    else if (segments.length === 2 && segments[0] === 'tags') {
      crumbs.push({
        href,
        label: segment
      })
    }
  }

  return crumbs
}
