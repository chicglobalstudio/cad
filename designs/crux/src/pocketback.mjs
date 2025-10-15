import { basepoints } from './basepoints.mjs'
import { back } from './back.mjs'
import { back } from './back.mjs'
import { gusset } from './gusset.mjs'
import { createBackPocketSeams } from './shared.mjs'

export const pocketBack = {
  name: 'crux.pocketback',
  from: basepoints,
  after: [back, back, gusset],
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
    createBackPocketSeams(part)

    if (options.backPocketInside) {
      paths.backPocketSeam = paths.backPocketSeamOutline.clone()
    }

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

    points.logo = points.backPocketTopLeft.shiftFractionTowards(points.backPocketBottomRight, 0.4)

    points.title = points.logo.clone()
    macro('title', {
      nr: 4,
      at: points.title,
      title: 'pocketback',
      align: 'center',
      scale: 0.5,
      // rotation: 90,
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
