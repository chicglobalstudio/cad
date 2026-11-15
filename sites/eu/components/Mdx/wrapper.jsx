// Hooks
import { useState, useEffect, useRef } from 'react'
//import { useAnchorScroll } from 'hooks/useAnchorScroll'
// Components
import { MDXProvider as MdxProvider, useMDXComponents } from '@mdx-js/react'
import { Link } from 'components/Link'
import { YouTube } from './youtube.jsx'
import { Term } from './term.jsx'
import { Legend } from './legend.jsx'
import { MeasurementImage } from './measurement-image.jsx'
import { Popout } from '@freesewing/react/components/Popout'
import { Img } from './img.jsx'
import { Heading } from './heading.jsx'
import { Code } from './code.jsx'
import { Pre } from './pre.jsx'
import { Details } from './details.jsx'
import { SubPages } from './subpages.jsx'

/**
 * The MDX components map — passed to MDXProvider
 */
const mdxComponents = {
  // HTML element overrides
  img: Img,
  code: Code,
  pre: Pre,
  details: Details,
  Details: Details,
  h1: (props) => <Heading as="h1" {...props} />,
  h2: (props) => <Heading as="h2" {...props} />,
  h3: (props) => <Heading as="h3" {...props} />,
  h4: (props) => <Heading as="h4" {...props} />,
  h5: (props) => <Heading as="h5" {...props} />,
  h6: (props) => <Heading as="h6" {...props} />,
  // `em` wraps term definitions
  em: Term,
  // Use client-side links
  a: (props) => <Link {...props}>{props.children}</Link>,
  // FreeSewing custom MDX components
  Legend,
  MeasurementImage,
  Popout,
  SubPages,
  YouTube,
  // For JS links
  Link,
}

// Export the Mdx wrapper
export const MdxWrapper = ({ children, prose = true }) => {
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
