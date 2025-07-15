import { base } from './base.mjs'

export const front = {
  name: 'sunny.front',
  measurements: [],
  optionalMeasurements: [],
  options: {},
  from: base,
  draft: ({ Point, points, Path, paths, macro, part, expand, store, units, sa }) => {
    if (expand) {
      store.flag.preset('expandIsOn')
    } else {
      const w = store.get('width') + 2 * sa
      const l = store.get('length') + 2 * sa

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

    paths.front = new Path()
      .move(points.tl)
      .line(points.bl)
      .line(points.br)
      .line(points.tr)
      .line(points.tl)
      .close()

    /*
     * Add the text
     */
    points.text = new Point(25, 50)

    /*
     * Add the title
     */
    points.title = points.text.shift(0, 100)
    macro('title', {
      at: points.title,
      nr: 2,
      title: 'front',
      align: 'center',
      scale: 0.8,
    })

    return part
  },
}
