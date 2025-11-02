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
      .noop('backOutsideDart')
      .line(points[backOutsideDartLeft])
      .curve(points[bodLCp], points[bidRCp], points[backInsideDartRight])
      .noop('backInsideDart')
      .line(points.backInsideDartLeft)
      .curve(points.bidLCp, points.cbTopCp, points.cbTop)

    paths.backWaistbandTopSeam = paths.backWaistbandTop.clone().hide()

    paths.backWaistbandBottom = new Path()
      .move(points.cbwBottom)
      .curve(points.cbwbCp, points[sbwbCp], points[sbwBottom])

    paths.backWaistbandSide = paths[sideBackWaistband].clone().unhide()

    if (!closeDarts) {
      paths.backWaistbandTop = paths.backWaistbandTop.insop(
        'backOutsideDart',
        new Path()
          .move(points.backOutsideDartRight)
          .line(points.backOutsideDartBottom)
          .line(points.backOutsideDartLeft)
      )
      paths.backWaistbandTop = paths.backWaistbandTop.insop(
        'backInsideDart',
        new Path()
          .move(points.backInsideDartRight)
          .line(points.backInsideDartBottom)
          .line(points.backInsideDartLeft)
      )
    }

    if (expand) {
      macro('grainline', {
        from: paths.backWaistbandTop.end(),
        to: paths.backWaistbandBottom.start(),
        grainline: true,
      })
      macro('mirror', {
        mirror: [paths.backWaistbandBottom.start(), paths.backWaistbandTop.end()],
        paths: [
          'backWaistbandBottom',
          'backWaistbandTop',
          'backWaistbandTopSeam',
          'backWaistbandSide',
        ],
        clone: true,
      })
      paths.backWaistbandTopSeam = paths.backWaistbandTopSeam
        .join(paths.mirroredBackWaistbandTopSeam.reverse())
        .hide()
      paths.backWaistbandBottom = paths.mirroredBackWaistbandBottom
        .reverse()
        .join(paths.backWaistbandBottom)
      paths.mirroredBackWaistbandSide = paths.mirroredBackWaistbandSide.reverse()
    } else {
      macro('cutOnFold', {
        to: points.cbwBottom,
        from: points.cbTop,
        grainline: true,
      })
      paths.backWaistbandCenter = new Path().move(points.cbTop).line(points.cbwBottom)
    }

    if (sa) {
      paths.bwSa = macro('sa', {
        paths: [
          'backWaistbandBottom',
          'backWaistbandSide',
          { p: 'backWaistbandTopSeam', offset: store.get('bowie.topSA') },
          expand ? 'mirroredBackWaistbandSide' : null,
        ],
      })
    }

    store.cutlist.addCut({ cut: 1, onFold: !expand })
    store.cutlist.addCut({ cut: 1, onFold: !expand, from: 'lining' })

    points.bGodetTop = paths.backWaistbandBottom.intersectsX(points.bsTop.x)[0]
    snippets.bGodetTop = new Snippet('notch', points.bGodetTop)
    snippets.sbwBottom = new Snippet('bnotch', points[sbwBottom])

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
