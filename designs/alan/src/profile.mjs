import { pctBasedOn } from '@freesewing/core'

/*
 * This hidden part draws half of the hat, seen from the side.
 * The hat is a stack of two truncated cones: the sidewall and the brim.
 * All dimensions of the other parts are measured on this profile.
 */
function draftAlanProfile({
  Point,
  points,
  measurements,
  absoluteOptions,
  options,
  store,
  utils,
  part,
}) {
  // Circumference at the head line, where the sidewall meets the brim
  const headArc = measurements.head + absoluteOptions.headEase

  // The axis of the hat runs through the center of the head line
  points.center = new Point(0, 0)
  points.axis = points.center.shift(90, 100)
  points.head = points.center.shift(0, headArc / (2 * Math.PI))

  // Going up from the head line: the sidewall. Going down: the brim
  points.top = points.head.shift(180 - options.sidewallAngle, absoluteOptions.sidewallWidth)
  points.edge = points.head.shift(-1 * options.brimAngle, absoluteOptions.brimWidth)
  points.topCenter = new Point(points.center.x, points.top.y)

  // Extend each slope up to the axis to find the tip of each cone
  points.sidewallTip = utils.beamsIntersect(points.top, points.head, points.center, points.axis)
  points.brimTip = utils.beamsIntersect(points.edge, points.head, points.center, points.axis)

  // Measure what we need to flatten the cones
  store.set('headArc', headArc)
  store.set('crownRadius', points.topCenter.dist(points.top))
  store.set('sidewallHeadRadius', points.sidewallTip.dist(points.head))
  store.set('sidewallTopRadius', points.sidewallTip.dist(points.top))
  store.set('brimHeadRadius', points.brimTip.dist(points.head))
  store.set('brimEdgeRadius', points.brimTip.dist(points.edge))

  return part
}

export const profile = {
  name: 'alan.profile',
  measurements: ['head'],
  options: {
    headEase: {
      pct: 3.4,
      min: 0,
      max: 7,
      snap: { metric: 5, imperial: 25.4 / 8 },
      ...pctBasedOn('head'),
      menu: 'fit',
    },
    sidewallWidth: {
      pct: 15.5,
      min: 5,
      max: 26,
      snap: { metric: 5, imperial: 25.4 / 8 },
      ...pctBasedOn('head'),
      menu: 'style',
    },
    sidewallAngle: { deg: 76, min: 70, max: 85, menu: 'style' },
    brimWidth: {
      pct: 10.7,
      min: 2.5,
      max: 15.5,
      snap: { metric: 1, imperial: 25.4 / 16 },
      ...pctBasedOn('head'),
      menu: 'style',
    },
    brimAngle: { deg: 53, min: 30, max: 60, menu: 'style' },
    panels: { count: 1, min: 1, max: 2, menu: 'construction' },
  },
  hide: { self: true },
  draft: draftAlanProfile,
}
