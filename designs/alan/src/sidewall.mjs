import { cutReversible, draftRing, ringDimensions, ringTitle } from './shared.mjs'
import { profile } from './profile.mjs'

function draftAlanSidewall(props) {
  const { macro, options, points, store, part } = props
  const headRadius = store.get('sidewallHeadRadius')
  const otherRadius = store.get('sidewallTopRadius')

  draftRing(props, headRadius, otherRadius)

  /*
   * Annotations
   */
  cutReversible(store, options.panels)

  macro('grainline', { from: points.outerMid, to: points.innerMid })

  ringTitle(props, { headRadius, otherRadius, nr: 2, title: 'sidewall' })

  /*
   * Full scalebox (102 x 51 mm) if the piece has room for it, or else the small one.
   * It sits on the other side of the grainline, turned to follow the curve of the piece
   */
  const middle = (headRadius + otherRadius) / 2
  const toDegrees = 180 / Math.PI
  const boxAngle = (68 / middle) * toDegrees
  const [boxWidth, boxHeight, margin] = [102, 51, 4]
  const innerEdge = middle - boxHeight / 2
  const outerCorner = Math.hypot(middle + boxHeight / 2, boxWidth / 2)
  const sideCorner = boxAngle + Math.atan((boxWidth / 2 + margin) / innerEdge) * toDegrees
  const halfPiece = ((store.get('headArc') / options.panels / headRadius) * toDegrees) / 2
  const fits =
    innerEdge - margin > otherRadius && outerCorner + margin < headRadius && sideCorner < halfPiece

  const middlePoint = points.tip.shiftTowards(points.outerMid, middle)
  if (fits) {
    points.scalebox = middlePoint.rotate(-1 * boxAngle, points.tip)
    macro('scalebox', { at: points.scalebox, rotate: -1 * boxAngle })
  } else {
    points.scalebox = middlePoint.shift(180, 25)
    macro('miniscale', { at: points.scalebox })
  }

  ringDimensions(props)

  return part
}

export const sidewall = {
  name: 'alan.sidewall',
  after: profile,
  draft: draftAlanSidewall,
}
