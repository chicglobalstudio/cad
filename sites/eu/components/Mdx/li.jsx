import React from 'react'
export default function Li({ children, ...props }) {
  return (
    <li className="tw:my-1" {...props}>
      {children}
    </li>
  )
}
