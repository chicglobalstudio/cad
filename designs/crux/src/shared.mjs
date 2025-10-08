export function createPathSegments(path, intersections) {
  console.log({ intersections: JSON.parse(JSON.stringify(intersections)) })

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
    const t = Math.round(s.parent.edge('top').y * 10)
    const b = Math.round(s.parent.edge('bottom').y * 10)
    const l = Math.round(s.parent.edge('left').x * 10)
    const r = Math.round(s.parent.edge('right').x * 10)
    const st = Math.round(s.path.edge('top').y * 10)
    const sb = Math.round(s.path.edge('bottom').y * 10)
    const sl = Math.round(s.path.edge('left').x * 10)
    const sr = Math.round(s.path.edge('right').x * 10)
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

  points.fpM = points.frontWaistSide.shift(225, pocketWidth * oFrontPocketOpeningOffset)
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
