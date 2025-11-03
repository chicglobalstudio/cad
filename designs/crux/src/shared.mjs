const J = (o) => JSON.parse(JSON.stringify(o))

export function pointOnPath(part, path, point) {
  const { utils } = part.shorthand()

  let lastPoint = path.ops[0].to
  for (const o of path.ops) {
    switch (o.type) {
      case 'line':
        if (utils.pointOnLine(lastPoint, o.to, point)) return true
        break
      case 'curve':
        if (utils.pointOnCurve(lastPoint, o.cp1, o.cp2, o.to, point)) return true
        break
    }
    lastPoint = o.to
  }
  return false
}

export function createBackPocketSeams(part) {
  const { options, Path, points, paths, store, log, sa } = part.shorthand()

  const segments = store.get('backPocketSegments')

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

  // delete paths['backPocketSeam']
  let pocketSegment = -1
  for (let i = 0; i < segments.length; i++) {
    // console.log({
    //   i: i,
    //   Inside: segments[i].inside,
    //   bottomLeftY: points.backPocketBottomLeft.y,
    //   edgeY: segments[i].parent.edge('bottom').y,
    //   bottomRightY: points.backPocketBottomRight.y,
    // })

    const segmentBottomY = segments[i].parent.edge('bottom').y.toFixed(0)
    if (
      segments[i].inside &&
      segmentBottomY >= points.backPocketBottomLeft.y.toFixed(0) &&
      segmentBottomY <= points.backPocketBottomRight.y.toFixed(0)
    ) {
      // console.log('Found it: ' + i)

      pocketSegment = i
    }
  }

  if (segments.length == 1 && segments[0].inside == true) {
    // console.log('Length = 1')

    paths.backPocketSeam = segments[0].parent.close().hide()
    paths.backPocketOpening = segments[0].path.close().hide()
    paths.backPocketFacing = paths.backPocketOpening.clone().hide()
    paths.backPocketFacingOutside = paths.backPocketFacing.offset(Math.max(20, sa * 4)).hide()
  } else {
    // console.log('Length > -1 (' + pocketSegment + ')')
    if (pocketSegment > -1) {
      points.waistSeamBackStart = segments[pocketSegment].path.start()
      points.backPocketBackOpeningSeam = segments[pocketSegment].parent.end()
      paths.backPocketOpeningSeam = segments[pocketSegment].path.clone().reverse().hide()

      // console.log({
      //   paths1: JSON.parse(JSON.stringify(paths)),
      // })

      paths.backPocketSeamMarker = segments[pocketSegment].parent.clone().hide()
      paths.backPocketSeam = segments[pocketSegment].parent
        .join(segments[pocketSegment].path.reverse())
        .close()
        .hide()
      // .addClass('note stroke-xxl')

      // console.log({
      //   backPocketSeam: JSON.parse(JSON.stringify(paths.backPocketSeam)),
      // })

      paths.backPocketFacingCurve1 = segments[pocketSegment].path.reverse().hide()
      paths.backPocketFacingCurve2 = segments[pocketSegment].path
        .offset(Math.max(20, sa * 4))
        .hide()

      paths.xxx = paths.backPocketFacingCurve2.clone().unhide().addClass('note stroke-xl')

      points.backPocketFacingLeft = segments[pocketSegment].parent
        .intersects(paths.backPocketFacingCurve2)[0]
        .addCircle(5)
      // console.log({
      //   backPocketFacingLeft: J(points.backPocketFacingLeft),
      // })
      // paths.backPocketFacingCurve1.hide() //.addClass('note stroke-xl')
      // paths.backPocketFacingCurve2.hide() //.addClass('canvas stroke-xl')
      // paths.backPocketFacingCurveTemp = paths.backPocketFacingCurve2.clone().unhide().addClass('canvas stroke-xl')
      const pTempLeft = paths.backPocketFacingCurve2
        .start()
        .shift(
          paths.backPocketFacingCurve2.angleAt(paths.backPocketFacingCurve2.start()) + 180,
          200
        )
      points.pTempLeft = pTempLeft.clone() //.addCircle(4)

      const pTempRight = paths.backPocketFacingCurve2
        .end()
        .shift(paths.backPocketFacingCurve2.angleAt(paths.backPocketFacingCurve2.end()), 200)
      points.pTempRight = pTempRight.clone() //.addCircle(4)

      paths.backPocketFacingCurve2 = new Path()
        .move(pTempLeft)
        .line(paths.backPocketFacingCurve2.start())
        .join(paths.backPocketFacingCurve2)
        .line(pTempRight)
      const backPocketFacingRightInt = segments[pocketSegment].parent.intersects(
        paths.backPocketFacingCurve2
      )
      points.backPocketFacingRight = backPocketFacingRightInt[backPocketFacingRightInt.length - 1] //.addCircle(4)
      paths.backPocketFacingCurve2 = paths.backPocketFacingCurve2.split(
        points.backPocketFacingLeft
      )[1]
      // paths.xxx = paths.backPocketFacingCurve2.clone().unhide().addClass('note stroke-xl')

      // console.log({
      //   split: JSON.parse(
      //     JSON.stringify(paths.backPocketFacingCurve2.split(points.backPocketFacingRight))
      //   ),
      //   paths: JSON.parse(JSON.stringify(paths)),
      //   points: JSON.parse(JSON.stringify(points)),
      // })

      const backPocketFacingCurve2Split = paths.backPocketFacingCurve2.split(
        points.backPocketFacingRight
      )
      // console.log({ backPocketFacingCurve2Split: J(backPocketFacingCurve2Split) })

      if (backPocketFacingCurve2Split[0] === null)
        paths.backPocketFacingCurve2 = backPocketFacingCurve2Split[1].hide()
      else paths.backPocketFacingCurve2 = backPocketFacingCurve2Split[0].hide()
      // console.log('====---====')
      // paths.xxx1 = backPocketFacingCurve2Split[0].unhide().clone().addClass('canvas stroke-xl')
      // paths.xxx2 = backPocketFacingCurve2Split[1].unhide().clone().addClass('contrast stroke-xl')

      paths.backPocketFacing = paths.backPocketFacingCurve2
        .clone()
        .line(paths.backPocketFacingCurve1.start())
        .join(paths.backPocketFacingCurve1)
        .line(paths.backPocketFacingCurve2.start())
        .close()
      // .hide()

      // console.log({
      //   paths2: JSON.parse(JSON.stringify(paths)),
      // })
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

// export function createFrontPocketSeams(part) {
//   const { options, Path, points, paths, store, log, sa } = part.shorthand()

//   const segments = store.get('frontPocketSegments')

//   console.log({ s: JSON.parse(JSON.stringify(segments)) })

//   // const colors = ['note', 'lining', 'canvas', 'mark', 'various']
//   // if (segments.length > 0) {
//   //   for (let i = 0; i < segments.length; i++) {
//   //     points['s'+i+'b_start'] = segments[i].path.start()
//   //     points['s'+i+'a_start'] = segments[i].parent.start()
//   //     points['s'+i+'b_end'] = segments[i].path.end()
//   //     points['s'+i+'a_end'] = segments[i].parent.end()
//   //     // if (segments[i].inside) {
//   //       paths['segment1_' + i] = segments[i].path
//   //         .clone()
//   //         .addClass('stroke-lg ' + colors[i])
//   //         .unhide()
//   //       paths['segment1a_' + i] = segments[i].parent
//   //         .clone()
//   //         .addClass('stroke-lg ' + colors[i])
//   //         .unhide()
//   //     // }
//   //     console.log({
//   //       aTopLeft:segments[i].parent.edge('topLeft'),
//   //       bTopLeft:segments[i].path.edge('topLeft'),
//   //       aLeft:segments[i].parent.edge('left'),
//   //       bLeft:segments[i].path.edge('left'),
//   //       aBottomRight:segments[i].parent.edge('bottomRight'),
//   //       bBottomRight:segments[i].path.edge('bottomRight'),
//   //       a:JSON.stringify(segments[i].parent)
//   //     })
//   //   }
//   // }

//   // delete paths['frontPocketSeam']
//   let pocketSegment = -1
//   for (let i = 0; i < segments.length; i++) {
//     console.log({
//       i: i,
//       Inside: segments[i].inside,
//       edgeY: segments[i].parent.edge('bottom').y,
//       bottomY: points.frontPocketBottomRight.y,
//     })

//     if (
//       segments[i].inside &&
//       segments[i].parent.edge('bottom').y.toFixed(0) == points.frontPocketBottomRight.y.toFixed(0)
//     ) {
//       // console.log('Found it: ' + i)

//       pocketSegment = i
//     }
//   }

//   if (segments.length == 1 && segments[0].inside == true) {
//     // console.log('Length = 1')

//     paths.frontPocketSeam = segments[0].parent.close().hide()
//     paths.frontPocketOpening = segments[0].path.close().hide()
//     paths.frontPocketFacing = paths.frontPocketOpening.clone().hide()
//     paths.frontPocketFacingOutside = paths.frontPocketFacing.offset(Math.max(20, sa * 4)).hide()
//   } else {
//     // console.log('Length > 1')
//     if (pocketSegment > -1) {
//       points.waistSeamFrontStart = segments[pocketSegment].path.start()
//       points.frontPocketFrontOpeningSeam = segments[pocketSegment].parent.end()
//       paths.frontPocketOpeningSeam = segments[pocketSegment].path.reverse().hide()

//       paths.frontPocketSeamMarker = segments[pocketSegment].parent.clone().hide()
//       paths.frontPocketSeam = segments[pocketSegment].parent
//         .join(segments[pocketSegment].path.reverse())
//         .close()
//         .hide()
//       // .addClass('note stroke-xxl')

//       // console.log({
//       //   frontPocketSeam: JSON.parse(JSON.stringify(paths.frontPocketSeam)),
//       // })

//       paths.frontPocketFacingCurve1 = segments[pocketSegment].path.reverse().hide()
//       paths.frontPocketFacingCurve2 = segments[pocketSegment].path
//         .offset(Math.max(20, sa * 4))
//         .hide()

//       points.frontPocketFacingLeft = segments[pocketSegment].parent.intersects(
//         paths.frontPocketFacingCurve2
//       )[0]
//       paths.frontPocketFacingCurve1.hide() //.addClass('note stroke-xl')
//       paths.frontPocketFacingCurve2.hide() //.addClass('canvas stroke-xl')
//       const pTempLeft = paths.frontPocketFacingCurve2
//         .start()
//         .shift(
//           paths.frontPocketFacingCurve2.angleAt(paths.frontPocketFacingCurve2.start()) + 180,
//           200
//         )
//       const pTempRight = paths.frontPocketFacingCurve2
//         .end()
//         .shift(paths.frontPocketFacingCurve2.angleAt(paths.frontPocketFacingCurve2.end()), 200)
//       paths.frontPocketFacingCurve2 = new Path()
//         .move(pTempLeft)
//         .line(paths.frontPocketFacingCurve2.start())
//         .join(paths.frontPocketFacingCurve2)
//         .line(pTempRight)
//       points.frontPocketFacingRight = segments[pocketSegment].parent.intersects(
//         paths.frontPocketFacingCurve2
//       )[1]
//       paths.frontPocketFacingCurve2 = paths.frontPocketFacingCurve2.split(
//         points.frontPocketFacingLeft
//       )[1]
//       paths.frontPocketFacingCurve2 = paths.frontPocketFacingCurve2
//         .split(points.frontPocketFacingRight)[0]
//         .hide()

//       paths.frontPocketFacing = paths.frontPocketFacingCurve2
//         .line(paths.frontPocketFacingCurve1.start())
//         .join(paths.frontPocketFacingCurve1)
//         .line(paths.frontPocketFacingCurve2.start())
//         .close()
//         .hide()

//       delete paths['frontPocketOpening']
//       delete paths['frontPocketFacingOutside']
//     }
//   }

//   // console.log({
//   //   se: JSON.parse(JSON.stringify(segments)),
//   //   po: JSON.parse(JSON.stringify(points)),
//   //   pa: JSON.parse(JSON.stringify(paths)),
//   // })
// }

export function createPathSegments(path, intersections) {
  // console.log({
  //   createPathSegments: {
  //     path: JSON.parse(JSON.stringify(path)),
  //     intersections: JSON.parse(JSON.stringify(intersections)),
  //   },
  // })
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
        if (s && s.angleAt(i)) {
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
      // console.log({ s1: JSON.parse(JSON.stringify(s1)) })

      if (
        s1 &&
        s1.ops[0].to.x.toFixed(2) == pFrom.x.toFixed(2) &&
        s1.ops[0].to.y.toFixed(2) == pFrom.y.toFixed(2)
      ) {
        while (segments.length > 0) {
          const s2 = segments.pop()
          // console.log({
          //   s2: JSON.parse(JSON.stringify(s2)),
          // })
          if (
            s2 &&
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
  // console.log({
  //   Sparent: JSON.parse(JSON.stringify(segmentsParent)),
  //   Spath: JSON.parse(JSON.stringify(segmentsPath)),
  // })

  const segmentPairs = []
  if (segmentsParent.length == 1 && segmentsPath.length == 1) {
    segmentPairs.push({ parent: segmentsParent[0], path: segmentsPath[0] })
  } else {
    segmentsParent.forEach((s1) => {
      console.log({ s1: JSON.parse(JSON.stringify(s1)) })
      if (s1) {
        const from1 = s1.ops[0].to
        const to1 = s1.ops[s1.ops.length - 1].to
        segmentsPath.forEach((s2) => {
          // console.log({ s2: JSON.parse(JSON.stringify(s2)) })
          if (s2) {
            const from2 = s2.ops[0].to
            const to2 = s2.ops[s2.ops.length - 1].to
            if (
              (from1.x.toFixed(2) == from2.x.toFixed(2) &&
                from1.y.toFixed(2) == from2.y.toFixed(2)) ||
              (to1.x.toFixed(2) == to2.x.toFixed(2) && to1.y.toFixed(2) == to2.y.toFixed(2))
            ) {
              segmentPairs.push({ parent: s1, path: s2 })
            }
          }
        })
      }
    })
  }
  // console.log({
  //   Spairs: JSON.parse(JSON.stringify(segmentPairs)),
  // })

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
    // console.log({
    //   S1: JSON.parse(JSON.stringify(s)),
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
    // console.log({
    //   S2: JSON.parse(JSON.stringify(s)),
    // })
  })
  // console.log('here')
  // console.log({
  //   Spairs: JSON.parse(JSON.stringify(segmentPairs)),
  // })

  return segmentPairs
}

export function createOvalPoint(
  points,
  name,
  angle,
  middle,
  pocketWidth,
  pocketOpening,
  pocketOpeningAspect
) {
  points[name] = middle.shift(
    angle,
    pocketWidth *
      pocketOpening *
      ((angle > 60 && angle < 120) || (angle > 240 && angle < 300)
        ? 1 + (pocketOpeningAspect < 0 ? pocketOpeningAspect * -1 : 0)
        : 1 + (pocketOpeningAspect > 0 ? pocketOpeningAspect : 0))
  )
}
export function createOvalControlPoint(
  points,
  name,
  parent,
  angle,
  mycbqc,
  pocketWidth,
  pocketOpening,
  pocketOpeningAspect
) {
  points[name] = points[parent].shift(
    angle,
    pocketWidth *
      pocketOpening *
      mycbqc *
      ((angle > 60 && angle < 120) || (angle > 240 && angle < 300)
        ? 1 + (pocketOpeningAspect < 0 ? pocketOpeningAspect * -1 : 0)
        : 1 + (pocketOpeningAspect > 0 ? pocketOpeningAspect : 0))
  )
}

export function createFrontPocketOpening(
  part,
  pocketWidth,
  mycbqc,
  oFrontPocketOpening,
  oFrontPocketOpeningOffset,
  oFrontPocketOpeningAspect
) {
  const { options, Path, points, paths, store, log } = part.shorthand()

  points.fpM = points.frontWaistSide.shift(225, pocketWidth * oFrontPocketOpeningOffset)

  createOvalPoint(
    points,
    'fpT',
    90,
    points.fpM,
    pocketWidth,
    oFrontPocketOpening,
    oFrontPocketOpeningAspect
  )
  createOvalPoint(
    points,
    'fpB',
    270,
    points.fpM,
    pocketWidth,
    oFrontPocketOpening,
    oFrontPocketOpeningAspect
  )
  createOvalPoint(
    points,
    'fpL',
    180,
    points.fpM,
    pocketWidth,
    oFrontPocketOpening,
    oFrontPocketOpeningAspect
  )
  createOvalPoint(
    points,
    'fpR',
    0,
    points.fpM,
    pocketWidth,
    oFrontPocketOpening,
    oFrontPocketOpeningAspect
  )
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

  // paths.frontPocketOpening = new Path()
  //   .move(points.fpT)
  //   .curve(points.fpT2L, points.fpL2T, points.fpL)
  //   .curve(points.fpL2B, points.fpB2L, points.fpB)
  //   .curve(points.fpB2R, points.fpR2B, points.fpR)
  //   .curve(points.fpR2T, points.fpT2R, points.fpT)
  //   .hide()
}

export function createBackPocketOpening(
  part,
  angle,
  pocketWidth,
  mycbqc,
  oBackPocketOpening,
  oBackPocketOpeningOffset,
  oBackPocketOpeningAspect
) {
  const { options, Path, points, paths, store, log } = part.shorthand()

  // console.log({
  //   angle: angle,
  //   pocketWidth: pocketWidth,
  //   mycbqc: mycbqc,
  //   oBackPocketOpening: oBackPocketOpening,
  //   oBackPocketOpeningOffset: oBackPocketOpeningOffset,
  //   oBackPocketOpeningAspect: oBackPocketOpeningAspect,
  //   cal:
  //     pocketWidth *
  //     oBackPocketOpening *
  //     (1 + (oBackPocketOpeningAspect > 0 ? oBackPocketOpeningAspect : 0)),
  // })

  // do {
  points.bpM = points.backPocketTopMiddle.shift(angle + 90, pocketWidth * oBackPocketOpeningOffset)
  oBackPocketOpeningOffset *= 0.95
  // console.log({
  //   offset: oBackPocketOpeningOffset,
  //   bpm: points.bpM.x,
  //   cal:
  //     points.bpM.x -
  //     pocketWidth *
  //       oBackPocketOpening *
  //       (1 + (oBackPocketOpeningAspect > 0 ? oBackPocketOpeningAspect : 0)),
  //   pocketTopLeft: points.backPocketTopLeft.x,
  // })
  // } while (
  //   points.bpM.x -
  //     pocketWidth *
  //       oBackPocketOpening *
  //       (1 + (oBackPocketOpeningAspect > 0 ? oBackPocketOpeningAspect : 0)) <
  //   points.backPocketTopLeft.x - 1
  // )
  createOvalPoint(
    points,
    'bpT',
    angle - 90,
    points.bpM,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )
  createOvalPoint(
    points,
    'bpB',
    angle + 90,
    points.bpM,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )
  createOvalPoint(
    points,
    'bpL',
    angle,
    points.bpM,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )
  createOvalPoint(
    points,
    'bpR',
    angle + 180,
    points.bpM,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )
  createOvalControlPoint(
    points,
    'bpT2R',
    'bpT',
    angle + 180,
    mycbqc,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )
  createOvalControlPoint(
    points,
    'bpT2L',
    'bpT',
    angle,
    mycbqc,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )
  createOvalControlPoint(
    points,
    'bpB2R',
    'bpB',
    angle + 180,
    mycbqc,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )
  createOvalControlPoint(
    points,
    'bpB2L',
    'bpB',
    angle,
    mycbqc,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )
  createOvalControlPoint(
    points,
    'bpR2T',
    'bpR',
    angle - 90,
    mycbqc,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )
  createOvalControlPoint(
    points,
    'bpR2B',
    'bpR',
    angle + 90,
    mycbqc,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )
  createOvalControlPoint(
    points,
    'bpL2T',
    'bpL',
    angle - 90,
    mycbqc,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )
  createOvalControlPoint(
    points,
    'bpL2B',
    'bpL',
    angle + 90,
    mycbqc,
    pocketWidth,
    oBackPocketOpening,
    oBackPocketOpeningAspect
  )

  paths.backPocketOpening = new Path()
    .move(points.bpT)
    .curve(points.bpT2L, points.bpL2T, points.bpL)
    .curve(points.bpL2B, points.bpB2L, points.bpB)
    .curve(points.bpB2R, points.bpR2B, points.bpR)
    .curve(points.bpR2T, points.bpT2R, points.bpT)
    .hide()
}

export const backPocketPresets = {
  standard: {
    backPocketWidth: 0.14,
    backPocketHeight: 0.42,
    backPocketCurve: 0.52,
    backPocketOpening: 0.4,
    backPocketOpeningSquareness: 0.0,
    backPocketOpeningAspect: -0.6,
    backPocketOpeningOffset: 0.15,
  },
  hole: {
    backPocketWidth: 0.14,
    backPocketHeight: 0.4,
    backPocketCurve: 0.52,
    backPocketOpening: 0.23,
    backPocketOpeningSquareness: 0.0,
    backPocketOpeningAspect: 0.85,
    backPocketOpeningOffset: 0.4,
  },
  square: {
    backPocketWidth: 0.14,
    backPocketHeight: 0.4,
    backPocketCurve: 0.0,
    backPocketOpening: 0.9,
    backPocketOpeningSquareness: 0.0,
    backPocketOpeningAspect: 3,
    backPocketOpeningOffset: -0.5,
  },
  diamond: {
    backPocketWidth: 0.14,
    backPocketHeight: 0.35,
    backPocketCurve: 0.04,
    backPocketOpening: 0.23,
    backPocketOpeningSquareness: 0.72,
    backPocketOpeningAspect: 0.8,
    backPocketOpeningOffset: 0.4,
  },
}
export const frontPocketPresets = {
  standard: {
    frontPocketWidth: 0.18,
    frontPocketHeight: 0.44,
    frontPocketCurve: 0.52,
    frontPocketOpening: 0.3,
    frontPocketOpeningSquareness: 0.0,
    frontPocketOpeningAspect: 0.4,
    frontPocketOpeningOffset: 0.34,
  },
  hole: {
    frontPocketWidth: 0.18,
    frontPocketHeight: 0.44,
    frontPocketCurve: 0.52,
    frontPocketOpening: 0.25,
    frontPocketOpeningSquareness: 0.0,
    frontPocketOpeningAspect: 0.4,
    frontPocketOpeningOffset: 0.45,
  },
  square: {
    frontPocketWidth: 0.18,
    frontPocketHeight: 0.48,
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
    frontPocketOpening: 0.245,
    frontPocketOpeningSquareness: 0.72,
    frontPocketOpeningAspect: 0.6,
    frontPocketOpeningOffset: 0.5,
  },
}
