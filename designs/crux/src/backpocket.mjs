import { backPocketPoints } from './backpocketpoints.mjs'
// import { back } from './back.mjs'
// import { front } from './front.mjs'
// import { gusset } from './gusset.mjs'
import { /*createBackPocketSeams,*/ pointOnPath } from './shared.mjs'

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
        'waistSeamPocketPartLeft',
        'waistSeamPocketPartRight',
        'curveLeftOfDart',
        'curveRightOfDart',
        'curveDart',
        'waistSeamPocketPart',
        'opening',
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
        'backPocketBottomRight',
        'backPocketBottomLeft',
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
    paths.curveRightOfDart.hide()
    paths.curveDart.hide()
    paths.curveLeftOfDart.hide()
    paths.backPocketSeamOutline.hide()
    paths.waistSeamPocketPart.hide()
    if (options.backPocketType !== 'square') paths.opening.hide()

    // paths.opening = new Path()
    //   .move(points.bpT)
    //   .curve(points.bpT2L, points.bpL2T, points.bpL)
    //   .curve(points.bpL2B, points.bpB2L, points.bpB)
    //   .curve(points.bpB2R, points.bpR2B, points.bpR)
    //   .curve(points.bpR2T, points.bpT2R, points.bpT)

    // console.log({
    //   points: JSON.parse(JSON.stringify(points)),
    //   paths: JSON.parse(JSON.stringify(paths)),
    // })

    if (options.backPocketInside && options.backPocketType !== 'square') {
      paths.backPocketSeam = paths.curveRightOfDart
        .clone()
        .join(paths.curveDart)
        .join(paths.curveLeftOfDart)
        .split(points.backPocketTopLeft)[0]
        .split(points.backPocketTopRight)[1]
        .line(points.backPocketBottomLeftUp)
        .join(paths.backPocketLeftBottomCurve)
        .line(points.backPocketBottomRightLeft)
        .join(paths.backPocketRightBottomCurve)
        .line(points.backPocketTopRight)
        .close()

      paths.backPocketSeamSA = paths.curveRightOfDart
        .clone()
        .join(paths.curveLeftOfDart)
        .split(points.backPocketTopLeft)[0]
        .split(points.backPocketTopRight)[1]
        .line(points.backPocketBottomLeftUp)
        .join(paths.backPocketLeftBottomCurve)
        .line(points.backPocketBottomRightLeft)
        .join(paths.backPocketRightBottomCurve)
        .line(points.backPocketTopRight)
        .close()
        .hide()

      // paths.backPocketSeam = paths.backPocketSeamOutline.clone().unhide()
    } else {
      if (options.backPocketType === 'hole' || options.backPocketType === 'diamond') {
        paths.opening.unhide()
      } else {
        if (options.backPocketType === 'square') {
          points.backPocketTopLeftHem = points.backPocketTopLeft.shift(
            90,
            store.get('backPocketHeight') * 0.1
          )
          points.backPocketTopRightHem = points.backPocketTopRight
            .shift(90, store.get('backPocketHeight') * 0.1)
            .addCircle(9)

          paths.backPocketSeam = new Path()
            .move(points.backPocketTopLeftHem)
            .line(points.backPocketBottomLeft)
            .line(points.backPocketBottomRight)
            .line(points.backPocketTopRightHem)
            .line(points.backPocketTopLeftHem)
            .close()
            .hide()
          paths.backPocketFold = new Path()
            .move(points.backPocketTopLeft)
            .line(points.backPocketTopRight)
            .attr('class', 'fabric dashed')
            .setText('fold', 'text-s center')
          // console.log({
          //   ps: JSON.parse(JSON.stringify(points)),
          //   pa: JSON.parse(JSON.stringify(paths)),
          // })
        }
      }
      paths.backPocketSeamSA = paths.backPocketSeam.clone().hide()
    }

    // return part

    // if (paths.backPocketOpeningSeam) paths.backPocketOpeningSeam.unhide()
    // console.log({ bpp: J(paths) })
    paths.backPocketSeam.unhide()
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

    // console.log({ pointOnPath: pointOnPath(part, paths.backPocketSeam, points.backPocketTopLeft) })
    // console.log({ pointOnPath: pointOnPath(part, paths.backPocketSeam, points.backPocketTopRight) })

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
      paths.sa = paths.backPocketSeamSA.offset(sa).attr('class', 'fabric sa')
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
