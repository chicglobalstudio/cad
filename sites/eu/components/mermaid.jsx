import React from 'react'

/**
 * Mermaid placeholder — full mermaid.js can be added later
 */
export default function Mermaid({ value }) {
  return (
    <pre className="tw:bg-base-200 tw:rounded tw:p-4 tw:text-sm tw:overflow-x-auto">
      <code>{value}</code>
    </pre>
  )
}
