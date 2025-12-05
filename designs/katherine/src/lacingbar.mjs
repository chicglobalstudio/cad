import { back } from './back.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const lacingBar = {
  from: back,
  name: 'katherine.lacingBar',
  measurements: [],
  plugins: [pathUtilsPlugin],
  options: {
    lacingBarWidth: {
      pct: 10,
      min: 5,
      max: 20,
      toAbs: (val, { measurements }, mergeOptions) => {
        return (
          (val *
            (measurements.waist +
              mergeOptions.waistDrop * (measurements.hips - measurements.waist))) /
          4
        )
      },
      fromAbs: (val, { measurements }, mergeOptions) => {
        return (
          Math.round(
            (10000 * val) /
              (measurements.waist +
                mergeOptions.waistDrop * (measurements.hips - measurements.waist)) /
              4
          ) / 10000
        )
      },
      menu: 'fit',
    },
  },
  draft: ({
    absoluteOptions,
    expand,
    macro,
    options,
    part,
    Path,
    paths,
    points,
    sa,
    Snippet,
    snippets,
    store,
    units,
  }) => {
    if (expand) {
      for (let key of Object.keys(paths)) {
        paths[key].hide()
      }

      macro('rmtitle')
      macro('rmminiscale')
      macro('rmad')
      delete snippets.logo

      const po = options.paperlessOffset

      paths.backSideTop.unhide()

      points.lacingBarTop = points.backSideTop.shift(180, absoluteOptions.lacingBarWidth)
      points.lacingBarBottom = points.ccbSideBottom.shift(180, absoluteOptions.lacingBarWidth)

      paths.lacingBarBack = new Path().move(points.lacingBarTop).line(points.lacingBarBottom)

      paths.lacingBarTop = new Path().move(points.backSideTop).line(points.lacingBarTop)
      paths.lacingBarBottom = new Path().move(points.lacingBarBottom).line(points.ccbSideBottom)

      paths.sa = macro('sa', {
        paths: ['lacingBarTop', 'lacingBarBack', 'lacingBarBottom', 'backSideTop'],
        mode: 'cut',
      })

      store.cutlist.setCut([{ cut: 4 }, { cut: 2, from: 'rigid' }])

      const xshift = points.lacingBarTop.dist(points.backSideTop) / 2
      points.glTop = points.lacingBarTop.translate(xshift, po)
      points.glBottom = points.lacingBarBottom.translate(xshift, -po)

      macro('grainline', {
        from: points.glTop,
        to: points.glBottom,
        offset: -po,
      })

      macro('vd', {
        from: points.lacingBarTop,
        to: points.lacingBarBottom,
        x: points.lacingBarTop.x + po + sa,
        id: 'lbs',
      })

      macro('hd', {
        from: points.lacingBarTop,
        to: points.backSideTop,
        y: points.lacingBarTop.y - po,
        id: 'lbs',
      })

      points.title = points.lacingBarTop.shiftFractionTowards(points.ccbSideBottom, 0.5)

      macro('title', {
        at: points.title,
        nr: 12,
        title: 'lacingBar',
        align: 'center',
        scale: 0.4,
        rotation: 90,
      })
    } else {
      // Expand is off, do not draw the part but flag this to the user
      store.flag.note({
        msg: 'katherine:lacingBar',
        replace: {
          l: units(paths.backSideTop.length() + 2 * sa),
          w: units(absoluteOptions.lacingBarWidth + sa * 2),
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
