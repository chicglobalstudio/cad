import React from 'react'
import { useLocation } from 'react-router'
import { allDocPaths } from '../App.jsx'
import Sidebar from './sidebar.jsx'

/**
 * Convert glob file paths to route paths for the sidebar
 */
function pathsFromGlob(globPaths) {
  return globPaths
    .map((p) =>
      p
        .replace(/^\/docs/, '')
        .replace(/\/index\.(mdx|md)$/, '')
        .replace(/\.(mdx|md)$/, '')
    )
    .filter(Boolean)
}

const routePaths = pathsFromGlob(allDocPaths)

/**
 * Get the top-level section from the current path
 * e.g. /account/settings → account
 *      /docs/about → docs
 */
function getSection(pathname) {
  const parts = pathname.split('/').filter(Boolean)
  return parts[0] || ''
}

export default function DocLayout({ children, frontmatter = {} }) {
  const location = useLocation()
  const section = getSection(location.pathname)
  const title = frontmatter.title || ''

  return (
    <div className="tw:max-w-7xl tw:mx-auto tw:px-4 tw:py-8 tw:flex tw:flex-row tw:gap-8">
      <Sidebar paths={routePaths} section={section} />
      <article className="tw:flex-1 tw:min-w-0 tw:max-w-prose tw:mx-auto tw:lg:mx-0">
        {title && <h1 className="tw:break-words">{title}</h1>}
        <div className="tw:prose-content">{children}</div>
      </article>
    </div>
  )
}
