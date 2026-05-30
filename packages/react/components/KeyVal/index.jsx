import React, { useState, useContext } from 'react'
import { copyToClipboard } from '@freesewing/utils'
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'

/**
 * A component to display key/value pairs
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.small = false] - Set this to render a small version
 * @param {string} [props.color = primary] - The DaisyUI color to apply
 * @param {boolean} [props.href = false] - Set this to make this a link
 * @param {string} props.k - The key to display (key is a reserved react prop, so we use k)
 * @param {boolean} [props.onClick = false] - Set this to make this a button
 * @param {string} props.val - The value to display
 * @returns {JSX.Element}
 */
export const KeyVal = ({
  k,
  val,
  color = 'primary',
  small = false,
  href = false,
  onClick = false,
  copyVal = false,
  copyKey = false,
  Link = false,
}) => {
  const setCopied = useState(false)[1]
  const { setLoadingStatus } = useContext(LoadingStatusContext)

  let colorClasses1 = primaryClasses1
  if (color === 'secondary') colorClasses1 = secondaryClasses1
  else if (color === 'neutral') colorClasses1 = neutralClasses1
  else if (color === 'accent') colorClasses1 = accentClasses1
  else if (color === 'info') colorClasses1 = infoClasses1
  else if (color === 'warning') colorClasses1 = warningClasses1
  else if (color === 'success') colorClasses1 = successClasses1
  else if (color === 'error') colorClasses1 = errorClasses1
  let colorClasses2 = primaryClasses2
  if (color === 'secondary') colorClasses2 = secondaryClasses2
  else if (color === 'neutral') colorClasses2 = neutralClasses2
  else if (color === 'accent') colorClasses2 = accentClasses2
  else if (color === 'info') colorClasses2 = infoClasses2
  else if (color === 'warning') colorClasses2 = warningClasses2
  else if (color === 'success') colorClasses2 = successClasses2
  else if (color === 'error') colorClasses2 = errorClasses2

  if (href)
    return <LinkKeyVal {...{ k, val, color, small, href, colorClasses1, colorClasses2, Link }} />

  const inner = (
    <>
      <span
        className={`${sharedClasses} ${small ? 'rounded-l' : 'rounded-l-lg'} ${colorClasses1} ${small ? 'text-xs' : ''} pr-0.5`}
      >
        {k}
      </span>
      <span
        className={`${sharedClasses} ${small ? 'rounded-r' : 'rounded-r-lg'} ${colorClasses2} ${small ? 'text-xs' : ''} pl-0.5`}
      >
        {val}
      </span>
    </>
  )

  return onClick === false ? (
    <button
      className="daisy-btn-ghost p-0 hover:cursor-pointer"
      onClick={() => {
        copyToClipboard(copyVal ? copyVal : val)
        handleCopied(setCopied, setLoadingStatus, copyKey ? copyKey : k)
      }}
    >
      {inner}
    </button>
  ) : (
    <button
      className="daisy-btn-ghost p-0"
      onClick={typeof onClick === 'function' ? onClick : null}
    >
      {inner}
    </button>
  )
}

const LinkKeyVal = ({
  k,
  val,
  small = false,
  href = false,
  colorClasses1,
  colorClasses2,
  Link = false,
}) => {
  const inner = (
    <>
      <span
        className={`${sharedClasses} ${small ? 'rounded-l' : 'rounded-l-lg'} ${colorClasses1} ${small ? 'text-xs' : ''} pr-0.5`}
      >
        {k}
      </span>
      <span
        className={`${sharedClasses} ${small ? 'rounded-r' : 'rounded-r-lg'} ${colorClasses2} ${small ? 'text-xs' : ''} pl-0.5`}
      >
        {val}
      </span>
    </>
  )
  const linkProps = {
    className: 'daisy-btn-ghost p-0 hover:no-underline hover:bg-transparent',
    href: href,
  }

  return Link ? <Link {...linkProps}>{inner}</Link> : <a {...linkProps}>{inner}</a>
}

/*
 * If we configure the tailwind classes dynamically, they won't be picked up
 * So let's create a component for each color
 */
const sharedClasses = `px-1 text-sm font-medium whitespace-nowrap border-2 border-solid`
const primaryClasses1 = `text-primary-content bg-primary border-primary`
const primaryClasses2 = `text-primary border-primary`
const secondaryClasses1 = `text-secondary-content bg-secondary border-secondary`
const secondaryClasses2 = `text-secondary border-secondary`
const neutralClasses1 = `text-neutral-content bg-neutral border-neutral`
const neutralClasses2 = `text-neutral border-neutral`
const accentClasses1 = `text-accent-content bg-accent border-accent`
const accentClasses2 = `text-accent border-accent`
const infoClasses1 = `text-info-content bg-info border-info`
const infoClasses2 = `text-info border-info`
const warningClasses1 = `text-warning-content bg-warning border-warning`
const warningClasses2 = `text-warning border-warning`
const successClasses1 = `text-warning-content bg-success border-success`
const successClasses2 = `text-success border-success`
const errorClasses1 = `text-error-content bg-error border-error`
const errorClasses2 = `text-error border-error`

const handleCopied = (setCopied, setLoadingStatus, label) => {
  setCopied(true)
  setLoadingStatus([
    true,
    label ? `${label} copied to clipboard` : 'Copied to clipboard',
    true,
    true,
  ])
  setTimeout(() => setCopied(false), 1000)
}
