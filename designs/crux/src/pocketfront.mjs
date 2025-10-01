import { cbqc, pctBasedOn } from '@freesewing/core'
import { basepoints } from './basepoints.mjs'

export const pocketFront = {
  name: 'crux.pocketfront',
  from: basepoints,
  options: {
    frontPocketWidth: { pct: 18, min: 5, max: 25, ...pctBasedOn('waist'), menu: 'style' },
    frontPocketHeight: { pct: 55, min: 25, max: 80, ...pctBasedOn('waistToKnee'), menu: 'style' },
    frontPocketCurve: { pct: 52, min: 0, max: 100, menu: 'style' },
    frontPocketOpening: { pct: 25, min: 0, max: 100, menu: 'style' },
    frontPocketOpeningSquareness: { pct: 0, min: 0, max: 100, menu: 'style' },
    frontPocketOpeningAspect: { pct: 40, min: -100, max: 100, menu: 'style' },
    frontPocketOpeningAngle: { count: 0, min: 0, max: 90, menu: 'style' },
    frontPocketOpeningOffset: { pct: 28, min: 0, max: 100, menu: 'style' },
  },
  draft: ({
    options,
    Point,
    points,
    Path,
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
    const waist = store.get('waist')

    points.pocketBottomRight = paths.sideSeamFront
      .reverse()
      .shiftAlong(measurements.waistToKnee * options.frontPocketHeight)
    points.pocketTopLeft = points.pU.shiftFractionTowards(points.pW, options.frontPocketWidth * 4)
    points.pocketBottomLeft = new Point(points.pocketTopLeft.x, points.pocketBottomRight.y)
    points.sideSeamEdgeRight = paths.sideSeamFront.edge('right')
    const rightMostEdge =
      points.pocketBottomRight.y > points.sideSeamEdgeRight.y
        ? Math.max(points.pocketBottomRight.x, points.sideSeamEdgeRight.x)
        : points.pocketBottomRight.x
    const pocketMaxWidth = Math.min(
      points.pocketBottomRight.x - points.pocketBottomLeft.x,
      points.sideSeamEdgeRight.x - points.pocketBottomLeft.x
    )
    // console.log({
    //   pocketMaxWidth: pocketMaxWidth,
    //   pocketBottomRight: points.pocketBottomRight.x,
    //   pocketBottomLeft: points.pocketBottomLeft.x,
    //   sideSeamEdgeRight: points.sideSeamEdgeRight.x,
    //   pocketBottomLeft: points.pocketBottomLeft.x,
    // })

    // paths.pocketSideSeam = paths.sideSeamFront.split(points.pocketBottomRight)[1]

    const pocketWidth = points.pocketBottomLeft.dist(points.pocketBottomRight)
    // const pocketCurveSize = pocketWidth * options.frontPocketCurve
    const pocketCurveSize = Math.min(pocketWidth * options.frontPocketCurve, pocketMaxWidth * 0.52)
    const pocketControlSize = pocketCurveSize * cbqc
    // console.log({
    //   pocketWidth: pocketWidth,
    //   pocketMaxWidth: pocketMaxWidth,
    //   pocketCurveSize: pocketCurveSize,
    //   pocketControlSize: pocketControlSize,
    //   curveSize: pocketWidth * options.frontPocketCurve,
    //   curveMaxSize: pocketMaxWidth * 0.55,
    // })
    points.pocketBottomLeftUp = points.pocketBottomLeft.shift(90, pocketCurveSize)
    points.pocketBottomLeftRight = points.pocketBottomLeft.shift(0, pocketCurveSize)
    points.pocketBottomLeftToUpCp = points.pocketBottomLeft.shift(90, pocketControlSize)
    points.pocketBottomLeftToRightCp = points.pocketBottomLeft.shift(0, pocketControlSize)
    const pocketBottomRightHelper = new Point(rightMostEdge + 10, points.pocketBottomRight.y)
    points.pocketBottomRightHelper = new Point(
      rightMostEdge + 10,
      points.pocketBottomRight.y
    ).addCircle(5)
    // points.pocketBottomRightUp = points.pocketBottomRight.shift(90, pocketCurveSize)
    points.pocketBottomRightUp = pocketBottomRightHelper.shift(90, pocketCurveSize)
    points.pocketBottomRightLeft = pocketBottomRightHelper.shift(180, pocketCurveSize)
    points.pocketBottomRightToLeftCp = pocketBottomRightHelper.shift(180, pocketControlSize)
    points.pocketBottomRightToUpCp = pocketBottomRightHelper.shift(90, pocketControlSize)

    paths.pocketLeftBottomCurve = new Path()
      .move(points.pocketBottomLeftUp)
      .curve(
        points.pocketBottomLeftToUpCp,
        points.pocketBottomLeftToRightCp,
        points.pocketBottomLeftRight
      )
      .hide()

    paths.pocketRightBottomCurve = new Path()
      .move(points.pocketBottomRightLeft)
      .curve(
        points.pocketBottomRightToLeftCp,
        points.pocketBottomRightToUpCp,
        points.pocketBottomRightUp
      )
      .hide()

    const mycbqc = cbqc * (1 - options.frontPocketOpeningSquareness)

    points.pocketBottomRightInt = paths.sideSeamFront.intersects(paths.pocketRightBottomCurve)[0]

    paths.pocketSideSeam = paths.sideSeamFront.split(points.pocketBottomRightInt)[1]
    paths.pocketRightBottomCurve = paths.pocketRightBottomCurve.split(
      points.pocketBottomRightInt
    )[0]

    points.fpM = points.pU.shift(225, pocketWidth * options.frontPocketOpeningOffset)
    points.fpT = points.fpM.shift(
      90,
      pocketWidth *
        options.frontPocketOpening *
        (1 + (options.frontPocketOpeningAspect < 0 ? options.frontPocketOpeningAspect * -1 : 0))
    )
    points.fpB = points.fpM.shift(
      270,
      pocketWidth *
        options.frontPocketOpening *
        (1 + (options.frontPocketOpeningAspect < 0 ? options.frontPocketOpeningAspect * -1 : 0))
    )
    points.fpL = points.fpM.shift(
      180,
      pocketWidth *
        options.frontPocketOpening *
        (1 + (options.frontPocketOpeningAspect > 0 ? options.frontPocketOpeningAspect : 0))
    )
    points.fpR = points.fpM.shift(
      0,
      pocketWidth *
        options.frontPocketOpening *
        (1 + (options.frontPocketOpeningAspect > 0 ? options.frontPocketOpeningAspect : 0))
    )
    points.fpT2R = points.fpT.shift(
      0,
      pocketWidth *
        options.frontPocketOpening *
        mycbqc *
        (1 + (options.frontPocketOpeningAspect > 0 ? options.frontPocketOpeningAspect : 0))
    )
    points.fpT2L = points.fpT.shift(
      180,
      pocketWidth *
        options.frontPocketOpening *
        mycbqc *
        (1 + (options.frontPocketOpeningAspect > 0 ? options.frontPocketOpeningAspect : 0))
    )
    points.fpB2R = points.fpB.shift(
      0,
      pocketWidth *
        options.frontPocketOpening *
        mycbqc *
        (1 + (options.frontPocketOpeningAspect > 0 ? options.frontPocketOpeningAspect : 0))
    )
    points.fpB2L = points.fpB.shift(
      180,
      pocketWidth *
        options.frontPocketOpening *
        mycbqc *
        (1 + (options.frontPocketOpeningAspect > 0 ? options.frontPocketOpeningAspect : 0))
    )
    points.fpR2T = points.fpR.shift(
      90,
      pocketWidth *
        options.frontPocketOpening *
        mycbqc *
        (1 + (options.frontPocketOpeningAspect < 0 ? options.frontPocketOpeningAspect * -1 : 0))
    )
    points.fpR2B = points.fpR.shift(
      270,
      pocketWidth *
        options.frontPocketOpening *
        mycbqc *
        (1 + (options.frontPocketOpeningAspect < 0 ? options.frontPocketOpeningAspect * -1 : 0))
    )
    points.fpL2T = points.fpL.shift(
      90,
      pocketWidth *
        options.frontPocketOpening *
        mycbqc *
        (1 + (options.frontPocketOpeningAspect < 0 ? options.frontPocketOpeningAspect * -1 : 0))
    )
    points.fpL2B = points.fpL.shift(
      270,
      pocketWidth *
        options.frontPocketOpening *
        mycbqc *
        (1 + (options.frontPocketOpeningAspect < 0 ? options.frontPocketOpeningAspect * -1 : 0))
    )

    paths.pocketOpening = new Path()
      .move(points.fpT)
      .curve(points.fpT2L, points.fpL2T, points.fpL)
      .curve(points.fpL2B, points.fpB2L, points.fpB)
      .curve(points.fpB2R, points.fpR2B, points.fpR)
      .curve(points.fpR2T, points.fpT2R, points.fpT)

    paths.seam = new Path()
      .move(points.pU)
      .line(points.pocketTopLeft)
      .line(points.pocketBottomLeftUp)
      .join(paths.pocketLeftBottomCurve)
      .line(points.pocketBottomRightLeft)
      .join(paths.pocketRightBottomCurve)
      .join(paths.pocketSideSeam)
      .close()

    paths.frontseam = paths.waistSeamFront
      .join(paths.fly)
      .join(paths.crotchSeamFront)
      .join(paths.gussetFront)
      .join(paths.insideSeamFront)
      .join(paths.legSeamFront)
      .join(paths.sideSeamFront)
      // .join(paths.pocketSeam)
      .close()
      .attr('class', 'lining')
      .hide()

    // console.log({ poo: JSON.parse(JSON.stringify(points)), poa: JSON.parse(JSON.stringify(paths)) })

    return part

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
