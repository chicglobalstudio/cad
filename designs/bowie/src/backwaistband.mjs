import { base } from './base.mjs'

export const backWaistband = {
  from: base,
  name: 'bowie.backWaistband',
  hide: { from: true },
  draft: ({
    part,
    paths,
    points,
    Path,
    options,
    expand,
    macro,
    sa,
    paperless,
    store,
    snippets,
    Snippet,
    complete,
  }) => {
    const closeDarts = options.closeDarts
    const debug = options.debug
    const insideDartRotations = ['backInsideDartRight', 'bidRCp', 'bodLCp', 'backOutsideDartLeft']

    const outsideDartRotations = [
      'backOutsideDartRight',
      'bodRCp',
      'sbtCp',
      'sbTop',
      'sbwBottom',
      'sbwbCp',
    ]

    const [
      backInsideDartRight,
      bidRCp,
      bodLCp,
      backOutsideDartLeft,
      backOutsideDartRight,
      bodRCp,
      sbtCp,
      sbTop,
      sbwBottom,
      sbwbCp,
      sideBackWaistband,
    ] = [
      'backInsideDartRight',
      'bidRCp',
      'bodLCp',
      'backOutsideDartLeft',
      'backOutsideDartRight',
      'bodRCp',
      'sbtCp',
      'sbTop',
      'sbwBottom',
      'sbwbCp',
      'sideBackWaistband',
    ].map((key) => `${key}${closeDarts ? 'Closed' : ''}`)
    paths.backWaistband = new Path()
      .move(points.cbwBottom)
      .curve(points.cbwbCp, points[sbwbCp], points[sbwBottom])
      .join(paths[sideBackWaistband])
      .curve(points[sbtCp], points[bodRCp], points[backOutsideDartRight])
      .noop('backOutsideDart')
      .curve(points[bodLCp], points[bidRCp], points[backInsideDartRight])
      .noop('backInsideDart')
      .curve(points.bidLCp, points.cbTopCp, points.cbTop)

    if (closeDarts) {
      paths.backWaistband = paths.backWaistband.insop(
        'backInsideDart',
        new Path().move(points.backInsideDartLeft)
      )
      paths.backWaistband = paths.backWaistband.insop(
        'backOutsideDart',
        new Path().move(points.backOutsideDartLeftClosed)
      )
    } else {
      paths.backWaistband = paths.backWaistband.insop(
        'backInsideDart',
        new Path()
          .move(points.backInsideDartRight)
          .line(points.backInsideDartBottom)
          .line(points.backInsideDartLeft)
      )
      paths.backWaistband = paths.backWaistband.insop(
        'backOutsideDart',
        new Path()
          .move(points.backOutsideDartRight)
          .line(points.backOutsideDartBottom)
          .line(points.backOutsideDartLeft)
      )
    }

    if (sa) {
      paths.bwSa = macro('sa', {
        paths: [paths.backWaistband, null],
      }).unhide()
    }

    if (paperless) {
      macro('vd', {
        from: points.cbwBottom,
        to: points.cbTop,
        id: 'centerBack',
      })
    }

    const cbd = points.cbTop.dist(points.cbwBottom)
    points.bwtitle = points.cbTop.translate(cbd / 2, (cbd * 2) / 3)

    points.bwlogo = points.bwtitle.shift(90, cbd / 3)
    snippets.logo = new Snippet('logo', points.bwlogo).scale(0.5)

    macro('title', {
      at: points.bwtitle,
      nr: 1,
      title: 'backWaistband',
      align: 'center',
      scale: 0.8,
    })

    if (!paperless && complete) {
      points.miniscale = points.bwtitle.shift(0, cbd / 2)

      macro('miniscale', { at: points.miniscale })
    }

    if (expand) {
      macro('grainline', {
        to: paths.backWaistband.start(),
        from: paths.backWaistband.end(),
        grainline: true,
      })
      macro('mirror', {
        mirror: [paths.backWaistband.start(), paths.backWaistband.end()],
        paths: sa ? ['backWaistband', 'bwSa'] : ['backWaistband'],
        clone: true,
      })
    } else {
      macro('cutOnFold', { to: paths.backWaistband.start(), from: paths.backWaistband.end() })
      paths.backWaistband = paths.backWaistband.line(paths.backWaistband.start())
    }

    store.cutlist.addCut({ cut: 2, onfold: !expand })
    return part
  },
}
