import React from 'react'
import { Link } from 'react-router'
export default function A({ href, children, ...props }) {
  if (!href || href.startsWith('http') || href.startsWith('//') || href.startsWith('mailto:')) {
    return (
      <a href={href} {...props}>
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
