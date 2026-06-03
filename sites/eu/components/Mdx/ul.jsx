import React from 'react'
export default function Ul({ children, ...props }) {
  return (
    <ul className="tw:list tw:list-inside tw:list-disc tw:ml-2" {...props}>
      {children}
    </ul>
  )
}
