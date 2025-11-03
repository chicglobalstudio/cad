// import { cbqc, pctBasedOn } from '@freesewing/core'
import { frontPocketPoints } from './frontpocketpoints.mjs'
// import { basepoints } from './basepoints.mjs'
// import { front } from './front.mjs'
// import { back } from './back.mjs'
// import { gusset } from './gusset.mjs'
// import { createFrontPocketSeams } from './shared.mjs'

// import { createOvalControlPoint, createOvalPoint, pathsInsidePath } from './shared.mjs'

export const frontPocket = {
  name: 'crux.frontpocket',
  from: frontPocketPoints,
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
    // createFrontPocketSeams(part)

    if (options.frontPocketInside) {
      if (options.frontPocketType === 'standard' || options.frontPocketType === 'square') {
        // paths.frontPocketSeam = paths.frontPocketSeamOutline.clone()
        paths.frontPocketSeam = paths.frontPocketSeam
          .join(paths.sideSeamFrontUpper)
          .join(paths.waistSeamFrontOutside)
      }
    } else {
      if (options.frontPocketType === 'standard' || options.frontPocketType === 'square') {
        paths.frontPocketSeam = paths.frontPocketSeam.join(paths.frontPocketOpening.reverse())
      } else {
        paths.frontPocketOpening.unhide()
      }
    }
    paths.frontPocketSeam.unhide().close()
    // return part?
    if (paths.frontPocketSeam === undefined) {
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

    points.gridAnchor = points.frontPocketTopLeft.clone()

    store.cutlist.addCut({ cut: 2, from: 'fabric' })

    points.logo = points.frontPocketTopLeft.shiftFractionTowards(points.frontPocketBottomRight, 0.7)

    points.title = points.logo.clone()
    macro('title', {
      nr: 4,
      at: points.title,
      title: 'frontpocket',
      align: 'center',
      scale: 0.5,
      // rotation: 90,
    })

    macro('grainline', {
      from: points.frontPocketBottomLeftUp.shift(0, 10),
      to: points.frontPocketTopLeft.shift(0, 10),
    })

    if (sa) {
      paths.sa = paths.frontPocketSeam.offset(sa).attr('class', 'fabric sa')
      if (options.frontPocketInside == false) {
        paths.frontPocketOpeningSA = paths.frontPocketOpening
          .reverse()
          .offset(sa)
          .attr('class', 'fabric sa')
      }
    }

    return part
  },
}
