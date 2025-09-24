import { pctBasedOn } from '@freesewing/core'
import { draft_pocketEdges } from './paths/draft_path194.mjs'
import { frontOutside as sashaFrontOutside } from '@freesewing/sasha'

function draftPocket({
  Path,
  Point,
  paths,
  points,
  snippets,
  measurements,
  options,
  utils,
  macro,
  store,
  part,
}) {
  if (!options.withPocket) {
    return part.hide()
  }

  // hide all paths inherited from frontOutside
  for (const key of Object.keys(paths)) paths[key].hide()
  for (const i in snippets) delete snippets[i] // also remove notches

  // path is drafted from top left (= highest) corner to bottom to top ==> counterclockwise
  draft_pocketEdges(Path, Point, paths, points, measurements, options, utils, macro, store, part)

  // shift the edges to match the opening (so we can merge with frontoutsideabove later)

  let shiftedEdges = paths.pocketEdges.translate(
    points.pocketEdges_p6.dx(points.pocketEnd),
    points.pocketEdges_p6.dy(points.pocketEnd)
  )

  store.set('pocketEdges', shiftedEdges)

  // reverse the pocketOpening to fit the counterclockwise direction
  paths.seam = shiftedEdges.join(paths.pocketOpening.reverse()).addClass('fabric')

  points.titleAnchor = points.pocketEdges_p1
    .shiftFractionTowards(points.pocketEdges_p4_ep, 0.5)
    .translate(
      points.pocketEdges_p6.dx(points.pocketEnd),
      points.pocketEdges_p6.dy(points.pocketEnd)
    )

  // cutlist
  store.cutlist.setCut({ cut: 2, from: 'fabric', onFold: false })

  // grainline
  macro('grainline', {
    from: points.pocketEnd.shift(0, -20).shift(90, -20),
    to: points.pocketEdges_p5_ep
      .translate(
        points.pocketEdges_p6.dx(points.pocketEnd),
        points.pocketEdges_p6.dy(points.pocketEnd)
      )
      .shift(0, -20),
  })

  // title
  macro('title', {
    at: points.titleAnchor,
    nr: 6,
    title: 'pocket',
  })

  paths.pocketEdges.hide()

  return part
}

export const pocket = {
  name: 'sasha.pocket',
  from: sashaFrontOutside,
  draft: draftPocket,
}
