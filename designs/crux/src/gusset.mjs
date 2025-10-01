import { basepoints } from './basepoints.mjs'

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

    macro('transform', {
      transform: 'translate',
      deltaX: deltaX,
      deltaY: deltaY,
      clone: false,
      points: [
        'p3',
        'gussetBackCp',
        'gussetBack',
        'gussetBackLeg',
        'gussetBackToP3cp',
        'gussetP3ToBackcp',
        'gussetP3ToBackLeg',
        'gussetBackLegToP3',
      ],
    })

    const extraSpace =
      (paths.gussetCrotchFront.length() + paths.gussetCrotchBack.length()) *
      options.gussetExtraSpace
    const extraSpacePoint = points.pR.shiftTowards(points.p3, extraSpace)
    const rotateAngle1 =
      points.gussetBackLeg.angle(points.pR) - points.gussetBackLeg.angle(points.p3)
    const rotateAngle2 =
      points.gussetBackLeg.angle(points.pR) - points.gussetBackLeg.angle(extraSpacePoint)

    macro('transform', {
      transform: 'rotate',
      angle: rotateAngle1 + rotateAngle2,
      center: points.gussetBackLeg,
      clone: false,
      points: [
        'p3',
        'gussetBackCp',
        'gussetBack',
        'gussetBackLeg',
        'gussetBackToP3cp',
        'gussetP3ToBackcp',
        'gussetP3ToBackLeg',
        'gussetBackLegToP3',
      ],
    })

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

    macro('transform', {
      transform: 'rotate',
      angle: 270 - controlAngle,
      center: points.gussetBottom,
      clone: false,
      points: ['gussetTopRight', 'gussetTopRightCp', 'gussetTopLeft', 'gussetTopLeftCp'],
      paths: ['seamLeft', 'seamRight'],
    })

    macro('mirror', {
      clone: true,
      mirror: [points.gussetTopRight, points.gussetTopLeft],
      points: ['gussetBottom'],
      paths: ['seamLeft', 'seamRight'],
    })
    paths.mirroredSeamRight = paths.mirroredSeamRight.reverse().hide()
    paths.mirroredSeamLeft = paths.mirroredSeamLeft.reverse().hide()

    paths.seam = new Path()
      .move(points.gussetTopRight)
      .join(paths.mirroredSeamRight)
      .join(paths.mirroredSeamLeft)
      .join(paths.seamLeft)
      .join(paths.seamRight)
      .close()

    points.gussetTopMiddle = points.gussetTopRight.shiftFractionTowards(points.gussetTopLeft, 0.5)
    const gussetWidth = points.gussetTopRight.dist(points.gussetTopLeft)
    points.gl1 = points.gussetTopMiddle.shift(45, gussetWidth * 0.5).shift(270, gussetWidth * 0.3)
    points.gl2 = points.gussetTopMiddle.shift(225, gussetWidth * 0.5).shift(270, gussetWidth * 0.3)

    if (complete) {
      paths.seamRight.addText('front', 'center')
      paths.mirroredSeamRight.addText('front', 'center')
      paths.seamLeft.addText('back', 'center')
      paths.mirroredSeamLeft.addText('back', 'center')
    }

    snippets.right = new Snippet('notch', points.gussetTopRight)
    snippets.left = new Snippet('notch', points.gussetTopLeft)
    snippets.top = new Snippet('notch', points.mirroredGussetBottom)
    snippets.bottom = new Snippet('notch', points.gussetBottom)

    points.gridAnchor = points.gussetTopRight.clone()

    store.cutlist.addCut({ cut: 1, from: 'fabric' })

    points.logo = points.gussetTopMiddle.clone()

    points.title = points.logo.shift(90, gussetWidth * 0.5)
    macro('title', {
      nr: 3,
      at: points.title,
      title: 'gusset',
      align: 'center',
      scale: 0.5,
      rotation: 90,
    })

    macro('grainline', {
      from: points.gl2,
      to: points.gl1,
    })

    if (sa) {
      paths.sa = paths.seam.offset(sa).attr('class', 'fabric sa')
    }
    console.log({ za: JSON.parse(JSON.stringify(paths)) })

    return part
  },
}
