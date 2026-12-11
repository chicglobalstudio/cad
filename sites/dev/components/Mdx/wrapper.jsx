// Dependencies
import { mdxComponents } from './components.jsx'
import frontmatter from 'prebuild/frontmatter.json' with { type: 'json' }
// Hooks
import { useEffect } from 'react'
import { usePath } from 'hooks/usePath'
// Components
import { MDXProvider as MdxProvider, useMDXComponents } from '@mdx-js/react'
import { LeftIcon, RightIcon } from '@freesewing/react/components/Icon'
import { Link } from 'components/Link'

// Export the Mdx wrapper
export const MdxWrapper = ({ children, prose = true, toc, frontmatter }) => {
  // Avoid calling window in SSR static render
  const hash = typeof window === 'undefined' ? '' : window.location.hash

  return (
    <MdxProvider components={mdxComponents}>
      <div className={prose ? 'prose' : ''}>
        <MdxInner hash={hash}>{children}</MdxInner>
      </div>
      {frontmatter.hide_prevnext ? null : <PrevNext />}
    </MdxProvider>
  )
}

// Enforce anchor scrolling
const MdxInner = ({ hash, children }) => {
  useEffect(() => {
    if (hash && hash.length > 1) {
      // Only scroll once
      const id = hash.replace('#', '')
      const element = document.getElementById(id)
      if (element) element.scrollIntoView({ behavior: 'smooth' })
    } else {
      // Not an anchor link, so scroll to top
      const element = document.getElementById('top')
      if (element) element.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  return children
}

const PrevNext = ({}) => {
  const { pathname } = usePath()
  const prev = getNeighborPage(pathname, 'prev')
  const next = getNeighborPage(pathname, 'next')

  if (!prev && !next) return null

  return (
    <div className="flex flex-row items-center justify-between w-full my-12">
      {prev ? (
        <Link className="btn btn-secondary btn-outline" href={prev.path}>
          <LeftIcon />
          {prev.sidebar_label || prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link className="btn btn-secondary btn-outline" href={next.path}>
          {next.sidebar_label || next.title}
          <RightIcon />
        </Link>
      ) : (
        <span />
      )}
    </div>
  )
}

const getNeighborPage = (slug, dir = 'next') => {
  const slugs = Object.keys(frontmatter)
  const i = slugs.indexOf(slug)
  const ni = dir === 'next' ? i + 1 : i - 1

  return frontmatter[slugs[ni]] ? { ...frontmatter[slugs[ni]], path: slugs[ni] } : false
}
