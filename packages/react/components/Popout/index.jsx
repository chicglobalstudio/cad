import React, { useState } from 'react'
import { CloseIcon } from '@freesewing/react/components/Icon'

/*
 * Resist the urge to DRY this up by contructing classNames dynamically
 * as doing so will cause them to be dropped from the production bundle
 */
const types = {
  comment: {
    bg: 'bg-success/5',
    border: 'border-success',
    text: 'text-success',
  },
  error: {
    bg: 'bg-error/5',
    border: 'border-error',
    text: 'text-error',
  },
  fixme: {
    bg: 'bg-neutral/5',
    border: 'border-neutral',
    text: 'text-error',
  },
  info: {
    bg: 'bg-base-200',
    border: 'border-secondary',
    text: 'text-base-content',
  },
  link: {
    bg: 'bg-secondary/5',
    border: 'border-secondary',
    text: 'text-secondary',
  },
  note: {
    bg: 'bg-primary/5',
    border: 'border-primary',
    text: 'text-primary',
  },
  related: {
    bg: 'bg-info/5',
    border: 'border-info',
    text: 'text-info',
  },
  tip: {
    bg: 'bg-accent/5',
    border: 'border-accent',
    text: 'text-accent',
  },
  warning: {
    bg: 'bg-warning/5',
    border: 'border-warning',
    text: 'text-warning',
  },
}

/**
 * This popout component is a way to make some content stand out
 *
 * @component
 * @param {object} props - All React props
 * @param {string} [props.by = false] - When type is comment, this will be used to show who made the comment
 * @param {JSX.Element} props.children - The component children, will be rendered if props.js is not set
 * @param {boolean} [props.compact = false] - Set this to render a compact style
 * @param {boolean} [props.dense = false] - Set this to render a dense style (only for compact view)
 * @param {boolean} [props.hideable = false] - Set this to make the popout hideable/dismissable
 * @param {string} [props.type = note] - One of the available types: comment, error, fixme, link, note, related, tip, warning
 * @param {string} [props.title = false] - Set this to use a custom title
 * @returns {JSX.Element}
 */
export const Popout = ({
  by = false,
  children = null,
  compact = false,
  dense = false,
  hideable = false,
  type = 'info',
  title = false,
}) => {
  // Make this hideable/dismissable
  const [hide, setHide] = useState(false)

  if (hide) return null

  return compact ? (
    <CompactPopout {...{ by, compact, dense, hideable, type, title, setHide }}>
      {children}
    </CompactPopout>
  ) : (
    <RegularPopout {...{ by, hideable, type, title, setHide }}>{children}</RegularPopout>
  )
}

const RegularPopout = ({ by, children, hideable, type, title, setHide }) => (
  <div className={`relative my-8 -ml-4 -mr-4 sm:ml-0 sm:mr-0 ${types[type].bg}`}>
    <div
      className={`
        border-8 border-y-0 border-r-0 p-4
        shadow text-base ${types[type].border} border-solid rounded
      `}
    >
      <div className="text-lg">
        <PopoutTitle {...{ by, hideable, setHide, title, type }} />
      </div>
      <div className="py-1 first:mt-0 popout-content">{children}</div>
      {type === 'comment' && <div className={`font-bold italic ${types[type].text}`}>{by}</div>}
    </div>
  </div>
)

const CompactPopout = ({ by, children, compact, dense, hideable, type, title, setHide }) => (
  <div
    className={`relative ${dense ? 'my-1' : 'my-8'} ${types[type].bg} -ml-4 -mr-4 sm:ml-0 sm:mr-0`}
  >
    <div
      className={`
        border-l-8 px-4 rounded
        shadow text-base ${types[type].border}
        flex flex-row items-center
        ${dense ? 'py-2' : 'py-4'}
      `}
    >
      <PopoutTitle {...{ by, compact, hideable, setHide, title, type }} />
      <div className="popout-content">{children}</div>
    </div>
  </div>
)

const PopoutTitle = ({ by, compact, hideable, setHide, title, type }) => (
  <div className={`font-bold flex flex-row gap-1 items-end justify-between`}>
    <div className={`font-bold pr-2 ${types[type].text}`}>
      {title ? title : types[type].title ? types[type].title : type.toUpperCase()}
    </div>
    {type === 'comment' && by && (
      <span className={`font-normal text-base pr-2 ${types[type].text}`}>
        {' '}
        by <b>{by}</b>
      </span>
    )}
    {hideable && (
      <button
        onClick={() => setHide(true)}
        className={`${types[type].text} hover:text-neutral hover:cursor-pointer`}
        title="Close"
      >
        <CloseIcon />
      </button>
    )}
  </div>
)
