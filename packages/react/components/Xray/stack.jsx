import React, { useState } from 'react'
import {
  getProps,
  defaultComponents as patternComponents,
} from '@freesewing/react/components/Pattern'
import { H5, H6 } from '@freesewing/react/components/Heading'
import { KeyVal } from '@freesewing/react/components/KeyVal'
import { Highlight } from '@freesewing/react/components/Highlight'
import { round, pathLength } from '@freesewing/utils'

const coords = (point) => `${point.x},${point.y}`

export const StackXray = ({ stackName, stack, settings, components, strings, drillProps = {} }) => {
  if (stack.hidden) {
    return null
  }

  /*
   * We use the Stack component from Pattern here
   * If we would extract Stack from the components passed down,
   * we'd create a recursion loop as the Stack we call below
   * would be this very StackXray component.
   */
  const { Stack } = patternComponents
  const { info = {}, highlight = [] } = drillProps

  console.log({ drillProps, stackName, stack, transform: stack.transform })

  /*
   * If this stack needs to be highlighted
   */
  const doHighlight = highlight.indexOf(stackName)
  const highlightIndex = doHighlight % 10

  const output = []
  let prev
  let i = 0
  if (doHighlight !== -1) {
    const d = `
      M ${coords(stack.topLeft)}
      L ${coords({ x: stack.topLeft.x, y: stack.bottomRight.y })}
      L ${coords(stack.bottomRight)}
      L ${coords({ x: stack.bottomRight.x, y: stack.topLeft.y })}
      z
    `
    // Highlight bounding box of the stack
    output.push(
      <path
        key={i + 'highlight'}
        d={d}
        style={{
          stroke: `var(--pattern-color-${highlightIndex})`,
          strokeWidth: '2',
        }}
        strokeDasharray="0.1 5"
        markerStart="none"
        markerEnd="none"
        transform={stack.attributes.list.transform}
      />
    )
    // And add the hovertrap. (only on highlight)
    output.push(
      <path
        key="hovertrap"
        d={d}
        style={{
          stroke: 'var(--pattern-lining)',
          strokeWidth: '5',
        }}
        strokeWidth="12"
        strokeDasharray="20 10"
        transform={stack.attributes.list.transform}
        className="hover:cursor-pointer opacity-0 hover:opacity-30"
        onClick={() => (info?.set ? info.set(<StackXrayInfo {...{ stack, stackName }} />) : null)}
      >
        <animate
          attributeName="stroke-dashoffset"
          from="30"
          to="0"
          dur="2s"
          repeatCount="indefinite"
        />
      </path>
    )
  }

  return (
    <g>
      {output}
      <Stack {...{ stackName, stack, settings, components, strings, drillProps }} />
    </g>
  )
}

const StackXrayInfo = ({ stack, stackName }) => {
  const [rounded, setRounded] = useState(true)
  const rounder = rounded ? round : (val) => val

  return (
    <div className="max-w-2xl">
      <H5>
        Stack <code>{stackName}</code>
      </H5>
      {Object.keys(stack.attributes.list).length > 0 ? (
        <>
          <H6>Attributes</H6>
          <div className="flex flex-row flex-wrap gap-1 items-center">
            {Object.entries(stack.attributes.list).map(([k, val]) => (
              <KeyVal color="secondary" key={k} k={k} val={val} />
            ))}
            <KeyVal
              color={stack.hidden ? 'error' : 'success'}
              k="hidden"
              val={stack.hidden ? 'yes' : 'no'}
            />
          </div>
        </>
      ) : null}
      <H6>Dimensions</H6>
      <table className="table table-auto font-fixed w-full">
        <thead>
          <tr>
            <th>Type</th>
            <th className="flex flex-row flex-wrap items-center justify-between">
              <span>Coordinates</span>
              <button
                className="btn btn-primary btn-sm btn-outline"
                onClick={() => setRounded(!rounded)}
              >
                {rounded ? 'Show raw' : 'Show rounded'}
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="text-right font-bold w-16">TopLeft</td>
            <td className="flex flex-row flex-wrap gap-1 items-center">
              <KeyVal k="x" val={rounder(stack.topLeft.x)} />
              <KeyVal k="y" val={rounder(stack.topLeft.y)} />
            </td>
          </tr>
          <tr>
            <td className="text-right font-bold w-16">BottomRight</td>
            <td className="flex flex-row flex-wrap gap-1 items-center">
              <KeyVal k="x" val={rounder(stack.bottomRight.x)} />
              <KeyVal k="y" val={rounder(stack.bottomRight.y)} />
            </td>
          </tr>
          <tr>
            <td className="text-right font-bold w-16">Width</td>
            <td>
              <KeyVal k="mm" val={rounder(stack.width)} />
            </td>
          </tr>
          <tr>
            <td className="text-right font-bold w-16">Height</td>
            <td>
              <KeyVal k="mm" val={rounder(stack.height)} />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
