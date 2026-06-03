import React from 'react'
export default function Details({ children, ...props }) {
  return (
    <details className="tw:my-4 tw:border tw:border-base-300 tw:rounded tw:p-2" {...props}>
      {children}
    </details>
  )
}
