import React from 'react'
import { Link } from 'react-router'
import { YouTube } from './youtube.jsx'
import { Term } from './term.jsx'
import { Example } from './example.jsx'
import { Legend } from './legend.jsx'
import { MeasurementImage } from './measurement-image.jsx'
import Tabs from '../tabs.jsx'
import TabItem from '../tab-item.jsx'
import Mermaid from '../mermaid.jsx'
import { Popout } from '@freesewing/react/components/Popout'

/**
 * Anchor component that handles internal vs external links
 */
const A = ({ href, children, ...props }) => {
  if (!href) return <span {...props}>{children}</span>
  if (href.startsWith('http') || href.startsWith('//') || href.startsWith('mailto:')) {
    return (
      <a href={href} {...props} rel="noopener noreferrer">
        {children}
      </a>
    )
  }
  return (
    <Link to={href} {...props}>
      {children}
    </Link>
  )
}

/**
 * Image component with figure/caption support
 */
const Img = ({ src, alt, title, ...props }) => (
  <figure className="mdx">
    <img src={src} alt={alt} loading="lazy" {...props} />
    {(title || alt) && <figcaption className="mdx">{title || alt}</figcaption>}
  </figure>
)

/**
 * Heading with anchor link
 */
const Heading = ({ as: Tag = 'h2', id, children, ...props }) => {
  if (!id) return <Tag {...props}>{children}</Tag>
  return (
    <Tag id={id} {...props}>
      <a href={`#${id}`} className="tw:no-underline tw:hover:underline">
        {children}
      </a>
    </Tag>
  )
}

/**
 * Code block — wraps in pre/code with styling
 */
const Code = ({ children, className, ...props }) => (
  <code
    className={`${className || ''} tw:bg-base-200 tw:rounded tw:px-1 tw:py-0.5 tw:text-sm`}
    {...props}
  >
    {children}
  </code>
)

/**
 * Pre block for fenced code
 */
const Pre = ({ children, ...props }) => (
  <pre
    className="tw:bg-base-300 tw:rounded tw:p-4 tw:overflow-x-auto tw:text-sm tw:my-4"
    {...props}
  >
    {children}
  </pre>
)

/**
 * Details/summary
 */
const Details = ({ children, summary, ...props }) => (
  <details className="tw:my-4 tw:border tw:border-base-300 tw:rounded tw:p-2" {...props}>
    {children}
  </details>
)

/**
 * Prose fixes: styled ul and ol
 */
const Ul = ({ children, ...props }) => (
  <ul className="tw:list tw:list-inside tw:list-disc tw:ml-2" {...props}>
    {children}
  </ul>
)

const Ol = ({ children, ...props }) => (
  <ul className="tw:list tw:list-inside tw:list-decimal tw:ml-2" {...props}>
    {children}
  </ul>
)

const Li = ({ children, ...props }) => (
  <li className="tw:my-1" {...props}>
    {children}
  </li>
)

/**
 * The MDX components map — passed to MDXProvider
 */
const mdxComponents = {
  // HTML element overrides
  a: A,
  img: Img,
  code: Code,
  pre: Pre,
  details: Details,
  Details: Details,
  ul: Ul,
  ol: Ol,
  li: Li,
  h1: (props) => <Heading as="h1" {...props} />,
  h2: (props) => <Heading as="h2" {...props} />,
  h3: (props) => <Heading as="h3" {...props} />,
  h4: (props) => <Heading as="h4" {...props} />,
  h5: (props) => <Heading as="h5" {...props} />,
  h6: (props) => <Heading as="h6" {...props} />,
  // `em` wraps term definitions
  em: Term,
  // Custom components available in MDX
  mermaid: Mermaid,
  Mermaid: Mermaid,
  Tabs,
  TabItem,
  // FreeSewing custom MDX components
  Example,
  Legend,
  MeasurementImage,
  Popout,
  YouTube,
}

// Named exports
export { mdxComponents, Example, Legend, MeasurementImage, Term, YouTube }
