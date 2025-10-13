export function createPocketSeams(part) {
  const { options, Path, points, paths, store, log, sa } = part.shorthand()

  const segments = store.get('pocketSegments')

  // console.log({ s: JSON.parse(JSON.stringify(segments)) })

  // const colors = ['note', 'lining', 'canvas', 'mark', 'various']
  // if (segments.length > 0) {
  //   for (let i = 0; i < segments.length; i++) {
  //     points['s'+i+'b_start'] = segments[i].path.start()
  //     points['s'+i+'a_start'] = segments[i].parent.start()
  //     points['s'+i+'b_end'] = segments[i].path.end()
  //     points['s'+i+'a_end'] = segments[i].parent.end()
  //     // if (segments[i].inside) {
  //       paths['segment1_' + i] = segments[i].path
  //         .clone()
  //         .addClass('stroke-lg ' + colors[i])
  //         .unhide()
  //       paths['segment1a_' + i] = segments[i].parent
  //         .clone()
  //         .addClass('stroke-lg ' + colors[i])
  //         .unhide()
  //     // }
  //     console.log({
  //       aTopLeft:segments[i].parent.edge('topLeft'),
  //       bTopLeft:segments[i].path.edge('topLeft'),
  //       aLeft:segments[i].parent.edge('left'),
  //       bLeft:segments[i].path.edge('left'),
  //       aBottomRight:segments[i].parent.edge('bottomRight'),
  //       bBottomRight:segments[i].path.edge('bottomRight'),
  //       a:JSON.stringify(segments[i].parent)
  //     })
  //   }
  // }

  // delete paths['pocketSeam']
  let pocketSegment = -1
  for (let i = 0; i < segments.length; i++) {
    // console.log({
    //   i: i,
    //   Inside: segments[i].inside,
    //   edgeY: segments[i].parent.edge('bottom').y,
    //   bottomY: points.pocketBottomRight.y,
    // })

    if (
      segments[i].inside &&
      segments[i].parent.edge('bottom').y.toFixed(0) == points.pocketBottomRight.y.toFixed(0)
    ) {
      // console.log('Found it: ' + i)

      pocketSegment = i
    }
  }

  if (segments.length == 1 && segments[0].inside == true) {
    // console.log('Length = 1')

    paths.pocketSeam = segments[0].parent.close().hide()
    paths.pocketOpening = segments[0].path.close().hide()
    paths.pocketFacing = paths.pocketOpening.clone().hide()
    paths.pocketFacingOutside = paths.pocketFacing.offset(Math.max(20, sa * 4)).hide()
  } else {
    // console.log('Length > 1')
    if (pocketSegment > -1) {
      points.waistSeamFrontStart = segments[pocketSegment].path.start()
      points.pocketFrontOpeningSeam = segments[pocketSegment].parent.end()
      paths.pocketOpeningSeam = segments[pocketSegment].path.reverse().hide()

      paths.pocketSeamMarker = segments[pocketSegment].parent.clone().hide()
      paths.pocketSeam = segments[pocketSegment].parent
        .join(segments[pocketSegment].path.reverse())
        .close()
        .hide()
      // .addClass('note stroke-xxl')

      // console.log({
      //   pocketSeam: JSON.parse(JSON.stringify(paths.pocketSeam)),
      // })

      paths.pocketFacingCurve1 = segments[pocketSegment].path.reverse().hide()
      paths.pocketFacingCurve2 = segments[pocketSegment].path.offset(Math.max(20, sa * 4)).hide()

      points.pocketFacingLeft = segments[pocketSegment].parent.intersects(
        paths.pocketFacingCurve2
      )[0]
      paths.pocketFacingCurve1.hide() //.addClass('note stroke-xl')
      paths.pocketFacingCurve2.hide() //.addClass('canvas stroke-xl')
      const pTempLeft = paths.pocketFacingCurve2
        .start()
        .shift(paths.pocketFacingCurve2.angleAt(paths.pocketFacingCurve2.start()) + 180, 200)
      const pTempRight = paths.pocketFacingCurve2
        .end()
        .shift(paths.pocketFacingCurve2.angleAt(paths.pocketFacingCurve2.end()), 200)
      paths.pocketFacingCurve2 = new Path()
        .move(pTempLeft)
        .line(paths.pocketFacingCurve2.start())
        .join(paths.pocketFacingCurve2)
        .line(pTempRight)
      points.pocketFacingRight = segments[pocketSegment].parent.intersects(
        paths.pocketFacingCurve2
      )[1]
      paths.pocketFacingCurve2 = paths.pocketFacingCurve2.split(points.pocketFacingLeft)[1]
      paths.pocketFacingCurve2 = paths.pocketFacingCurve2.split(points.pocketFacingRight)[0].hide()

      paths.pocketFacing = paths.pocketFacingCurve2
        .line(paths.pocketFacingCurve1.start())
        .join(paths.pocketFacingCurve1)
        .line(paths.pocketFacingCurve2.start())
        .close()
        .hide()

      delete paths['pocketOpening']
      delete paths['pocketFacingOutside']
    }
  }
  // console.log({
  //   se: JSON.parse(JSON.stringify(segments)),
  //   po: JSON.parse(JSON.stringify(points)),
  //   pa: JSON.parse(JSON.stringify(paths)),
  // })
}

export function createPathSegments(path, intersections) {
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
  // segments.forEach((s) => {s.hide()})
  return segments
}

export function pathsInsidePath(parent, path) {
  // console.log({
  //   parent: JSON.parse(JSON.stringify(parent)),
  //   path: JSON.parse(JSON.stringify(path)),
  // })

  const segmentsPath = createPathSegments(path, parent.intersects(path))
  const segmentsParent = createPathSegments(parent, path.intersects(parent))
  // const segmentsParent = createPathSegments(path, parent.intersects(path))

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
    // console.log({ parent1: s.parent, path2: s.path })

    // console.log({
    //   t: Math.round(s.parent.edge('top').y * 10),
    //   b: Math.round(s.parent.edge('bottom').y * 10),
    //   l: Math.round(s.parent.edge('left').x * 10),
    //   r: Math.round(s.parent.edge('right').x * 10),
    //   st: Math.round(s.path.edge('top').y * 10),
    //   sb: Math.round(s.path.edge('bottom').y * 10),
    //   sl: Math.round(s.path.edge('left').x * 10),
    //   sr: Math.round(s.path.edge('right').x * 10),
    // })
    const tl = s.parent.edge('topLeft')
    const t = Math.round(tl.y * 10)
    const l = Math.round(tl.x * 10)
    const br = s.parent.edge('bottomRight')
    const b = Math.round(br.y * 10)
    const r = Math.round(br.x * 10)
    const stl = s.path.edge('topLeft')
    const st = Math.round(stl.y * 10)
    const sl = Math.round(stl.x * 10)
    const sbr = s.path.edge('bottomRight')
    const sb = Math.round(sbr.y * 10)
    const sr = Math.round(sbr.x * 10)
    // console.log({ parent2: s.parent, path2: s.path })
    // console.log({
    //   P1: l + ',' + t,
    //   P2: r + ',' + b,
    //   p1: sl + ',' + st,
    //   p2: sr + ',' + sb,
    //   t: b >= sb && t <= st && r >= sr && l <= sl,
    // })
    s.inside = b >= sb && t <= st && r >= sr && l <= sl
  })

  return segmentPairs
}

export function createOvalPoint(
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
export function createOvalControlPoint(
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

export function createPocketOpening(
  part,
  pocketWidth,
  mycbqc,
  oFrontPocketOpening,
  oFrontPocketOpeningOffset,
  oFrontPocketOpeningAspect
) {
  const { options, Path, points, paths, store, log } = part.shorthand()

  // console.log({
  //   pocketWidth: pocketWidth,
  //   mycbqc: mycbqc,
  //   oFrontPocketOpening: oFrontPocketOpening,
  //   oFrontPocketOpeningOffset: oFrontPocketOpeningOffset,
  //   oFrontPocketOpeningAspect: oFrontPocketOpeningAspect,
  //   cal:
  //     pocketWidth *
  //     oFrontPocketOpening *
  //     (1 + (oFrontPocketOpeningAspect > 0 ? oFrontPocketOpeningAspect : 0)),
  // })

  do {
    points.fpM = points.frontWaistSide.shift(225, pocketWidth * oFrontPocketOpeningOffset)
    oFrontPocketOpeningOffset *= 0.95
    // console.log({
    //   offset: oFrontPocketOpeningOffset,
    //   fpm: points.fpM.x,
    //   cal:
    //     points.fpM.x -
    //     pocketWidth *
    //       oFrontPocketOpening *
    //       (1 + (oFrontPocketOpeningAspect > 0 ? oFrontPocketOpeningAspect : 0)),
    //   pocketTopLeft: points.pocketTopLeft.x,
    // })
  } while (
    points.fpM.x -
      pocketWidth *
        oFrontPocketOpening *
        (1 + (oFrontPocketOpeningAspect > 0 ? oFrontPocketOpeningAspect : 0)) <
    points.pocketTopLeft.x - 1
  )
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
    .hide()
}

export const pocketPresets = {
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
  diamond: {
    frontPocketWidth: 0.18,
    frontPocketHeight: 0.45,
    frontPocketCurve: 0.04,
    frontPocketOpening: 0.2,
    frontPocketOpeningSquareness: 0.72,
    frontPocketOpeningAspect: 0.6,
    frontPocketOpeningOffset: 0.42,
  },
}
