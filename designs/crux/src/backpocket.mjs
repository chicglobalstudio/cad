import { backPocketPoints } from './backpocketpoints.mjs'
// import { back } from './back.mjs'
// import { front } from './front.mjs'
// import { gusset } from './gusset.mjs'
import { createBackPocketSeams, pointOnPath } from './shared.mjs'

const J = (o) => JSON.parse(JSON.stringify(o))

export const backPocket = {
  name: 'crux.backpocket',
  from: backPocketPoints,
  // after: [back, front, gusset],
  options: {},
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
    log,
    part,
  }) => {
    console.log({ bppaths: J(paths), bppoints: J(points) })
    // createBackPocketSeams(part)

    const backAngle = store.get('backAngle')

    macro('transform', {
      transform: 'rotate',
      c: points.backPocketTopMiddle,
      angle: 180 - backAngle,
      clone: false,
      paths: [
        'backPocketSeamOutline',
        'backPocketOpening',
        'backPocketSeam',
        'backPocketLeftBottomCurve',
        'backPocketRightBottomCurve',
        // 'curveLeftOfDart',
        // 'curveRightOfDart',
        'waistSeamPocketPart',
      ],
      points: [
        'bpT2L',
        'bpL2T',
        'bpL',
        'bpL2B',
        'bpB2L',
        'bpB',
        'bpB2R',
        'bpR2B',
        'bpR',
        'bpR2T',
        'bpT2R',
        'bpT',
        'backPocketTopRight',
        'backPocketTopLeft',
        'backPocketBottomLeftUp',
        'backPocketBottomRightUp',
        'backPocketBottomLeftRight',
        'backPocketBottomRightLeft',
        'backPocketBottomMiddle',
        'backPocketBottomLeftToRightCp',
        'backPocketBottomRightToLeftCp',
        'backPocketBottomLeftToUpCp',
        'backPocketBottomRightToUpCp',
      ],
    })

    paths.backPocketOpening.hide()
    paths.backPocketLeftBottomCurve.hide()
    paths.backPocketRightBottomCurve.hide()

    // paths.opening = new Path()
    //   .move(points.bpT)
    //   .curve(points.bpT2L, points.bpL2T, points.bpL)
    //   .curve(points.bpL2B, points.bpB2L, points.bpB)
    //   .curve(points.bpB2R, points.bpR2B, points.bpR)
    //   .curve(points.bpR2T, points.bpT2R, points.bpT)

    console.log({
      points: JSON.parse(JSON.stringify(points)),
      paths: JSON.parse(JSON.stringify(paths)),
    })

    if (options.backPocketType === 'standard') {
      paths.waistSeamPocketPart.hide()
      paths.backPocketSeamOutline.hide()
      points.backOpeningLeft = paths.waistSeamPocketPart.reverse().shiftFractionAlong(0.06)
      // .addCircle(4)
      points.backOpeningRight = paths.waistSeamPocketPart.shiftFractionAlong(0.06) //.addCircle(4)
      points.bpT2L = points.backOpeningLeft.shift(
        250,
        points.backOpeningLeft.dist(points.bpL) * 0.3
      ) //.addCircle(8)
      points.bpT2R = points.backOpeningRight.shift(
        290,
        points.backOpeningRight.dist(points.bpR) * 0.3
      ) //.addCircle(8)
      points.bpL = points.bpL.shiftFractionTowards(points.bpL2B, 0.3)
      points.bpR = points.bpR.shiftFractionTowards(points.bpR2B, 0.3)
      points.bpL2T = points.bpL2T.shiftFractionTowards(points.bpL, 0.75)
      points.bpR2T = points.bpR2T.shiftFractionTowards(points.bpR, 0.75)
    } else if (options.backPocketType === 'hole' || options.backPocketType === 'diamond') {
      paths.waistSeamPocketPart.hide()
      paths.backPocketSeamOutline.hide()
      let intersections = paths.waistSeamPocketPart.intersectsBeam(points.bpT2L, points.bpT2R)
      points.backOpeningLeft = intersections[1]
      points.backOpeningRight = intersections[0]
    }
    if (options.backPocketType !== 'square') {
      let splits = paths.waistSeamPocketPart.split(points.backOpeningLeft)
      paths.waistSeamPocketPartLeft = splits[1].hide()
      splits = splits[0].split(points.backOpeningRight)
      paths.waistSeamPocketPartRight = splits[0].hide()

      paths.opening = new Path()
        .move(points.backOpeningRight)
        .curve(points.bpT2R, points.bpR2T, points.bpR)
        .curve(points.bpR2B, points.bpB2R, points.bpB)
        .curve(points.bpB2L, points.bpL2B, points.bpL)
        .curve(points.bpL2T, points.bpT2L, points.backOpeningLeft)
        .hide()
      // .addClass('canvas stroke-xl')

      paths.backPocketSeam = paths.waistSeamPocketPartLeft
        .clone()
        .line(points.backPocketBottomLeftUp)
        .join(paths.backPocketLeftBottomCurve)
        .line(points.backPocketBottomRightLeft)
        .join(paths.backPocketRightBottomCurve)
        .line(points.backPocketTopRight)
        .join(paths.waistSeamPocketPartRight)
        .join(paths.opening)
        .close()
        .hide()
    } else {
      paths.opening.hide()
      paths.waistSeamPocketPart.hide()
    }

    if (options.backPocketInside) {
      paths.backPocketSeam = paths.backPocketSeamOutline.clone().unhide()
    }

    // if (paths.backPocketOpeningSeam) paths.backPocketOpeningSeam.unhide()
    console.log({ bpp: J(paths) })
    paths.backPocketSeam.unhide()
    console.log('here')
    // return part?
    if (paths.backPocketSeam === undefined) {
      log.error('Pocket seam is missing!')

      return part.hide()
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

    // console.log({ poo: JSON.parse(JSON.stringify(points)), poa: JSON.parse(JSON.stringify(paths)) })

    points.gridAnchor = points.backPocketTopLeft.clone()

    store.cutlist.addCut({ cut: 2, from: 'fabric' })

    console.log({ pointOnPath: pointOnPath(part, paths.backPocketSeam, points.backPocketTopLeft) })
    console.log({ pointOnPath: pointOnPath(part, paths.backPocketSeam, points.backPocketTopRight) })

    snippets.backPocketTopLeft = new Snippet(
      'notch',
      pointOnPath(part, paths.backPocketSeam, points.backPocketTopLeft)
        ? points.backPocketTopLeft
        : points.waistSeamBackStart
    )
    snippets.backPocketTopRight = new Snippet(
      'notch',
      pointOnPath(part, paths.backPocketSeam, points.backPocketTopRight)
        ? points.backPocketTopRight
        : points.backPocketBackOpeningSeam
    )
    snippets.backPocketBottomMiddle = new Snippet('notch', points.backPocketBottomMiddle)

    points.logo = points.backPocketTopMiddle.shiftFractionTowards(
      points.backPocketBottomMiddle,
      0.7
    )
    points.title = points.logo.clone()
    macro('title', {
      nr: 7,
      at: points.title,
      title: 'pocketback',
      align: 'center',
      scale: 0.5,
      // rotation: 180 - store.get('backAngle'),
    })

    macro('grainline', {
      from: points.backPocketBottomLeftUp.shift(0, 10),
      to: points.backPocketTopLeft.shift(0, 10),
    })

    if (sa) {
      paths.sa = paths.backPocketSeam.offset(sa).attr('class', 'fabric sa')
      if (paths.backPocketOpening !== undefined && paths.backPocketOpeningFront !== undefined) {
        paths.backPocketOpeningSA = paths.backPocketOpening
          .reverse()
          .offset(sa)
          .attr('class', 'fabric sa')
      }
    }

    return part
  },
}
