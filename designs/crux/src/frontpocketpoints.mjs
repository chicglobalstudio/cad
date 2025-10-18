import { cbqc } from '@freesewing/core'
import { pointOnPath } from './shared.mjs'

import {
  pathsInsidePath,
  backPocketPresets,
  frontPocketPresets,
  createBackPocketOpening,
  createFrontPocketOpening,
} from './shared.mjs'
import { rotateDistanceForP3, rotateDistanceForP4, addDartToCurve } from './backutils.mjs'
import { basepoints } from './basepoints.mjs'

const J = (o) => JSON.parse(JSON.stringify(o))

export const frontPocketPoints = {
  name: 'crux.frontpocketpoints',
  from: basepoints,
  hide: {
    // self: true,
    self: false,
    from: true,
    inherited: true,
  },
  draft: ({
    options,
    measurements,
    Point,
    Path,
    points,
    paths,
    store,
    log,
    macro,
    complete,
    utils,
    part,
  }) => {
    // const frontPocketType =
    //   options.frontPocketType === 'custom' ? options : frontPocketPresets[options.frontPocketType]
    const frontPocketType = frontPocketPresets[options.frontPocketType]
    const oFrontPocketWidth = frontPocketType.frontPocketWidth
    const oFrontPocketHeight = frontPocketType.frontPocketHeight
    const oFrontPocketCurve = frontPocketType.frontPocketCurve
    const oFrontPocketOpening = frontPocketType.frontPocketOpening
    const oFrontPocketOpeningSquareness = frontPocketType.frontPocketOpeningSquareness
    const oFrontPocketOpeningAspect = frontPocketType.frontPocketOpeningAspect
    const oFrontPocketOpeningOffset = frontPocketType.frontPocketOpeningOffset

    points.frontPocketBottomRight = paths.sideSeamFront
      .reverse()
      .shiftAlong(measurements.waistToKnee * oFrontPocketHeight)
    let splits

    points.frontPocketBottomRightStart = points.frontPocketBottomRight.clone()

    points.frontPocketTopLeft = paths.waistSeamFront.shiftFractionAlong(oFrontPocketWidth * 4)
    splits = paths.waistSeamFront.split(points.frontPocketTopLeft)
    paths.waistSeamFrontInside = splits[1].hide()
    paths.waistSeamFrontOutside = splits[0].hide()

    points.frontPocketBottomLeft = new Point(
      points.frontPocketTopLeft.x,
      points.frontPocketBottomRight.y
    )
    // points.sideSeamEdgeRight = paths.sideSeamFront.edge('right')
    // const rightMostEdge =
    //   points.frontPocketBottomRight.y > points.sideSeamEdgeRight.y
    //     ? Math.max(points.frontPocketBottomRight.x, points.sideSeamEdgeRight.x)
    //     : points.frontPocketBottomRight.x
    // const pocketMaxWidth = Math.min(
    //   points.frontPocketBottomRight.x - points.frontPocketBottomLeft.x,
    //   points.sideSeamEdgeRight.x - points.frontPocketBottomLeft.x
    // )
    // console.log({
    //   pocketMaxWidth: pocketMaxWidth,
    //   pocketBottomRight: points.frontPocketBottomRight.x,
    //   pocketBottomLeft: points.frontPocketBottomLeft.x,
    //   sideSeamEdgeRight: points.sideSeamEdgeRight.x,
    //   pocketBottomLeft: points.frontPocketBottomLeft.x,
    // })

    // paths.frontPocketSideSeam = paths.sideSeamFront.split(points.frontPocketBottomRight)[1]
    const pocketMaxWidth = points.frontPocketBottomRight.x - points.frontPocketBottomLeft.x

    const frontPocketWidth = points.frontPocketBottomLeft.dist(points.frontPocketBottomRight)
    // const pocketCurveSize = frontPocketWidth * oFrontPocketCurve
    const pocketCurveSize = Math.min(frontPocketWidth * oFrontPocketCurve, pocketMaxWidth * 0.52)
    const pocketControlSize = pocketCurveSize * cbqc
    const mycbqc = cbqc * (1 - oFrontPocketOpeningSquareness)

    // console.log({
    //   frontPocketWidth: frontPocketWidth,
    //   pocketMaxWidth: pocketMaxWidth,
    //   pocketCurveSize: pocketCurveSize,
    //   pocketControlSize: pocketControlSize,
    //   curveSize: frontPocketWidth * oFrontPocketCurve,
    //   curveMaxSize: pocketMaxWidth * 0.55,
    // })
    points.frontPocketBottomLeftUp = points.frontPocketBottomLeft.shift(90, pocketCurveSize)
    points.frontPocketBottomLeftRight = points.frontPocketBottomLeft.shift(0, pocketCurveSize)
    points.frontPocketBottomLeftToUpCp = points.frontPocketBottomLeft.shift(90, pocketControlSize)
    points.frontPocketBottomLeftToRightCp = points.frontPocketBottomLeft.shift(0, pocketControlSize)
    const pocketBottomRightHelper = new Point(
      points.frontPocketBottomRight.x + 10,
      points.frontPocketBottomRight.y
    )
    // points.frontPocketBottomRightHelper = new Point(
    //   rightMostEdge + 10,
    //   points.frontPocketBottomRight.y
    // )
    // points.frontPocketBottomRightUp = points.frontPocketBottomRight.shift(90, pocketCurveSize)
    points.frontPocketBottomRightUp = pocketBottomRightHelper.shift(90, pocketCurveSize)
    points.frontPocketBottomRightLeft = pocketBottomRightHelper.shift(180, pocketCurveSize)
    points.frontPocketBottomRightToLeftCp = pocketBottomRightHelper.shift(180, pocketControlSize)
    // points.frontPocketBottomRightToUpCp = pocketBottomRightHelper.shift(90, pocketControlSize)

    if (points.frontPocketBottomRightToLeftCp.x > points.frontPocketBottomRight.x) {
      points.frontPocketBottomRightUp = points.frontPocketBottomRight.copy()
      points.frontPocketBottomRightLeft = points.frontPocketBottomRight.copy()
      points.frontPocketBottomRightToLeftCp = points.frontPocketBottomRight.copy()
      //   points.frontPocketBottomRightToUpCp = points.frontPocketBottomRight.copy()
    }
    paths.frontPocketLeftBottomCurve = new Path()
      .move(points.frontPocketBottomLeftUp)
      .curve(
        points.frontPocketBottomLeftToUpCp,
        points.frontPocketBottomLeftToRightCp,
        points.frontPocketBottomLeftRight
      )
      .hide()

    // paths.frontPocketRightBottomCurve = new Path()
    //   .move(points.frontPocketBottomRightLeft)
    //   .curve(
    //     points.frontPocketBottomRightToLeftCp,
    //     points.frontPocketBottomRightToUpCp,
    //     points.frontPocketBottomRightUp
    //   )
    //   .hide()

    createFrontPocketOpening(
      part,
      frontPocketWidth,
      mycbqc,
      oFrontPocketOpening,
      oFrontPocketOpeningOffset,
      oFrontPocketOpeningAspect
    )

    // switch (options.frontPocketType) {
    //   case 'standard':
    points.frontPocketBottomRight = paths.sideSeamFront.reverse().shiftAlong(
      measurements.waistToKnee * oFrontPocketHeight - frontPocketWidth * 0.45 //oFrontPocketOpeningOffset
    )
    splits = paths.sideSeamFront.split(points.frontPocketBottomRight)
    paths.sideSeamFrontLower = splits[0].hide()
    paths.sideSeamFrontUpper = splits[1].hide()

    points.frontPocketTopMiddle = paths.waistSeamFrontOutside.shiftFractionAlong(
      options.frontPocketType === 'square' ? 0.7 : 0.5
    )

    if (options.frontPocketType === 'standard' || options.frontPocketType === 'square') {
      // if(options.frontPocketType === 'square'){
      //     points.frontPocketTopMiddle.x = points.fpL.x
      //     points.fpL2T.y =points.frontPocketTopMiddle.y
      // }
      splits = paths.waistSeamFrontOutside.split(points.frontPocketTopMiddle)
      paths.waistSeamFrontOutside = splits[0].hide()
      paths.waistSeamFrontMiddle = splits[1].hide()
      points.frontPocketTopMiddleCp = points.frontPocketTopMiddle.shift(
        195,
        frontPocketWidth * oFrontPocketOpeningOffset * mycbqc * 0.5
      )

      points.frontPocketOpeningSideSeam = paths.sideSeamFront
        .reverse()
        .shiftAlong(
          (points.fpR2B.y - points.fpT2R.y) * (options.frontPocketType === 'square' ? 0.74 : 0.85)
        )
      points.frontPocketOpeningSideSeamCp = points.frontPocketOpeningSideSeam.shift(
        245,
        frontPocketWidth * oFrontPocketOpeningOffset * mycbqc * 0.5
      )
      splits = paths.sideSeamFrontUpper.split(points.frontPocketOpeningSideSeam)
      paths.sideSeamFrontUpper = splits[1].hide()
      paths.sideSeamFrontMiddle = splits[0].hide()
    } else {
      paths.sideSeamFrontMiddle = paths.sideSeamFrontUpper.clone()
      paths.waistSeamFrontMiddle = paths.waistSeamFrontOutside.clone()
      points.frontPocketTopMiddle = points.waistSeamFrontStart.clone()
    }
    points.frontPocketBottomRightToUpCp = points.frontPocketBottomRight.shift(
      270,
      pocketControlSize * mycbqc
    )

    if (options.frontPocketType === 'diamond' || options.frontPocketType === 'square') {
      splits = paths.sideSeamFrontLower.split(points.frontPocketBottomRightStart)
      paths.frontPocketRightBottomCurve = splits[1].clone().hide()
    } else {
      paths.frontPocketRightBottomCurve = new Path()
        .move(points.frontPocketBottomRightLeft)
        .curve(
          points.frontPocketBottomRightToLeftCp,
          points.frontPocketBottomRightToUpCp,
          points.frontPocketBottomRight
        )
        .hide()
    }

    paths.frontPocketSeamMarker = new Path()
      .move(points.frontPocketTopLeft)
      .line(points.frontPocketBottomLeftUp)
      .join(paths.frontPocketLeftBottomCurve)
      .line(points.frontPocketBottomRightLeft)
      .join(paths.frontPocketRightBottomCurve)
      .hide()
    paths.frontPocketSeam = new Path()
      .move(points.frontPocketTopMiddle)
      .join(paths.waistSeamFrontMiddle)
      .join(paths.frontPocketSeamMarker)
      .join(paths.sideSeamFrontMiddle)
      .hide()

    if (options.frontPocketType === 'standard') {
      paths.frontPocketOpening = new Path()
        .move(points.frontPocketTopMiddle)
        .curve(points.frontPocketTopMiddleCp, points.fpL2T, points.fpL)
        .curve(points.fpL2B, points.fpB2L, points.fpB)
        .curve(points.fpB2R, points.frontPocketOpeningSideSeamCp, points.frontPocketOpeningSideSeam)
        .hide()
    } else if (options.frontPocketType === 'square') {
      paths.frontPocketOpening = new Path()
        .move(points.frontPocketTopMiddle)
        .line(points.fpL)
        .curve(points.fpL2B, points.fpB2L, points.fpB)
        .curve(
          points.fpB.shift(0, points.fpB.dist(points.frontPocketOpeningSideSeam) * 0.5),
          points.frontPocketOpeningSideSeam,
          points.frontPocketOpeningSideSeam
        )
        // .line(points.frontPocketOpeningSideSeam)
        .hide()
    } else if (options.frontPocketType === 'hole' || options.frontPocketType === 'diamond') {
      paths.frontPocketOpening = new Path()
        .move(points.fpT)
        .curve(points.fpT2L, points.fpL2T, points.fpL)
        .curve(points.fpL2B, points.fpB2L, points.fpB)
        .curve(points.fpB2R, points.fpR2B, points.fpR)
        .curve(points.fpR2T, points.fpT2R, points.fpT)
        .hide()
    }

    console.log({ froPaths: J(paths), froPoints: J(points) })
    //   default:
    //     break
    // }
    return part
    let frontPocketBottomRightInt = paths.sideSeamFront.intersects(
      paths.frontPocketRightBottomCurve
    )
    // console.log({
    //   int: frontPocketBottomRightInt,
    //   int2: JSON.parse(JSON.stringify(frontPocketBottomRightInt)),
    // })

    if (frontPocketBottomRightInt.length != 0) {
      points.frontPocketBottomRightInt = frontPocketBottomRightInt[0]

      paths.frontPocketSideSeam = paths.sideSeamFront
        .split(points.frontPocketBottomRightInt)[1]
        .hide()
      paths.frontPocketRightBottomCurve = paths.frontPocketRightBottomCurve
        .split(points.frontPocketBottomRightInt)[0]
        .hide()
    } else {
      paths.frontPocketSideSeam = paths.sideSeamFront.split(points.frontPocketBottomRight)[1].hide()
    }

    // console.log({
    //   s0: paths.waistSeamFront.split(points.frontPocketTopLeft)[0],
    //   s1: paths.waistSeamFront.split(points.frontPocketTopLeft)[1],
    // })

    paths.frontPocketSeam = paths.waistSeamFront
      .split(points.frontPocketTopLeft)[0]
      .line(points.frontPocketBottomLeftUp)
      .join(paths.frontPocketLeftBottomCurve)
      .line(points.frontPocketBottomRightLeft)
      .join(paths.frontPocketRightBottomCurve)
      .join(paths.frontPocketSideSeam)
      .close()
      .hide()

    store.set(
      'frontPocketSeamCargoLength',
      new Path()
        .move(points.frontPocketTopLeft)
        .line(points.frontPocketBottomLeftUp)
        .join(paths.frontPocketLeftBottomCurve)
        .line(points.frontPocketBottomRightLeft)
        .join(paths.frontPocketRightBottomCurve)
        .length()
    )

    paths.frontPocketSeamOutline = paths.frontPocketSeam.clone()

    console.log({
      pa: J(paths),
    })
    // const frontSegments = pathsInsidePath(paths.frontPocketSeam, paths.frontPocketOpening)
    // store.set('frontPocketSegments', frontSegments)

    paths.frontPocketSeam.unhide().addClass('canvas')
    paths.frontPocketOpening.unhide().addClass('note')
    // paths.frontPocketSeamOutline.unhide().addClass('lining')

    return part
  },
}
