import React from 'react'
import { LineDrawingWrapper } from './shared.mjs'

/*
 * This strokeScale factor is used to normalize the stroke across
 * designs so we have a consistent look when showing our collection
 */
const strokeScale = 1.3

/**
 * A linedrawing component for Alan
 *
 * @component
 * @param {object} props - All component props
 * @param {string} props.className - Any CSS classes to apply
 * @param {number} props.stroke - The stroke width to apply
 * @returns {JSX.Element}
 */
export const Alan = ({ className, stroke = 1 }) => (
  <LineDrawingWrapper viewBox="0 0 260 260" {...{ className, stroke }}>
    <Front stroke={stroke * strokeScale} />
  </LineDrawingWrapper>
)

/**
 * A linedrawing component for the front of Alan
 *
 * @component
 * @param {object} props - All component props
 * @param {string} props.className - Any CSS classes to apply
 * @param {number} props.stroke - The stroke width to apply
 * @returns {JSX.Element}
 */
export const AlanFront = Alan

/*
 * SVG elements for the front
 */
const Front = ({ stroke }) => (
  <>
    <path
      key="outline"
      d="M 65.13,65.29 a 64.87,15.69 0 1 0 129.75,0 a 64.87,15.69 0 1 0 -129.75,0 z
      M 65.25,64.31 L 46.13,138.59
      M 194.75,64.31 L 213.87,138.59
      M 46.13,138.59 A 84.03,20.33 0 1 0 213.87,138.59
      M 46.46,137.30 L 15.21,176.82
      M 213.54,137.30 L 244.79,176.82
      M 15.21,176.82 A 116.87,28.27 0 1 0 244.79,176.82"
    />
  </>
)
