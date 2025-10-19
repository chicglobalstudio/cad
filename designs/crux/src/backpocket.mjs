import { backPocketPoints } from './backpocketpoints.mjs'
// import { back } from './back.mjs'
// import { front } from './front.mjs'
// import { gusset } from './gusset.mjs'
import { createBackPocketSeams, pointOnPath } from './shared.mjs'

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
    // createBackPocketSeams(part)

    const backAngle = store.get('backAngle')

    macro('transform', {
      transform: 'rotate',
      c: points.backPocketTopMiddle,
      angle: 180 - backAngle,
      clone: false,
      paths: [
        'backPocketSeamOutline',
        'backPocketOpeningSeam',
        'backPocketSeam',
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

    paths.opening = new Path()
      .move(points.bpT)
      .curve(points.bpT2L, points.bpL2T, points.bpL)
      .curve(points.bpL2B, points.bpB2L, points.bpB)
      .curve(points.bpB2R, points.bpR2B, points.bpR)
      .curve(points.bpR2T, points.bpT2R, points.bpT)

    console.log({
      points: JSON.parse(JSON.stringify(points)),
      paths: JSON.parse(JSON.stringify(paths)),
    })

    if (options.backPocketType === 'standard') {
      points.backOpeningLeft = paths.waistSeamPocketPart
        .reverse()
        .shiftFractionAlong(0.06)
        .addCircle(4)
      points.backOpeningRight = paths.waistSeamPocketPart.shiftFractionAlong(0.06).addCircle(4)
      points.backOpeningLeftCp = points.backOpeningLeft.shift(
        250,
        points.backOpeningLeft.dist(points.bpL) * 0.3
      )
      points.backOpeningRightCp = points.backOpeningRight.shift(
        290,
        points.backOpeningRight.dist(points.bpR) * 0.3
      )
      points.bpL2T = points.bpL2T.shiftFractionTowards(points.bpL, 0.75)
      points.bpR2T = points.bpR2T.shiftFractionTowards(points.bpR, 0.75)

      paths.opening = new Path()
        .move(points.backOpeningLeft)
        .curve(points.backOpeningLeftCp, points.bpL2T, points.bpL)
        .curve(points.bpL2B, points.bpB2L, points.bpB)
        .curve(points.bpB2R, points.bpR2B, points.bpR)
        .curve(points.bpR2T, points.backOpeningRightCp, points.backOpeningRight)
    }

    if (options.backPocketInside) {
      paths.backPocketSeam = paths.backPocketSeamOutline.clone()
    }

    if (paths.backPocketOpeningSeam) paths.backPocketOpeningSeam.unhide()

    paths.backPocketSeam.unhide()
    // return part?
    if (paths.backPocketSeam === undefined) {
      log.error('Pocket seam is missing!')

      return part.hide()
    }

    console.log('here')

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
      nr: 4,
      at: points.title,
      title: 'pocketback',
      align: 'center',
      scale: 0.5,
      rotation: 180 - store.get('backAngle'),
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
