import React, { useState } from 'react'
import {
  withinPartBounds,
  defaultComponents as patternComponents,
} from '@freesewing/react/components/Pattern'
import { H5, H6 } from '@freesewing/react/components/Heading'
import { KeyVal } from '@freesewing/react/components/KeyVal'
import { round } from '@freesewing/utils'

export const PointXray = ({
  stackName,
  pointName,
  part,
  point,
  settings,
  components,
  strings,
  drillProps = {},
}) => {
  // Don't include parts outside the part bounding box
  if (!withinPartBounds(point, part)) return null

  const { info = {}, highlight = [], toggleHighlight } = drillProps

  /*
   * We use the Point component from Pattern here
   * If we would extract Point from the components passed down,
   * we'd create a recursion loop as the Point we call below
   * would be this very PointXray component.
   */
  const { Point } = patternComponents

  /*
   * If this point needs to be highlighted
   */
  const hlid = `${stackName}.points.${pointName}`
  const doHighlight = highlight.indexOf(hlid)
  const highlightIndex = doHighlight % 10

  return (
    <>
      <Point
        {...{ stackName, pointName, part, point, settings, components, strings, drillProps }}
      />
      {doHighlight === -1 ? null : (
        <g className="highlight-point" style={{ transformBox: 'fill-box' }}>
          <circle cx={point.x} cy={point.y} r={15 * (settings.scale || 1)} />
          <path
            d={`M ${point.x - 10.5},${point.y - 10.5} l 21,21 M ${point.x + 10.5},${point.y - 10.5} l -21,21`}
          />
        </g>
      )}
      <circle
        cx={point.x}
        cy={point.y}
        r={1.5 * (settings.scale || 1)}
        className="opacity-70 hover:cursor-pointer hover:stroke-lg"
        style={{ stroke: 'var(--pattern-contrast)' }}
      />
      <g className="hover:cursor-pointer opacity-0 hover:opacity-100">
        <circle
          cx={point.x}
          cy={point.y}
          r={5 * (settings.scale || 1)}
          style={{
            stroke: 'none',
            fill: 'var(--pattern-lining)',
          }}
          className="hover:cursor-pointer opacity-0 hover:opacity-30"
          onClick={() =>
            info?.set
              ? info.set(
                  <PointXrayInfo
                    {...{ point, pointName, part, stackName, toggleHighlight, highlight, hlid }}
                  />
                )
              : null
          }
        ></circle>
        <text x={point.x + 3} y={point.y} className="text-sm pointer-events-none">
          <tspan>{pointName}</tspan>
          <tspan x={point.x + 3} dy={5}>
            {round(point.x)},{round(point.y)}
          </tspan>
        </text>
      </g>
    </>
  )
}

export const PointXrayInfo = ({
  point,
  pointName,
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
        Point <code>{pointName}</code> of <code>{stackName}</code>
      </H5>
      <H6>
        <div className="w-full flex flex-row items-center gap-1 justify-between">
          <span>Coordinates</span>
          <button
            className="btn btn-primary btn-sm btn-outline"
            onClick={() => setRounded(!rounded)}
          >
            {rounded ? 'Show raw' : 'Show rounded'}
          </button>
        </div>
      </H6>
      <div className="flex flex-row flex-wrap gap-1 items-center">
        <KeyVal k="x" val={rounder(point.x)} />
        <KeyVal k="y" val={rounder(point.y)} />
      </div>
      {Object.keys(point.attributes.list).length > 0 ? (
        <>
          <H6>Attributes</H6>
          <div className="flex flex-row flex-wrap gap-1 items-center">
            {Object.entries(point.attributes.list).map(([k, val]) => (
              <KeyVal color="secondary" key={k} k={k} val={val} />
            ))}
          </div>
        </>
      ) : null}
      {typeof toggleHighlight === 'function' && hlid ? (
        <button
          className="btn btn-primary btn-sm w-full mt-4"
          onClick={(evt) => toggleHighlight(hlid, evt)}
        >
          {highlight.includes(hlid) ? 'Unhighlight' : 'Highlight'} Point
        </button>
      ) : null}
    </div>
  )
}
