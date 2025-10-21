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
    const facingOffset = Math.min(sa * 4, points.bpL.x - points.backPocketTopLeft.x) * -1

    console.log({ bpf_paths: J(paths) })

    if (options.backPocketType === 'standard' || options.backPocketType === 'square') {
      paths.backPocketSeam.hide()
      // points.p1 = paths.backPocketOpening.ops[2].to.addCircle(9)
      // points.p1 = paths.backPocketOpening.ops[3].to.addCircle(5)
      paths.backPocketOpeningFacing = paths.backPocketOpening.offset(facingOffset * -1)
      // paths.backPocketOpeningFacingTemp = paths.backPocketOpeningFacing.clone().addClass('canvas stroke-xl')

      let intersects = paths.backPocketSeam.intersects(paths.backPocketOpeningFacing)
      console.log({ intersects: J(intersects) })

      if (intersects.length > 0) {
        paths.backPocketOpeningFacing = paths.backPocketOpeningFacing.split(intersects[0])[1].hide()
      }
      if (intersects.length > 1) {
        paths.backPocketOpeningFacing = paths.backPocketOpeningFacing.split(intersects[1])[0].hide()
      }
      points.bpof0 = paths.backPocketOpeningFacing.start().clone() //.addCircle(3)
      points.bpof1 = paths.backPocketOpeningFacing.end().clone() //.addCircle(5)

      paths.backPocketOpeningFacing.unhide()
      // paths.backPocketOpeningFacingSA1 = paths.backPocketOpeningFacing.offset(-13).addClass('lining stroke-xl')
      console.log({ bpf_q_paths: J(paths) })
      if (options.backPocketType !== 'square') {
        paths.backPocketFacing = new Path()
          .move(points.bpof0)
          .join(paths.backPocketOpeningFacing)
          // .line(points.backPocketOpeningSideSeam)
          .join(paths.opening)
          .line(points.bpof0)
          .close()
        // .hide()
      }
      // paths.backPocketOpeningFacingSA2 = paths.backPocketOpeningFacing.offset(15).addClass('contrast stroke-xl')
    } else {
      paths.backPocketFacing = paths.backPocketOpening
        .reverse()
        .offset(facingOffset)
        .reverse()
        .close()
    }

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
