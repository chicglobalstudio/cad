/**
 * Shim for @docusaurus/Link → React Router Link
 */
import React from 'react'
import { Link } from 'react-router'

export default function DocusaurusLink({ href, to, children, ...props }) {
  const destination = href || to || '/'
  // External links use a regular anchor
  if (destination.startsWith('http') || destination.startsWith('//')) {
    return (
      <a href={destination} {...props}>
        {children}
      </a>
    )
  }
  return (
    <Link to={destination} {...props}>
      {children}
    </Link>
  )
}
