import { MDXProvider } from '@mdx-js/react'
import { Link } from 'components/Link'
import { YouTube } from './youtube.jsx'
import { Term } from './term.jsx'
import { Example } from './example.jsx'
import { Legend } from './legend.jsx'
import { MeasurementImage } from './measurement-image.jsx'
import Tabs from '../tabs.jsx'
import TabItem from '../tab-item.jsx'
import Mermaid from '../mermaid.jsx'
import { Popout } from '@freesewing/react/components/Popout'

import { A } from './a.jsx'
import { Img } from './img.jsx'
import { Heading } from './heading.jsx'
import { Code } from './code.jsx'
import { Pre } from './pre.jsx'
import { Details } from './details.jsx'
import { Ol, Ul, Li } from './list.jsx'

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

// The Mdx wrapper
const MdxWrapper = ({ children }) => (
  <MdxProvider components={mdxComponents}>{children}</MdxProvider>
)

// Named exports
export { MdxWrapper, mdxComponents, Example, Legend, MeasurementImage, Term, YouTube }
