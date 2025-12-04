import { front } from './front.mjs'
import { backYoke } from './backyoke.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const binding = {
  name: 'katherine.binding',
  measurements: [],
  from: front,
  plugins: [pathUtilsPlugin],
  options: {},
  after: [backYoke],
  draft: ({
    absoluteOptions,
    expand,
    macro,
    options,
    Path,
    paths,
    part,
    Point,
    points,
    sa,
    Snippet,
    snippets,
    store,
    units,
  }) => {
    // no part to show if using bias tape
    if (options.biasBinding) {
      store.flag.note({
        msg: `katherine:cutBinding`,
        replace: {
          l: units(store.get('frontTopFull') + 2 * store.get('backTopOutside')),
        },
      })
      return part.hide()
    }

    for (let key of Object.keys(paths)) {
      paths[key].hide()
    }

    macro('rmtitle')
    macro('rmminiscale')
    macro('rmad')
    delete snippets.logo
    const paperlessOffset = options.paperlessOffset

    points.bindingSideTop = paths.corseletFrontTopFull.end().shift(180, store.get('backTopOutside'))
    paths.bindingTop = paths.corseletFrontTopFull.line(points.bindingSideTop)

    points.bindingSideBottom = points.bindingSideTop.shift(-90, absoluteOptions.bindingWidth)
    paths.bindingSide = new Path().move(points.bindingSideTop).line(points.bindingSideBottom)
    paths.bindingBottom = paths.bindingTop.offset(-absoluteOptions.bindingWidth).reverse()
    points.bindingCb = paths.bindingBottom.intersectsX(points.ccfTop.x)[0]
    paths.bindingBottom = paths.bindingBottom.split(points.bindingCb)[0].hide()
    if (expand) {
      macro('mirror', {
        mirror: [paths.centerFront.start(), paths.centerFront.end()],
        paths: ['bindingTop', 'bindingSide', 'bindingBottom'],
        points: ['bindingSideTop', 'bindingSideBottom'],
      })
      paths.mirroredBindingSide = paths.mirroredBindingSide.reverse()
      paths.mirroredBindingTop = paths.mirroredBindingTop.reverse().hide()
      paths.mirroredBindingBottom = paths.mirroredBindingBottom.reverse()
      paths.bindingTopFull = paths.mirroredBindingTop.join(paths.bindingTop)
      paths.mirroredBindingTop.hide()
      paths.bindingBottomFull = paths.bindingBottom.join(paths.mirroredBindingBottom)
      paths.mirroredBindingBottom.hide()
      macro('hd', {
        id: 'hwidth',
        from: points.bindingSideBottom,
        to: points.bindingCb,
        y: points.bindingSideBottom.y + paperlessOffset,
      })
    } else {
      paths.bindingTopFull = paths.bindingTop.clone().unhide()
      paths.bindingBottomFull = paths.bindingBottom.clone().unhide()
      paths.bindingCenter = new Path().move(points.bindingCb).line(points.ccfTop)
    }

    if (sa) {
      paths.sa = macro('sa', {
        paths: ['bindingTopFull', 'bindingSide', 'bindingBottom'].concat(
          expand ? ['mirroredBindingBottom', 'mirroredBindingSide'] : [null]
        ),
        mode: 'cut',
      })
    }

    points.cof = new Point(points.ccfTop.x, points.bindingSideBottom.y)

    store.cutlist.setCut({ cut: 2, onFold: !expand })
    macro(expand ? 'grainline' : 'cutOnFold', {
      from: points.cof,
      to: points.ccfTop,
      grainline: true,
      offset: -paperlessOffset,
    })

    macro('hd', {
      id: 'width',
      to: expand ? points.mirroredBindingSideTop : points.ccfTop,
      from: points.bindingSideTop,
      y: points.ccfTop.y - paperlessOffset,
    })

    macro('vd', {
      id: 'height',
      to: points.ccfTop,
      from: points.bindingSideBottom,
      x: points.bindingSideBottom.x - paperlessOffset,
    })

    macro('vd', {
      id: 'bwidth',
      from: expand ? points.mirroredBindingSideTop : points.ccfTop,
      to: expand ? points.mirroredBindingSideBottom : points.bindingCb,
      x: (expand ? points.mirroredBindingSideTop : points.ccfTop).x + paperlessOffset,
    })

    // points.title = new Point((points.ccfTop.x + points.bindingSideTop.x)/2, points.ccfTop.y)
    points.title = points.ccfTop.shiftFractionTowards(points.bindingSideTop, 0.5)

    macro('title', {
      at: points.title,
      nr: 8,
      title: 'binding',
      align: 'center',
      scale: 0.8,
    })

    return part
  },
}
