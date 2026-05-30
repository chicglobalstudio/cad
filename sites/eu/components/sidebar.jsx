import React, { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { titles } from '../mdx.mjs'

const sections = [
  {
    label: 'Designs',
    path: '/designs',
    segment: 'designs',
    children: [],
  },
  {
    label: 'Docs',
    path: '/docs',
    segment: 'docs',
    children: [],
  },
  {
    label: 'Showcase',
    path: '/showcase',
    segment: 'showcase',
    children: [],
  },
  {
    label: 'Blog',
    path: '/blog',
    segment: 'blog',
    children: [],
  },
]

/**
 * Convert a path segment to a human-readable label.
 * E.g. "my-measurements" → "My Measurements"
 */
function pageTitle(segment, path) {
  // Best case scenario, we have a title for this
  if (titles[path]) return titles[path]
  // Special cases
  const special = {
    faq: 'FAQ',
    mfa: 'MFA',
    api: 'API',
    oidc: 'OIDC',
    mdx: 'MDX',
    docs: 'Docs',
  }
  if (special[segment]) return special[segment]
  return segment
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

/**
 * Build a tree from flat list of route paths.
 * Returns nested structure: { label, path, children: [...] }
 */
function buildTree(paths) {
  const root = { children: {} }

  for (const path of paths) {
    const parts = path.split('/').filter(Boolean)
    let node = root
    let currentPath = ''

    for (const part of parts) {
      currentPath += '/' + part
      if (!node.children[part]) {
        node.children[part] = {
          segment: part,
          label: pageTitle(part, currentPath),
          path: currentPath,
          children: {},
        }
      }
      node = node.children[part]
    }
  }

  return root
}

function treeToArray(node) {
  return Object.values(node.children).map((child) => ({
    ...child,
    children: treeToArray(child),
  }))
}

const SidebarItem = ({ item, depth = 0 }) => {
  const location = useLocation()
  const isActive = location.pathname === item.path
  const isAncestor = location.pathname.startsWith(item.path + '/')
  const [open, setOpen] = useState(isAncestor || depth < 1)

  const hasChildren = item.children.length > 0

  return (
    <li>
      <div className="tw:flex tw:flex-row tw:items-center tw:gap-1">
        <Link
          to={item.path}
          className={`tw:flex-1 tw:py-1 tw:px-2 tw:rounded tw:text-sm tw:no-underline tw:block
            ${isActive ? 'tw:bg-primary/10 tw:text-primary tw:font-semibold' : 'tw:hover:bg-base-200 tw:text-base-content'}
          `}
        >
          {item.label}
        </Link>
        {hasChildren && (
          <button
            onClick={() => setOpen(!open)}
            className="tw:p-1 tw:rounded tw:hover:bg-base-200 tw:text-xs tw:opacity-60"
            aria-label={open ? 'Collapse' : 'Expand'}
          >
            {open ? '▾' : '▸'}
          </button>
        )}
      </div>
      {hasChildren && open && (
        <ul className="tw:ml-3 tw:border-l tw:border-base-300 tw:pl-2 tw:mt-1 tw:space-y-0.5">
          {item.children.map((child) => (
            <SidebarItem key={child.path} item={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}

export default function Sidebar({ paths, section, mobile = false }) {
  // Filter to paths within the current section
  const sectionPaths = paths.filter((p) => p.startsWith('/' + section) || p === '/' + section)

  const tree = buildTree(sectionPaths)
  const items = treeToArray(tree)
  if (items.length === 0) return null

  const Wrapper = mobile ? SidebarMobileWrapper : SidebarDesktopWrapper

  return (
    <Wrapper>
      <ul className="tw:space-y-0.5">
        {sections.map((s) =>
          s.segment === section ? (
            items.map((item) => <SidebarItem key={item.path} item={item} />)
          ) : (
            <SidebarItem key={s.path} item={s} />
          )
        )}
      </ul>
    </Wrapper>
  )
}

const SidebarDesktopWrapper = ({ children }) => (
  <nav className="tw:w-64 tw:shrink-0 tw:hidden tw:lg:block tw:sticky tw:top-20 tw:max-h-[calc(100vh-5rem)] tw:overflow-y-auto tw:pr-2">
    {children}
  </nav>
)

const SidebarMobileWrapper = ({ children }) => (
  <nav className="tw:w-64 tw:shrink-0 tw:block tw:sticky tw:top-20 tw:max-h-[calc(100vh-5rem)] tw:overflow-y-auto tw:pr-2">
    {children}
  </nav>
)
