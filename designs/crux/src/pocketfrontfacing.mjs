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
    paths.pocketSeam.hide()
    if (paths.sa !== undefined) paths.sa.hide()
    macro('rmgrainline')

    paths.pocketFacing.unhide().close()
    if (sa) {
      paths.pocketFacingSA = paths.pocketFacing.offset(sa).attr('class', 'fabric sa')
    }

    if (paths.pocketFacingOutside !== undefined) {
      // pocketOpeningSA.hide()
      if (sa) {
        paths.pocketFacingSA = paths.pocketFacing.reverse().offset(sa).attr('class', 'fabric sa')
      }
      paths.pocketFacingOutside.unhide()
      if (sa) {
        paths.pocketFacingOutsideSA = paths.pocketFacingOutside
          .offset(sa)
          .attr('class', 'fabric sa')
      }
      points.logo = paths.pocketFacingOutside
        .edge('left')
        .shiftFractionTowards(paths.pocketFacingOutside.edge('bottom'), 0.5)
    } else {
      points.logo = paths.pocketFacing
        .edge('left')
        .shiftFractionTowards(paths.pocketFacing.edge('bottom'), 0.5)
    }

    points.gridAnchor = points.pocketTopLeft.clone()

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

    // macro('grainline', {
    //   from: points.pocketBottomLeftUp.shift(0, 10),
    //   to: points.pocketTopLeft.shift(0, 10),
    // })

    return part
  },
}
