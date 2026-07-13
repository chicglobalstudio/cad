import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const godet = {
  library: true,
  name: 'library.godet',
  measurements: [],
  plugins: [pathUtilsPlugin],
  options: {
    mockGodet: false, // Can be set via a flag/suggest, not via UI
    noSa: false,
    seamClasses: 'fabric',
    forceDim: false,
    forceExpand: false,
    paperlessOffset: 15,
    grainline: true,

    godetShape: {
      dflt: 'arc',
      list: ['arc', 'squared', 'triangle', 'kite'],
      menu: 'godet',
    },
    godetSweep: {
      deg: 45,
      min: 0,
      max: 180,
      menu: 'godet',
    },
    // override to set toAbs/fromAbs
    godetExtraLength: {
      pct: 50,
      min: 0,
      max: 200,
    },
  },
  store: {
    reads: ['radius'],
  },
  draft: ({
    absoluteOptions,
    expand,
    store,
    sa,
    macro,
    snippets,
    Snippet,
    units,
    options,
    paperless,
    Point,
    points,
    Path,
    paths,
    log,
    measurements,
    part,
  }) => {
    /*
     * If things are missing in the store, flag a warning and return early.
     * Unless we are asked to mock these values.
     */
    if (!(store.pget('radius') || absoluteOptions.godetRadius || options.godetRadius)) {
      const desc = `Part **${godet.name}** relies on \`radius\` to be set in the store or as the option \`godetRadius\``
      store.flag.warn({
        title: `Missing store data for ${godet.name}`,
        desc,
        suggest: {
          text: options.mockGodet ? 'Clear mocked store values' : 'Mock store values',
          icon: 'fixme',
          update: {
            settings: [['options', 'mockGodet'], options.mockGodet ? false : true],
          },
        },
      })
      store.log.warn(desc)

      if (!options.mockGodet) return part
    }

    const radius = store.pget('radius', absoluteOptions.godetRadius || 50)
    const shape = store.pget('shape', options.godetShape)
    const extraLength = store.pget('extraLength', options.godetExtraLength * radius)
    const hem = store.pget('hem', options.hem || sa)
    const grainline = store.pget('grainline', options.grainline)
    const forceDim = store.pget('forceDim', options.forceDim)
    const paperlessOffset = options.paperlessOffset
    expand = expand || sore.pget('forceExpand', options.forceExpand)
    const sweep = store.pget('sweep', options.godetSweep) / (expand ? 1 : 2)

    points.from = store.pget('from', new Point(0, 0))
    points.left = points.from.shift(-90 - sweep / 2, radius)
    points.right = points.from.shift(-90 + sweep / 2, radius)
    points.lrm = points.left.shiftFractionTowards(points.right, 0.5)

    paths.bottom = new Path().move(points.left)
    switch (shape) {
      default:
      case 'arc':
        points.bottom = points.from.shift(-90, radius)
        paths.bottom = paths.bottom.circleSegment(sweep, points.from).hide()
        break
      case 'squared':
        points.bottom = points.lrm.shift(-90, points.lrm.dist(points.right))
        paths.bottom = paths.bottom.line(points.bottom).hide()
        if (expand) paths.bottom = paths.bottom.line(points.right).hide()
        break
      case 'triangle':
        points.bottom = points.lrm.clone()
        paths.bottom = paths.bottom.line(points[expand ? 'right' : 'lrm']).hide()
        break
      case 'kite':
        points.bottom = points.lrm.shift(-90, extraLength)
        paths.bottom = paths.bottom.line(points.bottom).hide()
        if (expand) paths.bottom = paths.bottom.line(points.right).hide()
        break
    }

    paths.right = new Path()
      .move(expand ? points.right : points.bottom)
      .line(points.from)
      .hide()
    paths.left = new Path().move(points.from).line(points.left).hide()

    paths.seam = paths.left
      .join(paths.bottom)
      .join(paths.right)
      .close()
      .addClass(options.seamClasses)

    macro('vd', {
      to: points.from,
      from: points.bottom,
      id: `${part.name}.height`,
      force: forceDim,
      x: points.from.x + paperlessOffset,
    })

    macro('hd', {
      from: points.left,
      to: expand ? points.right : points.lrm,
      y: points.bottom.y + paperlessOffset,
      force: forceDim,
      id: `${part.name}.width`,
    })

    const gd = points.bottom.dx(points.left)
    snippets.godetTop = new Snippet('notch', points.from)
    points.gTitle = points.bottom.translate((gd * 2) / 5, gd / 2)

    macro('title', {
      at: points.gTitle,
      nr: 1,
      title: 'godet',
      align: 'center',
      scale: 0.5,
      ...store.pget('title', {}),
    })

    points.gLogo = points.gTitle.shift(90, (-gd * 2) / 5)
    snippets.logo = new Snippet('logo', points.gLogo).scale(0.5)

    if (sa && !options.noSa) {
      paths.fold = paths.bottom.offset(hem).setClass('fabric help')
      paths.allowance = macro('sa', {
        paths: [
          paths.left,
          { p: paths.bottom, offset: hem + sa },
          { p: paths.right, offset: expand ? sa : 0 },
        ],
        mode: shape === 'arc' ? 'corner' : 'cut',
      })
      paths.hem = paths.fold.offset(sa).hide()
    }

    macro(expand ? 'grainline' : 'cutOnFold', {
      to: points.from,
      from: points.lrm,
      grainline: grainline,
    })

    let cuts = store.pget('cutlist', {})
    if (!Array.isArray(cuts)) cuts = [cuts]
    console.log(cuts)
    for (const cut of cuts) store.cutlist.addCut({ cut: 2, from: 'fabric', ...cut })

    if (expand && !paperless && complete) {
      points.gMiniscale = points.gTitle.shift(180, (fgd / 3) * 2)

      macro('miniscale', { at: points.gMiniscale })
    }

    return part
  },
}
