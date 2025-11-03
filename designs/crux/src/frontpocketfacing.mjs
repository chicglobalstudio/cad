import { frontPocket } from './frontpocket.mjs'

const J = (o) => JSON.parse(JSON.stringify(o))

export const frontPocketFacing = {
  name: 'crux.pocketfrontfacing',
  from: frontPocket,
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
    // const facingOffset = Math.min(sa * 4, points.fpL.x - points.frontPocketTopLeft.x - sa) * -1

    const facingOffset =
      (sa
        ? Math.min(sa * 4, points.fpL.x - points.frontPocketTopLeft.x)
        : points.fpL.x - points.frontPocketTopLeft.x) * -1
    // console.log({
    //   calc: Math.min(sa * 4, points.fpL.x - points.frontPocketTopLeft.x),
    //   sa4: sa * 4,
    //   p: points.fpL.x - points.frontPocketTopLeft.x,
    // })

    // console.log({ fpf_paths: J(paths) })
    paths.frontPocketSeam.hide()

    if (options.frontPocketType === 'standard' || options.frontPocketType === 'square') {
      // points.p1 = paths.frontPocketOpening.ops[2].to.addCircle(9)
      // points.p1 = paths.frontPocketOpening.ops[3].to.addCircle(5)
      paths.frontPocketOpeningFacing = paths.frontPocketOpening.offset(facingOffset * -1)
      // paths.frontPocketOpeningFacingTemp = frontPocketOpeningFacing.clone().addClass('canvas stroke-xl')

      let intersects = paths.frontPocketSeam.intersects(paths.frontPocketOpeningFacing)
      // console.log({ intersects: J(intersects) })

      if (intersects.length > 0) {
        paths.frontPocketOpeningFacing = paths.frontPocketOpeningFacing
          .split(intersects[0])[1]
          .hide()
      }
      if (intersects.length > 1) {
        paths.frontPocketOpeningFacing = paths.frontPocketOpeningFacing
          .split(intersects[intersects.length - 1])[0]
          .hide()
      }

      points.fpof0 = paths.frontPocketOpeningFacing.start().clone() //.addCircle(3)
      points.fpof1 = paths.frontPocketOpeningFacing.end().clone() //.addCircle(5)

      // paths.frontPocketSeam.unhide()

      paths.frontPocketOpeningFacing.unhide()
      // paths.frontPocketOpeningFacingSA1 = paths.frontPocketOpeningFacing.offset(-13).addClass('lining stroke-xl')
      // console.log({ fpf_q_paths: J(paths) })

      paths.frontPocketFacing = new Path()
        .move(points.fpof0)
        .join(paths.frontPocketOpeningFacing)
        .line(points.frontPocketOpeningSideSeam)
        .join(paths.frontPocketOpening.reverse())
        .line(points.fpof0)
        .close()
      // .hide()

      // paths.frontPocketOpeningFacingSA2 = paths.frontPocketOpeningFacing.offset(15).addClass('contrast stroke-xl')
    } else {
      // paths.frontPocketOpeningFacing = paths.frontPocketOpening.offset(facingOffset * -1)

      paths.frontPocketFacing = paths.frontPocketOpening
        .reverse()
        .offset(facingOffset)
        .reverse()
        .close()

      paths.frontPocketOpening.unhide()
      if (options.frontPocketInside) {
        paths.frontPocketOpeningSA = paths.frontPocketOpening
          .reverse()
          .offset(sa)
          .attr('class', 'fabric sa')
      }
    }

    if (sa) {
      paths.sa = paths.frontPocketFacing.offset(sa).attr('class', 'fabric sa')
    }

    points.gridAnchor = points.frontPocketTopLeft.clone()

    store.cutlist.addCut({ cut: 2, from: 'fabric' })

    points.title = points.fpL
      .shiftFractionTowards(points.fpB, 0.5)
      .shift(225, points.fpL.dist(points.fpB) * 0.35)
    macro('title', {
      nr: 5,
      at: points.title,
      title: 'frontpocketfacing',
      align: 'center',
      scale: 0.25,
      rotation: 45,
    })

    return part
  },
}
