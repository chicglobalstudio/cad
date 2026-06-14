import React from 'react'
import { linkClasses } from '@freesewing/utils'

/**
 * An anchor link component
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} props.children - The component children, will be rendered inside the link
 * @param {string} [props.id = ''] - The ID of the anchor to link to
 * @param {string} [props.title = false] - An optional link title
 * @returns {JSX.Element}
 */
export const AnchorLink = ({ children, id = '', title = false }) => (
  <a href={`#${id}`} className={linkClasses} title={title ? title : ''}>
    {children}
  </a>
)

/**
 * A regular link component
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} props.children - The component children, will be rendered inside the link
 * @param {string} [props.className = @freesewing/utils/linkClasses] - Any non-default CSS classes to apply
 * @param {string} props.href - The URL to link to
 * @param {object} [props.style = {}] - Any non-default styles to apply
 * @param {string} [props.target = undefined] - An optional link title
 * @param {string} [props.title = false] - An optional link title
 * @returns {JSX.Element}
 */
export const Link = ({
  children,
  className = linkClasses,
  href,
  style = {},
  target,
  title = false,
}) => (
  <a href={href} target={target} className={className} title={title ? title : ''} style={style}>
    {children}
  </a>
)

const BaseLink = Link

/**
 * A regular link, but intended to be used on a success background
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} props.children - The component children, will be rendered inside the link
 * @param {string} props.href - The URL to link to
 * @param {string} [props.title = false] - An optional link title
 * @param {React.FC} [Link = undefined] - An optional framework-specific Link component
 * @returns {JSX.Element}
 */
export const SuccessLink = ({ children, href, title = false, Link }) =>
  Link ? (
    <Link href={href} className={linkClasses} title={title ? title : ''}>
      <span className="text-success-content hover:text-success-content">{children}</span>
    </Link>
  ) : (
    <a href={href} className={linkClasses} title={title ? title : ''}>
      <span className="text-success-content hover:text-success-content">{children}</span>
    </a>
  )

/**
 * A link styled as a card
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} props.children - The component children, will be rendered inside the link
 * @param {string} [props.className = @freesewing/utils/linkClasses + "text-success-content hover:text-success-content"] - Any non-default CSS classes to apply
 * @param {string} props.href - The URL to link to
 * @param {string} [props.title = false] - An optional link title
 * @param {JSX.Element} props.icon - An icon to render
 * @param {React.FC} [Link = undefined] - An optional framework-specific Link component
 * @returns {JSX.Element}
 */
export const CardLink = ({
  children,
  className = 'bg-base-200 text-base-content',
  href,
  title,
  icon,
  Link,
}) => {
  if (!Link) Link = BaseLink

  // We pass both href and to because react-router expects to
  return (
    <Link
      href={href}
      to={href}
      className={`px-8 py-10 rounded-lg block ${className}
      hover:bg-secondary/5 shadow-lg bg-base-200
      transition-color duration-300 grow hover:no-underline no-hover-decoration`}
    >
      <h2 className="mb-4 text-base-content flex flex-row gap-4 justify-between items-center">
        <span className="text-base-content">{title}</span>
        <span className="shrink-0 text-base-content">{icon}</span>
      </h2>
      <div className="text-base-content">{children}</div>
    </Link>
  )
}
