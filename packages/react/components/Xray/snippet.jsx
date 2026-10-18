import React, { useState } from 'react'
import {
  withinPartBounds,
  defaultComponents as patternComponents,
} from '@freesewing/react/components/Pattern'
import { H5, H6 } from '@freesewing/react/components/Heading'
import { KeyVal } from '@freesewing/react/components/KeyVal'
import { round } from '@freesewing/utils'
import { getProps } from '@freesewing/react/components/Pattern'

export const SnippetXray = ({
  stackName,
  snippetName,
  part,
  partName,
  snippet,
  settings,
  components,
  strings,
  drillProps = {},
}) => {
  const { info = {}, highlight = [], toggleHighlight } = drillProps

  /*
   * We use the Snippet component from Pattern here
   * If we would extract Snippet from the components passed down,
   * we'd create a recursion loop as the Snippet we call below
   * would be this very SnippetXray component.
   */
  const { Snippet } = patternComponents

  /*
   * Whether this snippet needs to be highlighted
   */
  const hlid = `${stackName}.snippets.${snippetName}`
  const doHighlight = highlight.indexOf(hlid)
  const highlightIndex = doHighlight % 10

  return (
    <>
      <g
        onClick={() =>
          info?.set
            ? info.set(
                <SnippetXrayInfo
                  {...{ snippet, snippetName, stackName, highlight, toggleHighlight, hlid }}
                />
              )
            : null
        }
        className="hover:cursor-pointer"
      >
        <Snippet {...{ snippet, settings }} />
      </g>
      {doHighlight === -1 ? null : (
        <g className="highlight-snippet" style={{ transformBox: 'fill-box' }}>
          <path
            className="snippet-box"
            d={`M ${snippet.anchor.x - 15},${snippet.anchor.y - 15} l 0,30 30,0 0,-30 -30,0 z`}
          />
          <path
            d={`M ${snippet.anchor.x - 15},${snippet.anchor.y - 15} l 30,30 M ${snippet.anchor.x + 15},${snippet.anchor.y - 15} l -30,30`}
          />
        </g>
      )}
    </>
  )
}

export const SnippetXrayInfo = ({
  snippet,
  snippetName,
  stackName,
  highlight,
  toggleHighlight,
  hlid,
}) => {
  const [rounded, setRounded] = useState(true)
  const rounder = rounded ? round : (val) => val

  return (
    <div className="max-w-2xl w-full">
      <H5>
        Snippet <code>{snippetName}</code> of <code>{stackName}</code>
      </H5>
      <H6>
        <div className="w-full flex flex-row items-center gap-1 justify-between">
          <span>Anchor Coordinates</span>
          <button
            className="btn btn-primary btn-sm btn-outline"
            onClick={() => setRounded(!rounded)}
          >
            {rounded ? 'Show raw' : 'Show rounded'}
          </button>
        </div>
      </H6>
      <div className="flex flex-row flex-wrap gap-1 items-center">
        <KeyVal k="x" val={rounder(snippet.anchor.x)} />
        <KeyVal k="y" val={rounder(snippet.anchor.y)} />
      </div>
      {Object.keys(snippet.attributes.list).length > 0 ? (
        <>
          <H6>Attributes</H6>
          <div className="flex flex-row flex-wrap gap-1 items-center">
            {Object.entries(snippet.attributes.list).map(([k, val]) => (
              <KeyVal color="secondary" key={k} k={k} val={val} />
            ))}
          </div>
        </>
      ) : null}
      <H6>SVG def</H6>
      <div className="w-full flex flex-row items-center gap-1 justify-between">{snippet.def}</div>
      {typeof toggleHighlight === 'function' && hlid ? (
        <button
          className="btn btn-primary btn-sm w-full mt-4"
          onClick={(evt) => toggleHighlight(hlid, evt)}
        >
          {highlight.includes(hlid) ? 'Unhighlight' : 'Highlight'} Snippet
        </button>
      ) : null}
    </div>
  )
}
