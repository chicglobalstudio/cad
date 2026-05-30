import React from 'react'
import { pluginFlip } from '@freesewing/plugin-flip'
import { pluginGore } from '@freesewing/plugin-gore'
import { pluginRingsector } from '@freesewing/plugin-ringsector'
import { Design } from '@freesewing/core'
import yaml from 'js-yaml'
import { Pattern } from '@freesewing/react/components/Pattern'
import { Xray } from '@freesewing/react/components/Xray'
import Markdown from 'react-markdown'
import Tabs from '../tabs.jsx'
import TabItem from '../tab-item.jsx'

// Extract text content from React children
export const asText = (reactEl) => {
  if (!reactEl) return ''
  if (typeof reactEl === 'string') return reactEl
  if (typeof reactEl.props?.children === 'string') return reactEl.props.children
  if (Array.isArray(reactEl.props?.children)) {
    return reactEl.props.children
      .map((el) => (typeof el === 'string' ? el : asText(el)))
      .join('')
  }
  if (typeof reactEl.props?.children === 'object') return asText(reactEl.props.children)
  return ''
}

const buildPattern = (children, settings = { margin: 5 }, tutorial = false, paperless = false) => {
  let code = asText(children)
  let draft
  if (code.split('\n')[0].includes('function')) {
    code = '(' + code.split('(').slice(1).join('(')
    code = code.split(')')
    code = code[0] + ') => ' + code.slice(1).join(')')
  }
  try {
    // eslint-disable-next-line no-eval
    draft = eval(code)
  } catch (err) {
    console.log('Example eval error:', err, code)
    return null
  }
  const part = {
    draft,
    name: tutorial ? 'tutorial.bib' : 'example',
    measurements: tutorial ? [] : ['head'],
    options: tutorial
      ? {
          neckRatio: { pct: 80, min: 70, max: 90, menu: 'fit' },
          widthRatio: { pct: 45, min: 35, max: 55, menu: 'style' },
          lengthRatio: { pct: 75, min: 55, max: 85, menu: 'style' },
        }
      : {},
    plugins: [pluginFlip, pluginGore, pluginRingsector],
  }
  const design = new Design({
    parts: [part],
    data: tutorial
      ? { name: 'Tutorial', version: '0.0.1' }
      : { name: 'Example', version: '0.0.1' },
  })
  if (tutorial) settings.measurements = { head: 380 }
  if (paperless) settings.paperless = true
  return new design(settings)
}

const ShowPattern = ({ renderProps, logs, mode = 'normal' }) => {
  if (!renderProps) return null
  if (logs?.pattern?.error?.length > 0 || logs?.sets?.[0]?.error?.length > 0) {
    return (
      <div className="tw:p-4">
        <pre className="tw:text-error tw:text-sm">Pattern has errors — check console</pre>
      </div>
    )
  }
  return mode === 'xray' ? (
    <Xray {...{ renderProps }} className="freesewing pattern tw:text-base-content" />
  ) : (
    <Pattern {...{ renderProps }} className="freesewing pattern tw:text-base-content" />
  )
}

export const Example = ({
  children,
  caption,
  tutorial,
  previewFirst,
  withHead,
  paperless,
  settings: settingsProp,
  patternProps,
}) => {
  let settings = { margin: 5 }
  if (settingsProp) {
    try {
      settings = { margin: 5, ...yaml.load(settingsProp) }
    } catch {
      // ignore yaml parse errors
    }
  }
  if (withHead) settings.measurements = { head: 300 }

  if (children && !patternProps) {
    const pattern = buildPattern(children, settings, tutorial, paperless)
    if (!pattern || !pattern.sample) return null
    patternProps = {
      renderProps: settings.sample
        ? pattern.sample().getRenderProps()
        : pattern.draft().getRenderProps(),
      logs: pattern.getLogs(),
    }
  }

  if (!patternProps) return null

  const tabs = [
    <TabItem key="preview" value="preview" label="Preview">
      <ShowPattern {...patternProps} />
    </TabItem>,
  ]

  if (children) {
    const codeTab = (
      <TabItem key="code" value="code" label="Code">
        {children}
      </TabItem>
    )
    if (tutorial && !previewFirst) tabs.unshift(codeTab)
    else tabs.push(codeTab)
  }

  tabs.push(
    <TabItem key="xray" value="xray" label="X-Ray">
      <ShowPattern {...patternProps} mode="xray" />
    </TabItem>
  )

  return (
    <div className="tw:my-8">
      <Tabs>{tabs}</Tabs>
      {caption && (
        <div className="caption">
          <Markdown>{caption}</Markdown>
        </div>
      )}
    </div>
  )
}
