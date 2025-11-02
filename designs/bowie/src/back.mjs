import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const back = {
  from: base,
  name: 'bowie.back',
  hide: { from: true },
  plugins: [pathUtilsPlugin],
  draft: ({
    part,
    points,
    snippets,
    Snippet,
    Path,
    paths,
    expand,
    store,
    sa,
    macro,
    paperless,
    options,
    complete,
  }) => {
    const hem = store.get('sarah.hem')
    const pOffset = options.paperlessOffset
    paths.backBottom = new Path().move(points.cbBottom).line(points.sbBottom).hide()
    paths.backSide = new Path().move(points.sbBottom).line(points.bsTop).hide()
    paths.backTop = new Path().move(points.bsTop).join(paths.backBackWaistband).hide()
    paths.backBack = new Path().move(points.cbwBottom).line(points.cbBottom).hide()

    paths.backSeam = paths.backBottom.join(paths.backSide).join(paths.backTop)

    if (sa) {
      paths.bHem = macro('hem', {
        class: 'fabric',
        path1: 'backBack',
        path2: 'backSide',
        hemWidth: hem,
        offset1: 0,
      }).hide()
      paths.backSa = macro('sa', {
        paths: [{ p: 'bHem', offset: 0 }, 'backSide', 'backTop', null],
      }).unhide()
    }

    if (expand) {
      macro('grainline', {
        from: paths.backSeam.start(),
        to: paths.backSeam.end(),
        grainline: true,
      })
      macro('mirror', {
        mirror: [paths.backSeam.start(), paths.backSeam.end()],
        paths: ['backSeam', 'backSa', 'hemMacroFold1'],
        clone: true,
      })
    } else {
      macro('cutOnFold', {
        to: paths.backSeam.start(),
        from: paths.backSeam.end(),
        grainline: true,
      })
      paths.back = paths.backSeam.close()
    }

    store.cutlist.addCut({ cut: 1, onFold: !expand })
    if (options.lined) store.cutlist.addCut({ cut: 1, onFold: !expand, from: 'lining' })

    snippets.bGodetTop = new Snippet('notch', points.bsTop)

    const bd = points.sbBottom.dist(points.cbBottom)
    points.bTitle = points.cbBottom.translate(bd / 2, -(bd * 2) / 3)

    points.bLogo = points.bTitle.shift(90, bd / 2)
    snippets.logo = new Snippet('logo', points.bLogo).scale(0.7)

    macro('title', {
      at: points.bTitle,
      nr: 9,
      title: 'back',
      align: 'center',
      scale: 0.7,
    })

    if (!paperless && complete) {
      points.bMiniscale = points.bLogo.shift(90, bd)

      macro('miniscale', { at: points.bMiniscale })
    }

    macro('hd', {
      id: 'backBottom',
      to: points.cbBottom,
      from: points.sbBottom,
      y: points.sideBottom.y + pOffset,
    })
    macro('vd', {
      id: 'backSide',
      from: points.bsTop,
      to: points.sbBottom,
      x: points.bsTop.x + pOffset,
    })
    return part
  },
}
