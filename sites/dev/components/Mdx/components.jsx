// Components
import { Link } from 'components/Link'
import { YouTube } from './youtube.jsx'
import { Term } from './term.jsx'
import { Legend } from './legend.jsx'
import { Popout } from '@freesewing/react/components/Popout'
import { Img } from './img.jsx'
import { Heading } from './heading.jsx'
import { Code } from './code.jsx'
import { Pre } from './pre.jsx'
import { Details } from './details.jsx'
import { SubPages } from './subpages.jsx'
import { Example } from './example.jsx'
import { SearchIcon } from '@freesewing/react/components/Icon'
import { Icon } from './icon.jsx'

/**
 * The MDX components map — passed to MDXProvider
 */
export const mdxComponents = {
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
  table: (props) => <div className="table">{props.children}</div>,
  // `em` wraps term definitions
  em: Term,
  // Use client-side links
  a: (props) => <Link {...props}>{props.children}</Link>,
  // FreeSewing custom MDX components
  ConsoleButton: ({ data }) => (
    <button
      className="hidden md:flex btn btn-secondary flex-row gap-2"
      onClick={() => console.log(data)}
    >
      <SearchIcon /> Show in browser console
    </button>
  ),
  Icon,
  Example,
  Legend,
  Popout,
  SubPages,
  YouTube,
  // For JS links
  Link,
}
