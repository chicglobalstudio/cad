import React, { useState } from 'react'

/**
 * Tabs component — replaces @theme/Tabs from Docusaurus
 */
export default function Tabs({ children, defaultValue }) {
  const tabs = (Array.isArray(children) ? children : [children]).filter(Boolean)
  const firstValue = tabs[0]?.props?.value
  const [active, setActive] = useState(defaultValue || firstValue)

  return (
    <div className="tw:my-4">
      <div
        role="tablist"
        className="tw:flex tw:flex-row tw:gap-1 tw:border-b tw:border-base-300 tw:mb-4"
      >
        {tabs.map((tab) => {
          if (!tab?.props) return null
          const { value, label } = tab.props
          return (
            <button
              key={value}
              role="tab"
              aria-selected={active === value}
              onClick={() => setActive(value)}
              className={`tw:px-4 tw:py-2 tw:text-sm tw:font-medium tw:border-b-2 tw:-mb-px tw:transition-colors
                ${
                  active === value
                    ? 'tw:border-primary tw:text-primary'
                    : 'tw:border-transparent tw:text-base-content tw:opacity-60 tw:hover:opacity-100'
                }`}
            >
              {label || value}
            </button>
          )
        })}
      </div>
      <div>{tabs.find((tab) => tab?.props?.value === active)}</div>
    </div>
  )
}
