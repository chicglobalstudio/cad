import React from 'react'
export default function Pre({ children, ...props }) {
  return (
    <pre
      className="tw:bg-base-300 tw:rounded tw:p-4 tw:overflow-x-auto tw:text-sm tw:my-4"
      {...props}
    >
      {children}
    </pre>
  )
}
