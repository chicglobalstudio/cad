import { frontPocketPoints } from './frontpocketpoints.mjs'

export const frontPocket = {
  name: 'crux.frontpocket',
  from: frontPocketPoints,
  options: {},
  draft: ({ options, points, paths, sa, store, macro, log, part }) => {
    if (options.frontPocketInside) {
      if (options.frontPocketType === 'standard' || options.frontPocketType === 'square') {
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
    if (paths.frontPocketSeam === undefined) {
      log.error('Pocket seam is missing!')

      return part.hide()
    }

    points.gridAnchor = points.frontPocketTopLeft.clone()

    store.cutlist.addCut({ cut: 2, from: 'fabric' })

    points.logo = points.frontPocketTopLeft
      .shiftFractionTowards(points.frontPocketBottomRight, 0.6)
      .shiftFractionTowards(points.frontPocketBottomRightLeft, 0.5)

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
