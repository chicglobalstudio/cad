import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const front = {
  from: base,
  name: 'bowie.front',
  hide: { from: true },
  plugins: [pathUtilsPlugin],
  draft: ({
    part,
    paths,
    Path,
    expand,
    store,
    sa,
    points,
    macro,
    paperless,
    snippets,
    Snippet,
    complete,
    options,
  }) => {
    const hem = store.get('sarah.hem')

    paths.frontTop = new Path().move(points.cfwBottom).join(paths.frontFrontWaistband)
    paths.frontBottom = new Path().move(points.sfBottom).line(points.cfBottom)
    paths.frontFront = new Path().move(points.cfBottom).line(points.cfwBottom)
    paths.frontSide = new Path().move(points.fsTop).line(points.sfBottom)

    paths.frontSeam = new Path()
      .move(points.cfwBottom)
      .join(paths.frontTop)
      .join(paths.frontSide)
      .join(paths.frontBottom)

    if (sa) {
      paths.fHem = macro('hem', {
        class: 'fabric',
        path1: 'frontSide',
        path2: 'frontFront',
        hemWidth: hem,
        offset2: 0,
      }).hide()
      paths.frontSa = macro('sa', {
        paths: ['frontTop', 'frontSide', { p: 'fHem', offset: 0 }, null],
      })
    }

    if (expand) {
      paths.frontFront.hide()
      macro('grainline', {
        to: paths.frontSeam.start(),
        from: paths.frontSeam.end(),
        grainline: true,
      })
      macro('mirror', {
        mirror: [paths.frontSeam.start(), paths.frontSeam.end()],
        paths: ['frontSeam', 'frontSa', 'fHem', 'hemMacroFold1'],
        clone: true,
      })
    } else {
      macro('cutOnFold', {
        to: paths.frontSeam.start(),
        from: paths.frontSeam.end(),
        grainline: true,
      })
    }

    store.cutlist.addCut({ cut: 1, onFold: !expand })

    if (options.lined) store.cutlist.addCut({ cut: 1, onFold: !expand, from: 'lining' })

    snippets.fGodetTop = new Snippet('notch', points.fsTop)

    const fd = points.sfBottom.dist(points.cfBottom)
    points.fTitle = points.sfBottom.translate(fd / 2, -(fd * 2) / 3)

    points.fLogo = points.fTitle.shift(90, fd / 2)
    snippets.logo = new Snippet('logo', points.fLogo).scale(0.7)

    macro('title', {
      at: points.fTitle,
      nr: 3,
      title: 'front',
      align: 'center',
      scale: 0.7,
    })

    if (!paperless && complete) {
      points.fMiniscale = points.fLogo.shift(90, fd)

      macro('miniscale', { at: points.fMiniscale })
    }
    return part
  },
}
