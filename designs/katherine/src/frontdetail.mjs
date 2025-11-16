import { front } from './front.mjs'

export const frontDetail = {
  from: front,
  name: 'katherine.frontDetail',
  measurements: [],
  options: {},
  draft: ({
    absoluteOptions,
    expand,
    macro,
    options,
    part,
    Path,
    paths,
    Point,
    points,
    sa,
    snippets,
    store,
    units,
  }) => {
    const hem = store.get('sarah.hem')
    if (expand) {
      for (let key of Object.keys(paths)) paths[key].hide()
      macro('rmtitle')
      macro('rmminiscale')
      macro('rmad')
      delete snippets.logo

      store.flag.preset('expandIsOn')
      paths.frontDetail.setText('').setClass('fabric').unhide()
      paths.frontDetailTop = paths.frontTopInside.split(points.frontDetailTop)[0]
      paths.frontDetailBottom = paths.frontBottom.split(points.frontDetailBottom)[1]
      macro('mirror', {
        paths: ['frontDetail', 'frontDetailTop', 'frontDetailBottom'],
        mirror: [points.ccfTop, points.cfBottom],
      })
      paths.centerFront.unhide().setClass('help mark').setText('katherine:centerFront')
      points.detailWaistLeft = new Point(points.frontDetailTop.x, points.cfTop.y)
      points.detailWaistRight = points.detailWaistLeft.flipX(points.ccfTop)
      paths.detailWaist = new Path()
        .move(points.detailWaistLeft)
        .line(points.detailWaistRight)
        .addClass('note help')

      if (sa) {
        for (let path of [
          'mirroredFrontDetail',
          'mirroredFrontDetailTop',
          'mirroredFrontDetailBottom',
        ])
          paths[path] = paths[path].reverse()

        paths.frontDetailBottomHemFold = (
          expand
            ? paths.frontDetailBottom.join(paths.mirroredFrontDetailBottom)
            : paths.frontDetailBottom
        )
          .offset(hem)
          .addClass('help')
        paths.sa = macro('sa', {
          paths: [
            'frontDetail',
            { p: 'frontDetailBottom', offset: hem + sa },
            { p: 'mirroredFrontDetailBottom', offset: hem + sa },
            'mirroredFrontDetail',
            null,
          ],
        })
      }
      macro('grainline', {
        from: points.cfTop,
        to: points.cfBottom,
        grainline: true,
        offset: -options.paperlessOffset,
      })

      store.cutlist.setCut({ cut: 1, from: 'fabric' })

      macro('title', {
        at: points.cfTop,
        nr: 2,
        title: 'frontDetail',
        align: 'center',
        scale: 0.6,
        rotation: 90,
      })
    } else {
      // Expand is off, do not draw the part but flag this to the user
      store.flag.note({
        msg: 'katherine:frontDetail',
        replace: {
          l: units(paths.centerFront.length() + hem + sa),
          w: units(absoluteOptions.frontDetailWidth + sa * 2),
        },
        notes: [
          sa ? 'katherine:seamIncluded' : 'katherine:seamInstruction',
          'flag:partHiddenByExpand',
        ],
        suggest: {
          text: 'flag:show',
          icon: 'expand',
          update: {
            settings: ['expand', 1],
          },
        },
      })
      // Also hint about expand
      store.flag.preset('expand')

      return part.hide()
    }

    return part
  },
}
