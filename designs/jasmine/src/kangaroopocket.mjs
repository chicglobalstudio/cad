function pocketpath({ options, Point, Path, points, paths, Snippet, snippets, sa, macro, part }) {
  const chesthorizontal = (options.chestCircumPct * 584) / 2
  const vertlength = 380 * options.chestCircumPct * options.backLengthPct

  const pocketWidth = chesthorizontal * options.pocketWidth
  const pocketDepth = vertlength * options.pocketDepth

  points.pocket_bottom_center = new Point(0, 0)
  points.pocket_bottom_outer_edge = new Point(0.8 * pocketWidth, 0)
  points.pocket_outer_point = new Point(pocketWidth, pocketDepth * 0.7)
  points.pocket_top_outer_edge = new Point(0.9 * pocketWidth, pocketDepth)
  points.pocket_top_center = new Point(0, pocketDepth)

  let pocket = new Path()
    .move(points.pocket_top_center)
    .line(points.pocket_top_outer_edge)
    .line(points.pocket_outer_point)
    .line(points.pocket_bottom_outer_edge)
    .line(points.pocket_bottom_center)

    .close()
    .attr('class', 'fabric')

  return pocket
}

function draftkangaroopocket({
  options,
  Point,
  Path,
  points,
  paths,
  Snippet,
  snippets,
  sa,
  macro,
  part,
}) {
  if (options.pocketType == 'kangaroo') {
    paths.kangaroopocketseam = pocketpath({
      options,
      Point,
      Path,
      points,
      paths,
      Snippet,
      snippets,
      sa,
      macro,
      part,
    })
    macro('hd', {
      id: 'pocketWidth',
      from: points.pocket_bottom_center,
      to: points.pocket_outer_point,
      y: points.pocket_outer_point.y,
    })
    macro('vd', {
      id: 'pocket_height',
      from: points.pocket_bottom_center,
      to: points.pocket_top_center,
      x: points.pocket_bottom_outer_edge.x,
    })
    macro('cutonfold', {
      from: points.pocket_bottom_center,
      to: points.pocket_top_center,
      grainline: true,
    })
    if (sa) {
      paths.sa = paths.kangaroopocketseam.offset(sa).addClass('fabric sa')
    }
  }

  return part
}

export const kangaroopocket = {
  name: 'jasmine.kangaroopocket',
  options: {
    chestCircumPct: {},
    backLengthPct: {},

    pocketType: {
      dflt: 'none',
      list: ['none', 'kangaroo'],
      menu: 'style',
    },

    pocketWidth: {},
    pocketDepth: {},
  },
  draft: draftkangaroopocket,
}
