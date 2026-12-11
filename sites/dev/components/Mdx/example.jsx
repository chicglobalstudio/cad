import { usePath } from 'hooks/usePath'
import { Tab, Tabs } from '@freesewing/react/components/Tab'
import { pluginFlip } from '@freesewing/plugin-flip'
import { pluginGore } from '@freesewing/plugin-gore'
import { pluginPathUtils } from '@freesewing/plugin-path-utils'
import { pluginRingsector } from '@freesewing/plugin-ringsector'
import { i18n as pluginI18n } from '@freesewing/plugin-annotations'
import { Design } from '@freesewing/core'
import { load } from 'js-yaml'
import { Pattern } from '@freesewing/react/components/Pattern'
import { Xray } from '@freesewing/react/components/Xray'
import Markdown from 'react-markdown'
import { Highlight } from '@freesewing/react/components/Highlight'
import { Popout } from '@freesewing/react/components/Popout'

// Get code from children
export const asText = (reactEl) => {
  if (reactEl) {
    if (typeof reactEl.props.children === 'string') return reactEl.props.children
    if (Array.isArray(reactEl.props.children)) {
      return reactEl.props.children.map((el) => (typeof el === 'string' ? el : asText(el))).join('')
    }
    if (typeof reactEl.props.children === 'object') return asText(reactEl.props.children)
  }

  return ''
}

// Returns a FreeSewing pattern based on code in children
const buildPattern = (
  children,
  settings = { margin: 5 },
  tutorial = false,
  paperless = false,
  pathname = ''
) => {
  let code = asText(children)
  // FIXME: Refactor to not use eval
  let draft
  if (code.split('\n')[0].includes('function')) {
    code = '(' + code.split('(').slice(1).join('(')
    code = code.split(')')
    code = code[0] + ') => ' + code.slice(1).join(')')
  }
  try {
    draft = eval(code)
  } catch (err) {
    console.log(`Error in pattern code at ${pathname}`)
  }
  const part = {
    draft: draft,
    name: tutorial ? 'tutorial.bib' : 'example',
    measurements: tutorial ? [] : ['head'],
    options: tutorial
      ? {
          neckRatio: { pct: 80, min: 70, max: 90, menu: 'fit' },
          widthRatio: { pct: 45, min: 35, max: 55, menu: 'style' },
          lengthRatio: { pct: 75, min: 55, max: 85, menu: 'style' },
        }
      : {},
    plugins: [pluginFlip, pluginGore, pluginPathUtils, pluginRingsector],
  }
  const design = new Design({
    parts: [part],
    data: tutorial ? { name: 'Tutorial', version: '0.0.1' } : { name: 'Example', version: '0.0.1' },
  })
  if (tutorial) settings.measurements = { head: 380 }
  if (paperless) settings.paperless = true

  return new design(settings)
}

// Handles display of pattern in mormal or xray mode
export const ShowPattern = ({ renderProps, logs, mode = 'normal' }) => {
  if (!renderProps) return null

  if (logs.pattern.error.length > 0 || logs.sets[0].error.length > 0)
    return (
      <div className="max-w-full p-4">
        <PatternErrors logs={logs} />
      </div>
    )

  const props = {
    renderProps,
    strings: pluginI18n.en,
    className: "freesewing pattern text-base-content",
  }

  return mode === 'xray' ? (
    <Xray {...props} />
  ) : (
    <Pattern {...props} />
  )
}

const PatternErrors = ({ logs }) => {
  const lines = { pattern: [], set: [] }
  for (const line of logs.pattern?.error || []) lines.pattern.push(line)
  for (const line of logs.sets?.[0]?.error || []) lines.set.push(line)

  return (
    <Popout type="error">
      {lines.pattern}
      {lines.set}
    </Popout>
  )
}

// Wrapper component dealing with the tabs and code view
export const Example = ({
  children,
  caption,
  tutorial,
  previewFirst,
  withHead,
  paperless,
  settings,
  patternProps,
}) => {
  // Help in case of errors
  const { pathname } = usePath()
  if (settings)
    settings = {
      margin: 5,
      ...load(settings),
    }
  else settings = { margin: 5 }
  if (withHead) settings.measurements = { head: 300 }

  if (children && !patternProps) {
    const pattern = buildPattern(children, settings, tutorial, paperless, pathname)

    // Check that it's a valid pattern
    if (!pattern.sample) return null

    patternProps = {
      renderProps: settings.sample
        ? pattern.sample().getRenderProps()
        : pattern.draft().getRenderProps(),
      logs: pattern.getLogs(),
    }
  }

  const tabs = []
  const tabNames = []
  tabs.push(
    <Tab>
      <ShowPattern {...patternProps} />
    </Tab>
  )
  tabNames.push('Preview')
  if (children) {
    const codeTab = <Tab>{children}</Tab>
    if (tutorial && !previewFirst) {
      tabs.unshift(codeTab)
      tabNames.unshift('Code')
    } else {
      tabs.push(codeTab)
      tabNames.push('Code')
    }
  }
  tabs.push(
    <Tab>
      <ShowPattern {...patternProps} mode="xray" />
    </Tab>
  )
  tabNames.push('Inspector')

  return (
    <div className="my-8">
      <Tabs tabs={tabNames}>{tabs}</Tabs>
      {caption && (
        <div className="caption">
          <Markdown>{caption}</Markdown>
        </div>
      )}
    </div>
  )
}
