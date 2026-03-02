import { pctBasedOn } from '@freesewing/core'

function draftAshleyPocketBack({
  points,
  Point,
  paths,
  Path,
  options,
  complete,
  measurements,
  store,
  macro,
  utils,
  snippets,
  Snippet,
  sa,
  log,
  part,
}) {
  const halfWidth = measurements.seatBack * options.backPocketWidth * 0.5
  const depth = measurements.waistToUpperLeg * options.backPocketDepth

  points.topLeft = new Point(-halfWidth, 0)
  points.topRight = new Point(halfWidth, 0)
  points.bottomLeft = new Point(-halfWidth * 0.9, depth)
  points.bottomRight = new Point(halfWidth * 0.9, depth)
  points.bottomCenter = new Point(0, depth * 1.1)

  paths.seam = new Path()
    .move(points.bottomCenter)
    .line(points.bottomRight)
    .line(points.topRight)
    .line(points.topLeft)
    .line(points.bottomLeft)
    .line(points.bottomCenter)
    .close()

  return part
}

export const pocket_back = {
  name: 'ashley.pocket_back',
  measurements: [],
  options: {
    backPocketWidth: {
      pct: 35,
      min: 15,
      max: 40,
      menu: 'style.pocket',
      ...pctBasedOn('seatBack'),
    },
    backPocketDepth: {
      pct: 45,
      min: 20,
      max: 90,
      menu: 'style.pocket',
      ...pctBasedOn('waistToUpperLeg'),
    },
  },
  draft: draftAshleyPocketBack,
}
