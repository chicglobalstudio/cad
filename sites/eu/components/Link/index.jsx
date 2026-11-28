import { linkClasses } from '@freesewing/utils'
import { Link as ClientSideLink } from 'react-router'

/**
 * A universal Link component using either react-router's Link, or a native a element
 *
 * @component
 * @param {object} props - All component props are passed through
 * @param {JSX.Element} props.children - The component children, will be rendered inside the link
 * @param {string} [props.to = ''] - The to prop sets the href for a react-router link
 * @param {string} [props.href = ''] - The href prop sets the href for a native link
 * @returns {JSX.Element}
 */
export const Link = ({ href, to, styled = true, children, ...props }) => {
  // We support both href and to because people used to react-router will use to
  const destination = String(href || to || '/')

  // Use a native a tag for external links
  return destination.startsWith('http') ||
    destination.startsWith('//') ||
    destination.startsWith('#') ? (
    <a href={destination} className={styled ? linkClasses : ''} {...props}>
      {children}
    </a>
  ) : (
    <ClientSideLink to={destination} className={styled ? linkClasses : ''} {...props}>
      {children}
    </ClientSideLink>
  )
}
