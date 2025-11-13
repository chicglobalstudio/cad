import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'
import { front } from './front.mjs'

export const corseletFront = {
  from: front,
  name: 'katherine.corseletFront',
  plugins: [pathUtilsPlugin],
  measurements: [],
  options: {},
  draft: ({ expand, macro, part, Path, paths, points, options, sa, snippets, store }) => {
    for (let key of Object.keys(paths)) {
      paths[key].hide()
    }

    macro('rmtitle')
    macro('rmminiscale')
    macro('rmad')
    delete snippets.logo

    const paperlessOffset = options.paperlessOffset

    paths.frontWaist.unhide()
    paths.frontTopInside.unhide()
    paths.frontSideTop.unhide()
    paths.corseletFrontBottom = new Path().move(points.ccfSideBottom).line(points.ccfBottom)
    paths.corseletCenterFront = new Path().move(points.ccfBottom).line(points.ccfTop)

    if (sa) {
      paths.sa = macro('sa', { paths: [paths.frontSideTop, null] })
    }

    if (expand) {
      paths.mirroredFrontWaist.unhide()
      paths.corseletCenterFront.addClass('mark help')
      macro('mirror', {
        mirror: [paths.corseletCenterFront.start(), paths.corseletCenterFront.end()],
        paths: ['frontTopInside', 'frontSideTop', 'corseletFrontBottom', ...(sa ? ['sa'] : [])],
        clone: true,
      })
    }
    paths.corseletCenterFront.addText('katherine:centerFront', 'center mark')

    store.cutlist.setCut({ cut: 1, from: 'rigid', cutOnFold: true })

    macro(expand ? 'grainline' : 'cutOnFold', {
      from: points.ccfTop,
      to: points.ccfBottom,
      grainline: true,
      offset: -paperlessOffset,
    })

    macro('vd', {
      id: 'ftc',
      to: points.frontSideTop,
      from: points.ccfTop,
      x: points.frontSideTop.x - paperlessOffset,
    })

    macro('vd', {
      id: 'fst',
      to: points.frontSideTop,
      from: points.ccfSideBottom,
      x: points.frontSideTop.x - paperlessOffset,
    })

    macro('hd', {
      id: 'ft',
      from: points.frontSideTop,
      to: points.ccfTop,
      y: points.ccfTop.y,
    })

    points.title = points.ccfBottom.shiftFractionTowards(points.frontSideTop, 0.5)

    macro('title', {
      at: points.title,
      rotation: 90,
      nr: 9,
      title: 'corseletFront',
      align: 'center',
      scale: 0.5,
    })

    return part
  },
}
