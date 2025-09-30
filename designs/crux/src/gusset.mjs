import { basepoints } from './basepoints.mjs'

function rotate(
  part,
  angle,
  center,
  clone = true,
  po = [],
  pa = [],
  prefix = 'translated',
  nameFormat = undefined
) {
  const { options, Path, points, paths, store, log } = part.shorthand()
  console.log('here')
  console.log({ to: JSON.parse(JSON.stringify(points)) })
  console.log({ ta: JSON.parse(JSON.stringify(paths)) })

  for (const pathId of pa) {
    // Make sure the path exists
    if (paths[pathId]) {
      const path = clone ? paths[pathId].clone() : paths[pathId]

      const newId = clone
        ? typeof nameFormat == 'function'
          ? nameFormat(pathId, 'path')
          : `${prefix}${capFirst(pathId)}`
        : pathId

      paths[newId] = path.rotate(angle, center)
    }
  }

  for (const pointId of po) {
    // Make sure the point exists
    if (points[pointId]) {
      const point = clone ? points[pointId].clone() : points[pointId]

      const newId = clone
        ? typeof nameFormat == 'function'
          ? nameFormat(pointId, 'point')
          : `${prefix}${capFirst(pointId)}`
        : pointId

      points[newId] = point.rotate(angle, center)
    }
  }
}

function translate(
  part,
  deltaX,
  deltaY,
  clone = true,
  po = [],
  pa = [],
  prefix = 'translated',
  nameFormat = undefined
) {
  const { options, Path, points, paths, store, log } = part.shorthand()
  console.log('here')
  console.log({ to: JSON.parse(JSON.stringify(points)) })
  console.log({ ta: JSON.parse(JSON.stringify(paths)) })

  for (const pathId of pa) {
    // Make sure the path exists
    if (paths[pathId]) {
      const path = clone ? paths[pathId].clone() : paths[pathId]

      const newId = clone
        ? typeof nameFormat == 'function'
          ? nameFormat(pathId, 'path')
          : `${prefix}${capFirst(pathId)}`
        : pathId

      paths[newId] = path.translate(deltaX, deltaY)
    }
  }

  for (const pointId of po) {
    // Make sure the point exists
    if (points[pointId]) {
      const point = clone ? points[pointId].clone() : points[pointId]

      const newId = clone
        ? typeof nameFormat == 'function'
          ? nameFormat(pointId, 'point')
          : `${prefix}${capFirst(pointId)}`
        : pointId

      points[newId] = point.translate(deltaX, deltaY)
    }
  }
}

export const gusset = {
  name: 'crux.gusset',
  from: basepoints,
  options: {
    gussetExtraSpace: { pct: 0, min: 0, max: 100, menu: 'fit' },
  },
  draft: ({
    options,
    Path,
    points,
    paths,
    Snippet,
    snippets,
    sa,
    store,
    measurements,
    complete,
    macro,
    part,
  }) => {
    const deltaX = points.gussetFrontLeg.x - points.gussetBackLeg.x
    const deltaY = points.gussetFrontLeg.y - points.gussetBackLeg.y

    console.log({ pa: JSON.parse(JSON.stringify(paths)) })

    points.gussetBackToP3cp = paths.gussetCrotchBack.ops[1].cp1
    points.gussetP3ToBackcp = paths.gussetCrotchBack.ops[1].cp2
    points.gussetP3ToBackLeg = paths.gussetLegBack.ops[1].cp1
    points.gussetBackLegToP3 = paths.gussetLegBack.ops[1].cp2

    paths.gussetB1 = new Path()
      .move(points.gussetBackLeg.copy())
      .curve(points.gussetBackLeg.copy(), points.gussetBackCp.copy(), points.gussetBack.copy())
      .curve(points.gussetBackToP3cp.copy(), points.gussetP3ToBackcp.copy(), points.p3.copy())
      .curve(
        points.gussetP3ToBackLeg.copy(),
        points.gussetBackLegToP3.copy(),
        points.gussetBackLeg.copy()
      )
      .close()
      .addClass('mark')
      .hide()

    paths.gussetF1 = new Path()
      .move(points.gussetFrontLeg)
      .curve(points.gussetFrontLeg, points.gussetFrontCp, points.gussetFront)
      .join(paths.gussetCrotchFront)
      .join(paths.gussetLegFront)
      .close()
      .addClass('note')
      .hide()

    macro('mirror', {
      clone: false,
      mirror: [points.gussetBackLeg, points.p3],
      points: [
        'gussetBackCp',
        'gussetBack',
        'gussetBackToP3cp',
        'gussetP3ToBackcp',
        'gussetP3ToBackLeg',
        'gussetBackLegToP3',
      ],
    })

    paths.gussetB2 = new Path()
      .move(points.gussetBackLeg)
      .curve(points.gussetBackLeg, points.gussetBackCp, points.gussetBack)
      .curve(points.gussetBackToP3cp, points.gussetP3ToBackcp, points.p3)
      .curve(points.gussetP3ToBackLeg, points.gussetBackLegToP3, points.gussetBackLeg)
      .close()
      .addClass('lining')
      .hide()

    translate(part, deltaX, deltaY, false, [
      'p3',
      'gussetBackCp',
      'gussetBack',
      'gussetBackLeg',
      'gussetBackToP3cp',
      'gussetP3ToBackcp',
      'gussetP3ToBackLeg',
      'gussetBackLegToP3',
    ])

    paths.gussetB3 = new Path()
      .move(points.gussetBackLeg.copy())
      .curve(points.gussetBackLeg.copy(), points.gussetBackCp.copy(), points.gussetBack.copy())
      .curve(points.gussetBackToP3cp.copy(), points.gussetP3ToBackcp.copy(), points.p3.copy())
      .curve(
        points.gussetP3ToBackLeg.copy(),
        points.gussetBackLegToP3.copy(),
        points.gussetBackLeg.copy()
      )
      .close()
      .addClass('canvas')
      .hide()

    const extraSpace =
      (paths.gussetCrotchFront.length() + paths.gussetCrotchBack.length()) *
      options.gussetExtraSpace
    const extraSpacePoint = points.pR.shiftTowards(points.p3, extraSpace)
    const rotateAngle1 =
      points.gussetBackLeg.angle(points.pR) - points.gussetBackLeg.angle(points.p3)
    const rotateAngle2 =
      points.gussetBackLeg.angle(points.pR) - points.gussetBackLeg.angle(extraSpacePoint)

    rotate(part, rotateAngle1 + rotateAngle2, points.gussetBackLeg, false, [
      'p3',
      'gussetBackCp',
      'gussetBack',
      'gussetBackLeg',
      'gussetBackToP3cp',
      'gussetP3ToBackcp',
      'gussetP3ToBackLeg',
      'gussetBackLegToP3',
    ])

    paths.gussetB4 = new Path()
      .move(points.gussetBackLeg)
      .curve(points.gussetBackLeg, points.gussetBackCp, points.gussetBack)
      .curve(points.gussetBackToP3cp, points.gussetP3ToBackcp, points.p3)
      .curve(points.gussetP3ToBackLeg, points.gussetBackLegToP3, points.gussetBackLeg)
      .close()
      .addClass('note')
      .hide()

    points.gussetTopRight = points.gussetFront.copy()
    points.gussetTopLeft = points.gussetBack.copy()
    points.gussetBottom = points.gussetBackLeg.copy()

    const targetRight = paths.gussetFront.length()
    const targetLeft = paths.gussetBack.length()
    let controlRight = points.gussetTopRight.dist(points.gussetFrontCp)
    let controlLeft = points.gussetTopLeft.dist(points.gussetBackCp)
    let controlAngle = points.gussetTopRight.angle(points.gussetTopLeft) + 90
    let iter = 0
    let diff = 0
    do {
      points.gussetTopRightCp = points.gussetTopRight.shift(controlAngle, controlRight)
      paths.seamRight = new Path()
        .move(points.gussetBottom)
        .curve(points.gussetBottom, points.gussetTopRightCp, points.gussetTopRight)
        .hide()

      diff = targetRight - paths.seamRight.length()
      controlRight += diff
      points.gussetTopRight = points.gussetTopRight.shift(controlAngle + 180, diff * 0.2)
      controlAngle = points.gussetTopRight.angle(points.gussetTopLeft) + 90

      iter++
      console.log({
        i: iter,
        d: diff,
      })
    } while (iter < 100 && (diff > 0.1 || diff < -0.1))
    if (iter >= 100) {
      log.error('Could not find a point for "gussetTopRight" within 100 iterations')
    }
    iter = 0
    diff = 0
    do {
      points.gussetTopLeftCp = points.gussetTopLeft.shift(controlAngle, controlLeft)
      paths.seamLeft = new Path()
        .move(points.gussetTopLeft)
        .curve(points.gussetTopLeftCp, points.gussetBottom, points.gussetBottom)
        .hide()

      diff = targetLeft - paths.seamLeft.length()
      controlLeft += diff
      points.gussetTopLeft = points.gussetTopLeft.shift(controlAngle + 180, diff * 0.2)
      controlAngle = points.gussetTopRight.angle(points.gussetTopLeft) + 90

      iter++
      console.log({
        i: iter,
        d: diff,
        a: controlAngle,
      })
    } while (iter < 100 && (diff > 0.1 || diff < -0.1))
    if (iter >= 100) {
      log.error('Could not find a point for "gussetTopLeft" within 100 iterations')
    }

    rotate(
      part,
      270 - controlAngle,
      points.gussetBottom,
      false,
      ['gussetTopRight', 'gussetTopRightCp', 'gussetTopLeft', 'gussetTopLeftCp'],
      ['seamLeft', 'seamRight']
    )

    macro('mirror', {
      clone: true,
      mirror: [points.gussetTopRight, points.gussetTopLeft],
      points: ['gussetBottom'],
      paths: ['seamLeft', 'seamRight'],
    })
    paths.mirroredSeamRight = paths.mirroredSeamRight.reverse()
    paths.mirroredSeamLeft = paths.mirroredSeamLeft.reverse()
    console.log({ ga: JSON.parse(JSON.stringify(paths)) })

    paths.seam = new Path()
      .move(points.gussetTopRight)
      .join(paths.mirroredSeamRight)
      .join(paths.mirroredSeamLeft)
      .join(paths.seamLeft)
      .join(paths.seamRight)
      .close()

    if (complete) {
      paths.seamRight.addText('front', 'center')
      paths.mirroredSeamRight.addText('front', 'center')
      paths.seamLeft.addText('back', 'center')
      paths.mirroredSeamLeft.addText('back', 'center')
    }

    snippets.rightMiddle = new Snippet('notch', points.gussetTopRight)
    snippets.leftMiddle = new Snippet('notch', points.gussetTopLeft)

    return part

    snippets.n2 = new Snippet('notch', points.pJ)
    snippets.n3 = new Snippet('notch', points.pocketWaist)
    snippets.n4 = new Snippet('notch', points.pocketSide)
    snippets.n5 = new Snippet('notch', points.pZ)

    points.gridAnchor = points.pO.clone()

    store.cutlist.addCut({ cut: 2, from: 'fabric' })

    points.logo = points.pE.clone()
    snippets.logo = new Snippet('logo', points.logo)
    points.title = points.logo.shift(270, 80)
    macro('title', {
      nr: 1,
      at: points.title,
      title: 'Front',
      align: 'center',
    })

    points.scaleboxAnchor = points.pD.shift(270, 60)
    macro('scalebox', { at: points.scaleboxAnchor })

    macro('grainline', {
      from: points.pocketBL.shiftFractionTowards(points.pocketTL, -0.9),
      to: points.pocketTL,
    })

    if (sa) {
      paths.sa = paths.seam.offset(sa).attr('class', 'fabric sa')
    }

    return part
  },
}
