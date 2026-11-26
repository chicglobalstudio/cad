import React, { useContext, useState } from 'react'
import { copyToClipboard } from '@freesewing/utils'
import { CopyIcon, OkIcon } from '@freesewing/react/components/Icon'
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
import { Link as GenericLink } from '@freesewing/react/components/Link'

const handleCopied = (content, setCopied, setLoadingStatus, label, handler = false) => {
  copyToClipboard(content)
  setCopied(true)
  setLoadingStatus([
    true,
    label ? `${label} copied to clipboard` : 'Copied to clipboard',
    true,
    true,
  ])
  setTimeout(() => setCopied(false), 1000)
  if (typeof handler === 'function') handler(content, label)
}

/**
 * A component to copy something to the clipboard
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.element} props.children - The component children
 * @param {string} [props.btnClasses = 'btn btn-ghost hover:border-transparent w:hover:border-transparent hover:shadow-none'] - The content that should be copied to the clipboard
 * @param {string} props.content - The content that should be copied to the clipboard
 * @param {string} props.label - The label to show when the content is copied
 * @param {function} [props.onCopy=false] - An optional handler to call after copying to the clipboard, receives content, label as parameters
 * @param {boolean} props.sup - Set this to true to render as superscript (above the line)
 * @returns {JSX.Element}
 */
export const CopyToClipboardButton = ({
  children,
  content,
  label = false,
  sup = false,
  btnClasses = 'btn btn-ghost hover:border-transparent w:hover:border-transparent hover:shadow-none',
  onCopy = false,
}) => {
  const [copied, setCopied] = useState(false)
  const { setLoadingStatus } = useContext(LoadingStatusContext)

  const style = sup ? 'w-4 h-4 -mt-4 -ml-1' : 'w-5 h-5'

  return (
    <button
      className={
        (copied ? 'text-success ' : '') +
        btnClasses +
        ' w-full lg:w-auto group flex flex-row justify-between'
      }
      onClick={() => handleCopied(content, setCopied, setLoadingStatus, label, onCopy)}
    >
      {sup ? children : null}
      {copied ? (
        <OkIcon
          className={`${style} text-success-content bg-success rounded-full p-1`}
          stroke={4}
        />
      ) : (
        <CopyIcon className={`${style} text-inherit group-hover:text-secondary`} />
      )}
      {sup ? null : children}
    </button>
  )
}

/**
 * A button with an icon and a label, something which we commonly use across our UI.
 *
 * @component
 * @param {object} props - All component props
 * @param {string} [props.btnProps={}] - Any props to pass to the button
 * @param {string} [props.children=[]] - The button children (content)
 * @param {string} [props.className=''] - Any extra classes to add to the button
 * @param {string} [props.title=''] - The button title
 * @param {string} [props.color='primary'] - The main button color, one of DaisyUI's named colors
 * @param {string} [props.href=false] - Set this to render a link instead of a button
 * @param {function} [props.onClick=false] - Set this to render a button instead of a link
 * @returns {JSX.Element}
 */
export const IconButton = ({
  btnProps = {},
  children = [],
  className = 'btn btn-primary',
  href = false,
  onClick = false,
  title = '',
  Link = GenericLink,
}) => {
  const allProps = {
    className,
    title: title,
  }
  if (onClick) {
    allProps.onClick = onClick
    for (const [key, val] of Object.entries(btnProps)) {
      allProps[key] = val
    }
  } else if (href) allProps.href = href
  const inner = (
    <div className="flex flex-row flex-wrap gap-2 lg:gap-6 items-center grow justify-between w-full md:w-auto">
      {children}
    </div>
  )

  return onClick ? (
    <button title={title} {...allProps}>
      {inner}
    </button>
  ) : (
    <Link title={title} {...allProps}>
      {inner}
    </Link>
  )
}

const staticLinkClasses =
  'flex flex-row gap-2 lg:gap-6 items-center grow ' +
  'justify-between w-full md:w-auto hover:no-underline capitalize'
