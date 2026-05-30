import React from 'react'

/**
 * A component to display a number or character inside a circle
 *
 * @component
 * @param {object} props - All component props
 * @param {number|string} props.nr - The number to display
 * @param {string} [props.color = secondary] - One of the DaisyUI color names
 * @returns {JSX.Element}
 */
export const NumberCircle = ({ nr, color = 'secondary' }) => (
  <span
    className={`p-2 w-8 h-8 flex flex-col items-center justify-center shrink-0 rounded-full text-center p-0 py-2 bg-${
      color
    } text-${color}-content border-2 border-base-100`}
  >
    {nr}
  </span>
)
