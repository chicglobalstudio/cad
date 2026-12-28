/*
 * Draws a truncated cone laid flat: a ring segment between two radii.
 * The head line is the seam shared by the sidewall and the brim.
 *
 * @param {object} props - The props passed to the draft method
 * @param {number} headRadius - Distance from the tip of the cone to the head line
 * @param {number} otherRadius - Distance from the tip of the cone to the other edge
 */
export function draftRing(
  { Path, Point, options, paths, points, sa, snippets, Snippet, store },
  headRadius,
  otherRadius
) {
  // The length of the head line gives us the angle of the segment
  const headArc = store.get('headArc') / options.panels
  const angle = (headArc / headRadius) * (180 / Math.PI)

  // Tip of the cone. The piece hangs below it, centered on the vertical
  points.tip = new Point(0, 0)
  points.headStart = points.tip.shift(270 - angle / 2, headRadius)
  points.headEnd = points.tip.shift(270 + angle / 2, headRadius)
  points.otherStart = points.tip.shift(270 - angle / 2, otherRadius)
  points.otherEnd = points.tip.shift(270 + angle / 2, otherRadius)

  paths.head = new Path().move(points.headStart).circleSegment(angle, points.tip).hide()
  paths.other = new Path().move(points.otherStart).circleSegment(angle, points.tip).hide()

  // Notches divide the head line in equal parts. The notches on the other edge
  // sit on the line that runs from the tip of the cone through the first ones
  const parts = options.panels === 1 ? 4 : 2
  for (let i = 1; i < parts; i++) {
    points[`headNotch${i}`] = paths.head.shiftFractionAlong(i / parts)
    points[`otherNotch${i}`] = points.tip.shiftTowards(points[`headNotch${i}`], otherRadius)
    snippets[`headNotch${i}`] = new Snippet('notch', points[`headNotch${i}`])
    snippets[`otherNotch${i}`] = new Snippet('notch', points[`otherNotch${i}`])
  }

  // Go around the piece: outer edge first, then back along the inner edge
  const headIsOuter = headRadius > otherRadius
  const [outer, inner] = headIsOuter ? ['head', 'other'] : ['other', 'head']
  points.outerMid = points.tip.shift(270, Math.max(headRadius, otherRadius))
  points.innerMid = points.tip.shift(270, Math.min(headRadius, otherRadius))

  paths.seam = paths[outer]
    .clone()
    .unhide()
    .line(points[`${inner}End`])
    .join(paths[inner].reverse())
    .line(points[`${outer}Start`])
    .close()
    .addClass('fabric')

  if (sa) {
    const outerRadius = Math.max(headRadius, otherRadius) + sa
    const innerRadius = Math.min(headRadius, otherRadius) - sa
    const away = { Start: 180 - angle / 2, End: angle / 2 }
    for (const side of ['Start', 'End']) {
      const direction = side === 'Start' ? 270 - angle / 2 : 270 + angle / 2
      points[`saOuter${side}`] = points.tip.shift(direction, outerRadius)
      points[`saInner${side}`] = points.tip.shift(direction, innerRadius)
      points[`saOuterCorner${side}`] = points[`saOuter${side}`].shift(away[side], sa)
      points[`saInnerCorner${side}`] = points[`saInner${side}`].shift(away[side], sa)
    }
    paths.sa = new Path()
      .move(points.saOuterStart)
      .circleSegment(angle, points.tip)
      .line(points.saOuterCornerEnd)
      .line(points.saInnerCornerEnd)
      .line(points.saInnerEnd)
      .circleSegment(-1 * angle, points.tip)
      .line(points.saInnerCornerStart)
      .line(points.saOuterCornerStart)
      .line(points.saOuterStart)
      .close()
      .addClass('fabric sa')
  }
}

/*
 * The hat is reversible: outside and inside use the same pieces.
 * All pieces are symmetric, so there is no need to mirror them
 */
export const cutReversible = (store, cut) =>
  store.cutlist.setCut([
    { cut, from: 'fabric', identical: true },
    { cut, from: 'lining', identical: true },
  ])

/*
 * Dimensions for paperless patterns, shared by the sidewall and the brim
 */
export function ringDimensions({ macro, paths, points, sa }) {
  macro('ld', { id: 'width', from: points.otherEnd, to: points.headEnd, d: 15 + sa })
  macro('pd', { id: 'headArc', path: paths.head, d: 8 })
  macro('pd', { id: 'otherArc', path: paths.other, d: 8 })
}

/*
 * Title next to the grainline, turned to follow the curve of the piece
 * and scaled down only when the piece is too narrow for it
 */
export function ringTitle({ macro, points }, { headRadius, otherRadius, nr, title }) {
  const scale = Math.min(1, Math.abs(headRadius - otherRadius) / 88)
  const middle = (headRadius + otherRadius) / 2
  const angle = ((12 + 52 * scale) / middle) * (180 / Math.PI)
  points.title = points.tip
    .shiftTowards(points.outerMid, middle - 2 * scale)
    .rotate(angle, points.tip)
  macro('title', { at: points.title, nr, title, align: 'center', rotation: -1 * angle, scale })
}
