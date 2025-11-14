import { frontYoke } from './frontyoke.mjs'
import { corseletFront } from './corseletfront.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const corseletSideFront = {
  from: frontYoke,
  name: 'katherine.corseletSideFront',
  after: [corseletFront],
  plugins: [pathUtilsPlugin],
  measurements: [],
  options: {},
  draft: ({ macro, Path, paths, points, options, part, sa, Snippet, snippets, store }) => {
    for (let key of Object.keys(paths)) {
      paths[key].hide()
    }

    macro('rmtitle')
    macro('rmminiscale')
    macro('rmad')
    delete snippets.logo

    const po = options.paperlessOffset

    paths.frontTopOutside.unhide()
    points.csfSideBottom = paths.frontYokeSide.intersectsY(points.ccfSideBottom.y)[0]
    paths.csfBottom = new Path().move(points.csfSideBottom).line(points.ccfSideBottom)
    paths.csfSideTop = paths.frontYokeSide.split(points.csfSideBottom)[0]

    paths.csfFront = new Path().move(points.ccfSideBottom).line(points.frontSideTop)

    store.cutlist.setCut([{ from: 'rigid' }, { from: 'lining' }])

    paths.csfWaist = new Path()
      .move(points.csfWaist)
      .line(points.fysWaist)
      .addClass('note help')
      .addText('katherine:waist', 'text-sm note')

    points.title = points.ccfSideBottom.shiftFractionTowards(points.cfSideTop, 0.5)

    if (sa) {
      paths.sa = macro('sa', {
        paths: ['csfSideTop', null, 'csfFront', null],
      })
    }

    macro('vd', {
      from: points.csfSideBottom,
      to: points.cfSideTop,
      x: points.csfSideBottom.x - po,
      id: 'csfs',
    })

    macro('vd', {
      from: points.csfWaist,
      to: points.cfSideTop,
      x: points.csfWaist.x - po,
      id: 'csfw',
    })

    macro('vd', {
      from: points.ccfSideBottom,
      to: points.frontSideTop,
      x: points.ccfSideBottom.x + po,
      id: 'csff',
    })

    macro('hd', {
      from: points.cfSideTop,
      to: points.frontSideTop,
      y: points.frontSideTop.y - po,
      id: 'csfTop',
    })

    macro('hd', {
      from: points.csfSideBottom,
      to: points.ccfSideBottom,
      y: points.ccfSideBottom.y + po,
      id: 'ccfSideBottom',
    })

    points.glTop = points.frontSideTop.translate(-po, po)
    points.glBottom = points.ccfSideBottom.translate(-po, -po)

    macro('grainline', {
      from: points.glTop,
      to: points.glBottom,
      offset: -po,
    })

    macro('title', {
      at: points.title,
      nr: 10,
      title: 'corseletSideFront',
      align: 'center',
      scale: 0.6,
    })

    points.logo = points.title.shiftFractionTowards(points.cfSideTop, 0.5)
    snippets.logo = new Snippet('logo', points.logo).scale(0.5)

    return part
  },
}
