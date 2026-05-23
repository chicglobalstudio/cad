function draftcargopocket({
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

    const folds_width = (pocketWidth + pocketDepth) * options.cargo_pocket_fold

    points.inner_top_center = new Point(0, 0)
    points.inner_bottom_center = points.inner_top_center.shift(270, pocketDepth)

    points.inner_top_edge_right = points.inner_top_center.shift(0, pocketWidth)
    points.inner_bottom_edge_right = points.inner_bottom_center.shift(0, pocketWidth)

    //Bottom edge offset
    points.bottom_edge_center = points.inner_bottom_center.shift(270, folds_width)
    points.bottom_edge_outer = points.inner_bottom_edge_right.shift(270, folds_width)

    //Right edge offset
    points.right_edge_top = points.inner_top_edge_right.shift(0, folds_width)
    points.right_edge_bottom = points.inner_bottom_edge_right.shift(0, folds_width)

    paths.cargopocketsquare = new Path()
      .move(points.inner_top_center)
      .line(points.inner_top_edge_right)
      .line(points.inner_bottom_edge_right)
      .line(points.inner_bottom_center)
      .attr('class', 'sa')

    paths.cargopocketjagged = new Path()
      .move(points.bottom_edge_center)
      .line(points.bottom_edge_outer)
      .line(points.inner_bottom_edge_right)
      .line(points.right_edge_bottom)
      .line(points.right_edge_top)
      .hide()

    paths.cargopockettop = new Path()
      .move(points.right_edge_top)
      .line(points.inner_top_center)
      .hide()

    paths.seam = paths.cargopockettop.join(paths.cargopocketjagged).attr('class', 'fabric')

    if (sa) {
      paths.sa = paths.cargopocketjagged
        .offset(sa)
        .join(paths.cargopockettop.offset(sa * 2))
        .close()
        .trim()
        .attr('class', 'fabric sa')
    }

    macro('cutonfold', {
      to: points.bottom_edge_center,
      from: points.inner_top_center,
      grainline: true,
    })

    snippets.pockettopnotch = new Snippet('notch', points.inner_top_center)

    points.button_position = points.inner_top_center.shift(270, pocketDepth * 0.3 * 0.6)
    snippets.pocketbutton = new Snippet('button', points.button_position)
  }

  return part
}

export const cargopocket = {
  name: 'jasmine.cargopocket',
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
  draft: draftcargopocket,
}
