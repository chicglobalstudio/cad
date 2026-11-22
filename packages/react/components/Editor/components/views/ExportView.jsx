// Dependencies
import { linkClasses, horFlexClasses, buildEditorUrl, clone } from '@freesewing/utils'
import { useDesignTranslation } from '../../../../hooks/useDesignTranslation/index.jsx'
import { handleExport } from '../../lib/export/index.mjs'
import { translateStrings } from '../../../Pattern/index.jsx'
// Hooks
import React, { useState } from 'react'
// Components
import { H1, H2, H3, H5 } from '@freesewing/react/components/Heading'
import { MobileMenu } from '../MobileMenu.jsx'
import { CopyToClipboardButton } from '@freesewing/react/components/Button'
import { Highlight } from '@freesewing/react/components/Highlight'
import { EditIcon, CodeIcon, TipIcon, PrintIcon } from '@freesewing/react/components/Icon'

/**
 * This is the export view, it allows you to export your pattern in a variety of formats
 *
 * @param {Object} props - All the props
 * @param {Function} props.config - The editor configuration
 * @param {Object} props.state - The editor state object
 * @param {Object} props.update - Helper object for updating the editor state
 */
export const ExportView = (props) => {
  const { config, state, update } = props
  const { settings = {} } = state // Guard against undefined settings
  const setLink = useState(false)[1]
  const setFormat = useState(false)[1]

  const { protocol, port } = window.location
  const site =
    (protocol === 'https:' && port === 443) || (protocol === 'http:' && port === 80)
      ? `${window.location.protocol}//${window.location.hostname}`
      : `${window.location.protocol}//${window.location.hostname}:${window.location.port}`
  const noMeasurementsState = clone(state)
  delete noMeasurements.settings.measurements
  const urls = {
    a: `${site}${buildEditorUrl(state)}`,
    b: `${site}${buildEditorUrl({
      ...state,
      settings: {
        ...state.settings,
        measurements: {},
      },
    })}`,
  }

  const translations = useDesignTranslation(props.design)

  const exportProps = {
    design: props.design,
    Design: props.Design,
    ui: props.state.ui,
    settings,
    setLink,
    setFormat,
    startLoading: update.startLoading,
    stopLoading: update.stopLoading,
    t: (string) => translateStrings([string], translations),
  }

  return (
    <>
      <MobileMenu state={state} {...{ config, update }} />
      <div className="m-auto mt-8 max-w-7xl px-4 mb-16">
        <H1>Export Pattern</H1>
        <H2>Share your pattern</H2>
        <p>If you merely want to share your pattern with others, you can copy these URLs:</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-2 ">
          <CopyToClipboardButton
            content={urls.a}
            btnClasses="btn tw-btn-neutral"
            label="Pattern and Measurements URL"
            onCopy={() => {
              console.log('handler called')
              update.notifySuccess('Pattern and Measurements URL copied to clipboard')
            }}
          >
            Pattern and Measurements
          </CopyToClipboardButton>
          <CopyToClipboardButton
            content={urls.b}
            btnClasses="btn tw-btn-neutral"
            label="Pattern URL"
            onCopy={() => {
              console.log('handler called')
              update.notifySuccess('Pattern URL copied to clipboard')
            }}
          >
            Pattern only
          </CopyToClipboardButton>
        </div>
        <details className="pt-2">
          <summary>
            <span className={linkClasses}>Explain these buttons</span>
          </summary>
          <div className="ml-4 border-l-2 pl-4">
            <H5>Pattern and Measurements</H5>
            <p>
              Use the <b>Pattern and Measurements</b> URL to share this pattern exactly as-is,
              including the measurements used to generate it:
            </p>
            <Highlight noCopy title="URL" language="URL">
              {urls.a}
            </Highlight>
            <div className="text-sm -mt-3 flex flex-row gap-2 items-center pl-4 mb-4">
              <TipIcon className="w-5 h-5 text-success" />
              Use this to allow others to troubleshoot your pattern.
            </div>
            <H5>Pattern only</H5>
            <p>
              Use the <b>Pattern only</b> to share this pattern as-is, but without measurements:
            </p>
            <Highlight noCopy title="URL" language="URL">
              {urls.b}
            </Highlight>
            <div className="text-sm -mt-3 flex flex-row gap-2 items-center pl-4">
              <TipIcon className="w-5 h-5 text-success" />
              Use this to allow others to recreate this pattern for themselves.
            </div>
          </div>
        </details>
        <H2>Export for printing</H2>
        <p>You can export your pattern in a variety of page formats for printing:</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          <div className="flex flex-col gap-2">
            <H3>ISO paper sizes</H3>
            {['a4', 'a3', 'a2', 'a1', 'a0'].map((format) => (
              <button
                key={format}
                className={`${horFlexClasses} btn btn-primary uppercase`}
                onClick={() => exportPattern({ ...exportProps, format })}
              >
                <PrintIcon />
                {format} PDF
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <H3>Other paper sizes</H3>
            {['letter', 'legal', 'tabloid', 'arch d', 'arch e'].map((format) => (
              <button
                key={format}
                className={`${horFlexClasses} btn btn-primary uppercase`}
                onClick={() => exportPattern({ ...exportProps, format })}
              >
                <PrintIcon />
                {format} PDF
              </button>
            ))}
          </div>
        </div>
        <H2>Export for editing</H2>
        <p>
          We recommend SVG for editing, but we also provide a full-sized PDF if you prefer that.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-2">
          {['svg', 'pdf'].map((format) => (
            <button
              key={format}
              className={`${horFlexClasses} btn btn-primary uppercase`}
              onClick={() => exportPattern({ ...exportProps, format })}
            >
              <EditIcon />
              {format}
            </button>
          ))}
        </div>
        <H2>Export as code</H2>
        <p>This is all you need to reconstruct this pattern using FreeSewing&apos; software:</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-2">
          {['json', 'yaml'].map((format) => (
            <button
              key={format}
              className={`${horFlexClasses} btn btn-primary uppercase`}
              onClick={() => exportPattern({ ...exportProps, format })}
            >
              <CodeIcon />
              {format}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

export function exportPattern(props) {
  if (props.setLink) props.setLink(false)
  if (props.setFormat) props.setFormat(props.format)

  handleExport({
    ...props,
    onComplete: (e) => (e.data?.link ? props.setLink(e.data.link) : null),
    onError: (e) => (e.data?.error ? props.stopLoading('export', e.data.error.message) : null),
  })
}
