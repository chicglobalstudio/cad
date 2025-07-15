import { base } from './base.mjs'

export const back = {
  name: 'sunny.back',
  measurements: [],
  optionalMeasurements: [],
  from: base,
  options: {},
  draft: ({ Point, points, Path, paths, macro, part, store, expand, units, sa }) => {
    if (!expand) {
      const w = store.get('width') + 2 * sa
      const l = store.get('length') + 2 * sa

      store.flag.note({
        msg: `sunny:cutBackPanel`,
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

    paths.back = new Path()
      .move(points.tl)
      .line(points.bl)
      .line(points.br)
      .line(points.tr)
      .line(points.tl)
      .close()

    points.text = new Point(25, 50)

    points.title = points.text.shift(0, 100)
    macro('title', {
      at: points.title,
      nr: 1,
      title: 'back',
      align: 'center',
      scale: 0.8,
    })

    return part
  },
}
