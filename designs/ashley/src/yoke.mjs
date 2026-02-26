import { back } from './back.mjs'
import { pctBasedOn } from '@freesewing/core'

function draftAshleyYoke({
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
  for (const i in paths) paths[i].hide()
  paths.yokePreview.unhide()

  points.waistCenter = points.styleWaistIn.shiftFractionTowards(points.styleWaistOut, 0.5)
  points.hipCenter = points.yokeCrossPoint.shiftFractionTowards(points.yokeOutseamPoint, 0.5)

  paths.yokePreview = new Path()
    .move(points.yokeCrossPoint)
    .line(points.yokeOutseamPoint)
    .line(points.styleWaistOut)
    .line(points.styleWaistIn)
    .line(points.yokeCrossPoint)
    .setClass('various')
    .close()
    .hide()

  const yokeAngle = options.yokeAngle * 100

  points.styleWaistOut = points.styleWaistOut.rotate(yokeAngle, points.waistCenter)
  points.styleWaistIn = points.styleWaistIn.rotate(-yokeAngle, points.waistCenter)

  points.yokeOutseamPoint = points.yokeOutseamPoint.rotate(yokeAngle, points.hipCenter)
  points.yokeCrossPoint = points.yokeCrossPoint.rotate(-yokeAngle, points.hipCenter)

  paths.yokeCurved = new Path()
    .move(points.yokeCrossPoint)
    .line(points.hipCenter)
    .line(points.yokeOutseamPoint)
    .line(points.styleWaistOut)
    .line(points.waistCenter)
    .line(points.styleWaistIn)
    .line(points.yokeCrossPoint)
    .close()
    .setClass('lining')

  return part
}

export const yoke = {
  name: 'ashley.yoke',
  measurements: [],
  from: back,
  options: {
    yokeAngle: {
      pct: 5,
      min: 0,
      max: 10,
      menu: 'style.yoke',
    },
  },
  draft: draftAshleyYoke,
}
