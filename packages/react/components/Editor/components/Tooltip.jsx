import React from 'react'

export const Tooltip = (props) => {
  const { children, tip, ...rest } = props

  return (
    <div
      {...rest}
      className={`lg:tooltip before:bg-base-200 before:shadow before:text-base-content`}
      data-tip={tip}
    >
      {children}
    </div>
  )
}
