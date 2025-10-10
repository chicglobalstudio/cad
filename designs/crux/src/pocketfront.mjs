import { cbqc, pctBasedOn } from '@freesewing/core'
import { basepoints } from './basepoints.mjs'
import { front } from './front.mjs'
import { back } from './back.mjs'
import { gusset } from './gusset.mjs'

import { createOvalControlPoint, createOvalPoint, pathsInsidePath } from './shared.mjs'

export const pocketFront = {
  name: 'crux.pocketfront',
  from: basepoints,
  after: [back, front, gusset],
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
    part,
  }) => {
    const waist = store.get('waist')

    // paths.pocketSeam.unhide()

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

    const segments = store.get('pocketSegments')

    console.log({ s: JSON.parse(JSON.stringify(segments)) })

    // const colors = ['note', 'lining', 'canvas', 'mark', 'various']
    // if (segments.length > 0) {
    //   for (let i = 0; i < segments.length; i++) {
    //     if (segments[i].inside) {
    //       paths['segment1_' + i] = segments[i].path
    //         .clone()
    //         .addClass('stroke-lg ' + colors[i])
    //         .unhide()
    //     }
    //   }
    // }

    delete paths['pocketSeam']
    let pocketSegment = 0
    for (let i = 0; i < segments.length; i++) {
      console.log({
        i: i,
        Inside: segments[i].inside,
        edgeY: segments[i].parent.edge('bottom').y,
        bottomY: points.pocketBottomRight.y,
      })

      if (
        segments[i].inside &&
        segments[i].parent.edge('bottom').y.toFixed(0) == points.pocketBottomRight.y.toFixed(0)
      ) {
        console.log('Found it')

        pocketSegment = i
      }
    }

    if (segments.length == 1 && segments[0].inside == true) {
      paths.pocketSeam = segments[0].parent.close().unhide()
      paths.pocketOpening = segments[0].path.close().unhide()
      paths.pocketFacing = paths.pocketOpening.clone().hide()
      paths.pocketFacingOutside = paths.pocketFacing.offset(Math.max(20, sa * 4)).hide()
    } else {
      if (pocketSegment > 0) {
        paths.pocketSeam = segments[pocketSegment].parent
          .join(segments[pocketSegment].path.reverse())
          .close()
          .unhide()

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
        paths.pocketFacingCurve2 = paths.pocketFacingCurve2
          .split(points.pocketFacingRight)[0]
          .hide()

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

    if (paths.pocketSeam === undefined) {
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

    console.log({ poo: JSON.parse(JSON.stringify(points)), poa: JSON.parse(JSON.stringify(paths)) })

    points.gridAnchor = points.pocketTopLeft.clone()

    store.cutlist.addCut({ cut: 2, from: 'fabric' })

    points.logo = points.pocketTopLeft.shiftFractionTowards(points.pocketBottomRight, 0.4)

    points.title = points.logo.clone()
    macro('title', {
      nr: 4,
      at: points.title,
      title: 'pocketfront',
      align: 'center',
      scale: 0.5,
      // rotation: 90,
    })

    macro('grainline', {
      from: points.pocketBottomLeftUp.shift(0, 10),
      to: points.pocketTopLeft.shift(0, 10),
    })

    if (sa) {
      paths.sa = paths.pocketSeam.offset(sa).attr('class', 'fabric sa')
      if (paths.pocketOpening !== undefined) {
        paths.pocketOpeningSA = paths.pocketOpening.reverse().offset(sa).attr('class', 'fabric sa')
      }
    }

    return part
  },
}
