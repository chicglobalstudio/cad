import React from 'react'

const typeStyles = {
  note: 'tw:bg-info/10 tw:border-info',
  tip: 'tw:bg-success/10 tw:border-success',
  info: 'tw:bg-info/10 tw:border-info',
  caution: 'tw:bg-warning/10 tw:border-warning',
  danger: 'tw:bg-error/10 tw:border-error',
  warning: 'tw:bg-warning/10 tw:border-warning',
}

const typeLabels = {
  note: 'Note',
  tip: 'Tip',
  info: 'Info',
  caution: 'Caution',
  danger: 'Danger',
  warning: 'Warning',
}

/**
 * Admonition component — replaces @theme/Admonition from Docusaurus
 */
export default function Admonition({ type = 'note', title, children }) {
  const styles = typeStyles[type] || typeStyles.note
  const label = title || typeLabels[type] || type

  return (
    <div className={`tw:border-l-4 tw:rounded-r tw:px-4 tw:py-3 tw:my-4 ${styles}`}>
      <div className="tw:font-bold tw:text-sm tw:uppercase tw:mb-2 tw:opacity-70">{label}</div>
      <div>{children}</div>
    </div>
  )
}
