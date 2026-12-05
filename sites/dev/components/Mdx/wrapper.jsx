// Dependencies
import { mdxComponents } from './components.jsx'
// Hooks
import { useEffect } from 'react'
// Components
import { MDXProvider as MdxProvider, useMDXComponents } from '@mdx-js/react'

// Export the Mdx wrapper
export const MdxWrapper = ({ children, prose = true, toc, frontmatter }) => {
  console.log({ toc, frontmatter })
  // Avoid calling window in SSR static render
  const hash = typeof window === 'undefined' ? '' : window.location.hash

  return (
    <MdxProvider components={mdxComponents}>
      <div className={prose ? 'prose' : ''}>
        <MdxInner hash={hash}>{children}</MdxInner>
      </div>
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
