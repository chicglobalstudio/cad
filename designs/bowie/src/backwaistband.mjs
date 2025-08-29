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
    const pOffset = options.paperlessOffset

    const [
      backInsideDartRight,
      bidRCp,
      bodLCp,
      backOutsideDartRight,
      backOutsideDartLeft,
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
      'backOutsideDartRight',
      'backOutsideDartLeft',
      'bodRCp',
      'sbtCp',
      'sbTop',
      'sbwBottom',
      'sbwbCp',
      'sideBackWaistband',
    ].map((key) => `${key}${closeDarts ? 'Closed' : ''}`)

    paths.backWaistbandTop = new Path()
      .move(points[sbTop])
      .curve(points[sbtCp], points[bodRCp], points[backOutsideDartRight])
      .line(points[backOutsideDartLeft])
      .curve(points[bodLCp], points[bidRCp], points[backInsideDartRight])
      .line(points.backInsideDartLeft)
      .curve(points.bidLCp, points.cbTopCp, points.cbTop)
      .hide()

    paths.backWaistbandBottom = new Path()
      .move(points.cbwBottom)
      .curve(points.cbwbCp, points[sbwbCp], points[sbwBottom])
      .hide()

    paths.backWaistbandSide = paths[sideBackWaistband].clone().hide()

    paths.backWaistbandSeam = new Path()
      .move(points.cbwBottom)
      .join(paths.backWaistbandBottom)
      .join(paths[sideBackWaistband])
      .curve(points[sbtCp], points[bodRCp], points[backOutsideDartRight])
      .noop('backOutsideDart')
      .curve(points[bodLCp], points[bidRCp], points[backInsideDartRight])
      .noop('backInsideDart')
      .curve(points.bidLCp, points.cbTopCp, points.cbTop)

    if (closeDarts) {
      paths.backWaistbandSeam = paths.backWaistbandSeam.insop(
        'backInsideDart',
        new Path().move(points.backInsideDartLeft)
      )
      paths.backWaistbandSeam = paths.backWaistbandSeam.insop(
        'backOutsideDart',
        new Path().move(points.backOutsideDartLeftClosed)
      )
    } else {
      paths.backWaistbandSeam = paths.backWaistbandSeam.insop(
        'backOutsideDart',
        new Path()
          .move(points.backOutsideDartRight)
          .line(points.backOutsideDartBottom)
          .line(points.backOutsideDartLeft)
      )
      paths.backWaistbandSeam = paths.backWaistbandSeam.insop(
        'backInsideDart',
        new Path()
          .move(points.backInsideDartRight)
          .line(points.backInsideDartBottom)
          .line(points.backInsideDartLeft)
      )
    }

    if (sa) {
      paths.bwSa = macro('sa', {
        paths: [
          'backWaistbandBottom',
          'backWaistbandSide',
          { p: 'backWaistbandTop', offset: store.get('bowie.topSA') },
          null,
        ],
      })
    }

    store.cutlist.addCut({ cut: 1, onFold: !expand })
    store.cutlist.addCut({ cut: 1, onFold: !expand, from: 'lining' })

    const cbd = points.cbTop.dist(points.sbTop)
    points.bwTitle = points.cbTop.translate(cbd / 2, (cbd * 2) / 5)

    points.bwLogo = points.bwTitle.shift(90, cbd / 4)
    snippets.logo = new Snippet('logo', points.bwLogo).scale(0.8)

    macro('title', {
      at: points.bwTitle,
      nr: 2,
      title: 'backWaistband',
      align: 'center',
      scale: 0.8,
    })

    if (!paperless && complete) {
      points.bwMiniscale = points.bwTitle.shift(0, cbd / 3)

      macro('miniscale', { at: points.bwMiniscale })
    }

    if (expand) {
      macro('grainline', {
        to: paths.backWaistbandSeam.start(),
        from: paths.backWaistbandSeam.end(),
        grainline: true,
      })
      macro('mirror', {
        mirror: [paths.backWaistbandSeam.start(), paths.backWaistbandSeam.end()],
        paths: ['backWaistbandSeam', 'bwSa'],
        clone: true,
      })
    } else {
      macro('cutOnFold', {
        to: paths.backWaistbandSeam.start(),
        from: paths.backWaistbandSeam.end(),
        grainline: true,
      })
      paths.backWaistbandSeam = paths.backWaistbandSeam.line(paths.backWaistbandSeam.start())
    }

    macro('vd', {
      from: points.cbwBottom,
      to: points.cbTop,
      id: 'centerBackWaistband',
      x: points.cbTop.x - pOffset,
    })

    macro('hd', {
      to: points[sbTop],
      from: points.cbTop,
      id: 'backWaistbandTop',
      y: points[sbTop].y - pOffset,
    })

    macro('hd', {
      to: points[sbwBottom],
      from: points.cbwBottom,
      id: 'backWaistbandBottom',
      y: points.cfwBottom.y + pOffset,
    })

    return part
  },
}
