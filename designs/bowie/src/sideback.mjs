import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const sideBack = {
  from: base,
  name: 'bowie.sideBack',
  hide: { from: true },
  plugins: [pathUtilsPlugin],
  draft: ({
    part,
    paths,
    Path,
    points,
    sa,
    complete,
    macro,
    store,
    snippets,
    Snippet,
    paperless,
    options,
  }) => {
    const hem = store.get('sarah.hem')
    const pOffset = options.paperlessOffset

    paths.sideBackTop = new Path().move(points.sbwBottom).join(paths.backSideWaistband).hide()
    paths.sideBackBack = new Path().move(points.bsTop).line(points.sbBottom).hide()
    paths.sideBackBottom = new Path().move(points.sbBottom).line(points.sideBottom).hide()
    paths.sideBackSide = new Path().move(points.sideBottom).join(paths.sideBack).hide()
    paths.sideBackSeam = new Path()
      .move(points.bsTop)
      .line(points.sbBottom)
      .line(points.sideBottom)
      .join(paths.sideBack)
      .join(paths.backSideWaistband)

    if (sa) {
      paths.sbHem = macro('hem', {
        class: 'fabric',
        path1: 'sideBackBack',
        path2: 'sideBackSide',
        hemWidth: hem,
      }).hide()
      paths.sbSa = macro('sa', {
        paths: ['sideBackSide', 'sideBackTop', 'sideBackBack', { p: 'sbHem', offset: 0 }],
      })
    }

    const offset = points.sbBottom.dist(points.sideBottom) / 8
    macro('grainline', {
      to: points.bsTop.shift(0, offset),
      from: points.sbBottom.shift(0, offset),
    })

    store.cutlist.addCut({ cut: 2 })
    if (options.lined) store.cutlist.addCut({ cut: 2, from: 'lining' })

    snippets.bGodetTop = new Snippet('notch', points.bsTop)
    snippets.sbwBottom = new Snippet('bnotch', points.sbwBottom)

    const sbd = points.sbBottom.dist(points.sideBottom)
    points.sbTitle = points.bsTop.translate(sbd / 2, (sbd * 2) / 3)

    points.sbLogo = points.sbTitle.shift(90, sbd / 3)
    snippets.logo = new Snippet('logo', points.sbLogo).scale(0.8)

    macro('title', {
      at: points.sbTitle,
      nr: 7,
      title: 'sideBack',
      align: 'center',
      scale: 0.8,
    })

    if (!paperless && complete) {
      points.sbMiniscale = points.sbTitle.shift(0, sbd / 4)

      macro('miniscale', { at: points.sbMiniscale })
    }

    macro('hd', {
      id: 'sideBackBottom',
      from: points.sbBottom,
      to: points.sideBottom,
      y: points.sideBottom.y + pOffset,
    })
    macro('vd', {
      id: 'sideBackBack',
      to: points.bsTop,
      from: points.sbBottom,
      x: points.bsTop.x - pOffset,
    })

    return part
  },
}
