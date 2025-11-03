import { backPocket } from './backpocket.mjs'

const J = (o) => JSON.parse(JSON.stringify(o))

export const backPocketFacing = {
  name: 'crux.backpocketfacing',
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
    if (options.backPocketType === 'square') {
      return part.hide()
    }

    const facingOffset =
      (sa
        ? Math.min(sa * 4, points.bpL.x - points.backPocketTopLeft.x)
        : points.bpL.x - points.backPocketTopLeft.x) * -1
    // console.log({
    //   calc: Math.min(sa * 4, points.bpL.x - points.backPocketTopLeft.x),
    //   sa4: sa * 4,
    //   p: points.bpL.x - points.backPocketTopLeft.x,
    // })

    // console.log({ bpf_paths: J(paths) })

    if (options.backPocketType === 'standard') {
      paths.facingOpening = new Path()
        .move(points.bpR)
        .curve(points.bpR2B, points.bpB2R, points.bpB)
        .curve(points.bpB2L, points.bpL2B, points.bpL)
        .hide()

      // paths.backPocketSeamTemp = paths.backPocketSeam.clone().unhide().addClass('canvas stroke-l')
      paths.openingOffset = paths.facingOpening.offset(facingOffset).reverse()
      paths.backPocketFacing = paths.waistSeamPocketPartRight
        .clone()
        .join(paths.opening)
        .join(paths.waistSeamPocketPartLeft)
        .join(paths.openingOffset)
        .line(paths.waistSeamPocketPartRight.start())
        .close()
      // .unhide().addClass('note stroke-l')
    } else {
      paths.openingOffset = paths.opening.clone().offset(facingOffset).reverse()

      // paths.backPocketSeamTemp = paths.openingOffset.clone().unhide().addClass('canvas stroke-xl')
      // paths.openingTemp = paths.opening.clone().unhide().addClass('note stroke-xl')
      paths.backPocketFacing = paths.opening
        .clone()
        .line(paths.openingOffset.start())
        .join(paths.openingOffset)
        .line(paths.opening.start())
        .close()
    }
    paths.backPocketSeam.hide()

    if (sa) {
      paths.sa = paths.backPocketFacing.offset(sa).attr('class', 'fabric sa')
    }

    // paths.backPocketSeam.hide()
    // if (paths.sa !== undefined) paths.sa.hide()
    macro('rmgrainline')

    // paths.backPocketOpeningSeam.hide()
    // paths.backPocketFacing.unhide().close()
    if (sa) {
      paths.backPocketFacingSA = paths.backPocketFacing.offset(sa).attr('class', 'fabric sa')
    }

    // if (paths.backPocketFacingOutside !== undefined) {
    //   if (sa) {
    //     paths.backPocketFacingSA = paths.backPocketFacing
    //       .reverse()
    //       .offset(sa)
    //       .attr('class', 'fabric sa')
    //     paths.backPocketFacingOutsideSA = paths.backPocketFacingOutside
    //       .offset(sa)
    //       .attr('class', 'fabric sa')
    //   }
    //   paths.backPocketFacingOutside.unhide()
    //   points.logo = paths.backPocketFacingOutside
    //     .edge('left')
    //     .shiftFractionTowards(paths.backPocketFacingOutside.edge('bottom'), 0.5)
    // } else {
    //   points.logo = paths.backPocketFacing
    //     .edge('left')
    //     .shiftFractionTowards(paths.backPocketFacing.edge('bottom'), 0.5)
    // }

    points.gridAnchor = points.backPocketTopLeft.clone()

    store.cutlist.addCut({ cut: 2, from: 'fabric' })

    points.title = points.logo.clone()
    macro('title', {
      nr: 8,
      at: points.title,
      title: 'pocketbackfacing',
      align: 'center',
      scale: 0.25,
      rotation: 45,
    })

    return part
  },
}
