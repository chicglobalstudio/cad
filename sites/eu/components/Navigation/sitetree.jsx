// Dependencies
import { linkClasses } from '@freesewing/utils'
import { siteTree } from 'lib/sitetree.mjs'
import { frontmatter } from 'prebuild/frontmatter.mjs'
import orderBy from 'lodash/orderBy.js'
// Hooks
import { useState } from 'react'
import { usePath } from 'hooks/usePath'
// Components
import { Link } from 'components/Link'
import { RightIcon } from '@freesewing/react/components/Icon'
import { FilterInput, ToggleInput } from '@freesewing/react/components/Input'

/**
 * This SiteTree component shows a nested list of the page's sitetree object (site structure)
 *
 * @component
 * @param {object} props - All React props
 * @param {string} [props.from = ''] - Set this to a page path to not start at the top of the tree (subpages of a given page)
 * @param {number} [props.depth = 0] - This is a guardrail to protect against endless loops when siteTree in incorrectly pruned
 * @param {object} [props.altTree = 0] - Render an alternative tree rather than the siteTree
 * @returns {JSX.Element}
 */
export const SiteTree = ({ from = '', depth = 0, altTree = false, maxDepth = 5 }) => {
  const tree = altTree ? altTree : from ? pruneSiteTree(from) : siteTree

  // Respect max depth
  if (depth > maxDepth) return null
  // Guard against endless loops
  if (depth > 5) return <p>Navigation depth exceeded</p>

  // Order entries alphabetically by title
  const ordered = orderBy(tree, 'order')

  return (
    <ul className="list list-disc ml-4">
      {ordered.map((data) => (
        <li key={data.id}>
          {Object.keys(data.children).length > 0 ? (
            <>
              <Link href={`${from}/${data.id}`}>{data.title}</Link>
              <SiteTree
                tree={data.children}
                from={`${from}/${data.id}`}
                depth={depth + 1}
                maxDepth={maxDepth}
              />
            </>
          ) : (
            <Link href={data.path}>{data.title}</Link>
          )}
        </li>
      ))}
    </ul>
  )
}

/**
 * This Sitemap component shows a filterable list of the page's sitetree object (site structure)
 *
 * @component
 * @param {object} props - All React props
 * @param {string} [props.from = ''] - Set this to a page path to not start at the top of the tree (subpages of a given page)
 * @param {number} [props.depth = 0] - This is a guardrail to protect against endless loops when siteTree in incorrectly pruned
 * @returns {JSX.Element}
 */
export const Sitemap = () => {
  const [filter, setFilter] = useState('')
  const [all, setAll] = useState(false)

  // Order entries alphabetically by title
  const ordered = orderBy(Object.entries(frontmatter).map(([path, data]) => ({ path, ...data })), 'path')
    .filter(entry  => all ? true : entry.hide_from_sitemap ? false : true)

  // Apply filter
  const filtered = (filter
    ? ordered.filter((entry) =>
        `${entry.path}${entry.title}`.toLowerCase().includes(filter.toLowerCase())
      )
    : ordered).filter(entry => !entry.hide_from_sitemap)


  return (
    <>
      <fieldset className="fieldset border-base-300 rounded-box border p-4 lg:pt-0 w-full">
        <legend className="fieldset-legend">Filter {ordered.length} pages</legend>
        <div className="flex flex-col items-start gap-0 lg:flex-row lg:items-end lg:gap-2">
          <div className="-mt-2 w-full lg:mt-0">
            <FilterInput
              {...{ filter, setFilter }}
              placeholder="Enter your search term here"
              hitCount={filter ? filtered.length : 0}
            />
          </div>
          <div className="grow max-w-xs -mt-8 -mb-6 lg:my-0">
            <ToggleInput
              box={false}
              current={all}
              label='Include all pages'
              update={() => setAll(!all)}
              on={all}
            />
          </div>
        </div>
      </fieldset>
      <ul className="list list-disc ml-4">
        {filtered.map((page) => {
          const level = page.path.split('/').length
          return (
            <li key={page.path} style={{ marginLeft: filter ? 0 : `${level - 3}rem` }}>
              <Link href={page.path} className={`${linkClasses} block hover:bg-primary/10`}>
                <b>{page.title}</b>
                <span className="block text-sm italic text-base-content">{page.path}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}

/**
 * This SiteTree component shows a collapsible list of the page's sitetree object (site structure)
 *
 * @component
 * @param {object} props - All React props
 * @param {string} [props.from = ''] - Set this to a page path to not start at the top of the tree (subpages of a given page)
 * @param {number} [props.depth = 0] - This is a guardrail to protect against endless loops when siteTree in incorrectly pruned
 * @param {boolean} [props.mainMenu = false] - Set this to true to style this for inclusion in the main menu
 * @returns {JSX.Element}
 */
export const SiteTreeNav = ({ from = '', depth = 0, mainMenu = false, altTree = false }) => {
  const { path } = usePath()
  const tree = altTree ? altTree : from ? pruneSiteTree(from) : siteTree

  if (depth > 5) return <p>depth exceeded</p>

  /*
   * Order entries alphabetically by title
   * We do not enforce alphabetical order when it's the top-level nagivation
   * because it is ordered by relative importance instead (designs before blog and so on)
   */
  const ordered = depth === 0 && !from ? Object.values(tree) : orderBy(tree, 'order', 'asc')

  return (
    <ul
      className={
        depth === 0
          ? 'list-none sitetreenav ml-0 w-full overflow-scroll'
          : 'list-none ml-0 w-full overflow-auto'
      }
    >
      {ordered
        .filter((page) => !page.hide_from_sidebar)
        .map((data) => {
          const hasChildren = Object.keys(data.children).length > 0

          return (
            <li key={data.id} className="ml-2">
              {hasChildren ? (
                <details
                  className="[&[open]>summary_.doggle]:rotate-90 [&>summary:hover_.doggle]:rotate-15"
                  open={isActive(path, data.path)}
                >
                  <summary
                    className={`flex items-center gap-1 cursor-pointer list-none py-1 hover:text-secondary px-0 -ml-1 border-l-4 border-primary/20 hover:border-secondary
                  ${mainMenu && data.path === path ? 'border-secondary italic' : ''}
                `}
                  >
                    <RightIcon className="w-4 h-4 shrink-0 doggle transition-transform duration-200" />
                    {/* We stop propagation here so clicking the link does not toggle the details tag */}
                    <Link
                      href={data.path}
                      onClick={(e) => e.stopPropagation()}
                      className="text-base-content hover:text-secondary hover:underline"
                    >
                      {data.title}
                    </Link>
                  </summary>
                  <SiteTreeNav altTree={data.children} depth={depth + 1} mainMenu={mainMenu} />
                </details>
              ) : (
                <Link
                  className={`flex items-center gap-1 p-0 -ml-1
                  border-base-200 hover:border-secondary
                    ${mainMenu ? 'hover:text-secondary hover:underline' : linkClasses}
                    ${mainMenu && data.path === path ? 'border-secondary italic' : ''}
                    block w-full py-0.5 font-medium border-l-4 border-primary/20`}
                  href={data.path}
                >
                  <RightIcon className="w-4 h-4 doggle shrink-0 opacity-0" />
                  {data.title}
                </Link>
              )}
            </li>
          )
        })}
    </ul>
  )
}

// Helper method to prune the siteTree object
const pruneSiteTree = (from) => {
  const hops = from.split('/').filter(Boolean)
  let tree = siteTree
  for (const hop of hops) tree = tree[hop]?.children || {}

  return tree
}

// Helper method to determine whether a path is active (parent of the current page)
export const isActive = (current, path) => current.slice(0, path.length) === path
