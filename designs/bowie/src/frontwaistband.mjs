import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const frontWaistband = {
  from: base,
  name: 'bowie.frontWaistband',
  hide: { from: true },
  plugins: [pathUtilsPlugin],
  draft: ({
    part,
    options,
    paths,
    Path,
    points,
    macro,
    expand,
    sa,
    complete,
    paperless,
    snippets,
    Snippet,
    store,
  }) => {
    const closeDarts = options.closeDarts
    const pOffset = options.paperlessOffset
    const [sfTop, sftCp, sfwbCp, sfwBottom, frontDartLeft, fdlCp, frontSideTop] = [
      'sfTop',
      'sftCp',
      'sfwbCp',
      'sfwBottom',
      'frontDartLeft',
      'fdlCp',
      'frontSideTop',
    ].map((key) => `${key}${closeDarts ? 'Closed' : ''}`)

    paths.frontWaistbandTop = new Path()
      .move(points.cfTop)
      .curve(points.cftCp, points.fdrCp, points.frontDartRight)
      .noop('frontDart')
      .curve(points[fdlCp], points[sftCp], points[sfTop])

    paths.frontWaistbandSide = paths[frontSideTop].clone().unhide()

    paths.frontWaistbandBottom = new Path()
      .move(points[sfwBottom])
      .curve(points[sfwbCp], points.cfwbCp, points.cfwBottom)

    if (closeDarts)
      paths.frontWaistbandTop = paths.frontWaistbandTop.insop(
        'frontDart',
        new Path().move(points.frontDartRight).line(points[frontDartLeft])
      )
    else
      paths.frontWaistbandTop = paths.frontWaistbandTop.insop(
        'frontDart',
        new Path()
          .move(points.frontDartRight)
          .line(points.frontDartBottom)
          .line(points[frontDartLeft])
      )

    if (expand) {
      macro('grainline', {
        to: points.cfTop,
        from: points.cfwBottom,
      })
      macro('mirror', {
        mirror: [points.cfTop, points.cfwBottom],
        paths: ['frontWaistbandTop', 'frontWaistbandBottom', 'frontWaistbandSide'],
        clone: true,
      })
      paths.frontWaistbandTop = paths.mirroredFrontWaistbandTop
        .reverse()
        .join(paths.frontWaistbandTop)
      paths.mirroredFrontWaistbandSide = paths.mirroredFrontWaistbandSide.reverse()
      paths.frontWaistbandBottom = paths.frontWaistbandBottom.join(
        paths.mirroredFrontWaistbandBottom.reverse()
      )
    } else {
      paths.frontWaistbandCenter = new Path().move(points.cfwBottom).line(points.cfTop)
      macro('cutOnFold', {
        to: points.cfTop,
        from: points.cfwBottom,
        grainline: true,
      })
    }

    if (sa) {
      paths.fwSa = macro('sa', {
        paths: [
          { p: 'frontWaistbandTop', offset: store.get('bowie.topSA') },
          'frontWaistbandSide',
          'frontWaistbandBottom',
          expand ? 'mirroredFrontWaistbandSide' : null,
        ],
      })
    }

    store.cutlist.addCut({ cut: 1, onFold: !expand })
    store.cutlist.addCut({ cut: 1, onFold: !expand, from: 'lining' })

    points.fGodetTop = paths.frontWaistbandBottom.intersectsX(points.fsTop.x)[0]
    snippets.fGodetTop = new Snippet('notch', points.fGodetTop)
    snippets.sfwBottom = new Snippet('bnotch', points[sfwBottom])

    const cfd = points.sfTop.dist(points.cfTop)
    points.fwTitle = points.cfTop.translate(-cfd / 2, cfd / 2)

    points.fwLogo = points.fwTitle.shift(90, cfd / 4)
    snippets.logo = new Snippet('logo', points.fwLogo).scale(0.8)

    macro('title', {
      at: points.fwTitle,
      nr: 1,
      title: 'frontWaistband',
      align: 'center',
      scale: 0.8,
    })

    if (!paperless && complete) {
      points.fwMiniscale = points.fwTitle.shift(0, cfd / 3)

      macro('miniscale', { at: points.fwMiniscale })
    }

    macro('vd', {
      to: points.cfwBottom,
      from: points.cfTop,
      id: 'centerFrontWaistband',
      x: points.cfTop.x + pOffset,
    })

    macro('hd', {
      from: points[sfTop],
      to: points.cfTop,
      id: 'frontWaistbandTop',
      y: points[sfTop].y - pOffset,
    })

    macro('hd', {
      from: points[sfwBottom],
      to: points.cfwBottom,
      id: 'frontWaistbandBottom',
      y: points.cfwBottom.y + pOffset,
    })

    return part
  },
}
