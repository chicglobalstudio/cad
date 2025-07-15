import { base } from './base.mjs'

export const waistband = {
  name: 'sunny.waistband',
  measurements: [],
  optionalMeasurements: [],
  from: base,
  draft: ({ Point, points, Path, paths, macro, part, options, expand, store, units }) => {
    const l = store.get('waistbandLength')
    const w = store.get('waistbandWidth')

    if (!options.fabricWaistband) {
      return part.hide()
    }

    if (!expand) {
      store.flag.note({
        msg: `sunny:cutWaistband`,
        notes: ['flag:saUnused', 'flag:partHiddenByExpand'],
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

    paths.waistband = new Path()
      .move(points.tl)
      .line(points.wbl)
      .line(points.wbr)
      .line(points.wtr)
      .line(points.tl)
      .close()

    macro('title', {
      at: points.title,
      nr: 3,
      title: 'waistband',
      align: 'center',
      scale: 0.8,
    })

    return part
  },
}
