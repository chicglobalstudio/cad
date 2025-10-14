import { cbqc, pctBasedOn } from '@freesewing/core'
import { basepoints } from './basepoints.mjs'
import { front } from './front.mjs'
import { back } from './back.mjs'
import { gusset } from './gusset.mjs'
import { createPocketSeams } from './shared.mjs'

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
    log,
    part,
  }) => {
    createPocketSeams(part)

    if (options.frontPocketInside) {
      paths.pocketSeam = paths.pocketSeamOutline.clone()
    }

    paths.pocketSeam.unhide()
    // return part?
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

    // console.log({ poo: JSON.parse(JSON.stringify(points)), poa: JSON.parse(JSON.stringify(paths)) })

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
      if (paths.pocketOpening !== undefined && paths.pocketOpeningFront !== undefined) {
        paths.pocketOpeningSA = paths.pocketOpening.reverse().offset(sa).attr('class', 'fabric sa')
      }
    }

    return part
  },
}
