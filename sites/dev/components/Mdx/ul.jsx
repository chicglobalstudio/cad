import React from 'react'
export default function Ul({ children, ...props }) {
  return (
    <ul className="list list-inside list-disc ml-2" {...props}>
      {children}
    </ul>
  )
}
