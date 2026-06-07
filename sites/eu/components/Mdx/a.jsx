import { Link } from 'components/Link'

/**
 * Anchor component that handles internal vs external links
 */
export const A = ({ href, children, ...props }) => {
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
