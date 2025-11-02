import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const sideFront = {
  from: base,
  name: 'bowie.sideFront',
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
    paperless,
    snippets,
    Snippet,
    options,
  }) => {
    const hem = store.get('sarah.hem')
    const pOffset = options.paperlessOffset

    paths.sideFrontTop = new Path().move(points.fsTop).join(paths.frontSideWaistband).hide()
    paths.sideFrontFront = new Path().move(points.sfBottom).line(points.fsTop).hide()
    paths.sideFrontBottom = new Path().move(points.sideBottom).line(points.sfBottom).hide()
    paths.sideFrontSide = new Path().move(points.sfwBottom).join(paths.frontSideBottom).hide()
    paths.sideFrontSeam = new Path()
      .move(points.sfBottom)
      .join(paths.sideFrontFront)
      .join(paths.sideFrontTop)
      .join(paths.sideFrontSide)
      .close()

    if (sa) {
      paths.fsHem = macro('hem', {
        class: 'fabric',
        path1: 'sideFrontSide',
        path2: 'sideFrontFront',
        hemWidth: hem,
      }).hide()
      paths.fsSa = macro('sa', {
        paths: ['sideFrontTop', 'sideFrontSide', { p: 'fsHem', offset: 0 }, 'sideFrontFront'],
      })
    }

    const offset = points.sfBottom.dist(points.sideBottom) / 8
    macro('grainline', {
      from: points.fsTop.shift(180, offset),
      to: points.sfBottom.shift(180, offset),
    })

    store.cutlist.addCut({ cut: 2 })
    if (options.lined) store.cutlist.addCut({ cut: 2, from: 'lining' })

    snippets.fGodetTop = new Snippet('notch', points.fsTop)
    snippets.sfwBottom = new Snippet('bnotch', points.sfwBottom)

    const sfd = points.sfBottom.dist(points.sideBottom)
    points.sfTitle = points.fsTop.translate(-sfd / 2, (sfd * 2) / 3)

    points.sfLogo = points.sfTitle.shift(90, sfd / 3)
    snippets.logo = new Snippet('logo', points.sfLogo).scale(0.8)

    macro('title', {
      at: points.sfTitle,
      nr: 5,
      title: 'sideFront',
      align: 'center',
      scale: 0.8,
    })

    if (!paperless && complete) {
      points.sfMiniscale = points.sfTitle.shift(-90, sfd / 3)

      macro('miniscale', { at: points.sfMiniscale })
    }

    macro('hd', {
      id: 'sideFrontBottom',
      to: points.sfBottom,
      from: points.sideBottom,
      y: points.sideBottom.y + pOffset,
    })
    macro('vd', {
      id: 'sideFrontFront',
      from: points.fsTop,
      to: points.sfBottom,
      x: points.fsTop.x + pOffset,
    })
    return part
  },
}
