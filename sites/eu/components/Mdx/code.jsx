import React from 'react'
export default function Code({ children, className, ...props }) {
  return (
    <code
      className={`${className || ''} tw:bg-base-200 tw:rounded tw:px-1 tw:py-0.5 tw:text-sm`}
      {...props}
    >
      {children}
    </code>
  )
}
