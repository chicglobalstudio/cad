import { cbqc, pctBasedOn } from '@freesewing/core'
import { basepoints } from './basepoints.mjs'

function createPathSegments(path, intersections) {
  if (path.ops[path.ops.length - 1].type == 'close') {
    path.ops.pop(path.ops[path.ops.length - 1])
  }

  const segments = []
  segments.push(path)
  if (intersections.length > 1) {
    intersections.forEach((i) => {
      const newSegments = []
      while (segments.length > 0) {
        const s = segments.pop()
        if (s.angleAt(i)) {
          const splits = s.split(i)
          newSegments.push(splits[0])
          newSegments.push(splits[1])
        } else {
          newSegments.push(s)
        }
      }
      newSegments.forEach((s) => {
        segments.push(s)
      })
    })
  }

  const pFrom = path.ops[0].to
  const pTo = path.ops[path.ops.length - (path.ops[path.ops.length - 1].type == 'close' ? 2 : 1)].to

  if (segments.length > 1) {
    const newSegments = []
    while (segments.length > 0) {
      const s1 = segments.pop()
      if (
        s1.ops[0].to.x.toFixed(2) == pFrom.x.toFixed(2) &&
        s1.ops[0].to.y.toFixed(2) == pFrom.y.toFixed(2)
      ) {
        while (segments.length > 0) {
          const s2 = segments.pop()
          if (
            s2.ops[s2.ops.length - 1].to.x.toFixed(2) == pTo.x.toFixed(2) &&
            s2.ops[s2.ops.length - 1].to.y.toFixed(2) == pTo.y.toFixed(2)
          ) {
            newSegments.push(s2.join(s1))
          } else {
            newSegments.push(s2)
          }
        }
      } else {
        newSegments.push(s1)
      }
    }
    newSegments.forEach((s) => {
      segments.push(s)
    })
  }
  return segments
}

function pathsInsidePath(parent, path) {
  const segmentsPath = createPathSegments(path, parent.intersects(path))
  const segmentsParent = createPathSegments(parent, path.intersects(parent))

  const segmentPairs = []
  if (segmentsParent.length == 1 && segmentsPath.length == 1) {
    segmentPairs.push({ parent: segmentsParent[0], path: segmentsPath[0] })
  } else {
    segmentsParent.forEach((s1) => {
      const from1 = s1.ops[0].to
      const to1 = s1.ops[s1.ops.length - 1].to
      segmentsPath.forEach((s2) => {
        const from2 = s2.ops[0].to
        const to2 = s2.ops[s2.ops.length - 1].to
        if (
          (from1.x.toFixed(2) == from2.x.toFixed(2) && from1.y.toFixed(2) == from2.y.toFixed(2)) ||
          (to1.x.toFixed(2) == to2.x.toFixed(2) && to1.y.toFixed(2) == to2.y.toFixed(2))
        ) {
          segmentPairs.push({ parent: s1, path: s2 })
        }
      })
    })
  }

  segmentPairs.forEach((s) => {
    const t = Math.round(s.parent.edge('top').y)
    const b = Math.round(s.parent.edge('bottom').y)
    const l = Math.round(s.parent.edge('left').x)
    const r = Math.round(s.parent.edge('right').x)
    const st = Math.round(s.path.edge('top').y)
    const sb = Math.round(s.path.edge('bottom').y)
    const sl = Math.round(s.path.edge('left').x)
    const sr = Math.round(s.path.edge('right').x)
    s.inside = b >= sb && t <= st && r >= sr && l <= sl
  })

  return segmentPairs
}

function createOvalPoint(
  points,
  name,
  angle,
  pocketWidth,
  oFrontPocketOpening,
  oFrontPocketOpeningAspect
) {
  points[name] = points.fpM.shift(
    angle,
    pocketWidth *
      oFrontPocketOpening *
      (angle == 90 || angle == 270
        ? 1 + (oFrontPocketOpeningAspect < 0 ? oFrontPocketOpeningAspect * -1 : 0)
        : 1 + (oFrontPocketOpeningAspect > 0 ? oFrontPocketOpeningAspect : 0))
  )
}
function createOvalControlPoint(
  points,
  name,
  parent,
  angle,
  mycbqc,
  pocketWidth,
  oFrontPocketOpening,
  oFrontPocketOpeningAspect
) {
  points[name] = points[parent].shift(
    angle,
    pocketWidth *
      oFrontPocketOpening *
      mycbqc *
      (angle == 90 || angle == 270
        ? 1 + (oFrontPocketOpeningAspect < 0 ? oFrontPocketOpeningAspect * -1 : 0)
        : 1 + (oFrontPocketOpeningAspect > 0 ? oFrontPocketOpeningAspect : 0))
  )
}

export const pocketFront = {
  name: 'crux.pocketfront',
  from: basepoints,
  options: {
    frontPocketType: {
      dflt: 'standard',
      list: ['standard', 'hole', 'square', 'custom'],
      menu: 'style',
    },
    frontPocketWidth: {
      pct: 18,
      min: 5,
      max: 25,
      ...pctBasedOn('waist'),
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'frontpocket' : false,
    },
    frontPocketHeight: {
      pct: 55,
      min: 25,
      max: 80,
      ...pctBasedOn('waistToKnee'),
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'frontpocket' : false,
    },
    frontPocketCurve: {
      pct: 52,
      min: 0,
      max: 100,
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'frontpocket' : false,
    },
    frontPocketOpening: {
      pct: 25,
      min: 0,
      max: 100,
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'frontpocket' : false,
    },
    frontPocketOpeningSquareness: {
      pct: 0,
      min: 0,
      max: 100,
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'frontpocket' : false,
    },
    frontPocketOpeningAspect: {
      pct: 40,
      min: -100,
      max: 100,
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'frontpocket' : false,
    },
    frontPocketOpeningAngle: {
      count: 0,
      min: 0,
      max: 90,
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'frontpocket' : false,
    },
    frontPocketOpeningOffset: {
      pct: 28,
      min: 0,
      max: 100,
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'frontpocket' : false,
    },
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
    const pocketPresets = {
      standard: {
        frontPocketWidth: 0.18,
        frontPocketHeight: 0.55,
        frontPocketCurve: 0.52,
        frontPocketOpening: 0.25,
        frontPocketOpeningSquareness: 0.0,
        frontPocketOpeningAspect: 0.4,
        frontPocketOpeningOffset: 0.28,
      },
      hole: {
        frontPocketWidth: 0.18,
        frontPocketHeight: 0.55,
        frontPocketCurve: 0.52,
        frontPocketOpening: 0.25,
        frontPocketOpeningSquareness: 0.0,
        frontPocketOpeningAspect: 0.4,
        frontPocketOpeningOffset: 0.45,
      },
      square: {
        frontPocketWidth: 0.18,
        frontPocketHeight: 0.55,
        frontPocketCurve: 0.0,
        frontPocketOpening: 0.45,
        frontPocketOpeningSquareness: 0.0,
        frontPocketOpeningAspect: 0.35,
        frontPocketOpeningOffset: 0.0,
      },
    }

    let oFrontPocketWidth,
      oFrontPocketHeight,
      oFrontPocketCurve,
      oFrontPocketOpening,
      oFrontPocketOpeningSquareness,
      oFrontPocketOpeningAspect,
      oFrontPocketOpeningOffset = 0

    if (options.frontPocketType === 'custom') {
      oFrontPocketWidth = options.frontPocketWidth
      oFrontPocketHeight = options.frontPocketHeight
      oFrontPocketCurve = options.frontPocketCurve
      oFrontPocketOpening = options.frontPocketOpening
      oFrontPocketOpeningSquareness = options.frontPocketOpeningSquareness
      oFrontPocketOpeningAspect = options.frontPocketOpeningAspect
      oFrontPocketOpeningOffset = options.frontPocketOpeningOffset
    } else {
      const pocketType = pocketPresets[options.frontPocketType]
      oFrontPocketWidth = pocketType.frontPocketWidth
      oFrontPocketHeight = pocketType.frontPocketHeight
      oFrontPocketCurve = pocketType.frontPocketCurve
      oFrontPocketOpening = pocketType.frontPocketOpening
      oFrontPocketOpeningSquareness = pocketType.frontPocketOpeningSquareness
      oFrontPocketOpeningAspect = pocketType.frontPocketOpeningAspect
      oFrontPocketOpeningOffset = pocketType.frontPocketOpeningOffset
    }

    points.pocketBottomRight = paths.sideSeamFront
      .reverse()
      .shiftAlong(measurements.waistToKnee * oFrontPocketHeight)
    points.pocketTopLeft = points.pU.shiftFractionTowards(points.pW, oFrontPocketWidth * 4)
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
    // const pocketCurveSize = pocketWidth * oFrontPocketCurve
    const pocketCurveSize = Math.min(pocketWidth * oFrontPocketCurve, pocketMaxWidth * 0.52)
    const pocketControlSize = pocketCurveSize * cbqc
    // console.log({
    //   pocketWidth: pocketWidth,
    //   pocketMaxWidth: pocketMaxWidth,
    //   pocketCurveSize: pocketCurveSize,
    //   pocketControlSize: pocketControlSize,
    //   curveSize: pocketWidth * oFrontPocketCurve,
    //   curveMaxSize: pocketMaxWidth * 0.55,
    // })
    points.pocketBottomLeftUp = points.pocketBottomLeft.shift(90, pocketCurveSize)
    points.pocketBottomLeftRight = points.pocketBottomLeft.shift(0, pocketCurveSize)
    points.pocketBottomLeftToUpCp = points.pocketBottomLeft.shift(90, pocketControlSize)
    points.pocketBottomLeftToRightCp = points.pocketBottomLeft.shift(0, pocketControlSize)
    const pocketBottomRightHelper = new Point(rightMostEdge + 10, points.pocketBottomRight.y)
    points.pocketBottomRightHelper = new Point(rightMostEdge + 10, points.pocketBottomRight.y)
    // points.pocketBottomRightUp = points.pocketBottomRight.shift(90, pocketCurveSize)
    points.pocketBottomRightUp = pocketBottomRightHelper.shift(90, pocketCurveSize)
    points.pocketBottomRightLeft = pocketBottomRightHelper.shift(180, pocketCurveSize)
    points.pocketBottomRightToLeftCp = pocketBottomRightHelper.shift(180, pocketControlSize)
    points.pocketBottomRightToUpCp = pocketBottomRightHelper.shift(90, pocketControlSize)

    if (points.pocketBottomRightToLeftCp.x > points.pocketBottomRight.x) {
      points.pocketBottomRightUp = points.pocketBottomRight.copy()
      points.pocketBottomRightLeft = points.pocketBottomRight.copy()
      points.pocketBottomRightToLeftCp = points.pocketBottomRight.copy()
      points.pocketBottomRightToUpCp = points.pocketBottomRight.copy()
    }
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

    const mycbqc = cbqc * (1 - oFrontPocketOpeningSquareness)

    let pocketBottomRightInt = paths.sideSeamFront.intersects(paths.pocketRightBottomCurve)
    console.log({
      int: pocketBottomRightInt,
      int2: JSON.parse(JSON.stringify(pocketBottomRightInt)),
    })

    if (pocketBottomRightInt.length != 0) {
      points.pocketBottomRightInt = pocketBottomRightInt[0]

      paths.pocketSideSeam = paths.sideSeamFront.split(points.pocketBottomRightInt)[1]
      paths.pocketRightBottomCurve = paths.pocketRightBottomCurve.split(
        points.pocketBottomRightInt
      )[0]
    } else {
      paths.pocketSideSeam = paths.sideSeamFront.split(points.pocketBottomRight)[1]
    }

    points.fpM = points.pU.shift(225, pocketWidth * oFrontPocketOpeningOffset)
    createOvalPoint(points, 'fpT', 90, pocketWidth, oFrontPocketOpening, oFrontPocketOpeningAspect)
    createOvalPoint(points, 'fpB', 270, pocketWidth, oFrontPocketOpening, oFrontPocketOpeningAspect)
    createOvalPoint(points, 'fpL', 180, pocketWidth, oFrontPocketOpening, oFrontPocketOpeningAspect)
    createOvalPoint(points, 'fpR', 0, pocketWidth, oFrontPocketOpening, oFrontPocketOpeningAspect)
    createOvalControlPoint(
      points,
      'fpT2R',
      'fpT',
      0,
      mycbqc,
      pocketWidth,
      oFrontPocketOpening,
      oFrontPocketOpeningAspect
    )
    createOvalControlPoint(
      points,
      'fpT2L',
      'fpT',
      180,
      mycbqc,
      pocketWidth,
      oFrontPocketOpening,
      oFrontPocketOpeningAspect
    )
    createOvalControlPoint(
      points,
      'fpB2R',
      'fpB',
      0,
      mycbqc,
      pocketWidth,
      oFrontPocketOpening,
      oFrontPocketOpeningAspect
    )
    createOvalControlPoint(
      points,
      'fpB2L',
      'fpB',
      180,
      mycbqc,
      pocketWidth,
      oFrontPocketOpening,
      oFrontPocketOpeningAspect
    )
    createOvalControlPoint(
      points,
      'fpR2T',
      'fpR',
      90,
      mycbqc,
      pocketWidth,
      oFrontPocketOpening,
      oFrontPocketOpeningAspect
    )
    createOvalControlPoint(
      points,
      'fpR2B',
      'fpR',
      270,
      mycbqc,
      pocketWidth,
      oFrontPocketOpening,
      oFrontPocketOpeningAspect
    )
    createOvalControlPoint(
      points,
      'fpL2T',
      'fpL',
      90,
      mycbqc,
      pocketWidth,
      oFrontPocketOpening,
      oFrontPocketOpeningAspect
    )
    createOvalControlPoint(
      points,
      'fpL2B',
      'fpL',
      270,
      mycbqc,
      pocketWidth,
      oFrontPocketOpening,
      oFrontPocketOpeningAspect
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

    const segments = pathsInsidePath(paths.seam, paths.pocketOpening)

    console.log({ s: JSON.parse(JSON.stringify(segments)) })

    const colors = ['note', 'lining', 'canvas', 'mark', 'various']
    if (segments.length > 0) {
      for (let i = 0; i < segments.length; i++) {
        if (segments[i].inside) {
          paths['segment1_' + i] = segments[i].path
            .clone()
            .addClass('stroke-lg ' + colors[i])
            .unhide()
        }
      }
    }

    // const colors = ['note', 'lining', 'canvas', 'mark', 'various']
    // if (segments.length > 0) {
    //   for (let i = 0; i < segments.length; i++) {
    //     paths['segment1_' + i] = segments[i].parent
    //       .clone()
    //       .addClass('stroke-lg ' + colors[i])
    //       .unhide()
    //     paths['segment2_' + i] = segments[i].path
    //       .clone()
    //       .addClass('stroke-lg ' + colors[i])
    //       .unhide()
    //   }
    // }

    console.log({ poo: JSON.parse(JSON.stringify(points)), poa: JSON.parse(JSON.stringify(paths)) })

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
