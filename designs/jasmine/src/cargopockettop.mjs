function draftcargopockettop({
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
  if (options.pocketType == 'cargo') {
    const chesthorizontal = (options.chestCircumPct * 584) / 2
    const vertlength = 380 * options.chestCircumPct * options.backLengthPct

    let pocketWidth = chesthorizontal * options.pocketWidth * 0.35
    let pocketDepth = vertlength * options.pocketDepth

    //Swap the orientation if the flap is on the other side
    if (options.cargoPocketOrientation == 'horizontal') {
      pocketWidth = vertlength * options.pocketDepth * 0.5
      pocketDepth = chesthorizontal * options.pocketWidth * 0.35 * 2
    }

    points.top_center = new Point(0, 0)
    points.top_edge_right = new Point(pocketWidth, 0)
    points.bottom_edge_right = new Point(pocketWidth, pocketDepth / 6)
    points.pocket_center_bottom = new Point(0, pocketDepth / 3)

    points.top_edge_left = points.top_edge_right.flipX()
    points.bottom_edge_left = points.bottom_edge_right.flipX()

    paths.pocket_top = new Path()
      .move(points.top_center)
      .line(points.top_edge_right)
      .line(points.bottom_edge_right)
      .line(points.pocket_center_bottom)
      .line(points.bottom_edge_left)
      .line(points.top_edge_left)
      .line(points.top_center)

      .close()
      .reverse()
      .attr('class', 'fabric')

    if (sa) {
      paths.sa = paths.pocket_top.offset(sa).attr('class', 'fabric sa')
    }

    points.button_position = points.top_center.shift(270, pocketDepth * 0.3 * 0.6)

    snippets.pockettopnotch = new Snippet('buttonhole', points.button_position)
  }

  return part
}

export const cargopockettop = {
  name: 'jasmine.cargopockettop',
  options: {
    chestCircumPct: {},
    backLengthPct: {},

    pocketType: {
      dflt: 'none',
      list: ['none', 'kangaroo', 'cargo'],
      menu: 'style',
    },

    pocketWidth: {},
    pocketDepth: {},

    cargo_pocket_fold: { pct: 15, min: 0, max: 50, menu: 'style.pocket.cargo' },

    cargoPocketOrientation: {
      dflt: 'vertical',
      list: ['vertical', 'horizontal'],
      menu: 'style.pocket.cargo',
    },
  },
  draft: draftcargopockettop,
}
