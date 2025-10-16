import { pocketFront } from './pocketfront.mjs'

export const pocketFrontFacing = {
  name: 'crux.pocketfrontfacing',
  from: pocketFront,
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
    paths.frontPocketSeam.hide()
    if (paths.sa !== undefined) paths.sa.hide()
    macro('rmgrainline')

    paths.frontPocketFacing.unhide().close()
    if (sa) {
      paths.frontPocketFacingSA = paths.frontPocketFacing.offset(sa).attr('class', 'fabric sa')
    }

    if (paths.frontPocketFacingOutside !== undefined) {
      if (sa) {
        paths.frontPocketFacingSA = paths.frontPocketFacing
          .reverse()
          .offset(sa)
          .attr('class', 'fabric sa')
        paths.frontPocketFacingOutsideSA = paths.frontPocketFacingOutside
          .offset(sa)
          .attr('class', 'fabric sa')
      }
      paths.frontPocketFacingOutside.unhide()
      points.logo = paths.frontPocketFacingOutside
        .edge('left')
        .shiftFractionTowards(paths.frontPocketFacingOutside.edge('bottom'), 0.5)
    } else {
      points.logo = paths.frontPocketFacing
        .edge('left')
        .shiftFractionTowards(paths.frontPocketFacing.edge('bottom'), 0.5)
    }

    points.gridAnchor = points.frontPocketTopLeft.clone()

    store.cutlist.addCut({ cut: 2, from: 'fabric' })

    points.title = points.logo.clone()
    macro('title', {
      nr: 5,
      at: points.title,
      title: 'pocketfrontfacing',
      align: 'center',
      scale: 0.25,
      rotation: 45,
    })

    return part
  },
}
