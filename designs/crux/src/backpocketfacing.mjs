import { backPocket } from './backpocket.mjs'

export const pocketBackFacing = {
  name: 'crux.pocketbackfacing',
  from: backPocket,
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
    paths.backPocketSeam.hide()
    if (paths.sa !== undefined) paths.sa.hide()
    macro('rmgrainline')

    paths.backPocketOpeningSeam.hide()
    return part
    paths.backPocketFacing.unhide().close()
    if (sa) {
      paths.backPocketFacingSA = paths.backPocketFacing.offset(sa).attr('class', 'fabric sa')
    }

    if (paths.backPocketFacingOutside !== undefined) {
      if (sa) {
        paths.backPocketFacingSA = paths.backPocketFacing
          .reverse()
          .offset(sa)
          .attr('class', 'fabric sa')
        paths.backPocketFacingOutsideSA = paths.backPocketFacingOutside
          .offset(sa)
          .attr('class', 'fabric sa')
      }
      paths.backPocketFacingOutside.unhide()
      points.logo = paths.backPocketFacingOutside
        .edge('left')
        .shiftFractionTowards(paths.backPocketFacingOutside.edge('bottom'), 0.5)
    } else {
      points.logo = paths.backPocketFacing
        .edge('left')
        .shiftFractionTowards(paths.backPocketFacing.edge('bottom'), 0.5)
    }

    points.gridAnchor = points.backPocketTopLeft.clone()

    store.cutlist.addCut({ cut: 2, from: 'fabric' })

    points.title = points.logo.clone()
    macro('title', {
      nr: 5,
      at: points.title,
      title: 'pocketbackfacing',
      align: 'center',
      scale: 0.25,
      rotation: 45,
    })

    return part
  },
}
