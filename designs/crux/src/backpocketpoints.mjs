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

export const backPocketPoints = {
  name: 'crux.backpocketpoints',
  from: basepoints,
  hide: {
    self: true,
    // self: false,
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
    // const backPocketType =
    //   options.backPocketType === 'custom' ? options : backPocketPresets[options.backPocketType]
    const backPocketType = backPocketPresets[options.backPocketType]
    const oBackPocketWidth = backPocketType.backPocketWidth
    const oBackPocketHeight = backPocketType.backPocketHeight
    const oBackPocketCurve = backPocketType.backPocketCurve
    const oBackPocketOpening = backPocketType.backPocketOpening
    const oBackPocketOpeningSquareness = backPocketType.backPocketOpeningSquareness
    const oBackPocketOpeningAspect = backPocketType.backPocketOpeningAspect
    const oBackPocketOpeningOffset = backPocketType.backPocketOpeningOffset

    console.log({
      oBackPocketWidth: oBackPocketWidth,
      oBackPocketHeight: oBackPocketHeight,
      oBackPocketCurve: oBackPocketCurve,
      oBackPocketOpening: oBackPocketOpening,
      oBackPocketOpeningSquareness: oBackPocketOpeningSquareness,
      oBackPocketOpeningAspect: oBackPocketOpeningAspect,
      oBackPocketOpeningOffset: oBackPocketOpeningOffset,
      ll: paths.curveLeftOfDart.length(),
      lr: paths.curveRightOfDart.length(),
    })

    points.backPocketTopLeft = paths.curveLeftOfDart.shiftFractionAlong(oBackPocketWidth * 4)
    points.backPocketTopRight = paths.curveRightOfDart
      // .reverse()
      .shiftFractionAlong(oBackPocketWidth * 4)
    points.backPocketTopMiddle = points.backPocketTopLeft.shiftFractionTowards(
      points.backPocketTopRight,
      0.5
    )
    const oBackPocketAngle = points.backPocketTopRight.angle(points.backPocketTopLeft)
    store.set('backAngle', oBackPocketAngle)

    points.backPocketBottomLeft = points.backPocketTopLeft.shift(
      oBackPocketAngle + 90,
      measurements.waistToKnee * oBackPocketHeight
    )
    points.backPocketBottomRight = points.backPocketTopRight.shift(
      oBackPocketAngle + 90,
      measurements.waistToKnee * oBackPocketHeight
    )
    points.backPocketBottomMiddle = points.backPocketBottomLeft.shiftFractionTowards(
      points.backPocketBottomRight,
      0.5
    )

    const backPocketWidth = points.backPocketBottomLeft.dist(points.backPocketBottomRight)
    const backPocketCurveSize = oBackPocketCurve * backPocketWidth * 0.5
    const backPocketControlSize = backPocketCurveSize * cbqc

    points.backPocketBottomLeftUp = points.backPocketBottomLeft.shift(
      oBackPocketAngle - 90,
      backPocketCurveSize
    )
    points.backPocketBottomRightUp = points.backPocketBottomRight.shift(
      oBackPocketAngle - 90,
      backPocketCurveSize
    )
    points.backPocketBottomLeftRight = points.backPocketBottomLeft.shift(
      oBackPocketAngle - 180,
      backPocketCurveSize
    )
    points.backPocketBottomRightLeft = points.backPocketBottomRight.shift(
      oBackPocketAngle,
      backPocketCurveSize
    )

    points.backPocketBottomLeftToUpCp = points.backPocketBottomLeft.shift(
      oBackPocketAngle - 90,
      backPocketControlSize
    )
    points.backPocketBottomLeftToRightCp = points.backPocketBottomLeft.shift(
      oBackPocketAngle - 180,
      backPocketControlSize
    )
    points.backPocketBottomRightToUpCp = points.backPocketBottomRight.shift(
      oBackPocketAngle - 90,
      backPocketControlSize
    )
    points.backPocketBottomRightToLeftCp = points.backPocketBottomRight.shift(
      oBackPocketAngle,
      backPocketControlSize
    )

    paths.backPocketLeftBottomCurve = new Path()
      .move(points.backPocketBottomLeftUp)
      .curve(
        points.backPocketBottomLeftToUpCp,
        points.backPocketBottomLeftToRightCp,
        points.backPocketBottomLeftRight
      )
      .hide()

    paths.backPocketRightBottomCurve = new Path()
      .move(points.backPocketBottomRightLeft)
      .curve(
        points.backPocketBottomRightToLeftCp,
        points.backPocketBottomRightToUpCp,
        points.backPocketBottomRightUp
      )
      .hide()

    const backCBQG = cbqc * (1 - oBackPocketOpeningSquareness)

    createBackPocketOpening(
      part,
      oBackPocketAngle,
      backPocketWidth,
      backCBQG,
      oBackPocketOpening,
      oBackPocketOpeningOffset,
      oBackPocketOpeningAspect
    )

    // console.log({
    //   s0: paths.waistSeamBack.split(points.backPocketTopLeft)[0],
    //   s1: paths.waistSeamBack.split(points.backPocketTopLeft)[1],
    // })

    paths.waistSeamPocketPart = paths.waistSeamBack
      .split(points.backPocketTopLeft)[0]
      .split(points.backPocketTopRight)[1]

    console.log({
      backPocketType: options.backPocketType,
      test: options.backPocketType == 'square',
    })

    if (options.backPocketType == 'square') {
      points.backPocketTopLeft = points.backPocketTopLeft.shiftTowards(
        points.backPocketBottomLeft,
        points.backPocketTopMiddle.dist(points.bpB)
      )
      points.backPocketTopRight = points.backPocketTopRight.shiftTowards(
        points.backPocketBottomRight,
        points.backPocketTopMiddle.dist(points.bpB)
      )

      paths.backPocketSeamMarker = new Path()
        .move(points.backPocketTopLeft)
        .line(points.backPocketBottomLeftUp)
        .join(paths.backPocketLeftBottomCurve)
        .line(points.backPocketBottomRightLeft)
        .join(paths.backPocketRightBottomCurve)
        .line(points.backPocketTopRight)
        .hide()
      paths.backPocketSeam = new Path()
        .move(points.backPocketTopLeft)
        .join(paths.backPocketSeamMarker)
        .line(points.backPocketTopLeft)
        .close()
        .hide()

      paths.backPocketSeamOutline = paths.backPocketSeam.clone().hide()

      console.log({ bppsquare: J(paths) })
    } else {
      paths.backPocketSeamMarker = new Path()
        .move(points.backPocketTopLeft)
        .line(points.backPocketBottomLeftUp)
        .join(paths.backPocketLeftBottomCurve)
        .line(points.backPocketBottomRightLeft)
        .join(paths.backPocketRightBottomCurve)
        .line(points.backPocketTopRight)
        .hide()

      paths.backPocketSeam = paths.waistSeamPocketPart
        .clone()
        .join(paths.backPocketSeamMarker)
        .close()
        .hide()

      paths.backPocketSeamOutline = paths.waistSeamBackSA
        .clone()
        .split(points.backPocketTopLeft)[0]
        .split(points.backPocketTopRight)[1]
        .line(points.backPocketBottomLeftUp)
        .join(paths.backPocketLeftBottomCurve)
        .line(points.backPocketBottomRightLeft)
        .join(paths.backPocketRightBottomCurve)
        .line(points.backPocketTopRight)
        .close()
        .hide()
    }
    // Needs fixing:
    store.set('backPocketSeamCargoLength', paths.backPocketSeamMarker.length())

    // const colors = [
    //   'note',
    //   'lining',
    //   'canvas',
    //   'mark',
    //   'various',
    //   'contrast',
    //   'interfacing',
    //   'canvas',
    //   'mark',
    // ]
    // if (backSegments.length > 0) {
    //   for (let i = 0; i < backSegments.length; i++) {
    //     paths['segment1_' + i] = backSegments[i].parent
    //       .clone()
    //       .addClass('stroke-lg ' + colors[i])
    //       .unhide()
    //       .addText('segment'+i,'stroke-lg text-xl center bold ' + colors[i])
    //     paths['segment2_' + i] = backSegments[i].path
    //       .clone()
    //       .addClass('stroke-lg ' + colors[i])
    //       .unhide()
    //       .addText(i.toFixed(0),'stroke-lg text-xl center bold ' + colors[i])
    //   }
    // }

    console.log({
      bpp_points: JSON.parse(JSON.stringify(points)),
      bpp_paths: JSON.parse(JSON.stringify(paths)),
    })
    return part
  },
}
