import { colors } from '@freesewing/plugin-theme'

/*
 * The background color to use in inverted mode
 */
export const invertedBackgroundColor = '#000000'

/*
 * The colors to use for pattern lines and text in inverted mode.
 * Neutral lines become white; colored roles (grainline, marks, darts, ...)
 * keep their hue but are brightened for high contrast on black.
 */
export const invertedColors = {
  base: '#ffffff',
  fabric: '#ffffff',
  lining: '#46ecd5',
  interfacing: '#d4d4d4',
  canvas: '#fbbf24',
  various: '#ff6467',
  note: '#a684ff',
  mark: '#60a5fa',
  contrast: '#f472b6',
}

/*
 * Inline style to apply to the container of a React-rendered pattern
 * when inverted mode is enabled. It sets a black background and forces
 * all pattern colors (which are CSS variables) to their high-contrast
 * inverted equivalents.
 */
export const invertedStyle = {
  background: invertedBackgroundColor,
  color: invertedColors.base,
  '--pattern-fabric': invertedColors.fabric,
  '--pattern-lining': invertedColors.lining,
  '--pattern-interfacing': invertedColors.interfacing,
  '--pattern-canvas': invertedColors.canvas,
  '--pattern-various': invertedColors.various,
  '--pattern-note': invertedColors.note,
  '--pattern-mark': invertedColors.mark,
  '--pattern-contrast': invertedColors.contrast,
}

/**
 * Transform a rendered SVG (a string) for inverted mode:
 * - Replace all theme colors with their high-contrast inverted equivalents
 * - Inject a black background rectangle
 *
 * @param {string} svg - The rendered SVG as a string
 * @return {string} svg - The transformed SVG
 */
export function invertedSvg(svg) {
  // Replace all theme colors with their inverted equivalents
  for (const [role, color] of Object.entries(colors)) {
    if (invertedColors[role]) svg = svg.replaceAll(`: ${color};`, `: ${invertedColors[role]};`)
  }
  // The paperless grid uses hardcoded grays that are hard to see on black
  for (const gray of ['#555', '#777', '#999']) {
    svg = svg.replaceAll(`stroke: ${gray};`, `stroke: ${invertedColors.interfacing};`)
  }

  // Inject a black background rectangle right after the opening svg tag
  const tagEnd = svg.indexOf('>', svg.indexOf('<svg')) + 1
  return (
    svg.slice(0, tagEnd) +
    `<rect x="0" y="0" width="100%" height="100%" fill="${invertedBackgroundColor}" stroke="none" />` +
    svg.slice(tagEnd)
  )
}
