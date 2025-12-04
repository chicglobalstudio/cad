import { backYoke } from './backyoke.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const corseletSideBack = {
  from: backYoke,
  name: 'katherine.corseletSideBack',
  measurements: [],
  plugins: [pathUtilsPlugin],
  options: {},
  draft: ({ macro, options, part, Path, paths, points, sa, Snippet, snippets, store }) => {
    for (let key of Object.keys(paths)) {
      paths[key].hide()
    }

    macro('rmtitle')
    macro('rmminiscale')
    macro('rmad')
    delete snippets.logo

    const po = options.paperlessOffset

    paths.backTopOutside.unhide()
    points.csbSideBottom = paths.backYokeSide.intersectsY(points.ccbSideBottom.y)[0]
    paths.csbBottom = new Path().move(points.ccbSideBottom).line(points.csbSideBottom)
    paths.csbSideTop = paths.backYokeSide.split(points.csbSideBottom)[1]

    paths.csbBack = new Path().move(points.backSideTop).line(points.ccbSideBottom)

    store.cutlist.setCut([{ from: 'rigid' }, { from: 'lining' }])

    paths.csbWaist = new Path()
      .move(points.bysWaist)
      .line(points.csbWaist)
      .addClass('note help')
      .addText('katherine:waist', 'text-sm note')

    points.title = points.ccbSideBottom.shiftFractionTowards(points.cbSideTop, 0.5)

    if (sa) {
      paths.sa = macro('sa', {
        paths: ['csbSideTop', null, 'csbBack', null],
      })
    }

    macro('vd', {
      from: points.csbSideBottom,
      to: points.cbSideTop,
      x: points.csbSideBottom.x + po,
      id: 'csbs',
    })

    macro('vd', {
      from: points.csbWaist,
      to: points.cbSideTop,
      x: points.csbWaist.x + po,
      id: 'csbw',
    })

    macro('vd', {
      from: points.ccbSideBottom,
      to: points.backSideTop,
      x: points.ccbSideBottom.x - po,
      id: 'csbf',
    })

    macro('hd', {
      to: points.cbSideTop,
      from: points.backSideTop,
      y: points.backSideTop.y - po,
      id: 'csbTop',
    })

    macro('hd', {
      to: points.csbSideBottom,
      from: points.ccbSideBottom,
      y: points.ccbSideBottom.y + po,
      id: 'ccbSideBottom',
    })

    points.glTop = points.backSideTop.translate(po, po)
    points.glBottom = points.ccbSideBottom.translate(po, -po)

    macro('grainline', {
      from: points.glTop,
      to: points.glBottom,
      offset: -po,
    })

    macro('title', {
      at: points.title,
      nr: 11,
      title: 'corseletSideBack',
      align: 'center',
      scale: 0.6,
    })

    points.logo = points.title.shiftFractionTowards(points.cbSideTop, 0.5)
    snippets.logo = new Snippet('logo', points.logo).scale(0.5)

    return part
  },
}
