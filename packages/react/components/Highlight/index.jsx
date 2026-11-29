// Dependencies
import { dump } from 'js-yaml'
import { isError } from '@freesewing/utils'
// Hooks
import { useState } from 'react'
// Components
import HighlightComponent from 'react-highlight'
import { CopyToClipboardButton } from '@freesewing/react/components/Button'
import { ExpandIcon, CollapseIcon, NowrapIcon, WrapIcon } from '@freesewing/react/components/Icon'

const names = {
  js: 'Javascript',
  bash: 'Bash prompt',
  sh: 'Shell prompt',
  json: 'JSON',
  yaml: 'YAML',
}

export const Highlight = (props) => {
  const [kiosk, setKiosk] = useState(false)
  const [wrapLines, setWrapLines] = useState(true)

  let language = 'txt'
  if (props.language) {
    language = props.language
  }
  if (props.children?.props?.className) {
    language = props.children.props.className.split('-').pop()
    if (language.indexOf('.') !== -1) {
      language = language.split('.')[0]
    }
  }

  const preProps = { language, className: `${language} whitespace-pre-wrap` }
  if (props.raw) {
    preProps.dangerouslySetInnerHTML = { __html: props.raw }
  }

  const content = props.js
    ? isError(props.js)
      ? JSON.stringify('' + props.js, null, 2)
      : language === 'yaml'
        ? dump(props.js)
        : JSON.stringify(props.js, null, 2)
    : props.children

  const wrapperProps = {
    title: props.title,
    language,
    kiosk,
    setKiosk,
    content,
    wrapLines,
    setWrapLines,
  }

  return kiosk ? (
    <KioskWrapper {...wrapperProps}>
      {props.noReact ? (
        <pre {...preProps}>{content}</pre>
      ) : (
        <HighlightComponent {...preProps}>{content}</HighlightComponent>
      )}
    </KioskWrapper>
  ) : (
    <InnerWrapper {...wrapperProps}>
      {props.noReact ? (
        <pre {...preProps}>{content}</pre>
      ) : (
        <HighlightComponent {...preProps}>{content}</HighlightComponent>
      )}
    </InnerWrapper>
  )
}

const InnerWrapper = ({
  title,
  language,
  kiosk,
  setKiosk,
  content,
  wrapLines,
  setWrapLines,
  children,
}) => (
  <div
    className={`code-block-inner-wrapper bg-hljs ${!kiosk || wrapLines ? 'hljs-wrap' : ''} rounded my-4 shadow-lg
  ${kiosk ? '' : 'rounded-lg p-4'}
    `}
  >
    <div
      className={`
      flex flex-row justify-between items-center
      text-xs font-medium text-warning
      border-b border-neutral-content border-opacity-25
      px-4 py-2 pt-3 m-0 lg:text-sm
    `}
    >
      <span>{title ? title : names[language] ? names[language] : language}</span>
      <div className="flex flex-row items-center">
        {kiosk ? (
          <button
            className="btn btn-ghost btn-xs hover:bg-transparent"
            onClick={() => setWrapLines(!wrapLines)}
            title={wrapLines ? 'Do not wrap lines' : 'Wrap lines'}
          >
            {wrapLines ? (
              <NowrapIcon className="w-5 h-5 hover:text-success" />
            ) : (
              <WrapIcon className="w-5 h-5 hover:text-success" />
            )}
          </button>
        ) : null}
        <button
          className="btn btn-ghost btn-xs hover:bg-transparent"
          onClick={() => setKiosk(!kiosk)}
          title={kiosk ? 'Collapse' : 'Expand to full screen'}
        >
          {kiosk ? (
            <CollapseIcon className="w-5 h-5 hover:text-success" />
          ) : (
            <ExpandIcon className="w-5 h-5 hover:text-success" />
          )}
        </button>
        <CopyToClipboardButton
          content={content}
          btnClasses="btn btn-ghost btn-xs hover:bg-transparent"
        />
      </div>
    </div>
    <div className="code-block-code p-4 py-2">{children}</div>
  </div>
)

const KioskWrapper = (props) => (
  <div
    className={`fixed top-0 left-0 m-0 p-0 shadow w-full h-screen backdrop-blur-sm
      bg-neutral z-40 overflow-scroll`}
    onClick={close}
  >
    <InnerWrapper {...props} />
  </div>
)
