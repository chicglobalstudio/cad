import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const front = {
  name: 'sunny.front',
  measurements: [],
  optionalMeasurements: [],
  options: {},
  plugins: [pathUtilsPlugin],
  from: base,
  draft: ({
    Point,
    points,
    Path,
    paths,
    macro,
    part,
    expand,
    store,
    units,
    sa,
    snippets,
    Snippet,
    complete,
  }) => {
    const hem = store.get('hem')

    if (expand) {
      store.flag.preset('expandIsOn')
    } else {
      const w = store.get('width') + 2 * sa
      const l = store.get('length') + sa + (sa ? hem : 0)

      store.flag.note({
        msg: `sunny:cutFrontPanel`,
        notes: ['flag:partHiddenByExpand'],
        replace: {
          width: units(w),
          length: units(l),
        },
        suggest: {
          text: 'flag:show',
          icon: 'expand',
          update: {
            settings: ['expand', 1],
          },
        },
      })

      return part.hide()
    }

    paths.left = new Path().move(points.tl).line(points.bl).hide()

    paths.right = new Path().move(points.br).line(points.tr).hide()

    paths.top = new Path().move(points.tr).line(points.tl).hide()

    paths.fabric = paths.left.join(paths.right).join(paths.top)

    if (complete) {
      paths.upFolds.unhide()
      paths.downFolds.unhide()
    }

    if (sa) {
      paths.hem = macro('hem', {
        class: 'fabric',
        path1: 'left',
        path2: 'right',
        hemWidth: hem,
      })
      paths.sa = macro('sa', {
        paths: ['left', { p: 'hem', offset: 0 }, 'right', 'top'],
      })
    }

    macro('sprinkle', {
      snippet: 'notch',
      on: ['rNotch', 'lNotch'],
    })

    macro('hd', {
      id: 'width',
      from: points.tl,
      to: points.tr,
      y: 10,
    })

    macro('vd', {
      id: 'length',
      from: points.tl,
      to: points.bl,
      x: 10,
    })

    macro('title', {
      at: points.title,
      nr: 2,
      title: 'front',
      align: 'center',
      scale: 0.8,
    })

    snippets.logo = new Snippet('logo', points.logo)

    return part
  },
}
