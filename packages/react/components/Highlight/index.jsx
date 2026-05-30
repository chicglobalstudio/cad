import React from 'react'
import { CopyToClipboardButton } from '@freesewing/react/components/Button'

const defaultTitles = {
  js: 'Javascript',
  bash: 'Bash commands',
  sh: 'Shell commands',
  json: 'JSON',
  yaml: 'YAML',
}

/**
 * A React component to highlight code
 *
 * @component
 * @param {object} props - All React props
 * @param {string} [props.language = 'txt'] - The language to highlight
 * @param {JSX.Element} props.children - The React children (this is the code to highlight)
 * @param {bool} [props.raw = false] - Set this to true to not escape tags
 * @param {string} [props.title = false] - Title for the highlight. When
 * language is js, bash, sh, json, or yaml the title will be set accordingly
 * (but you can still pass in a custom one)
 * @param {string} [props.copy = props.children] - Content for the copy to clipboard button, by default this will use props.children
 * @param {bool} [props.noCopy = false]  - Set this to true to not add the copy to clipboard button
 * @returns {JSX.Element}
 */
export const Highlight = ({
  language = 'txt',
  children,
  raw = false,
  title = false,
  copy = false,
  noCopy = false,
}) => {
  if (children?.props?.className) {
    language = children.props.className.split('-').pop()
  }

  const preProps = {
    className: `language-${language} hljs text-base lg:text-lg whitespace-break-spaces overflow-scroll pr-4`,
    // We have to force the background to override the ifm-pre-backround var
    style: {
      backgroundColor: 'var(--code-background-color)',
    },
  }
  if (raw) preProps.dangerouslySetInnerHTML = { __html: raw }

  const label = title ? title : defaultTitles[language] ? defaultTitles[language] : language

  return (
    <div className="hljs my-4">
      <div
        className={`
        flex flex-row justify-between items-center text-xs font-medium text-warning
        mt-1 border-b border-neutral-content border-opacity-25 px-4 py-1 mb-2 lg:text-sm
      `}
      >
        <span>{label}</span>
        {noCopy ? null : <CopyToClipboardButton content={copy ? copy : children} label={label} />}
      </div>
      <pre {...preProps}>{children}</pre>
    </div>
  )
}
